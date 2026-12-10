// CodeStroke: decision rules for the JMO Triage Check and the Bedside Matcher.
// Pure functions with no DOM access, so every answer combination can be tested
// (see tests/decision-logic.test.js). An unanswered question is null, and a
// treatment is never recommended while an answer it depends on is missing.
(function (root) {
  const TNK_DOSE = "0.25 mg/kg single bolus, max 25 mg";
  const LYTIC_EXCLUSIONS =
    "DOAC within 48h, INR &gt; 1.7, platelets &lt; 100k, BP &gt; 185/110 despite IV treatment, active/recent internal bleeding, recent brain/spine surgery, or stroke/head trauma within 3 months";
  const EVT_BP =
    "Keep BP ≤ 185/110 before thrombectomy, then ≤ 180/105 during and for 24h after. Avoid driving SBP below 140 after successful reperfusion (AHA/ASA 2026).";
  const MILD_MT =
    '<a href="https://doi.org/10.1056/NEJMoa2609149" target="_blank" rel="noopener noreferrer">MILD-MT (NEJM 2026)</a> favoured EVT for NIHSS &lt; 6 with anterior LVO, a small core and a large perfusion mismatch within 24h (mRS 0–1: 69.4% vs 50.0%), but serious procedural complications occurred in 13.2%';

  function evaluateJmoTriage(t) {
    const ask = (headline, action) => ({ tone: "info", headline, action });

    if (!t.glucoseOk) return ask("Start Here: Check Capillary Glucose", "Answer each question in turn. No treatment advice appears until the safety questions are answered.");
    if (t.glucoseOk === "low") {
      return {
        tone: "danger",
        headline: "STOP — Treat Hypoglycemia Immediately (< 3.0 mmol/L / 55 mg/dL)!",
        action: "Give IV dextrose (e.g., 50 mL D50% or 100–200 mL D10%) right now and re-examine! Hypoglycemia is the #1 reversible stroke mimic."
      };
    }
    if (!t.ctResult) return ask("Next: Non-Contrast CT Head Result", "Select the CT result, or \"Pre-CT / En Route\" if it has not been done.");
    if (t.ctResult === "pending") {
      return {
        tone: "warning",
        headline: "Priority #1: Complete Non-Contrast CT + CTA Head & Neck STAT",
        action: "Do NOT drop BP aggressively before CT (unless > 220/120). Confirm exact LKW, medication list (DOAC/warfarin), and keep NPO."
      };
    }
    if (t.ctResult === "bleed") {
      return {
        tone: "danger",
        headline: "ACUTE BRAIN BLEED (ICH) — Start 1-Hour Bundle & Call Neurosurgery!",
        action: "Hold ALL lytics/antiplatelets. Target SBP 130–140 mmHg within 1 hour (avoid < 130), reverse Warfarin/DOAC STAT, control fever & glucose, and call Neurosurgery urgently (especially for 30–80 mL lobar or cerebellar bleeds)."
      };
    }
    if (!t.disabling) return ask("Next: Is the Deficit Disabling?", "Check gait, hand dexterity, vision and speech. A low NIHSS can still be disabling.");
    if (!t.window) return ask("Next: Time from Last Known Well", "For wake-up stroke, use the time the patient was last known to be normal.");
    if (t.window === "over" && t.disabling === "yes") {
      return {
        tone: "warning",
        headline: "Outside 24h Reperfusion Window — Acute Stroke Unit Bundle",
        action: "Not a routine lytic/EVT candidate. Keep NPO until swallow screen passes, start antiplatelet + high-intensity statin + DVT prophylaxis, and discuss any large vessel occlusion or fluctuating/basilar case with Stroke Senior."
      };
    }
    if (!t.lvo) return ask("Next: CTA Result", "Is there a proximal large vessel occlusion (ICA, M1 or basilar)? Check this even when the deficit is minor.");
    if (!t.lyticContra) return ask("Next: Check Anticoagulants, Bleeding & Lytic Exclusions", `Ask about: ${LYTIC_EXCLUSIONS}.`);

    const noExclusion = t.lyticContra === "no";

    if (t.disabling === "minor") {
      if (t.lvo === "yes") {
        return {
          tone: "warning",
          headline: "Minor Deficit WITH Large Vessel Occlusion — Call Stroke Senior & Neuro-IR Now",
          action: `Do not default to DAPT alone: these patients can deteriorate. Routine IV lytics are not supported if truly non-disabling (TEMPO-2). Thrombectomy is a specialist decision: ${MILD_MT}. Agree antiplatelet timing with the stroke team.${noExclusion ? "" : " An exclusion is flagged: tell them about any anticoagulant or bleeding."} If EVT is planned, keep BP ≤ 185/110.`
        };
      }
      if (!noExclusion) {
        return {
          tone: "warning",
          headline: "Non-Disabling Minor Stroke + Exclusion Flagged — Do NOT Load DAPT Automatically",
          action: "Avoid routine IV lytics. If the patient takes a DOAC/warfarin or has active or recent bleeding, agree the antithrombotic plan with Stroke Senior first. Monitor Q1h neuro obs; escalate immediately if symptoms worsen."
        };
      }
      if (t.window === "over") {
        return {
          tone: "warning",
          headline: "Non-Disabling Minor Stroke > 24h — Discuss DAPT vs. Single Antiplatelet",
          action: "Short-course DAPT is best supported within 24h, and up to 72h for presumed atherosclerotic stroke (INSPIRES). Otherwise use a single antiplatelet. If AFib is present, plan anticoagulation instead."
        };
      }
      return {
        tone: "warning",
        headline: "Non-Disabling Minor Stroke — Avoid Routine IV Lytics; Load DAPT",
        action: "Double-check gait, hand dexterity, vision, and speech to confirm truly non-disabling. Give Dual Antiplatelet Therapy (Aspirin + Clopidogrel) unless AFib or another reason for anticoagulation is present, and monitor Q1h neuro obs; escalate immediately if symptoms worsen."
      };
    }

    if (t.window === "early" && t.lvo === "yes") {
      return noExclusion
        ? {
            tone: "success",
            headline: "DUAL REPERFUSION: Call Stroke Senior for IV Tenecteplase + Activate Neuro-IR for EVT!",
            action: `Ensure BP < 185/110 mmHg, confirm IV TNK (${TNK_DOSE}) with Stroke Senior, and move straight to Mechanical Thrombectomy—do NOT skip IV lytics and do NOT wait to see if TNK works! ${EVT_BP}`
          }
        : {
            tone: "success",
            headline: "HOLD IV Lytics (Contraindication) — Activate Neuro-IR for Direct Mechanical Thrombectomy!",
            action: `Even when IV thrombolysis is contraindicated (e.g., recent DOAC/INR > 1.7/recent surgery), proximal LVO within 24h is STILL an indication for urgent clot retrieval! ${EVT_BP}`
          };
    }
    if (t.window === "early") {
      return noExclusion
        ? {
            tone: "success",
            headline: "IV Thrombolysis Candidate — Call Stroke Senior for IV Tenecteplase (< 4.5h)",
            action: `Confirm BP < 185/110 mmHg, verify no hidden bleeding/DOAC exclusions, confirm IV TNK (${TNK_DOSE}) with Stroke Senior, then keep BP < 180/105 for 24h and hold antiplatelets for 24h until repeat CT.`
          }
        : {
            tone: "warning",
            headline: "No LVO & Lytic Contraindication — Medical Stroke Unit Care",
            action: "Hold IV lytics, maintain permissive hypertension (up to 220/120), keep NPO until swallow screen. If the patient is anticoagulated or bleeding, agree the antithrombotic plan with Stroke Senior; otherwise start Aspirin once bleed ruled out."
          };
    }
    // Late window 4.5–24h
    if (t.lvo === "yes") {
      return {
        tone: "success",
        headline: "Late-Window LVO (4.5–24h) — Activate Stroke Senior & Neuro-IR for EVT!",
        action: `Proximal LVO remains EVT-eligible up to 24h (even with large core!). ${noExclusion
          ? "Obtain CT Perfusion if available; if EVT is unavailable/delayed at a spoke and CTP shows salvageable penumbra with a small core, discuss late-window IV TNK."
          : "Hold IV lytics because an exclusion is present. If EVT is not available on site, arrange urgent transfer."} ${EVT_BP}`
      };
    }
    return noExclusion
      ? {
          tone: "warning",
          headline: "Late-Window Non-LVO (4.5–24h) — Obtain CT Perfusion & Call Stroke Senior",
          action: "Check CT Perfusion for salvageable penumbra: selected disabling non-LVO strokes with clear CTP mismatch may still qualify for extended-window IV Tenecteplase; otherwise start Aspirin + Stroke Unit care."
        }
      : {
          tone: "warning",
          headline: "Late-Window Non-LVO w/ Lytic Contraindication — Acute Stroke Unit Care",
          action: "Permissive hypertension up to 220/120, NPO until bedside swallow screen, IPC stockings, and neuro observations. If the patient is anticoagulated or bleeding, agree the antithrombotic plan with Stroke Senior; otherwise start Aspirin once bleed excluded."
        };
  }

  // Each rec: { kind, tone, title, detail }. kind "tnk-give" marks advice to give
  // IV tenecteplase; it must only appear when m.lyticContra === "no".
  function evaluateMatcher(m) {
    const recs = [];
    const trialIds = new Set();
    const add = (kind, tone, title, detail, ids) => {
      recs.push({ kind, tone, title, detail });
      (ids || []).forEach(id => trialIds.add(id));
    };
    const done = () => ({ recs, trialIds: Array.from(trialIds) });

    if (m.pathway === "ems") {
      add("bp", "neg", "HOLD Aggressive Ambulance BP Lowering (Wait for CT!)",
        "In undifferentiated suspected stroke without Mobile Stroke Unit CT, lowering SBP to 130–140 mmHg HARMS acute ischemic stroke (OR 1.30) while helping ICH (OR 0.75). Treat prehospital BP only if extreme (e.g., >220/120 mmHg or systemic emergency).",
        ["interact4"]);
      return done();
    }

    if (m.pathway === "ich") {
      add("ich", "pos", "Activate <1-Hour Hyperacute ICH Care Bundle Immediately",
        "Target SBP 130–140 mmHg within 60 min (avoid <130), strict glucose control, temperature ≤37.5°C, and urgent anticoagulation reversal (INTERACT3: cOR 0.86, NNT ≈ 35).",
        ["interact3"]);
      if (m.ichWindow === "ultra") trialIds.add("interact4");
      if (m.ichLoc === "lobar") {
        add("ich", "pos", "Urgent Neurosurgery Consult for <24h Minimally Invasive Evacuation (MIPS)",
          "For 30–80 mL supratentorial LOBAR ICH, ENRICH proved trans-sulcal MIPS within 24h significantly improves 180-day functional outcomes (+0.127 UW-mRS in lobar).",
          ["enrich"]);
      } else {
        add("ich", "neu", "Avoid Routine Evacuation for Deep Basal Ganglia / Thalamic ICH",
          "ENRICH stopped anterior basal ganglia enrollment early for futility; focus on the INTERACT3 medical bundle and EVD if obstructive hydrocephalus develops.",
          ["enrich"]);
      }
      if (m.ichOac === "fxa") {
        add("ich", "neu", "Factor Xa Reversal Nuance: Hemostasis vs Thrombotic Rebound",
          "ANNEXA-I showed Andexanet alfa beat usual care/4F-PCC on 12h hemostatic efficacy (67.0% vs 53.1%) when <15h from last dose, BUT doubled thrombotic events (10.3% vs 5.6%) with no 30d mRS gain. Weigh baseline thrombotic history.",
          ["annexa-i"]);
      }
      return done();
    }

    // AIS pathway
    const proximal = m.vessel === "lvo" || m.vessel === "basilar";
    const evtHere = m.evtAccess === "yes";
    const early = m.lkw <= 4.5;
    const TRANSFER = "Call the EVT hub and arrange the fastest transfer now; do not let IV treatment or extra imaging delay it. ";

    if (m.severity === "minor") {
      if (proximal) {
        add("evt-discuss", "neu",
          evtHere ? "Minor Deficit + Proximal Occlusion: Urgent Stroke Senior & Neuro-IR Discussion" : "Minor Deficit + Proximal Occlusion: Call the EVT Hub Now to Discuss Transfer",
          (m.vessel === "lvo"
            ? `Do not rule out thrombectomy on NIHSS alone. ${MILD_MT}. `
            : "Do not rule out thrombectomy on NIHSS alone. Evidence in mild basilar stroke is limited and MILD-MT enrolled anterior occlusions only, but basilar patients can deteriorate quickly. ") + "Plan for close monitoring and rescue treatment.");
        add("tnk-avoid", "neg", "Avoid Routine IV Tenecteplase in Truly Non-Disabling Minor Stroke (NIHSS 0–5)",
          "TEMPO-2 found no recovery benefit from IV TNK (72% vs 75%) even with a visible intracranial occlusion, and more sICH (2.0% vs 0.4%) & mortality.", ["tempo-2"]);
      } else {
        add("tnk-avoid", "neg", "Avoid Routine IV Tenecteplase & EVT in Truly Non-Disabling Minor Stroke (NIHSS 0–5)",
          "Even WITH a visible intracranial occlusion on CTA, TEMPO-2 proved routine IV TNK failed to improve recovery (72% vs 75%) and raised sICH (2.0% vs 0.4%) & mortality. Monitor Q1h for any clinical worsening.",
          ["tempo-2", "oceanic-stroke"]);
      }
      if (m.lyticContra === "no") {
        add("dapt", "neu", "Antiplatelets: DAPT Unless Anticoagulation Is Indicated",
          proximal ? "Agree timing with the stroke team in case thrombectomy goes ahead. If AFib is found, plan anticoagulation instead."
            : "Load DAPT if presenting early after a non-cardioembolic event (see Track 2 for timing and stop dates). If AFib is found, plan anticoagulation instead.");
      } else {
        add("check", "neu", m.lyticContra === "yes" ? "Exclusion Present: Do NOT Load DAPT Automatically" : "Check Anticoagulants & Bleeding Before Loading DAPT",
          "If the patient takes a DOAC/warfarin or has active or recent bleeding, agree the antithrombotic plan with Stroke Senior first.");
      }
      return done();
    }

    // Disabling AIS: IV thrombolysis. Work out what the trials support, then gate it on exclusions.
    let tnk = null;
    if (early) {
      if (m.core === "ultralarge") {
        add("tnk-caution", "neu", "Extensive Early Infarct (ASPECTS 0–2): IV Tenecteplase Needs a Senior Decision",
          "Extensive, clearly dark hypodensity is a reason to withhold IV lytics. Review the CT with Stroke Senior before any bolus; do not delay thrombectomy assessment.");
      } else if (proximal && evtHere) {
        tnk = ["Bridge with IV Tenecteplase -> Do NOT Skip for Direct EVT!",
          "BRIDGE-TNK (NEJM 2025) proved IV TNK + EVT significantly increased 90d mRS 0–2 over Direct EVT alone (52.9% vs 44.1%, p=0.04) without delaying puncture.", ["bridge-tnk"]];
      } else {
        tnk = ["Standard <4.5h IV Tenecteplase",
          "First-line medical reperfusion for disabling ischemic stroke within 4.5 hours (especially critical in MeVO where distal EVT is unhelpful).", []];
      }
    } else if (proximal && evtHere) {
      if (m.vessel === "lvo") {
        add("tnk-neutral", "neu", "Prioritize Direct Rapid EVT; Routine 4.5–24h Bridging TNK Neutral (TIMELESS & TNK-PLUS)",
          "Both TIMELESS (acOR 1.13) and TNK-PLUS (JAMA 2026: mRS 0–2 44.2% vs 43.2%, p=0.89; sICH 5.1% vs 2.6%) showed routine late IV TNK before immediate EVT does not add functional gain. Reserve late TNK for spokes without rapid EVT (TRACE-III).",
          ["tnk-plus", "timeless", "trace-3"]);
      } else {
        add("tnk-neutral", "neu", "Late Basilar Occlusion (4.5–24h): Prioritize Rapid EVT Over Routine Bridging TNK (ATTENTION LATE)",
          "ATTENTION LATE (JAMA 2026) showed pre-EVT IV TNK in 4.5–24h moderate-to-severe basilar occlusion (NIHSS ≥10) did not improve 90d mRS 0–2 (30.3% vs 30.5%; mortality 40% vs 43%). Focus on rapid mechanical thrombectomy!",
          ["attention-late"]);
      }
    } else if (m.vessel === "basilar") {
      add("tnk-neutral", "neu", "Late Basilar Occlusion Without EVT On Site: Transfer First; Late TNK Is a Specialist Decision",
        "ATTENTION LATE tested TNK before planned EVT, and TRACE-III enrolled anterior occlusions, so neither answers this question. Discuss with the EVT hub.", ["attention-late"]);
    } else if (m.core !== "small") {
      add("tnk-caution", m.core === "ultralarge" ? "neg" : "neu",
        m.core === "ultralarge" ? "Do NOT Give Routine Late-Window Tenecteplase With ASPECTS 0–2" : "Large Core (ASPECTS 3–5): Late Tenecteplase Not Supported Unless CTP Criteria Are Met",
        "Late-window trials selected patients with salvageable tissue. TRACE-III required a core <70 mL, mismatch ratio ≥1.8 and mismatch volume ≥15 mL.", ["trace-3"]);
    } else if (m.vessel === "lvo") {
      tnk = ["Extended-Window (4.5–24h) CTP-Guided IV Tenecteplase",
        "Only if CTP confirms core <70 mL, mismatch ratio ≥1.8 and mismatch volume ≥15 mL. Without timely EVT access, TRACE-III proved IV TNK boosts 90d mRS 0–1 from 24.2% to 33.0% (RR 1.37). Does not replace transfer if EVT can be reached in time.", ["trace-3"]];
    } else {
      tnk = ["Consider CTP-Guided Late-Window IV Tenecteplase (OPTION 2026)",
        "For 4.5–24h non-LVO / MeVO stroke with salvageable penumbra on CTP, OPTION (JAMA 2026) showed IV TNK raised 90d mRS 0–1 (43.6% vs 34.2%, p=0.007; sICH 2.8% vs 0%).", ["option"]];
    }

    if (m.lyticContra === "yes") {
      add("tnk-hold", "neg", "HOLD IV Tenecteplase — Exclusion Present",
        `Discuss with Stroke Senior.${proximal ? " This does not rule out thrombectomy." : ""}`);
    } else if (tnk && m.lyticContra !== "no") {
      add("check", "neu", "Check Lytic Exclusions Before Any Tenecteplase Decision",
        `This patient may be a tenecteplase candidate, but question 7 is unanswered. Exclude: ${LYTIC_EXCLUSIONS}.`);
    } else if (tnk) {
      add("tnk-give", "pos", tnk[0], `<strong>Dose: ${TNK_DOSE}.</strong> BP must be &lt; 185/110 before the bolus and &lt; 180/105 for 24h after. ${tnk[1]}`, tnk[2]);
    }

    // Disabling AIS: thrombectomy
    if (!proximal) {
      add("evt-avoid", "neg", "Avoid Routine Mechanical Thrombectomy for Medium/Distal Occlusions",
        "ESCAPE-MeVO, DISTAL, and DISCOUNT (2025) unanimously showed NO disability benefit from routine MeVO/DVO thrombectomy, with higher sICH and higher 90d mortality (13.3% vs 8.4% in ESCAPE-MeVO).",
        ["escape-mevo", "distal", "discount"]);
      return done();
    }

    const evt = (tone, title, detail, ids) =>
      evtHere ? add("evt-go", tone, title, detail, ids)
        : add("evt-transfer", "neu", "No Timely EVT On Site: Arrange Urgent Transfer to an EVT Centre", `${TRANSFER}${detail}`, ids);

    if (m.vessel === "basilar" && m.core !== "small") {
      evt("neu", "Basilar Occlusion With Extensive Infarct: Urgent Neuro-IR Discussion",
        "The large-core trials (SELECT2, ANGEL-ASPECT, TENSION, LASTE) enrolled anterior occlusions only, so they cannot guide this decision.");
    } else if (m.core === "small") {
      evt("pos", "Proceed Urgently to Mechanical Thrombectomy + Consider Post-EVT Micro-Reperfusion",
        evtHere
          ? "Class I indication. If presenting 4.5–24h (no prior IVT) and achieving eTICI ≥2b50, ANGEL-TNK & CHOICE-2 (2026) show adjunct intra-arterial thrombolysis clears capillary no-reflow (+14–15% mRS 0–1)."
          : "Proximal occlusion with a small/moderate core is a strong thrombectomy indication within 24h.",
        evtHere ? ["angel-tnk", "choice-2"] : []);
    } else if (m.core === "large") {
      evt("pos", "Large Core (ASPECTS 3–5) Is Class I EVT Eligible! (No CTP Needed <12h)",
        "SELECT2, ANGEL-ASPECT, and TENSION proved large-core (ASPECTS 3–5) EVT improves functional outcome. Per TENSION, routine NCCT ASPECTS 3–5 suffices within 12h without waiting for CTP.",
        ["select2", "angel-aspect", "tension", "tesla"]);
    } else if (m.lkw <= 6.5) {
      evt("pos", "Early Window (<6.5h) ASPECTS 0–2 Still Benefits from EVT! (LASTE)",
        "In LASTE (56% ASPECTS 0–2, <6.5h), EVT cut 90-day mortality from 55.5% to 36.1% and nearly tripled mRS 0–3 ambulation (33.5% vs 12.2%).", ["laste"]);
    } else {
      add("evt-discuss", "neu", "Caution in Late (>6.5h) ASPECTS 0–2: Individualize by Clinical-Core / Flap",
        `${evtHere ? "" : "Discuss with the EVT hub before transfer. "}LASTE enrolled <6.5h; TESLA (NCCT ASPECTS 2–5 <24h) showed attenuated 90d gain in frank hypodense cores though 1-year recovery favored EVT. Avoid EVT in pan-hemispheric frank dark demarcated necrosis.`,
        ["laste", "tesla"]);
    }
    add("bp", "neu", "Blood Pressure Around Thrombectomy", EVT_BP);
    return done();
  }

  root.STROKE_LOGIC = { evaluateJmoTriage, evaluateMatcher, LYTIC_EXCLUSIONS };
})(typeof window !== "undefined" ? window : globalThis);
