// CodeStroke: decision rules for the JMO Triage Check, the Bedside Matcher and the ward & clinic helpers.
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
        action: "Hold ALL lytics/antiplatelets. Target SBP 130–140 mmHg within 1 hour (avoid < 130), identify and reverse Warfarin/DOAC STAT, control fever & glucose, and call Neurosurgery urgently (especially for 30–80 mL lobar bleeds, or any cerebellar bleed that is ≥ 15 mL, deteriorating, or causing brainstem compression or hydrocephalus)."
      };
    }
    if (!t.disabling) return ask("Next: Is the Deficit Disabling?", "Check gait, hand dexterity, vision and speech. A low NIHSS can still be disabling.");
    if (!t.window) return ask("Next: Time from Last Known Well", "For wake-up stroke, use the time the patient was last known to be normal.");
    if (t.window === "over" && t.disabling === "yes") {
      return {
        tone: "warning",
        headline: "Beyond 24h — Stroke Unit Bundle, and Call Stroke Senior About Any Large Vessel Occlusion",
        action: "Not a lytic candidate. Get a CTA if not done. If there is an anterior LVO with salvageable tissue on imaging, call Stroke Senior & Neuro-IR: LATE-MT (24–72h) found better function with EVT, but more sICH (4.8% vs 0%) and deaths (6.0% vs 1.8%). Discuss any basilar or fluctuating case too. Otherwise keep NPO until swallow screen passes and start statin + DVT prophylaxis. Start an antiplatelet only after checking for anticoagulants, bleeding and planned EVT."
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
  // Weight bands from the Metalyse 25 mg product label for acute ischaemic stroke (5 mg/mL once reconstituted).
  const TNK_BANDS = [
    { below: 60, band: "under 60 kg", mg: 15, ml: 3 },
    { below: 70, band: "60 to under 70 kg", mg: 17.5, ml: 3.5 },
    { below: 80, band: "70 to under 80 kg", mg: 20, ml: 4 },
    { below: 90, band: "80 to under 90 kg", mg: 22.5, ml: 4.5 },
    { below: Infinity, band: "90 kg or more", mg: 25, ml: 5 }
  ];

  // A dose appears only when the triage answers make the patient a possible lytic candidate.
  function evaluateTnkDose(t, weight) {
    const stop = (tone, title, detail) => ({ kind: "none", tone, title, detail });
    if (t.glucoseOk === "low" || t.ctResult === "bleed" || t.lyticContra === "yes" || t.disabling === "minor" || t.window === "over") {
      return stop("neg", "No Tenecteplase Dose for These Answers", "The triage answers do not support routine IV tenecteplase. Follow the triage plan and call Stroke Senior.");
    }
    if (t.glucoseOk !== "yes" || t.ctResult !== "no-bleed" || t.disabling !== "yes" || !t.window || !t.lvo || t.lyticContra !== "no") {
      return stop("info", "Finish the Triage Check First", "The dose appears once glucose, CT, deficit, time, CTA and exclusions are answered.");
    }
    if (weight == null || Number.isNaN(weight)) return { kind: "ask", tone: "info", title: "Enter the Weight in kg", detail: "Use a measured weight if you can. If it is estimated, say so when you call." };
    if (weight < 30 || weight > 250) return { kind: "ask", tone: "neu", title: "Check the Weight", detail: "Enter an adult weight between 30 and 250 kg." };
    const b = TNK_BANDS.find(x => weight < x.below);
    const late = t.window === "late";
    return {
      kind: "dose", tone: late || weight <= 50 ? "neu" : "pos", mg: b.mg, ml: b.ml, band: b.band,
      title: `${b.mg} mg = ${b.ml} mL`,
      detail: `Single IV bolus over 5–10 seconds (weight band: ${b.band}; 5 mg/mL).`
        + (late ? " Beyond 4.5h, give only if Stroke Senior approves after perfusion imaging. The product label covers treatment within 4.5h only." : " Confirm with Stroke Senior before giving.")
        + (weight <= 50 ? " Data are limited at 50 kg or less, so discuss the dose with a senior." : "")
    };
  }

  function evaluateMatcher(m) {
    const recs = [];
    const trialIds = new Set();
    const add = (kind, tone, title, detail, ids) => {
      recs.push({ kind, tone, title, detail });
      (ids || []).forEach(id => trialIds.add(id));
    };
    const done = () => ({ recs, trialIds: Array.from(trialIds) });

    if (!m.pathway) {
      add("ask", "info", "Start With Question 1", "Choose the pathway, then answer each question. No treatment advice appears until the questions that affect it are answered.");
      return done();
    }

    if (m.pathway === "ems") {
      add("bp", "neg", "HOLD Aggressive Ambulance BP Lowering (Wait for CT!)",
        "In undifferentiated suspected stroke without Mobile Stroke Unit CT, lowering SBP to 130–140 mmHg HARMS acute ischemic stroke (OR 1.30) while helping ICH (OR 0.75). Treat prehospital BP only if extreme (e.g., >220/120 mmHg or systemic emergency).",
        ["interact4"]);
      return done();
    }

    if (m.pathway === "ich") {
      add("ich", "pos", "Activate <1-Hour Hyperacute ICH Care Bundle Immediately",
        "If presenting SBP is 140–220 mmHg, target 130–140 mmHg within 30–60 min (avoid <130). If SBP is above 220, lower it more slowly with senior advice. Add glucose control, temperature ≤37.5°C and urgent anticoagulant reversal (AHA/ASA ICH guideline 2026; INTERACT3: cOR 0.86, NNT ≈ 35).",
        ["interact3"]);
      if (m.ichWindow === "ultra") trialIds.add("interact4");

      if (!m.ichOac) {
        add("check", "neu", "Identify Any Anticoagulant Now (Question 4)",
          "Ask about warfarin, dabigatran, apixaban, rivaroxaban and edoxaban, and the time of the last dose. Reversal depends on the drug and should start as soon as possible.");
      } else if (m.ichOac === "warfarin") {
        add("reversal", "pos", "Warfarin: 4-Factor PCC + IV Vitamin K",
          "If INR ≥2.0, give 4F-PCC (preferred over fresh frozen plasma; dose per local protocol), then vitamin K 10 mg IV straight after. If INR is 1.3–1.9, discuss PCC with a senior. Recheck INR after treatment for rebound.");
      } else if (m.ichOac === "dabigatran") {
        add("reversal", "pos", "Dabigatran: Idarucizumab",
          "Give idarucizumab per local protocol. If it is not available, discuss PCC or activated PCC, and dialysis, with Hematology and a senior.");
      } else if (m.ichOac === "fxa") {
        add("reversal", "neu", "Factor Xa Inhibitor: Consider 4-Factor PCC (Andexanet Withdrawn in the US)",
          "Consider 4F-PCC or activated PCC per local protocol. The evidence is limited and PCC carries thrombotic risk. ANNEXA-I found better 12h hemostasis with andexanet (67.0% vs 53.1%) but more thrombotic events (10.3% vs 5.6%) and no clear gain in 30-day mRS or death. It left the US market in December 2025 and is no longer in the AHA/ASA ICH guideline.",
          ["annexa-i"]);
      }

      if (!m.ichLoc) {
        add("check", "neu", "Select the Hematoma Location (Question 2)", "Surgical advice depends on location, volume and clinical course.");
      } else if (m.ichLoc === "cerebellar") {
        add("ich-surgery", "pos", "Cerebellar ICH: Call Neurosurgery Now",
          "Urgent surgical removal is preferred over medical management if the patient is deteriorating, has brainstem compression or obstructive hydrocephalus, or the hematoma is ≥15 mL (AHA/ASA 2026). Do not wait for decline before calling. ENRICH did not test cerebellar ICH.");
      } else if (m.ichLoc === "lobar") {
        add("ich-surgery", "pos", "Urgent Neurosurgery Consult for Minimally Invasive Evacuation (MIPS)",
          "Consider for a lobar ICH of 30–80 mL with GCS 5–14, age <80 and baseline mRS 0–1. ENRICH treated within 24h and improved 180-day function (+0.127 UW-mRS in lobar ICH); the 2026 guideline supports surgery within 24–48h.",
          ["enrich"]);
      } else {
        add("ich", "neu", "Avoid Routine Evacuation for Deep Basal Ganglia / Thalamic ICH",
          "ENRICH stopped anterior basal ganglia enrollment early for futility; focus on the INTERACT3 medical bundle and EVD if obstructive hydrocephalus develops.",
          ["enrich"]);
      }
      return done();
    }

    // AIS pathway. Question 7 (lytic exclusions) is handled below, so an unanswered check never delays EVT advice.
    const missing = [
      [m.lkw == null, "2. Time from last known well"], [!m.severity, "3. Deficit severity"], [!m.vessel, "4. CTA occlusion"],
      [!m.core, "5. ASPECTS"], [!m.evtAccess, "6. Thrombectomy access"]
    ].filter(x => x[0]).map(x => x[1]);
    if (missing.length) {
      add("ask", "info", "Answer the Remaining Questions for Advice",
        `Still needed: ${missing.join("; ")}. Do not wait for this tool: if you suspect a large vessel occlusion, call Stroke Senior now.`);
      return done();
    }

    const proximal = m.vessel === "lvo" || m.vessel === "basilar";
    const m2 = m.vessel === "m2dom"; // dominant proximal M2: EVT is a specialist decision, never ruled out
    const evtHere = m.evtAccess === "yes";
    const early = m.lkw <= 4.5;
    const TRANSFER = "Call the EVT hub and arrange the fastest transfer now; do not let IV treatment or extra imaging delay it. ";

    if (m.severity === "minor") {
      if (m2) {
        add("evt-discuss", "neu", evtHere ? "Minor Deficit + Dominant Proximal M2: Urgent Stroke Senior & Neuro-IR Discussion" : "Minor Deficit + Dominant Proximal M2: Call the EVT Hub to Discuss Transfer",
          "The guideline support for M2 thrombectomy applies to NIHSS ≥6, so EVT here is individualized. These patients can deteriorate: plan close monitoring and rescue treatment.");
        add("tnk-avoid", "neg", "Avoid Routine IV Tenecteplase in Truly Non-Disabling Minor Stroke (NIHSS 0–5)",
          "TEMPO-2 found no recovery benefit from IV TNK (72% vs 75%) even with a visible intracranial occlusion, and more sICH (2.0% vs 0.4%) & mortality.", ["tempo-2"]);
      } else if (proximal) {
        add("evt-discuss", "neu",
          evtHere ? "Minor Deficit + Proximal Occlusion: Urgent Stroke Senior & Neuro-IR Discussion" : "Minor Deficit + Proximal Occlusion: Call the EVT Hub Now to Discuss Transfer",
          (m.vessel === "lvo"
            ? `Do not rule out thrombectomy on NIHSS alone. ${MILD_MT}. `
            : "Do not rule out thrombectomy on NIHSS alone. Evidence in mild basilar stroke is limited and MILD-MT enrolled anterior occlusions only, but basilar patients can deteriorate quickly. ") + "Plan for close monitoring and rescue treatment.");
        add("tnk-avoid", "neg", "Avoid Routine IV Tenecteplase in Truly Non-Disabling Minor Stroke (NIHSS 0–5)",
          "TEMPO-2 found no recovery benefit from IV TNK (72% vs 75%) even with a visible intracranial occlusion, and more sICH (2.0% vs 0.4%) & mortality.", ["tempo-2"]);
      } else {
        add("tnk-avoid", "neg", "Avoid Routine IV Tenecteplase & EVT in Truly Non-Disabling Minor Stroke (NIHSS 0–5)",
          "Even WITH a visible intracranial occlusion on CTA, TEMPO-2 found routine IV TNK did not improve recovery (72% vs 75%) and raised sICH (2.0% vs 0.4%) & mortality. Monitor Q1h for any clinical worsening.",
          ["tempo-2", "oceanic-stroke"]);
      }
      if (m.lyticContra === "no") {
        add("dapt", "neu", "Antiplatelets: DAPT Unless Anticoagulation Is Indicated",
          proximal || m2 ? "Agree timing with the stroke team in case thrombectomy goes ahead. If AFib is found, plan anticoagulation instead."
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
      } else if (m2) {
        tnk = ["Standard <4.5h IV Tenecteplase: Do Not Wait for the EVT Decision",
          "First-line reperfusion for disabling ischemic stroke within 4.5 hours. Give it while Neuro-IR reviews the M2 occlusion.", []];
      } else if (proximal && evtHere) {
        tnk = ["Bridge with IV Tenecteplase -> Do NOT Skip for Direct EVT!",
          "BRIDGE-TNK (NEJM 2025) found IV TNK + EVT increased 90d mRS 0–2 over Direct EVT alone (52.9% vs 44.1%, p=0.04) without delaying puncture.", ["bridge-tnk"]];
      } else {
        tnk = ["Standard <4.5h IV Tenecteplase",
          "First-line medical reperfusion for disabling ischemic stroke within 4.5 hours (especially critical in MeVO where distal EVT is unhelpful).", []];
      }
    } else if (m2 && evtHere) {
      add("tnk-neutral", "neu", "Late Dominant M2 (4.5–24h): Settle the EVT Decision First",
        "TNK-PLUS included proximal M2 and found no gain from routine IV TNK before immediate EVT. If Neuro-IR declines EVT, discuss late IV TNK with Stroke Senior and use CTP selection.", ["tnk-plus"]);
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
      add("tnk-neutral", "neu", "Late Basilar Occlusion Without EVT On Site: Arrange Transfer, and Ask the EVT Hub About IV TNK",
        "TRACE-5 found better 90-day outcomes with IV TNK within 24h of basilar occlusion (38% vs 29%, p=0.014; sICH 2% vs 3%), and about half of patients also had EVT. ATTENTION LATE found no gain when EVT was immediately planned. TNK must not delay transfer, and exclusions must be checked first.", ["trace-5", "attention-late"]);
    } else if (m.core !== "small") {
      add("tnk-caution", m.core === "ultralarge" ? "neg" : "neu",
        m.core === "ultralarge" ? "Do NOT Give Routine Late-Window Tenecteplase With ASPECTS 0–2" : "Large Core (ASPECTS 3–5): Late Tenecteplase Not Supported Unless CTP Criteria Are Met",
        "Late-window trials selected patients with salvageable tissue. TRACE-III required a core <70 mL, mismatch ratio ≥1.8 and mismatch volume ≥15 mL.", ["trace-3"]);
    } else if (m.vessel === "lvo" || m2) {
      tnk = ["Extended-Window (4.5–24h) CTP-Guided IV Tenecteplase",
        "Only if CTP confirms core <70 mL, mismatch ratio ≥1.8 and mismatch volume ≥15 mL. Without timely EVT access, TRACE-III found IV TNK raised 90d mRS 0–1 from 24.2% to 33.0% (RR 1.37). Does not replace transfer if EVT can be reached in time.", ["trace-3"]];
    } else {
      tnk = ["Consider CTP-Guided Late-Window IV Tenecteplase (OPTION 2026)",
        "For 4.5–24h non-LVO / MeVO stroke with salvageable penumbra on CTP, OPTION (JAMA 2026) showed IV TNK raised 90d mRS 0–1 (43.6% vs 34.2%, p=0.02; sICH 2.8% vs 0%).", ["option"]];
    }

    if (m.lyticContra === "yes") {
      add("tnk-hold", "neg", "HOLD IV Tenecteplase — Exclusion Present",
        `Discuss with Stroke Senior.${proximal || m2 ? " This does not rule out thrombectomy." : ""}`);
    } else if (tnk && m.lyticContra !== "no") {
      add("check", "neu", "Check Lytic Exclusions Before Any Tenecteplase Decision",
        `This patient may be a tenecteplase candidate, but question 7 is unanswered. Exclude: ${LYTIC_EXCLUSIONS}.`);
    } else if (tnk) {
      add("tnk-give", "pos", tnk[0], `<strong>Dose: ${TNK_DOSE}.</strong> BP must be &lt; 185/110 before the bolus and &lt; 180/105 for 24h after. ${tnk[1]}`, tnk[2]);
    }

    // Disabling AIS: thrombectomy
    if (m2) {
      const supported = m.lkw <= 6 && m.core === "small";
      add("evt-discuss", "neu",
        evtHere ? "Dominant Proximal M2: Urgent Neuro-IR Discussion" : "Dominant Proximal M2: Call the EVT Hub Now to Discuss Transfer",
        (supported
          ? "EVT is reasonable within 6h if NIHSS ≥6, prestroke mRS 0–1 and ASPECTS ≥6, although the benefit is uncertain (AHA/ASA 2026, Class 2a). "
          : "This falls outside the guideline criteria for M2 thrombectomy (within 6h, ASPECTS ≥6), so the decision is individualized. ")
        + "Do not apply the MeVO trials directly: ESCAPE-MeVO, DISTAL and DISCOUNT mainly address non-/co-dominant M2 and more distal branches.");
      add("bp", "neu", "Blood Pressure Around Thrombectomy", EVT_BP);
      return done();
    }

    if (!proximal) {
      add("evt-avoid", "neg", "Avoid Routine Mechanical Thrombectomy for Medium/Distal Occlusions",
        "ESCAPE-MeVO, DISTAL and DISCOUNT showed no disability benefit from routine MeVO/DVO thrombectomy, with more sICH. 90d mortality was higher in ESCAPE-MeVO (13.3% vs 8.4%) but not in DISCOUNT (6% vs 8%). If the occlusion is a dominant proximal M2, change question 4.",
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
      evt("pos", "Proceed Urgently to Mechanical Thrombectomy",
        "Proximal occlusion with a small/moderate core is a strong thrombectomy indication within 24h.");
      if (evtHere && m.vessel === "lvo") {
        add("ia-lytic", "neu", "After Successful EVT: Intra-Arterial Lytic Is Not Routine",
          "Evidence is mixed. ANGEL-TNK and CHOICE-2 raised mRS 0–1 by 14–15%, but POST-TNK and POST-UK were neutral, and CHOICE-2 found higher 90-day mortality (12.1% vs 6.4%, p=0.03). Leave this to the senior operator and local protocol.",
          ["angel-tnk", "choice-2", "post-tnk", "post-uk"]);
      }
    } else if (m.core === "large") {
      evt("pos", "Large Core (ASPECTS 3–5) Is Class I EVT Eligible! (No CTP Needed <12h)",
        "SELECT2, ANGEL-ASPECT, and TENSION showed that large-core (ASPECTS 3–5) EVT improves functional outcome. Per TENSION, routine NCCT ASPECTS 3–5 suffices within 12h without waiting for CTP.",
        ["select2", "angel-aspect", "tension", "tesla"]);
    } else if (m.lkw <= 6.5) {
      evt("pos", "Early Window (<6.5h) ASPECTS 0–2 Still Benefits from EVT! (LASTE)",
        "In LASTE (56% ASPECTS 0–2, <6.5h), EVT cut 90-day mortality from 55.5% to 36.1% and nearly tripled mRS 0–3 ambulation (33.5% vs 12.2%). AHA/ASA 2026 calls EVT reasonable (Class 2a) within 6h if age <80, NIHSS ≥6, prestroke mRS 0–1 and no significant mass effect; outside these, individualize.", ["laste"]);
    } else {
      add("evt-discuss", "neu", "Caution in Late (>6.5h) ASPECTS 0–2: Individualize by Clinical-Core / Flap",
        `${evtHere ? "" : "Discuss with the EVT hub before transfer. "}LASTE enrolled <6.5h; TESLA (NCCT ASPECTS 2–5 <24h) showed attenuated 90d gain in frank hypodense cores though 1-year recovery favored EVT. Avoid EVT in pan-hemispheric frank dark demarcated necrosis.`,
        ["laste", "tesla"]);
    }
    add("bp", "neu", "Blood Pressure Around Thrombectomy", EVT_BP);
    return done();
  }

  const ask = (title, detail) => ({ kind: "ask", tone: "info", title, detail, pills: [] });
  const FIRST = "Answer each question in turn. No advice appears until the questions that affect it are answered.";

  // Ward AFib helper. Hemorrhage and safety are checked before any drug, for every valve type.
  function evaluateAfib(a) {
    if (!a.valve) return ask("Start With Question 1", FIRST);
    if (!a.ht) return ask("Next: Hemorrhage on the Latest CT / MRI", "Repeat imaging first if the patient had IV lytics, thrombectomy, a major infarct or any clinical worsening.");
    if (a.ht === "ph") {
      return {
        kind: "hold", tone: "neg",
        title: "HOLD Anticoagulation — Parenchymal Hematoma (PH1 / PH2) Present!",
        detail: a.valve === "mech"
          ? "Do not start or restart warfarin by default. A mechanical valve also carries a high clot risk without anticoagulation, so call Stroke Senior and Cardiology today to agree how long to hold it. Repeat CT to confirm the hematoma is stable before restarting."
          : "Patients with frank parenchymal hematoma (mass effect or confluent clot inside infarct) were excluded from early-DOAC trials. Repeat CT in 5–7 days to confirm hematoma stability/resolution before re-evaluating anticoagulation (typically ≥10–14 days, individualized).",
        pills: a.valve === "mech" ? [] : ["sp-elan", "sp-optimas"]
      };
    }
    if (!a.safety) return ask("Next: Bleeding, Kidney Function & Current Anticoagulant", "Check for active bleeding, calculate CrCl (Cockcroft-Gault), and confirm whether the patient already takes warfarin or a DOAC.");
    if (a.safety === "flag") {
      return {
        kind: "discuss", tone: "neg",
        title: "Do NOT Start or Restart Yet — Agree the Plan With Stroke Senior",
        detail: "Active bleeding needs treatment first. With CrCl <30 mL/min or dialysis, drug choice and dose need individual advice. If the stroke happened on an anticoagulant, check adherence, dose and INR, and look for another cause before changing drug."
          + (a.valve === "mech" ? " Involve Cardiology: a mechanical valve needs warfarin, never a DOAC." : ""),
        pills: []
      };
    }
    if (a.valve === "mech") {
      return {
        kind: "warfarin", tone: "neu",
        title: "DOACs Contraindicated -> Use Warfarin (Target INR 2.0–3.0 or Valve-Specific)",
        detail: "Mechanical heart valves and moderate-to-severe rheumatic mitral stenosis require Warfarin (never DOACs). Agree the start date with Cardiology and Stroke Senior, taking infarct size into account.",
        pills: []
      };
    }
    if (!a.size) return ask("Next: Infarct Size", "Use the ELAN categories on CT or MRI. Timing depends on infarct size.");

    let tone = "pos", title = "", detail = "", pills = [];
    if (a.size === "major") {
      tone = "neu";
      title = "Major Infarct (>1 Arterial Territory / Large MCA / Brainstem): Repeat CT -> Start DOAC Around Day 4–7";
      detail = "Per ELAN (Day 6–7 for major stroke) and OPTIMAS/CATALYST (broad safety ≤4 days when no PH): obtain repeat CT at Day 3–6 to confirm no parenchymal hematoma (PH1/2), then start DOAC (rather than waiting 12–14 days!). Petechial HI1/HI2 alone does not usually require prolonged delay.";
      pills = ["sp-catalyst", "sp-elan", "sp-optimas"];
    } else if (a.size === "moderate") {
      tone = "pos";
      title = "Moderate Infarct (Cortical Branch / Subcortical >1.5 cm): Start DOAC Within 2–4 Days!";
      detail = "Supported by ELAN (<48h), OPTIMAS (≤4 days), and CATALYST (N=5,441: early ≤4d cut 30-day stroke 2.1% vs 3.0% with identical 0.4% sICH!). Ensure blood pressure is controlled and no PH1/PH2 on repeat imaging (especially if post-thrombolysis).";
      pills = ["sp-catalyst", "sp-optimas", "sp-elan"];
    } else {
      tone = "pos";
      title = "Minor Infarct (≤1.5 cm) or TIA: Start DOAC Immediately / Within 24–48 Hours!";
      detail = "ELAN, OPTIMAS, and CATALYST all show excellent safety (sICH ~0.2–0.4%) for starting a DOAC within 24–48 hours in TIA or minor infarcts (once 24h post-lytic CT is clear, if lytics were given).";
      pills = ["sp-catalyst", "sp-elan", "sp-optimas"];
    }
    return { kind: "doac", tone, title, detail, pills };
  }

  // Clinic carotid helper. Early surgery is suggested only after disability, infarct size and hemorrhage are checked.
  function evaluateCarotid(c) {
    if (!c.symptom) return ask("Start With Question 1", FIRST);
    if (!c.stenosis) return ask("Next: Degree of Stenosis", "Use NASCET criteria on CTA, MRA or duplex.");

    let tone = "pos", title = "", detail = "", pills = ["sp-nascet", "sp-crest2", "sp-ecst2"];
    const result = kind => ({ kind, tone, title, detail, pills });

    if (c.stenosis === "lt50" || c.stenosis === "occ") {
      tone = "neu";
      title = "Intensive Medical Management (IMM) ONLY — Do NOT Revascularize";
      detail = "Neither <50% carotid stenosis nor chronic/near-total occlusion benefits from CEA or CAS (NASCET/ECST). Treat aggressively with high-intensity statin (LDL <1.8 mmol/L [70 mg/dL] or <1.4), BP <130/80, antiplatelet therapy, and smoking cessation.";
      pills = ["sp-nascet", "sp-ecst2"];
      return result("medical");
    }

    if (c.symptom === "symptomatic") {
      if (!c.stability) return ask("Next: Is Early Surgery Safe?", "Check disability, infarct size, conscious level and any hemorrhage on the latest imaging.");
      if (c.stability === "flag") {
        return {
          kind: "defer", tone: "neg",
          title: "Do NOT Rush Revascularization — Discuss Timing With Stroke Senior & Vascular Surgery",
          detail: "The 2021 SVS guideline recommends against revascularization after a disabling stroke (mRS ≥3), an infarct >30% of the ipsilateral MCA territory, or altered consciousness, because of the risk of postoperative hemorrhage. Hemorrhagic transformation also needs senior review. Continue statin and risk-factor control, agree antiplatelet timing if there is hemorrhage, and reassess for CEA/CAS if recovery is satisfactory.",
          pills: []
        };
      }
      if (!c.profile) return ask("Next: Age & Surgical Profile", "This decides between endarterectomy and stenting.");
      if (c.stenosis === "70-99") {
        if (c.profile === "highsurg") {
          tone = "pos";
          title = "Urgent Carotid Artery Stenting (CAS / TCAR) Within 14 Days + IMM";
          detail = "Symptomatic 70–99% stenosis benefits strongly from early revascularization (NNT ≈ 6). Because of high surgical risk (prior neck radiation, prior CEA/restenosis, high C2+ bifurcation, contralateral laryngeal palsy, or severe cardiac/pulmonary disease), CAS (or TCAR) is favored over CEA.";
        } else {
          tone = "pos";
          title = "Urgent Carotid Endarterectomy (CEA) Within 14 Days + IMM (Class I)";
          detail = `Symptomatic 70–99% stenosis demands urgent revascularization ideally within 48h–14 days once stable (benefit drops sharply after 2 weeks!). ${c.profile === "age70" ? "In age ≥70 or calcified/tortuous aortic arch, CEA has significantly lower periprocedural stroke risk than transfemoral CAS (CREST/ICSS)." : "CEA is first-line (CAS is an acceptable alternative in younger patients <70 with favorable anatomy at high-volume centers with <6% risk)."}`;
        }
        pills = ["sp-nascet"];
      } else {
        // Symptomatic 50-69%
        tone = "neu";
        title = `Selective Early Revascularization (${c.profile === "highsurg" ? "CAS" : "CEA"} Within 14 Days) + Mandatory IMM`;
        detail = "Symptomatic 50–69% stenosis offers modest benefit (NNT ≈ 15–20), highest in men, hemispheric stroke (vs isolated ocular TIA), ulcerated plaque, and when performed within 14 days at a center with <6% perioperative stroke/death risk. For low-risk features (CAR score <20% per ECST-2), IMM alone is reasonable.";
        pills = ["sp-nascet", "sp-ecst2"];
      }
      return result("revasc");
    }

    // Asymptomatic
    if (c.stenosis === "50-69") {
      tone = "neu";
      title = "Intensive Medical Management (IMM) Alone — Surveillance Duplex";
      detail = "Asymptomatic 50–69% stenosis does NOT warrant routine CEA or CAS. Optimize high-intensity statin, BP <130/80, antiplatelet, smoking cessation, and monitor annually for progression to ≥70% or high-risk plaque features.";
      pills = ["sp-ecst2", "sp-crest2"];
    } else {
      // Asymptomatic 70-99% -> CREST-2!
      tone = "neu";
      title = "Mandatory Intensive Medical Management (IMM) First; Discuss Selective Stenting (CREST-2)";
      detail = "Start ALL patients on full IMM. In CREST-2, adding CAS lowered 4-year stroke/death (2.8% vs 6.0%, p=0.02), but the risk came early: by day 44 the stenting group had 7 strokes and 1 death, against none on IMM alone. Adding CEA showed no significant benefit (3.7% vs 5.3%, p=0.24), with 9 vs 3 early strokes. Consider multidisciplinary referral only if operator risk is <3% and life expectancy is >3–5 yrs. ECST-2 supports IMM alone in low-to-intermediate risk plaque.";
      pills = ["sp-crest2", "sp-ecst2"];
    }
    return result("asymptomatic");
  }

  // Post-stroke blood pressure helper.
  function evaluateBp(b) {
    if (!b.phase) return ask("Start With Question 1", FIRST);
    if (b.phase === "ward" && !b.postLytics) return ask("Next: Thrombolysis or Thrombectomy in the Last 24 Hours?", "The BP limit is much lower after either treatment (≤180/105) than without them.");
    if (!b.vascular && !(b.phase === "ward" && b.postLytics === "yes")) return ask("Next: Vascular / Stroke Subtype", "Critical stenosis changes the target, because a fast BP drop can extend the stroke.");

    let tone = "pos", title = "", detail = "", pills = ["sp-sps3", "sp-progress"];
    if (b.phase === "ward") {
      if (b.postLytics === "yes") {
        tone = "neg";
        title = "First 24h After IV Thrombolysis or Thrombectomy: Keep ≤ 180 / 105 mmHg";
        detail = "Use IV titratable agents (labetalol / nicardipine) for the first 24 hours. After successful thrombectomy, also avoid driving SBP below 140 mmHg (AHA/ASA 2026). After 24h repeat CT excludes hemorrhage and neuro exam is stable, gradually reintroduce oral home antihypertensives.";
        pills = ["sp-progress"];
      } else if (b.vascular === "icad" || b.vascular === "bilat") {
        tone = "neu";
        title = "Acute Ward (First 72h) + Critical Flow-Limiting Stenosis: Avoid Rapid BP Drops!";
        detail = "Hold aggressive antihypertensive restarts while deficits fluctuate or during hemodynamic watershed ischemia (permissive up to 220/120 in first 24–48h). Reintroduce oral therapy cautiously only once supine/standing exam is stable, targeting <140/90 mmHg initially.";
        pills = ["sp-sammpris"];
      } else {
        tone = "neu";
        title = "Acute Ward (First 72h): Permissive Initially -> Restart Home Meds Smoothly at 24–72h";
        detail = "Do not drop BP abruptly during the first 24–48 hours (permissive up to 220/120 if no lytics or thrombectomy). Once neurologically stable (typically 24–72h post-onset), safely restart home antihypertensives or initiate low-dose oral therapy (avoiding >15% drop in 24h).";
        pills = ["sp-progress", "sp-sps3"];
      }
    } else {
      // Outpatient / Discharge Clinic (>=72h)
      if (b.vascular === "icad") {
        tone = "neu";
        title = "Outpatient Target for Symptomatic 70–99% ICAD: < 140 / 90 mmHg Initially (SAMMPRIS)";
        detail = "In severe flow-limiting intracranial stenosis, target SBP <140 mmHg initially (paired with 90-day DAPT and high-intensity statin) to avoid hypoperfusion strokes; carefully consider lower targets only if asymptomatic/well-collateralized on follow-up.";
        pills = ["sp-sammpris"];
      } else if (b.vascular === "bilat") {
        tone = "neu";
        title = "Unrevascularized Critical Bilateral Carotid / Watershed: Individualize (< 140 / 90 Until Revascularized)";
        detail = "Avoid aggressive lowering below 130 mmHg if severe bilateral carotid stenosis or orthostatic borderzone symptoms are present; once revascularized, transition toward <130/80 mmHg (watch for post-CEA/CAS hyperperfusion syndrome!).";
        pills = ["sp-nascet", "sp-sammpris"];
      } else if (b.vascular === "lacunar") {
        tone = "pos";
        title = "Outpatient Target Post-Lacunar Stroke: SBP < 130 mmHg (< 130 / 80 mmHg) — SPS3!";
        detail = "In MRI-confirmed lacunar stroke (SPS3), targeting SBP <130 mmHg reduced intracerebral hemorrhage by 63% (HR 0.37, p=0.03). The reduction in all stroke was not significant (HR 0.81, p=0.08). Titrate gradually in clinic using thiazide-like diuretic, ACEi/ARB, or amlodipine.";
        pills = ["sp-sps3", "sp-progress"];
      } else {
        tone = "pos";
        title = "Standard Long-Term Outpatient Target Post-AIS: < 130 / 80 mmHg (AHA/ASA Class I)";
        detail = "Supported by PROGRESS, RESPECT, SPS3, and SPRINT: lowering BP to <130/80 mmHg reduces recurrent stroke by ~22–43% (even in patients with 'borderline' baseline BP!). Start/titrate after 72h once neurologically stable.";
        pills = ["sp-progress", "sp-sps3"];
      }
    }
    return { kind: "target", tone, title, detail, pills };
  }

  // Ward & clinic DAPT helper. No regimen appears until every question that affects it is answered.
  // kind "dapt" marks advice to give dual antiplatelets.
  function evaluateDapt(d) {
    if (!d.postLytics) return ask("Start With Question 1", "Answer each question in turn. No antiplatelet advice appears until the safety questions are answered.");
    if (d.postLytics === "yes") {
      return {
        kind: "hold", tone: "neg",
        title: "HOLD ALL Antiplatelets for 24 Hours Post-IV Thrombolysis!",
        detail: "Do not routinely give aspirin, clopidogrel, or ticagrelor within 24 hours of IV Tenecteplase or Alteplase. Obtain repeat 24h CT head first to exclude hemorrhagic transformation before starting SAPT or DAPT.",
        pills: ["sp-chance-point"]
      };
    }
    if (!d.safety) return ask("Next: Check Anticoagulants & Bleeding", "Ask about warfarin and DOACs, active or recent bleeding, previous intracranial hemorrhage, and planned surgery or procedures.");
    if (d.safety === "flag") {
      return {
        kind: "hold", tone: "neg",
        title: "Do NOT Load DAPT — Discuss With Stroke Senior First",
        detail: "Adding dual antiplatelets to an anticoagulant, or giving them to a patient who is bleeding, can cause serious harm. Agree one antithrombotic plan with Stroke Senior before giving any loading dose.",
        pills: []
      };
    }
    if (!d.etiology) return ask("Next: Suspected Stroke Mechanism", "Check telemetry/ECG for AFib and vessel imaging for intracranial or carotid stenosis.");
    if (d.etiology === "afib") {
      return {
        kind: "oac", tone: "neu",
        title: "Cardioembolic AFib -> Transition to Oral Anticoagulation (NOT DAPT!)",
        detail: "Give single-agent Aspirin briefly ONLY until DOAC starts (typically ≤4 days per CATALYST/ELAN/OPTIMAS), then STOP Aspirin once anticoagulated unless there is a recent coronary stent or ACS.",
        pills: ["sp-catalyst", "sp-optimas", "sp-elan"]
      };
    }
    if (d.etiology === "icad") {
      return {
        kind: "dapt", tone: "pos",
        title: "90-Day DAPT (Aspirin + Clopidogrel) + Intensive Medical Therapy (SAMMPRIS)",
        detail: "For symptomatic severe (70–99%) intracranial atherosclerosis (ICAD): load Clopidogrel 300 mg then 75 mg daily + Aspirin 81–325 mg daily for 90 DAYS (not 21 days!), alongside SBP <140 mmHg and high-intensity statin. SAMMPRIS enrolled TIA or non-severe stroke: for a large infarct, agree the timing with Stroke Senior first. Step down to SAPT after day 90. Avoid upfront intracranial stenting.",
        pills: ["sp-sammpris", "sp-inspires"]
      };
    }
    if (!d.severity) return ask("Next: Deficit Severity", "Use the current NIHSS, and ABCD² for TIA.");
    if (d.severity === "modsev") {
      return {
        kind: "sapt", tone: "neu",
        title: "Single Antiplatelet Therapy (SAPT) — Avoid Routine DAPT",
        detail: "Moderate-to-severe strokes (NIHSS >5 without 70–99% ICAD) carry higher hemorrhagic transformation risk and were excluded from CHANCE/POINT/THALES. Start SAPT (Aspirin 160–325 mg load then 81–100 mg daily, OR Clopidogrel 75 mg daily).",
        pills: ["sp-chance-point", "oceanic-stroke"]
      };
    }
    if (!d.onset) return ask("Next: Time Since Symptom Onset", "The regimen and its evidence depend on whether the patient is within 24h or 72h.");
    if (d.onset === "gt72") {
      return {
        kind: "sapt", tone: "neu",
        title: "Presented >72 Hours After Onset -> Start SAPT (Unless Severe 70–99% ICAD)",
        detail: "Short-term DAPT benefit is heavily front-loaded in the first 24–72 hours (CHANCE/POINT <24h; INSPIRES ≤72h). Past 72h for non-ICAD minor stroke/TIA, treat with SAPT + risk-factor optimization (statin, BP, lifestyle).",
        pills: ["sp-inspires", "sp-chance-point"]
      };
    }
    if (!d.cyp) return ask("Next: CYP2C19 Status or Clopidogrel Failure", "Choose \"No / Unknown\" if the genotype has not been tested and the patient was not taking clopidogrel.");
    if (d.onset === "24to72" && d.cyp === "yes") {
      return {
        kind: "discuss", tone: "neu",
        title: "24–72h + CYP2C19 LOF or Clopidogrel Failure: Discuss With Stroke Senior",
        detail: "No ticagrelor regimen has direct trial support in this window: CHANCE-2 and THALES enrolled within 24h. INSPIRES (≤72h) used clopidogrel, which may work less well in loss-of-function carriers. Agree the choice with Stroke Senior.",
        pills: ["sp-inspires", "sp-thales"]
      };
    }
    if (d.cyp === "yes") {
      return {
        kind: "dapt", tone: "pos",
        title: "21-Day DAPT with Ticagrelor + Aspirin (CHANCE-2) — or 30-Day DAPT (THALES)",
        detail: "Within 24h of onset, for known CYP2C19 loss-of-function or recurrent stroke on clopidogrel: load Ticagrelor 180 mg then 90 mg BID + Aspirin 75–100 mg daily for 21 DAYS per CHANCE-2 (NIHSS ≤3 or TIA ABCD² ≥4; stop Aspirin at Day 21 and continue Ticagrelor monotherapy through Day 90). For broader non-genotyped NIHSS ≤5 or high-risk TIA (ABCD² ≥6 or ≥50% stenosis, <24h), THALES used 30 days of DAPT before stepping down to SAPT. Watch for dyspnea & bleeding.",
        pills: ["sp-thales", "sp-chance-point"]
      };
    }
    if (d.onset === "24to72") {
      return {
        kind: "dapt", tone: "pos",
        title: "21-Day DAPT Within 72h Window (INSPIRES Criteria — Presumed Atherosclerotic)",
        detail: "Load Clopidogrel 300 mg then 75 mg daily + Aspirin 75–100 mg daily for 21 days (then continue SAPT). INSPIRES (NEJM 2023) showed benefit out to 72 hours specifically for mild atherosclerotic AIS (NIHSS ≤5) or high-risk TIA (ABCD² ≥4), with more moderate-to-severe bleeding (0.9% vs 0.4%).",
        pills: ["sp-inspires", "sp-chance-point"]
      };
    }
    return {
      kind: "dapt", tone: "pos",
      title: "21-Day DAPT: Aspirin + Clopidogrel (CHANCE & POINT — Class I)",
      detail: "Load Clopidogrel 300–600 mg then 75 mg daily + Aspirin 160–325 mg load then 75–100 mg daily for EXACTLY 21 DAYS, then step down to SAPT (Clopidogrel or Aspirin alone). Document the exact stop date on the discharge summary!",
      pills: ["sp-chance-point", "sp-thales", "sp-inspires"]
    };
  }

  root.STROKE_LOGIC = { evaluateJmoTriage, evaluateMatcher, evaluateTnkDose, evaluateDapt, evaluateAfib, evaluateCarotid, evaluateBp, LYTIC_EXCLUSIONS };
})(typeof window !== "undefined" ? window : globalThis);
