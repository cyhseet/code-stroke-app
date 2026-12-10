// Checks safety rules across every triage and Matcher answer combination.
// Run from the repository root: node tests/decision-logic.test.js
if (typeof require !== "undefined") require("../decision-logic.js");
const { evaluateJmoTriage, evaluateMatcher } = globalThis.STROKE_LOGIC;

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
  pathway: ["ais"], lkw: lkws, vessel: ["lvo", "basilar", "mevo", "nonlvo"], severity: ["disabling", "minor"],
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
  if (m.severity === "minor" && m.lyticContra !== "no") check(!has("dapt"), "DAPT never recommended until anticoagulants are checked", m);
  if (m.lyticContra === "yes" && m.severity === "disabling") check(has("tnk-hold"), "Exclusion shows HOLD tenecteplase", m);
}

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
log(`OK: ${checks} checks across ${triage.length} triage and ${matcher.length} Matcher combinations.`);
