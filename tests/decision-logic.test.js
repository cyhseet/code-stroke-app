// Checks safety rules across every triage, Matcher and DAPT helper answer combination,
// and checks the trial data, cases and quiz for errors that have happened before.
// Run from the repository root: node tests/decision-logic.test.js
globalThis.window = globalThis;
if (typeof require !== "undefined") {
  require("../trials-data.js");
  require("../decision-logic.js");
}
const { evaluateJmoTriage, evaluateMatcher, evaluateDapt } = globalThis.STROKE_LOGIC;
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
for (const p of DATA.presets) check(p.trialIds.every(id => ids.has(id)), "Preset trials exist", { id: p.id });
for (const c of DATA.cases) {
  c.stages.forEach((stage, i) => {
    check(stage.options.filter(o => o.correct).length === 1, "Each case stage has one correct answer", { id: c.id, stage: i });
    check(stage.linkedTrials.every(id => ids.has(id)), "Case trials exist", { id: c.id, stage: i });
  });
}
for (const m of [...matcher, ...ich]) check(evaluateMatcher(m).trialIds.every(id => ids.has(id)), "Matcher trials exist", m);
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
log(`OK: ${checks} checks across ${triage.length} triage, ${matcher.length} stroke Matcher, ${ich.length} ICH and ${dapt.length} DAPT combinations, plus trial data.`);
