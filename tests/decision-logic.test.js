// Checks safety rules across every triage, Matcher and ward & clinic helper answer combination,
// and checks the trial data, cases and quiz for errors that have happened before.
// Run from the repository root: node tests/decision-logic.test.js
globalThis.window = globalThis;
if (typeof require !== "undefined") {
  require("../trials-data.js");
  require("../decision-logic.js");
}
const { evaluateJmoTriage, evaluateMatcher, evaluateTnkDose, evaluateDapt, evaluateAfib, evaluateCarotid, evaluateBp } = globalThis.STROKE_LOGIC;
const DATA = globalThis.STROKE_DATA;

let checks = 0;
const failures = [];
function check(ok, rule, input) {
  checks += 1;
  if (!ok) failures.push(`${rule}\n    ${JSON.stringify(input)}`);
}
function combos(options) {
  return Object.entries(options).reduce(
    (acc, [key, values]) => acc.flatMap(base => values.map(v => ({ ...base, [key]: v }))), [{}]);
}

// --- JMO Triage ---
const triage = combos({
  glucoseOk: [null, "yes", "low"], ctResult: [null, "no-bleed", "bleed", "pending"],
  disabling: [null, "yes", "minor"], window: [null, "early", "late", "over"],
  lvo: [null, "yes", "no"], lyticContra: [null, "no", "yes"]
});
for (const t of triage) {
  const r = evaluateJmoTriage(t);
  const text = `${r.headline} ${r.action}`;
  check(r.headline && r.action && !/undefined|null/.test(text), "Triage always returns complete text", t);
  const reachedTreatment = t.glucoseOk === "yes" && t.ctResult === "no-bleed";
  if (r.tone === "success") {
    check(reachedTreatment && t.disabling === "yes" && t.window && t.lvo && t.lyticContra, "Treatment advice needs every answer", t);
  }
  if (/confirm IV TNK \(/.test(text)) {
    check(reachedTreatment && t.lyticContra === "no" && t.window === "early", "TNK dose only when early and exclusions are cleared", t);
    check(/max 25 mg/.test(text), "TNK dose states the 25 mg maximum", t);
  }
  if (/; Load DAPT|Give Dual Antiplatelet/.test(text)) {
    check(t.lyticContra === "no" && t.lvo === "no" && t.window !== "over", "DAPT loading needs no exclusion, no LVO and <24h", t);
  }
  if (reachedTreatment && t.disabling && t.window && t.lvo === "yes" && t.lyticContra && t.window !== "over") {
    check(/Neuro-IR/.test(text), "Any LVO within 24h involves Neuro-IR", t);
    check(/185\/110/.test(text), "Any LVO within 24h shows the pre-EVT BP limit", t);
    check(!/220\/120/.test(text), "LVO advice never allows 220/120", t);
  }
}
const blank = { glucoseOk: null, ctResult: null, disabling: null, window: null, lvo: null, lyticContra: null };
check(evaluateJmoTriage(blank).tone === "info", "Blank triage gives no treatment advice", blank);

// --- Matcher (AIS) ---
const lkws = Array.from({ length: 48 }, (_, i) => (i + 1) / 2);
const matcher = combos({
  pathway: ["ais"], lkw: lkws, vessel: ["lvo", "m2dom", "basilar", "mevo", "nonlvo"], severity: ["disabling", "minor"],
  core: ["small", "large", "ultralarge"], evtAccess: ["yes", "no"], lyticContra: [null, "no", "yes"]
});
for (const m of matcher) {
  const { recs } = evaluateMatcher(m);
  const has = kind => recs.some(r => r.kind === kind);
  const text = recs.map(r => `${r.title} ${r.detail}`).join(" ");
  const proximal = m.vessel === "lvo" || m.vessel === "basilar";
  check(recs.length > 0 && !/undefined|null/.test(text), "Matcher always returns complete text", m);
  if (has("tnk-give")) {
    check(m.lyticContra === "no", "TNK never recommended until exclusions are cleared", m);
    check(m.severity === "disabling", "TNK never recommended for minor non-disabling stroke", m);
    check(m.core !== "ultralarge", "TNK never recommended with ASPECTS 0-2", m);
    check(m.lkw <= 4.5 || m.core === "small", "Late TNK needs a small core", m);
    check(/max 25 mg/.test(text) && /185\/110/.test(text), "TNK advice states maximum dose and BP limit", m);
  }
  if (m.evtAccess === "no") {
    check(!has("evt-go"), "No 'proceed to EVT' without EVT access", m);
    if (proximal) check(/transfer/i.test(text), "Proximal occlusion without EVT access mentions transfer", m);
  }
  if (proximal) {
    check(!has("evt-avoid") && !/Tenecteplase & EVT/.test(text), "EVT never ruled out for a proximal occlusion", m);
    if (m.severity === "disabling") check(has("bp"), "Proximal occlusion shows EVT BP targets", m);
  }
  if (m.vessel === "m2dom") {
    check(!has("evt-avoid") && has("evt-discuss"), "Dominant M2 always prompts an EVT discussion", m);
    check(/within 6h/.test(text) || m.severity === "minor", "Dominant M2 advice states the 6h guideline window", m);
  }
  if (/CHOICE-2/.test(text)) check(/12\.1% vs 6\.4%/.test(text), "CHOICE-2 is never cited without its higher mortality", m);
  if (m.severity === "minor" && m.lyticContra !== "no") check(!has("dapt"), "DAPT never recommended until anticoagulants are checked", m);
  if (m.lyticContra === "yes" && m.severity === "disabling") check(has("tnk-hold"), "Exclusion shows HOLD tenecteplase", m);
}

// --- Matcher (ICH) ---
const ich = combos({
  pathway: ["ich"], ichLoc: [null, "lobar", "deep", "cerebellar"], ichWindow: ["ultra", "hyperacute", "early"],
  ichOac: [null, "none", "warfarin", "dabigatran", "fxa"]
});
for (const m of ich) {
  const { recs } = evaluateMatcher(m);
  const has = kind => recs.some(r => r.kind === kind);
  const text = recs.map(r => `${r.title} ${r.detail}`).join(" ");
  check(!/undefined|null/.test(text), "ICH advice always returns complete text", m);
  check(/130–140/.test(text), "ICH advice always states the SBP target", m);
  if (!m.ichOac) check(has("check") && !has("reversal"), "ICH asks about anticoagulants before naming a reversal agent", m);
  check((m.ichOac === "warfarin") === /vitamin K/.test(text), "Vitamin K appears for warfarin only", m);
  check((m.ichOac === "dabigatran") === /[Ii]darucizumab/.test(text), "Idarucizumab appears for dabigatran only", m);
  if (m.ichOac === "fxa") check(/4F-PCC/.test(text) && /left the US market/.test(text), "Factor Xa advice names PCC and the andexanet withdrawal", m);
  if (m.ichLoc === "cerebellar") check(/Call Neurosurgery Now/.test(text) && /≥15 mL/.test(text), "Cerebellar ICH always calls Neurosurgery", m);
  if (!m.ichLoc) check(!has("ich-surgery"), "No surgical advice before a location is chosen", m);
}

// --- DAPT helper ---
const dapt = combos({
  postLytics: [null, "no", "yes"], safety: [null, "clear", "flag"], etiology: [null, "noncardio", "icad", "afib"],
  severity: [null, "minor", "modsev"], onset: [null, "lt24", "24to72", "gt72"], cyp: [null, "no", "yes"]
});
for (const d of dapt) {
  const r = evaluateDapt(d);
  const text = `${r.title} ${r.detail}`;
  check(r.title && r.detail && !/undefined|null/.test(text), "DAPT helper always returns complete text", d);
  if (/\bload (Clopidogrel|Ticagrelor)/i.test(text)) check(r.kind === "dapt", "Loading doses appear only in DAPT advice", d);
  if (r.kind === "dapt") {
    check(d.postLytics === "no" && d.safety === "clear", "DAPT needs lytics, anticoagulants and bleeding cleared", d);
    check(d.etiology === "icad" || (d.etiology === "noncardio" && d.severity === "minor" && d.onset && d.onset !== "gt72" && d.cyp), "DAPT needs every relevant answer", d);
    if (/Ticagrelor 180/.test(text)) check(d.onset === "lt24", "Ticagrelor loading only within 24h", d);
  }
}
const blankDapt = { postLytics: null, safety: null, etiology: null, severity: null, onset: null, cyp: null };
check(evaluateDapt(blankDapt).kind === "ask", "Blank DAPT helper gives no regimen", blankDapt);

// --- Tenecteplase dose ---
const LABEL_BANDS = [[59.9, 15, 3], [60, 17.5, 3.5], [69.9, 17.5, 3.5], [70, 20, 4], [79.9, 20, 4], [80, 22.5, 4.5], [89.9, 22.5, 4.5], [90, 25, 5], [150, 25, 5]];
for (const t of triage) {
  const x = evaluateTnkDose(t, 72);
  const cleared = t.glucoseOk === "yes" && t.ctResult === "no-bleed" && t.disabling === "yes" && ["early", "late"].includes(t.window) && t.lvo && t.lyticContra === "no";
  check((x.kind === "dose") === !!cleared, "A tenecteplase dose shows only after a cleared triage", t);
  if (x.kind === "dose" && t.window === "late") check(/only if Stroke Senior approves/.test(x.detail), "Late-window dose needs senior approval", t);
}
const cleared = { glucoseOk: "yes", ctResult: "no-bleed", disabling: "yes", window: "early", lvo: "yes", lyticContra: "no" };
for (const [kg, mg, ml] of LABEL_BANDS) {
  const x = evaluateTnkDose(cleared, kg);
  check(x.mg === mg && x.ml === ml && x.ml * 5 === x.mg && x.mg <= 25, "Dose matches the product label band", { kg });
}
for (const kg of [null, NaN, 0, 5, 700]) check(evaluateTnkDose(cleared, kg).kind === "ask", "No dose for a missing or impossible weight", { kg });

// --- Matcher asks first ---
const fullAis = { pathway: "ais", lkw: 3, vessel: "lvo", severity: "disabling", core: "small", evtAccess: "yes", lyticContra: "no" };
check(evaluateMatcher({ pathway: null }).recs.every(x => x.kind === "ask"), "Blank Matcher gives no advice", {});
for (const key of ["lkw", "vessel", "severity", "core", "evtAccess"]) {
  const { recs, trialIds } = evaluateMatcher({ ...fullAis, [key]: null });
  check(recs.length === 1 && recs[0].kind === "ask" && !trialIds.length, "Matcher gives no treatment advice while an answer is missing", { missing: key });
  check(/call Stroke Senior now/.test(recs[0].detail), "Incomplete Matcher still says to call for a suspected LVO", { missing: key });
}
check(evaluateMatcher({ ...fullAis, lyticContra: null }).recs.some(x => x.kind === "evt-go"), "An unanswered lytic check never delays EVT advice", {});

// --- AFib helper ---
const afib = combos({ valve: [null, "nvaf", "mech"], ht: [null, "none", "hi", "ph"], safety: [null, "clear", "flag"], size: [null, "minor", "moderate", "major"] });
for (const a of afib) {
  const x = evaluateAfib(a);
  check(x.title && x.detail && !/undefined|null/.test(x.title + x.detail), "AFib helper always returns complete text", a);
  if (a.valve && a.ht === "ph") check(x.kind === "hold", "Parenchymal hematoma always holds anticoagulation, whatever the valve", a);
  if (x.kind === "doac") check(a.valve === "nvaf" && ["none", "hi"].includes(a.ht) && a.safety === "clear" && a.size, "DOAC advice needs valve, hemorrhage, safety and size answers", a);
  if (x.kind === "warfarin") check(a.valve === "mech" && ["none", "hi"].includes(a.ht) && a.safety === "clear", "Warfarin advice needs hemorrhage and safety answers", a);
}

// --- Carotid helper ---
const carotid = combos({ symptom: [null, "symptomatic", "asymptomatic"], stenosis: [null, "lt50", "50-69", "70-99", "occ"], stability: [null, "clear", "flag"], profile: [null, "standard", "age70", "highsurg"] });
for (const c of carotid) {
  const x = evaluateCarotid(c);
  check(x.title && x.detail && !/undefined|null/.test(x.title + x.detail), "Carotid helper always returns complete text", c);
  if (x.kind === "revasc") check(c.symptom === "symptomatic" && c.stability === "clear" && c.profile, "Early revascularization needs disability, infarct size and hemorrhage checked", c);
  if (/Within 14 Days/.test(x.title)) check(x.kind === "revasc", "The 14-day target appears only in cleared revascularization advice", c);
  if (/2\.8% vs 6\.0%/.test(x.detail)) check(/7 strokes and 1 death/.test(x.detail), "CREST-2 benefit is never shown without its early risk", c);
}

// --- Blood pressure helper ---
const bp = combos({ phase: [null, "ward", "clinic"], postLytics: [null, "no", "yes"], vascular: [null, "standard", "lacunar", "icad", "bilat"] });
for (const b of bp) {
  const x = evaluateBp(b);
  check(x.title && x.detail && !/undefined|null/.test(x.title + x.detail), "BP helper always returns complete text", b);
  if (/130 ?\/ ?80/.test(x.title)) check(b.phase === "clinic" && b.vascular, "The <130/80 target is for clinic patients only", b);
  if (b.phase === "ward" && b.postLytics === "yes") check(/180 \/ 105/.test(x.title), "The post-reperfusion limit always shows", b);
  if (x.kind === "target") check(b.phase === "clinic" || b.postLytics, "BP target needs a timing answer", b);
}
for (const [f, blank] of [[evaluateAfib, afib[0]], [evaluateCarotid, carotid[0]], [evaluateBp, bp[0]]]) check(f(blank).kind === "ask", "Blank helper gives no advice", blank);

// --- Trial data, cases and quiz ---
const allTrials = [...DATA.trials, ...DATA.secondaryPrevention.trials];
const ids = new Set(allTrials.map(t => t.id));
check(ids.size === allTrials.length, "Trial ids are unique", {});
check(DATA.categories[0].label === `All Trials (${DATA.trials.length})`, "Trial count label matches the data", DATA.categories[0]);
for (const t of DATA.trials) {
  const m = t.metrics;
  check(DATA.categories.some(c => c.id === t.category), "Every trial belongs to a listed category", { id: t.id });
  check(!(m.sichInt === 0 && m.sichCtrl === 0), "0% vs 0% sICH is a placeholder: use null when not reported", { id: t.id });
  check((m.intVal == null) === (m.ctrlVal == null) && (m.sichInt == null) === (m.sichCtrl == null), "Both arms are reported or neither", { id: t.id });
}
for (const t of allTrials) check(Array.isArray(t.refs) && t.refs.length && t.refs.every(x => x.label && /^10\.\d{4,}\//.test(x.doi)), "Every trial links to its paper", { id: t.id });
if (typeof require !== "undefined") {
  const fs = require("fs"), path = require("path");
  const read = f => fs.readFileSync(path.join(__dirname, "..", f), "utf8");
  const version = read("sw.js").match(/const VERSION = "([^"]+)"/)[1];
  const used = [...read("index.html").matchAll(/\?v=([^"]+)"/g)].map(m => m[1]);
  check(used.length === 4 && used.every(v => v === version), "sw.js and index.html use the same version", { version, used });
}
for (const p of DATA.presets) check(p.trialIds.every(id => ids.has(id)), "Preset trials exist", { id: p.id });
for (const c of DATA.cases) {
  c.stages.forEach((stage, i) => {
    check(stage.options.filter(o => o.correct).length === 1, "Each case stage has one correct answer", { id: c.id, stage: i });
    check(stage.linkedTrials.every(id => ids.has(id)), "Case trials exist", { id: c.id, stage: i });
  });
}
for (const m of [...matcher, ...ich]) check(evaluateMatcher(m).trialIds.every(id => ids.has(id)), "Matcher trials exist", m);
for (const [f, list] of [[evaluateAfib, afib], [evaluateCarotid, carotid], [evaluateBp, bp]]) for (const x of list) check(f(x).pills.every(id => ids.has(id)), "Helper trials exist", x);
for (const d of dapt) check(evaluateDapt(d).pills.every(id => ids.has(id)), "DAPT helper trials exist", d);
for (const q of DATA.quizQuestions) check(q.answer >= 0 && q.answer < q.choices.length, "Quiz answer exists", { q: q.q });
const case1 = DATA.cases.find(c => c.id === "case-1").stages[0].options.find(o => o.correct);
check(/review the CT before any IV Tenecteplase/.test(case1.label), "Case 1 agrees with the Matcher on ASPECTS 0-2 and TNK", { id: "case-1" });

const log = typeof console !== "undefined" ? console.log : print;
if (failures.length) {
  const rules = [...new Set(failures.map(f => f.split("\n")[0]))];
  log(`FAILED ${failures.length} of ${checks} checks:`);
  rules.forEach(rule => {
    const hits = failures.filter(f => f.startsWith(rule + "\n"));
    log(`- ${rule} (${hits.length})\n${hits[0].split("\n")[1]}`);
  });
  throw new Error("Decision logic checks failed");
}
log(`OK: ${checks} checks across ${triage.length} triage, ${matcher.length} stroke Matcher, ${ich.length} ICH, ${dapt.length} DAPT, ${afib.length} AFib, ${carotid.length} carotid and ${bp.length} BP combinations, plus trial data.`);
