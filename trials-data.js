// Verified 2023-2026 Hyperacute Stroke Clinical Trials, Night-Float Cases, Flashcards & Paradigm Shifts
window.STROKE_DATA = {
  lastUpdated: "2026 Edition (Includes ISC & ESOC 2025–2026 Updates)",

  jmoEssentials: {
    abcChecklist: [
      { id: "a", letter: "A", title: "Airway", detail: "Assess consciousness & gag/swallow. Keep NPO! Intubate only if GCS ≤ 8, vomiting/aspiration, or inability to protect airway—do not delay CT unnecessarily." },
      { id: "b", letter: "B", title: "Breathing", detail: "Check SpO₂ & respiratory rate. Give O₂ ONLY if SpO₂ < 94% (routine supplemental oxygen in normoxic patients does not help)." },
      { id: "c", letter: "C", title: "Circulation + STAT Glucose", detail: "2 large-bore IVs (18G–20G), telemetry/ECG, BP both arms. CHECK CAPILLARY BLOOD GLUCOSE IMMEDIATELY (#1 reversible stroke mimic!). Draw CBC, coags/INR, Cr, troponin—do NOT delay CT or lytics waiting for routine labs unless anticoagulant/bleeding risk." },
      { id: "d", letter: "D", title: "Disability: Exact LKW, NIHSS & Meds", detail: "Pin down Last Known Well (wake-up = time went to sleep normal!). Perform focused NIHSS (is it disabling?). Ask specifically about DOACs in last 48h, warfarin, recent surgery, trauma, or GI bleed." },
      { id: "e", letter: "E", title: "Emergency CT + CTA (Door-to-CT < 20 min)", detail: "Wheel straight to Non-Contrast CT (rules out hemorrhage!) followed immediately by CTA Head & Neck to spot a Large Vessel Occlusion (do NOT wait for creatinine before CTA!). Add CT Perfusion if LKW > 4.5h or wake-up." }
    ],
    bpRules: [
      { scenario: "Pre-CT / Ambulance", target: "DO NOT drop BP aggressively", note: "Treat only if > 220/120 mmHg or acute aortic/cardiac emergency—dropping BP before CT harms ischemic stroke." },
      { scenario: "Ischemic — Getting IV Lytics", target: "< 185 / 110 mmHg", note: "Must be < 185/110 BEFORE bolus (IV labetalol or nicardipine), then maintain < 180/105 for 24h." },
      { scenario: "Ischemic — Thrombectomy (EVT) Planned / Done", target: "≤ 185 / 110 before • ≤ 180 / 105 after", note: "Keep ≤ 185/110 before EVT, then ≤ 180/105 during and for 24h after. Avoid driving SBP below 140 after successful reperfusion (AHA/ASA 2026)." },
      { scenario: "Ischemic — No Lytics & No EVT", target: "Permissive up to 220 / 120", note: "Allows collateral arteries to perfuse threatened brain tissue." },
      { scenario: "Hemorrhage (ICH) on CT", target: "SBP 130 – 140 mmHg (< 1 hr)", note: "Lower smoothly within 1 hour (avoid plunging < 130) + fix fever ≤ 37.5°C, glucose, & reverse anticoagulants!" }
    ],
    indications: [
      {
        badge: "IV Thrombolysis",
        tone: "pos",
        title: "IV Tenecteplase (0.25 mg/kg IV bolus, max 25 mg) or Alteplase",
        who: "Disabling acute ischemic stroke + NO bleed on CT + LKW < 4.5 hours (or 4.5–24h with salvageable tissue on CT perfusion/MRI when EVT isn't immediately planned or non-LVO).",
        avoid: "Do NOT give if: ICH on CT, active internal bleed < 21d, stroke/head trauma < 3m, recent brain/spine surgery, BP > 185/110 despite IV meds, platelets < 100k, INR > 1.7, or DOAC taken < 48h (unless cleared by protocol/reversal).",
        jmoTip: "Truly NON-disabling minor stroke (NIHSS 0–5)? Skip lytics -> load Dual Antiplatelet Therapy (DAPT) and watch closely. If CTA shows a large vessel occlusion, call Stroke Senior & Neuro-IR first!"
      },
      {
        badge: "Thrombectomy (EVT)",
        tone: "info",
        title: "Mechanical Clot Retrieval (Endovascular Thrombectomy)",
        who: "Disabling ischemic stroke + Proximal Large Vessel Occlusion (ICA, M1 or Basilar artery) on CTA within 24 hours. Dominant proximal M2: call Neuro-IR; EVT is reasonable within 6 hours in selected patients (AHA/ASA 2026, Class 2a).",
        avoid: "Routine EVT is NOT recommended for non-dominant or co-dominant M2, or for distal branches (M3, ACA, PCA)—treat those with IV lytics/medical therapy.",
        jmoTip: "Call Stroke/Neuro-IR even if IV TNK was already given (give BOTH!) and even if the infarct core looks large on CT."
      },
      {
        badge: "Brain Bleed (ICH)",
        tone: "neg",
        title: "Acute Intracerebral Hemorrhage — 1-Hour Bundle & Surgery",
        who: "Any acute blood on Non-Contrast CT.",
        avoid: "Never give antiplatelets or lytics! Never drop SBP abruptly below 130 mmHg.",
        jmoTip: "1-Hour Bundle: SBP 130–140, temp ≤ 37.5°C, normal glucose (6–10 mmol/L / 110–180 mg/dL), reverse Warfarin/DOAC STAT. Call Neurosurgery early for superficial LOBAR bleeds (30–80 mL) or any cerebellar bleed: urgent surgery is preferred if it is ≥ 15 mL, the patient is deteriorating, or there is brainstem compression or hydrocephalus (AHA/ASA 2026)."
      },
      {
        badge: "Ward Basics",
        tone: "neu",
        title: "If Not Eligible for Lytics/EVT — Essential Stroke Unit Care",
        who: "All acute ischemic strokes excluded from reperfusion (or 24h post-lytics after repeat CT shows no bleed).",
        avoid: "No oral meds/water until formal bedside swallow screen passes (aspiration risk!). No routine heparin drips.",
        jmoTip: "Give Aspirin (or DAPT: Aspirin + Clopidogrel for minor NIHSS ≤ 3–5 / high-risk TIA), IPC boots for DVT prophylaxis, high-intensity statin, and Q1–2h neuro checks."
      }
    ],
    sbarScript: [
      "1. Patient & Exact LKW: \"68M, previously independent, Last Known Well 14:10 (90 min ago).\"",
      "2. Deficit & NIHSS: \"Sudden right hemiplegia + aphasia, NIHSS 15 (disabling).\"",
      "3. Key Safety Checks: \"Capillary glucose 6.4 mmol/L (115 mg/dL), BP 168/88, NOT on warfarin or DOACs, no recent surgery/bleeds.\"",
      "4. Imaging Status: \"In CT scanner now / NCCT shows no hemorrhage; CTA head & neck running.\"",
      "5. Ask: \"Please advise on IV Tenecteplase bolus and Neuro-IR activation.\""
    ]
  },

  categories: [
    { id: "all", label: "All Trials (26)" },
    { id: "tnk-ivt", label: "TNK & Extended IVT" },
    { id: "ia-lytics", label: "Post-EVT IA Lytics" },
    { id: "large-core", label: "Large-Core EVT" },
    { id: "late-evt", label: "EVT Beyond 24h" },
    { id: "mevo", label: "MeVO / Distal EVT" },
    { id: "ich-bp", label: "Hyperacute ICH & BP" },
    { id: "prevention", label: "Early <72h Prevention" }
  ],

  presets: [
    {
      id: "early-vs-late-bridge",
      label: "Early vs. Late Bridging TNK: BRIDGE-TNK vs. TNK-PLUS vs. ATTENTION LATE",
      trialIds: ["bridge-tnk", "tnk-plus", "attention-late"],
      takeaway: "Timing matters for bridging! Within <4.5h, IV TNK before EVT significantly improved 90d independence (BRIDGE-TNK: 52.9% vs 44.1%). In the late 4.5–24h window with direct EVT access, routine pre-EVT IV TNK was neutral in both anterior MCA (TNK-PLUS: 44.2% vs 43.2%) and basilar occlusion (ATTENTION LATE: 30.3% vs 30.5%)."
    },
    {
      id: "late-tnk",
      label: "Late-Window TNK: Why EVT Access Changes Everything",
      trialIds: ["timeless", "trace-3", "option"],
      takeaway: "In 4.5–24h stroke with perfusion mismatch, IV TNK looks neutral when rapid EVT immediately opens the artery anyway (TIMELESS), but significantly improves 90-day mRS 0–1 when EVT isn't available (TRACE-III) or when the clot is a non-LVO/MeVO with salvageable tissue (OPTION)."
    },
    {
      id: "large-core-trio",
      label: "Large-Core EVT: NCCT Alone & Ultra-Low ASPECTS",
      trialIds: ["select2", "tension", "laste"],
      takeaway: "SELECT2 showed benefit from large-core EVT (<24h); TENSION showed benefit using NCCT ASPECTS 3–5 (<12h) without perfusion imaging; LASTE pushed the boundary to unrestricted ASPECTS 0–5 (<6.5h, 56% ASPECTS 0–2) and still cut mortality from 56% to 36%."
    },
    {
      id: "mevo-wall",
      label: "The MeVO Reality Check (3 Trials)",
      trialIds: ["escape-mevo", "distal", "discount"],
      takeaway: "Unlike proximal LVO, routine mechanical thrombectomy for medium/distal vessel occlusions failed across all 3 RCTs—increasing sICH and even 90-day mortality (ESCAPE-MeVO) without improving functional independence. IV thrombolysis remains first-line."
    },
    {
      id: "macro-micro",
      label: "Intra-Arterial Lytic After EVT: Mixed Evidence",
      trialIds: ["angel-tnk", "choice-2", "post-tnk"],
      takeaway: "ANGEL-TNK and CHOICE-2 raised 90-day mRS 0–1 by 14–15%, but POST-TNK and POST-UK were neutral, and CHOICE-2 found higher mortality with IA alteplase (12.1% vs 6.4%, p = 0.03). This is an operator and protocol decision, not routine care."
    },
    {
      id: "ich-revolution",
      label: "Modern Hyperacute ICH: Surgery, Bundles & Ambulance BP",
      trialIds: ["enrich", "interact3", "interact4"],
      takeaway: "Hyperacute ICH is treatable: a <1h care bundle improved outcomes (INTERACT3), <24h minimally invasive evacuation improves functional survival in lobar bleeds (ENRICH), and ambulance BP lowering helps ICH (OR 0.75) while harming AIS (OR 1.30) (INTERACT4)."
    }
  ],

  trials: [
    {
      id: "bridge-tnk",
      refs: [{ label: "Paper", doi: "10.1056/NEJMoa2503867" }],
      name: "BRIDGE-TNK",
      year: 2025,
      journal: "NEJM 2025",
      category: "tnk-ivt",
      verdict: "positive",
      verdictLabel: "Positive • Supports Bridging",
      n: 550,
      window: "< 4.5 hours",
      headline: "IV Tenecteplase + EVT beats Direct EVT alone in early-window anterior LVO.",
      pico: {
        p: "Anterior circulation LVO (ICA, M1, M2) presenting within 4.5h directly to EVT-capable centers.",
        i: "IV Tenecteplase (0.25 mg/kg bolus) followed immediately by EVT.",
        c: "Direct Endovascular Thrombectomy alone (skipping IV thrombolysis).",
        o: "90-day functional independence (mRS 0–2)."
      },
      metrics: {
        primaryLabel: "90d mRS 0–2 (Functional Independence)",
        intVal: 52.9,
        ctrlVal: 44.1,
        effectStat: "RR 1.20 (95% CI 1.01–1.43), p = 0.04",
        sichInt: 8.5,
        sichCtrl: 6.7,
        mortInt: 22.3,
        mortCtrl: 19.9,
        higherIsBetter: true
      },
      pearl: "Single-bolus TNK achieved pre-EVT recanalization in 6.1% vs 1.1% without delaying groin puncture or significantly raising sICH—ending doubts about skipping IV TNK at mothership centers.",
      pitfall: "Conducted in Chinese comprehensive centers; reinforces rather than replaces prior alteplase bridging meta-analyses (IRIS) showing don't skip IV lytics in eligible <4.5h patients.",
      socraticPrompt: "Why might single-bolus TNK perform better as a 'bridging' agent in mothership workflow than 1-hour infusion alteplase?"
    },
    {
      id: "trace-3",
      refs: [{ label: "Paper", doi: "10.1056/NEJMoa2402980" }],
      name: "TRACE-III",
      year: 2024,
      journal: "NEJM 2024",
      category: "tnk-ivt",
      verdict: "positive",
      verdictLabel: "Positive • Late IVT w/o EVT",
      n: 516,
      window: "4.5 – 24 hours",
      headline: "Extended-window IV TNK improves 90-day disability-free survival in LVO when EVT is unavailable.",
      pico: {
        p: "Anterior LVO (ICA, M1, M2) at 4.5–24h (including wake-up) with salvageable penumbra on CTP/PWI who did NOT have access to EVT.",
        i: "IV Tenecteplase 0.25 mg/kg (max 25 mg).",
        c: "Standard antiplatelet medical therapy.",
        o: "90-day excellent outcome (mRS 0–1)."
      },
      metrics: {
        primaryLabel: "90d mRS 0–1 (No Significant Disability)",
        intVal: 33.0,
        ctrlVal: 24.2,
        effectStat: "RR 1.37 (95% CI 1.04–1.81), p = 0.03",
        sichInt: 3.0,
        sichCtrl: 0.8,
        mortInt: 13.3,
        mortCtrl: 13.1,
        higherIsBetter: true
      },
      pearl: "Contrast directly with TIMELESS! When mechanical thrombectomy is NOT washing out the clot 20 minutes later, late-window IV TNK's true biological efficacy shines (NNT ≈ 11 for mRS 0–1).",
      pitfall: "Requires automated perfusion mismatch (core <70 mL, mismatch ratio ≥1.8, mismatch volume ≥15 mL). Does NOT justify skipping transfer if timely EVT IS accessible.",
      socraticPrompt: "If your rural spoke hospital gets grounded by a blizzard with an M1 wake-up stroke and favorable CTP, what trial justifies giving IV TNK at hour 11?"
    },
    {
      id: "timeless",
      refs: [{ label: "Paper", doi: "10.1056/NEJMoa2310392" }],
      name: "TIMELESS",
      year: 2024,
      journal: "NEJM 2024",
      category: "tnk-ivt",
      verdict: "neutral",
      verdictLabel: "Neutral • Reassuring Safety",
      n: 458,
      window: "4.5 – 24 hours",
      headline: "Late-window IV TNK before planned EVT was safe, though neutral on overall 90-day mRS shift.",
      pico: {
        p: "ICA, M1, or M2 occlusion at 4.5–24h with CTP/MRI penumbral tissue, mostly at EVT-capable centers (~77% underwent rapid EVT).",
        i: "IV Tenecteplase 0.25 mg/kg prior to planned EVT.",
        c: "Placebo prior to planned EVT.",
        o: "Ordinal shift in 90-day mRS."
      },
      metrics: {
        primaryLabel: "90d mRS 0–2 (Functional Independence)",
        intVal: 46.0,
        ctrlVal: 42.4,
        effectStat: "acOR 1.13 (95% CI 0.82–1.57), p = 0.45",
        sichInt: 3.2,
        sichCtrl: 2.3,
        mortInt: 19.7,
        mortCtrl: 18.2,
        higherIsBetter: true
      },
      pearl: "Median TNK-to-arterial-puncture time was just ~15 minutes! TNK didn't have time to work before the stent retriever pulled the clot—yet crucially, late TNK did NOT increase sICH (3.2% vs 2.3%), and M1 subgroup showed promising recanalization.",
      pitfall: "Don't misread TIMELESS as 'TNK doesn't work after 4.5h'—pair it with TRACE-III and OPTION to understand how fast EVT masks IV lytic effect.",
      socraticPrompt: "Why did a 15-minute drug-to-puncture interval make it nearly impossible for TIMELESS to show a large difference in the primary endpoint?"
    },
    {
      id: "tnk-plus",
      refs: [{ label: "Paper", doi: "10.1001/jama.2026.4292" }],
      name: "TNK-PLUS",
      year: 2026,
      journal: "JAMA 2026",
      category: "tnk-ivt",
      verdict: "neutral",
      verdictLabel: "Neutral • Skip Late Bridging w/ Fast EVT",
      n: 391,
      window: "4.5 – 24 hours",
      headline: "In late-window (4.5–24h) proximal MCA occlusion with direct EVT access, pre-EVT IV TNK did not improve 90d independence and numerically raised sICH.",
      pico: {
        p: "Proximal MCA (M1 or proximal M2) occlusion at 4.5–24h with salvageable penumbra presenting directly to EVT centers (40 sites).",
        i: "IV Tenecteplase 0.25 mg/kg prior to EVT.",
        c: "Direct EVT alone.",
        o: "90-day functional independence (mRS 0–2)."
      },
      metrics: {
        primaryLabel: "90d mRS 0–2 (Functional Independence)",
        intVal: 44.2,
        ctrlVal: 43.2,
        effectStat: "aRR 1.01 (p = 0.89) • sICH 5.1% vs 2.6%",
        sichInt: 5.1,
        sichCtrl: 2.6,
        mortInt: 12.7,
        mortCtrl: 14.2,
        higherIsBetter: true
      },
      pearl: "Confirms TIMELESS: while IV TNK bridging wins in <4.5h (BRIDGE-TNK), routine 4.5–24h IV TNK right before immediate EVT adds bleeding hazard without functional gain—save late IV TNK for non-EVT spokes (TRACE-III) or non-LVO penumbra (OPTION).",
      pitfall: "Do not confuse mothership direct-EVT patients with rural spoke transfers facing multi-hour transport delays.",
      socraticPrompt: "Compare BRIDGE-TNK (<4.5h) vs. TNK-PLUS (4.5–24h): why does bridging IV TNK win in the early window but go neutral in the late window?"
    },
    {
      id: "attention-late",
      refs: [{ label: "Paper", doi: "10.1001/jama.2026.15496" }],
      name: "ATTENTION LATE",
      year: 2026,
      journal: "JAMA 2026",
      category: "tnk-ivt",
      verdict: "neutral",
      verdictLabel: "Neutral • Late Basilar Bridging",
      n: 330,
      window: "4.5 – 24 hours (Basilar)",
      headline: "Pre-EVT IV Tenecteplase in 4.5–24h moderate-to-severe basilar artery occlusion (NIHSS ≥10) did not improve 90-day mRS 0–2 over EVT alone.",
      pico: {
        p: "Moderate-to-severe acute basilar artery occlusion (NIHSS ≥10) presenting 4.5–24h from symptom onset.",
        i: "IV Tenecteplase 0.25 mg/kg (max 25 mg) followed by EVT.",
        c: "EVT alone.",
        o: "90-day functional independence (mRS 0–2)."
      },
      metrics: {
        primaryLabel: "90d mRS 0–2 (Functional Independence)",
        intVal: 30.3,
        ctrlVal: 30.5,
        effectStat: "aRR 0.92 (95% CI 0.67–1.25) • Mortality 40% vs 43%",
        sichInt: 5.0,
        sichCtrl: 4.0,
        mortInt: 40.0,
        mortCtrl: 43.0,
        higherIsBetter: true
      },
      pearl: "Extends the TNK-PLUS / TIMELESS lesson to posterior circulation: in 4.5–24h basilar occlusion headed straight to thrombectomy, prioritize rapid mechanical recanalization rather than routine late bridging TNK.",
      pitfall: "Mortality in severe basilar occlusion remains ~40%—never delay EVT transfer or airway protection.",
      socraticPrompt: "A patient with basilar occlusion arrives at 9 hours (NIHSS 18) directly at your EVT center. Does ATTENTION LATE support delaying groin puncture to push IV TNK?"
    },
    {
      id: "trace-5",
      refs: [{ label: "Paper", doi: "10.1016/S0140-6736(25)02633-9" }],
      name: "TRACE-5",
      year: 2026,
      journal: "Lancet 2026",
      category: "tnk-ivt",
      verdict: "positive",
      verdictLabel: "Positive • Basilar TNK < 24h",
      n: 452,
      window: "< 24 hours (Basilar)",
      headline: "IV Tenecteplase within 24h improved 90-day outcome in basilar artery occlusion compared with standard medical treatment.",
      pico: {
        p: "Basilar artery occlusion within 24h, eligible for IV thrombolysis, pre-stroke mRS ≤3 (66 centres in China).",
        i: "IV Tenecteplase 0.25 mg/kg (max 25 mg), with or without EVT.",
        c: "Standard medical treatment (35% received alteplase), with or without EVT.",
        o: "90-day mRS 0–1 or return to baseline mRS."
      },
      metrics: {
        primaryLabel: "90d mRS 0–1 or Return to Baseline",
        intVal: 38.0,
        ctrlVal: 29.0,
        effectStat: "aRR 1.50 (95% CI 1.09–2.08), p = 0.014",
        sichInt: 2.0,
        sichCtrl: 3.0,
        mortInt: 29.0,
        mortCtrl: 31.0,
        higherIsBetter: true
      },
      pearl: "Read with ATTENTION LATE: TNK added nothing before planned EVT at 4.5–24h, but it helped in TRACE-5, where only about half of patients had EVT.",
      pitfall: "Open-label, Chinese centres, and patients had to be eligible for thrombolysis. It does not justify delaying transfer or EVT.",
      socraticPrompt: "A spoke hospital has a basilar occlusion at 9 hours and EVT is 3 hours away. How do TRACE-5 and ATTENTION LATE each apply?"
    },
    {
      id: "option",
      refs: [{ label: "Paper", doi: "10.1001/jama.2026.0210" }],
      name: "OPTION",
      year: 2026,
      journal: "JAMA 2026",
      category: "tnk-ivt",
      verdict: "positive",
      verdictLabel: "Positive • Non-LVO Late IVT",
      n: 566,
      window: "4.5 – 24 hours",
      headline: "IV Tenecteplase improves 90-day excellent recovery in late-window non-LVO stroke with CTP penumbra.",
      pico: {
        p: "Acute ischemic stroke at 4.5–24h WITHOUT large-vessel occlusion (non-LVO / MeVO) demonstrating salvageable tissue on CT perfusion.",
        i: "IV Tenecteplase 0.25 mg/kg.",
        c: "Standard non-thrombolytic medical care.",
        o: "90-day excellent functional outcome (mRS 0–1)."
      },
      metrics: {
        primaryLabel: "90d mRS 0–1 (Excellent Outcome)",
        intVal: 43.6,
        ctrlVal: 34.2,
        effectStat: "RR 1.28 (95% CI 1.04–1.57), p = 0.02",
        sichInt: 2.8,
        sichCtrl: 0.0,
        mortInt: 5.0,
        mortCtrl: 3.2,
        higherIsBetter: true
      },
      pearl: "Fills a clinical gap. Since ESCAPE-MeVO & DISTAL showed routine distal EVT doesn't help MeVOs, OPTION gives us an evidence-based reperfusion therapy (IV TNK) for late-presenting MeVO/non-LVO patients with CTP mismatch.",
      pitfall: "Trade-off alert: sICH within 36h was 2.8% vs 0% (p=0.004), and mRS 0–2 (63% vs 55%) did not hit statistical significance. Confirm disabling deficit and clean CTP mismatch.",
      socraticPrompt: "How do ESCAPE-MeVO (2025) and OPTION (2026) together reshape how you treat a wake-up M3 aphasia with a clear CTP penumbra?"
    },
    {
      id: "tempo-2",
      refs: [{ label: "Paper", doi: "10.1016/S0140-6736(24)00921-8" }],
      name: "TEMPO-2",
      year: 2024,
      journal: "Lancet 2024",
      category: "tnk-ivt",
      verdict: "negative",
      verdictLabel: "Negative • Harm Signal",
      n: 886,
      window: "< 12 hours",
      headline: "IV Tenecteplase fails—and increases bleeding/death—in minor stroke (NIHSS 0–5) even with proven intracranial occlusion.",
      pico: {
        p: "Minor ischemic stroke (NIHSS 0–5, non-disabling) within 12h WITH confirmed intracranial arterial occlusion or focal perfusion lesion.",
        i: "IV Tenecteplase 0.25 mg/kg.",
        c: "Standard non-thrombolytic antiplatelet care (typically DAPT).",
        o: "Responder outcome (return to baseline mRS at 90 days)."
      },
      metrics: {
        primaryLabel: "Return to Baseline mRS at 90d",
        intVal: 72.0,
        ctrlVal: 75.0,
        effectStat: "RR 0.96 (95% CI 0.88–1.04), stopped early for futility",
        sichInt: 2.0,
        sichCtrl: 0.4,
        mortInt: 4.6,
        mortCtrl: 1.0,
        higherIsBetter: true
      },
      pearl: "Clinicians used to think: 'PRISMS/ARAMIS showed DAPT beats tPA in minor stroke, EXCEPT if CTA shows a vessel occlusion!' TEMPO-2 did not support that exception: even with a visible clot, non-disabling NIHSS 0–5 patients fared better on antiplatelets than TNK.",
      pitfall: "Applies to NON-DISABLING minor deficits. Truly disabling low-NIHSS deficits (e.g., isolated severe aphasia or hemianopia preventing livelihood) remain individualized.",
      socraticPrompt: "A resident wants to push TNK for an NIHSS 2 facial droop because CTA shows a distal M2 occlusion. Which trial stops them?"
    },
    {
      id: "angel-tnk",
      refs: [{ label: "Paper", doi: "10.1001/jama.2025.10800" }],
      name: "ANGEL-TNK",
      year: 2025,
      journal: "JAMA 2025",
      category: "ia-lytics",
      verdict: "positive",
      verdictLabel: "Positive • Needs Confirmation",
      n: 255,
      window: "4.5 – 24 hours (Post-EVT)",
      headline: "Adjunct intra-arterial TNK immediately after successful EVT boosts 90-day disability-free recovery.",
      pico: {
        p: "Anterior LVO at 4.5–24h achieving successful angiographic recanalization (eTICI 2b50–3) after mechanical thrombectomy.",
        i: "Intra-arterial Tenecteplase (0.125 mg/kg infused proximal to target territory over 15 min).",
        c: "Standard post-EVT medical care alone.",
        o: "90-day excellent functional outcome (mRS 0–1)."
      },
      metrics: {
        primaryLabel: "90d mRS 0–1 (Excellent Outcome)",
        intVal: 40.5,
        ctrlVal: 26.4,
        effectStat: "RR 1.44 (95% CI 1.06–1.95), p = 0.02",
        sichInt: 5.6,
        sichCtrl: 6.2,
        mortInt: 21.4,
        mortCtrl: 21.7,
        higherIsBetter: true
      },
      pearl: "Solves the 'angiographic illusion': TICI 3 on macro-angiography still leaves microthrombi plugging cortical capillaries ('no-reflow'). IA TNK raised mRS 0–1 without a detected rise in sICH or mortality.",
      pitfall: "None of the 7 secondary efficacy endpoints was significant, and the authors call for further trials. Two similar trials (POST-TNK, POST-UK) were neutral. Patients had NOT received prior IV thrombolysis (enrolled 4.5–24h). Do not extrapolate full-dose IA TNK on top of recent systemic IV lytics without protocol check.",
      socraticPrompt: "Why do up to half of patients with 'perfect' TICI 3 recanalization still remain disabled at 90 days, and how does ANGEL-TNK target that mechanism?"
    },
    {
      id: "choice-2",
      refs: [{ label: "Paper", doi: "10.1001/jama.2026.5164" }],
      name: "CHOICE-2",
      year: 2026,
      journal: "JAMA 2026",
      category: "ia-lytics",
      verdict: "positive",
      verdictLabel: "Primary Positive • Higher Mortality",
      n: 440,
      window: "< 24 hours (Post-EVT)",
      headline: "Intra-arterial alteplase after successful EVT raised 90-day mRS 0–1 (57.5% vs 42.5%), but 90-day mortality was also higher (12.1% vs 6.4%).",
      pico: {
        p: "LVO ischemic stroke achieving successful mechanical thrombectomy (eTICI 2b50–3) within 24h.",
        i: "EVT + adjunct intra-arterial alteplase infusion.",
        c: "EVT alone.",
        o: "90-day excellent neurological outcome (mRS 0–1) and microvascular perfusion."
      },
      metrics: {
        primaryLabel: "90d mRS 0–1 (Excellent Outcome)",
        intVal: 57.5,
        ctrlVal: 42.5,
        effectStat: "Adjusted risk difference +15.0% (95% CI 5.7–24.3), p = 0.002 • Mortality difference +5.9% (95% CI 0.5–11.3), p = 0.03",
        sichInt: 1.4,
        sichCtrl: 0.5,
        mortInt: 12.1,
        mortCtrl: 6.4,
        higherIsBetter: true
      },
      pearl: "More patients reached mRS 0–1 and fewer had residual hypoperfusion (28.6% vs 50.5%), but more patients died. Read both results together before changing practice.",
      pitfall: "The authors state that the higher mortality needs further study, and 4 of 6 secondary outcomes showed no significant difference. Only 12% of thrombectomy patients screened were randomized. Requires confirmed macro-reperfusion (eTICI ≥2b50) without intraprocedural contrast extravasation or perforation before infusing IA lytic.",
      socraticPrompt: "How would you explain a treatment that improved mRS 0–1 but was linked to higher mortality, and what would you need to see before using it routinely?"
    },
    {
      id: "post-tnk",
      refs: [{ label: "Paper", doi: "10.1001/jama.2024.23466" }],
      name: "POST-TNK",
      year: 2025,
      journal: "JAMA 2025",
      category: "ia-lytics",
      verdict: "neutral",
      verdictLabel: "Neutral • IA TNK After EVT",
      n: 540,
      window: "< 24 hours (Post-EVT)",
      headline: "Intra-arterial TNK after near-complete to complete reperfusion did not significantly increase 90-day freedom from disability.",
      pico: {
        p: "LVO ischemic stroke within 24h with near-complete to complete reperfusion after thrombectomy.",
        i: "Intra-arterial Tenecteplase 0.0625 mg/kg.",
        c: "No intra-arterial thrombolysis.",
        o: "90-day freedom from disability (mRS 0–1)."
      },
      metrics: {
        primaryLabel: "90d mRS 0–1 (Excellent Outcome)",
        intVal: 49.1,
        ctrlVal: 44.1,
        effectStat: "aRR 1.15 (95% CI 0.97–1.36), p = 0.11",
        sichInt: 6.3,
        sichCtrl: 4.4,
        mortInt: 16.0,
        mortCtrl: 19.3,
        higherIsBetter: true
      },
      pearl: "Balances ANGEL-TNK and CHOICE-2: a larger IA TNK trial with the same primary outcome was neutral.",
      pitfall: "The dose was half that used in ANGEL-TNK (0.0625 vs 0.125 mg/kg), so the trials are not identical tests of the same treatment.",
      socraticPrompt: "How might dose, reperfusion grade and time window explain why POST-TNK was neutral and ANGEL-TNK was positive?"
    },
    {
      id: "post-uk",
      refs: [{ label: "Paper", doi: "10.1001/jama.2024.23480" }],
      name: "POST-UK",
      year: 2025,
      journal: "JAMA 2025",
      category: "ia-lytics",
      verdict: "neutral",
      verdictLabel: "Neutral • IA Urokinase After EVT",
      n: 535,
      window: "< 24 hours (Post-EVT)",
      headline: "Intra-arterial urokinase after near-complete to complete reperfusion did not significantly increase 90-day survival without disability.",
      pico: {
        p: "LVO ischemic stroke with near-complete to complete reperfusion after thrombectomy.",
        i: "Single intra-arterial dose of urokinase 100,000 IU.",
        c: "No intra-arterial thrombolysis.",
        o: "90-day survival without disability (mRS 0–1)."
      },
      metrics: {
        primaryLabel: "90d mRS 0–1 (Excellent Outcome)",
        intVal: 45.1,
        ctrlVal: 40.2,
        effectStat: "aRR 1.13 (95% CI 0.94–1.36), p = 0.19",
        sichInt: 4.1,
        sichCtrl: 4.1,
        mortInt: 18.4,
        mortCtrl: 17.3,
        higherIsBetter: true
      },
      pearl: "A second neutral trial of intra-arterial lytic after successful thrombectomy, with no difference in sICH.",
      pitfall: "Urokinase differs from tenecteplase and alteplase, so this does not disprove a drug-specific effect.",
      socraticPrompt: "Four trials tested an IA lytic after EVT: two positive and two neutral. How should that change what you tell a family?"
    },
    {
      id: "select2",
      refs: [{ label: "Paper", doi: "10.1056/NEJMoa2214403" }],
      name: "SELECT2",
      year: 2023,
      journal: "NEJM 2023",
      category: "large-core",
      verdict: "positive",
      verdictLabel: "Positive • Landmark Large Core",
      n: 352,
      window: "< 24 hours",
      headline: "EVT nearly triples functional independence in large ischemic cores (ASPECTS 3–5 or core ≥50 mL).",
      pico: {
        p: "ICA or M1 occlusion <24h with large ischemic core (NCCT ASPECTS 3–5 OR CTP/MRI core ≥50 mL).",
        i: "EVT + medical care.",
        c: "Medical care alone.",
        o: "Ordinal shift in 90-day mRS."
      },
      metrics: {
        primaryLabel: "90d mRS 0–2 (Functional Independence)",
        intVal: 20.3,
        ctrlVal: 7.0,
        effectStat: "Gen OR 1.51 (95% CI 1.20–1.89), p < 0.001",
        sichInt: 0.6,
        sichCtrl: 1.1,
        mortInt: 38.4,
        mortCtrl: 41.5,
        higherIsBetter: true
      },
      pearl: "Independent ambulation (mRS 0–3) doubled from 18.7% to 37.9% (NNT ≈ 5 to walk independently!), and 1-year follow-up showed durable gains.",
      pitfall: "Expect ~20% rates of early neurological worsening from cerebral edema in large cores—counsel families realistically: the goal is often mRS 0–3 (walking/home) rather than mRS 0.",
      socraticPrompt: "Why is mRS 0–3 (independent ambulation) often a more clinically meaningful secondary discussion point with families in large-core strokes than mRS 0–1?"
    },
    {
      id: "angel-aspect",
      refs: [{ label: "Paper", doi: "10.1056/NEJMoa2213379" }],
      name: "ANGEL-ASPECT",
      year: 2023,
      journal: "NEJM 2023",
      category: "large-core",
      verdict: "positive",
      verdictLabel: "Positive • Large Core <24h",
      n: 456,
      window: "< 24 hours",
      headline: "EVT improves 90-day disability across ASPECTS 3–5 (and ASPECTS 0–2 w/ core 70–100 mL).",
      pico: {
        p: "Anterior LVO <24h with NCCT ASPECTS 3–5 or core volume 70–100 mL.",
        i: "EVT + medical management.",
        c: "Medical management alone.",
        o: "Ordinal shift in 90-day mRS."
      },
      metrics: {
        primaryLabel: "90d mRS 0–2 (Functional Independence)",
        intVal: 30.0,
        ctrlVal: 11.6,
        effectStat: "Gen OR 1.37 (95% CI 1.11–1.69), p = 0.004",
        sichInt: 6.1,
        sichCtrl: 2.7,
        mortInt: 21.7,
        mortCtrl: 20.0,
        higherIsBetter: true
      },
      pearl: "Stopped early for efficacy alongside SELECT2—cementing Class I Level A guideline status for large-core thrombectomy worldwide.",
      pitfall: "Higher symptomatic (6.1% vs 2.7%) and any ICH (49.1% vs 17.3%) plus more decompressive hemicraniectomies—post-EVT BP ≤180/105 (without driving SBP below 140) and neuro-ICU edema watch are mandatory.",
      socraticPrompt: "After a successful TICI 3 thrombectomy in an ASPECTS 3 patient, why do you avoid permissive hypertension up to 180–220 mmHg?"
    },
    {
      id: "tension",
      refs: [{ label: "Paper", doi: "10.1016/S0140-6736(23)02032-9" }],
      name: "TENSION",
      year: 2023,
      journal: "Lancet 2023",
      category: "large-core",
      verdict: "positive",
      verdictLabel: "Positive • No CTP Needed!",
      n: 253,
      window: "< 12 hours",
      headline: "Simple NCCT/MRI ASPECTS 3–5 alone (no perfusion imaging!) selects large-core patients who gain independence AND survival from EVT.",
      pico: {
        p: "Anterior LVO within 12h with established large infarct (ASPECTS 3–5 on routine NCCT [82%] or DWI) without mandatory CTP.",
        i: "EVT + best medical treatment.",
        c: "Best medical treatment alone.",
        o: "Ordinal shift in 90-day mRS."
      },
      metrics: {
        primaryLabel: "90d mRS 0–2 (Functional Independence)",
        intVal: 17.0,
        ctrlVal: 2.0,
        effectStat: "acOR 2.58 (95% CI 1.60–4.15), p = 0.0001",
        sichInt: 6.0,
        sichCtrl: 5.0,
        mortInt: 40.0,
        mortCtrl: 51.0,
        higherIsBetter: true
      },
      pearl: "Practical point: you do NOT need CT perfusion software to justify thrombectomy for an ASPECTS 3–5 M1 occlusion within 12 hours—and EVT 90-day mortality was 11 percentage points lower.",
      pitfall: "Applies up to 12 hours; between 12 and 24 hours, many centers still check mismatch/clinical-core discrepancy.",
      socraticPrompt: "A community hospital sends an M1 occlusion at 7 hours with NCCT + CTA only (ASPECTS 4); CTP scanner is broken. Do you repeat CTP at your hub before angio?"
    },
    {
      id: "laste",
      refs: [{ label: "Paper", doi: "10.1056/NEJMoa2314063" }],
      name: "LASTE",
      year: 2024,
      journal: "NEJM 2024",
      category: "large-core",
      verdict: "positive",
      verdictLabel: "Positive • Even ASPECTS 0–2!",
      n: 333,
      window: "< 6.5 hours",
      headline: "Unrestricted core EVT (ASPECTS 0–5, 56% ASPECTS 0–2!) lowered 90-day mortality (36.1% vs 55.5%) and improved recovery.",
      pico: {
        p: "Proximal ICA or M1 occlusion <6.5h with unrestricted large infarct (ASPECTS 0–5; >80% selected by acute MRI; 55.9% had ASPECTS 0–2).",
        i: "EVT + medical care.",
        c: "Medical care alone.",
        o: "Ordinal shift in 90-day mRS."
      },
      metrics: {
        primaryLabel: "90d mRS 0–3 (Independent Ambulation)",
        intVal: 33.5,
        ctrlVal: 12.2,
        effectStat: "Gen OR 1.63 (95% CI 1.29–2.06), p < 0.001 • Mortality 36.1% vs 55.5%",
        sichInt: 9.6,
        sichCtrl: 5.7,
        mortInt: 36.1,
        mortCtrl: 55.5,
        higherIsBetter: true
      },
      pearl: "Challenged the 'ASPECTS 0–2 ceiling': in the early <6.5h window (where DWI/CT changes often reflect reversible cytotoxic edema or patchy islands), there was about 1 fewer death per 5 patients treated.",
      pitfall: "Enrolled within 6.5h (or negative FLAIR wake-up) and excluded >80yo with ASPECTS 0–3 initially; don't extrapolate ASPECTS 0–1 to a frail 22-hour-old well-demarcated hypodense infarct.",
      socraticPrompt: "Why can an MRI DWI ASPECTS of 1 at 3 hours after onset behave completely differently biologically than an NCCT ASPECTS of 1 at 20 hours?"
    },
    {
      id: "tesla",
      refs: [{ label: "90 days", doi: "10.1001/jama.2024.13933" }, { label: "1 year", doi: "10.1001/jama.2026.12814" }],
      name: "TESLA",
      year: 2024,
      journal: "JAMA 2024 (1y: 2025)",
      category: "large-core",
      verdict: "neutral",
      verdictLabel: "Narrow Miss 90d • Positive at 1 Yr",
      n: 300,
      window: "< 24 hours",
      headline: "NCCT-selected ASPECTS 2–5 narrowly missed strict 90d Bayesian cutoff, then reported a benefit at 1 year.",
      pico: {
        p: "Anterior LVO <24h with NCCT ASPECTS 2–5 (purely non-contrast CT selection across US centers).",
        i: "EVT + medical management.",
        c: "Medical management alone.",
        o: "90-day utility-weighted mRS (Bayesian posterior probability >0.975)."
      },
      metrics: {
        primaryLabel: "90d mRS 0–3 (Independent Ambulation)",
        intVal: 29.8,
        ctrlVal: 19.9,
        effectStat: "90d Bayesian prob 0.957 (cutoff 0.975); 1-year follow-up statistically positive",
        sichInt: 4.0,
        sichCtrl: 1.3,
        mortInt: 35.3,
        mortCtrl: 33.3,
        higherIsBetter: true
      },
      pearl: "Crucial methodological lesson: large-core brains recover slowly! Measuring final outcome solely at 90 days underestimates EVT benefit, which continued diverging strongly through 12 months.",
      pitfall: "Late-window (6–24h) NCCT ASPECTS 2–3 with frank dark hypodensity contributed to attenuated early gains compared to LASTE's <6.5h cohort.",
      socraticPrompt: "What did TESLA's 90-day vs 1-year results teach trialists about when to measure primary endpoints in severe brain injury?"
    },
    {
      id: "late-mt",
      refs: [{ label: "Paper", doi: "10.1056/NEJMoa2609362" }],
      name: "LATE-MT",
      year: 2026,
      journal: "NEJM 2026",
      category: "late-evt",
      verdict: "positive",
      verdictLabel: "Positive Function • More sICH & Deaths",
      n: 336,
      window: "24 – 72 hours",
      headline: "EVT at 24–72h improved 90-day function in anterior LVO with salvageable tissue, but sICH and deaths were higher.",
      pico: {
        p: "Anterior circulation LVO at 24–72h with imaging-identified salvageable tissue (comprehensive stroke centers in China).",
        i: "Endovascular therapy + standard medical care.",
        c: "Standard medical care alone.",
        o: "90-day mRS distribution."
      },
      metrics: {
        primaryLabel: "90d mRS Shift (No Single % Reported)",
        intVal: null,
        ctrlVal: null,
        effectStat: "Common OR for better outcome 1.74 (95% CI 1.19–2.55), favours EVT",
        sichInt: 4.8,
        sichCtrl: 0.0,
        mortInt: 6.0,
        mortCtrl: 1.8,
        higherIsBetter: true
      },
      pearl: "The 24h mark is no longer an automatic stop. Selected patients with an anterior LVO and salvageable tissue deserve a Neuro-IR discussion.",
      pitfall: "One trial in one country, selected by imaging. Discuss the trade-off openly: better function overall, but sICH 4.8% vs 0% and deaths 6.0% vs 1.8%.",
      socraticPrompt: "A patient with an M1 occlusion and good collaterals arrives at 40 hours. What imaging do you need, and how do you explain the risks?"
    },
    {
      id: "escape-mevo",
      refs: [{ label: "Paper", doi: "10.1056/NEJMoa2411668" }],
      name: "ESCAPE-MeVO",
      year: 2025,
      journal: "NEJM 2025 (ISC 2025)",
      category: "mevo",
      verdict: "negative",
      verdictLabel: "Negative • Higher Mortality",
      n: 530,
      window: "< 12 hours",
      headline: "Routine EVT for medium-vessel occlusions (M2/M3, A2/A3, P2/P3) did NOT improve mRS 0–1 and increased 90-day mortality.",
      pico: {
        p: "Acute ischemic stroke <12h from primary medium-vessel occlusion (distal/non-dominant M2, M3, A2/A3, P2/P3) with favorable baseline imaging.",
        i: "EVT + usual care (including IV thrombolysis if eligible).",
        c: "Usual medical care alone (~60% received IVT).",
        o: "90-day excellent outcome (mRS 0–1)."
      },
      metrics: {
        primaryLabel: "90d mRS 0–1 (Excellent Outcome)",
        intVal: 41.6,
        ctrlVal: 43.1,
        effectStat: "aRR 0.95 (95% CI 0.79–1.15), p = 0.61 • Mortality HR 1.82",
        sichInt: 5.4,
        sichCtrl: 2.2,
        mortInt: 13.3,
        mortCtrl: 8.4,
        higherIsBetter: true
      },
      pearl: "Landmark wake-up call: extrapolating proximal LVO habits into tortuous, thin-walled 1.5 mm cortical branches caused perforations/SAH/sICH and pneumonia/procedural delays that wiped out recanalization gains.",
      pitfall: "Do NOT confuse dominant proximal M2 occlusions (which behave like M1s and were largely treated outside MeVO equipoise) with distal/non-dominant M2 and M3 branches!",
      socraticPrompt: "An interventionalist says 'I see an M3 branch clot on CTA—let's grab it!' How do you cite ESCAPE-MeVO's efficacy AND safety numbers?"
    },
    {
      id: "distal",
      refs: [{ label: "Paper", doi: "10.1056/NEJMoa2408954" }],
      name: "DISTAL",
      year: 2025,
      journal: "NEJM 2025 (ISC 2025)",
      category: "mevo",
      verdict: "neutral",
      verdictLabel: "Neutral • No EVT Benefit",
      n: 543,
      window: "< 24 hours",
      headline: "Pragmatic international RCT confirms EVT + BMT offers zero disability reduction over best medical therapy in distal/medium occlusions.",
      pico: {
        p: "Isolated medium or distal vessel occlusion (co-/non-dominant M2, M3, M4, A1–A3, P1–P3) within 24h.",
        i: "Endovascular therapy + best medical treatment.",
        c: "Best medical treatment alone.",
        o: "90-day mRS ordinal shift."
      },
      metrics: {
        primaryLabel: "90d mRS 0–2 (Functional Independence)",
        intVal: 56.5,
        ctrlVal: 58.2,
        effectStat: "Common OR 0.90 (95% CI 0.67–1.22), p = 0.50",
        sichInt: 5.9,
        sichCtrl: 2.6,
        mortInt: 15.5,
        mortCtrl: 14.0,
        higherIsBetter: true
      },
      pearl: "Even with modern mini-stent retrievers and distal aspiration catheters, ~43% of MeVO patients had disability or death in BOTH arms—highlighting that 'medium' vessel strokes are NOT benign, yet current mechanical devices aren't the answer.",
      pitfall: "IV thrombolysis works substantially better on smaller distal clots than bulky ICA terminus clots—so prioritize ultra-fast IV TNK!",
      socraticPrompt: "Why is intravenous tenecteplase biologically much better suited to recanalize an M3 clot than an ICA-terminus T-occlusion?"
    },
    {
      id: "discount",
      refs: [{ label: "Paper", doi: "10.1001/jama.2026.8977" }],
      name: "DISCOUNT",
      year: 2026,
      journal: "JAMA 2026",
      category: "mevo",
      verdict: "negative",
      verdictLabel: "Stopped Early • Futility & sICH",
      n: 244,
      window: "< 8 hours (or < 24h if FLAIR-negative)",
      headline: "French distal thrombectomy RCT stopped early for futility and more sICH. Good outcome was 62% vs 68%.",
      pico: {
        p: "Distal arterial occlusions (distal M2, M3, A2/A3, P2/P3) across French stroke centers.",
        i: "Mechanical thrombectomy + best medical therapy.",
        c: "Best medical therapy alone.",
        o: "90-day good outcome (mRS 0–2)."
      },
      metrics: {
        primaryLabel: "90d mRS 0–2 (Good Functional Outcome)",
        intVal: 62.0,
        ctrlVal: 68.0,
        effectStat: "OR 0.73 (95% CI 0.40–1.31), p = 0.29 • sICH shown as treated (p = 0.008)",
        sichInt: 11.0,
        sichCtrl: 3.0,
        mortInt: 6.0,
        mortCtrl: 8.0,
        higherIsBetter: true
      },
      pearl: "With ESCAPE-MeVO and DISTAL, three trials show no benefit from routine MeVO thrombectomy and more bleeding. Mortality did not differ in DISCOUNT (6% vs 8%, p = 0.49).",
      pitfall: "Selective rescue EVT may still be discussed in rare deteriorating proximal co-dominant M2 cases ineligible for IV lytics, never as a reflex pathway.",
      socraticPrompt: "Why did observational single-arm registries before 2025 make MeVO thrombectomy look so promising compared to ESCAPE-MeVO, DISTAL, and DISCOUNT?"
    },
    {
      id: "enrich",
      refs: [{ label: "Paper", doi: "10.1056/NEJMoa2308440" }],
      name: "ENRICH",
      year: 2024,
      journal: "NEJM 2024",
      category: "ich-bp",
      verdict: "positive",
      verdictLabel: "Positive • 1st Surgical ICH Win!",
      n: 300,
      window: "< 24 hours",
      headline: "Early (<24h) Minimally Invasive Parafascicular Surgery (MIPS) improves 180-day functional outcomes in LOBAR intracerebral hemorrhage.",
      pico: {
        p: "Acute spontaneous supratentorial ICH (volume 30–80 mL, GCS 5–14) within 24 hours of LKW (adaptive enrichment dropped basal ganglia early).",
        i: "Minimally invasive trans-sulcal parafascicular evacuation (MIPS) + guideline care.",
        c: "Guideline medical management alone.",
        o: "180-day utility-weighted mRS (UW-mRS)."
      },
      metrics: {
        primaryLabel: "180d Utility-Weighted mRS (×100 scale)",
        intVal: 45.8,
        ctrlVal: 37.4,
        effectStat: "Diff +0.084 UW-mRS (Bayesian post prob 0.981) • Lobar diff +0.127!",
        sichInt: null,
        sichCtrl: null,
        sichNote: "Postoperative rebleeding with deterioration: 3.3% (surgery arm)",
        mortLabel: "30d mortality",
        mortInt: 9.3,
        mortCtrl: 18.0,
        higherIsBetter: true
      },
      pearl: "After decades of neutral surgical ICH trials (STICH I/II, MISTIE III), ENRICH succeeded through 3 keys: (1) <24h early evacuation, (2) high hematoma clearance (~88% evacuated), and (3) adaptive enrichment isolating LOBAR bleeds (~70% of final cohort) where trans-sulcal access spares deep white matter.",
      pitfall: "Did NOT benefit anterior basal ganglia hemorrhages (enrollment stopped early for futility in deep bleeds).",
      socraticPrompt: "What 3 design differences allowed ENRICH to succeed where STICH I, STICH II, and MISTIE III fell short?"
    },
    {
      id: "interact3",
      refs: [{ label: "Paper", doi: "10.1016/S0140-6736(23)00806-1" }],
      name: "INTERACT3",
      year: 2023,
      journal: "Lancet 2023",
      category: "ich-bp",
      verdict: "positive",
      verdictLabel: "Positive • Care Bundle Saves Lives",
      n: 7036,
      window: "< 6 hours",
      headline: "Goal-directed <1h physiological care bundle (SBP <140, glucose, temp, OAC reversal) cuts disability and death in acute ICH.",
      pico: {
        p: "Acute spontaneous ICH presenting within 6 hours across 121 hospitals (stepped-wedge cluster RCT).",
        i: "Care Bundle within 1h: SBP 130–140 mmHg, glucose 6.1–7.8 mmol/L (non-DM) / 7.8–10.0 (DM), temp ≤37.5°C, rapid warfarin reversal.",
        c: "Usual hospital care.",
        o: "6-month mRS ordinal shift toward lower disability."
      },
      metrics: {
        primaryLabel: "6-Month Favorable Shift / Survival Rate",
        intVal: 85.9,
        ctrlVal: 83.0,
        effectStat: "cOR 0.86 for poor mRS (95% CI 0.76–0.97), p = 0.015 • NNT ≈ 35",
        sichInt: null,
        sichCtrl: null,
        mortLabel: "6-month mortality",
        mortInt: 14.1,
        mortCtrl: 17.0,
        higherIsBetter: true
      },
      pearl: "Gave ICH its own 'Door-to-Bundle' metric! Treating ICH with the same stopwatch urgency as Code Stroke AIS (hitting SBP <140 within 60 min + fever/sugar/reversal) significantly improved survival and functional recovery.",
      pitfall: "Avoid dropping SBP <130 mmHg rapidly in massive ICH or chronic severe hypertension to prevent acute kidney injury or perihematomal ischemia.",
      socraticPrompt: "Name all 4 components of the INTERACT3 hyperacute ICH bundle that your ED resident should order simultaneously."
    },
    {
      id: "interact4",
      refs: [{ label: "Paper", doi: "10.1056/NEJMoa2314741" }],
      name: "INTERACT4",
      year: 2024,
      journal: "NEJM 2024",
      category: "ich-bp",
      verdict: "neutral",
      verdictLabel: "Bidirectional! Helps ICH • Harms AIS",
      n: 2404,
      window: "< 2 hours (Prehospital Ambulance)",
      headline: "Ambulance BP lowering (SBP 130–140) in undifferentiated stroke was neutral overall—because it HELPED ICH (OR 0.75) and HARMED AIS (OR 1.30)!",
      pico: {
        p: "Prehospital ambulance patients <2h from sudden motor-deficit suspected stroke with SBP ≥150 mmHg BEFORE brain imaging (46.5% turned out to have ICH!).",
        i: "Immediate ambulance IV urapidil targeting SBP 130–140 mmHg within 30 min.",
        c: "Usual prehospital BP management (treat only if ≥220/110).",
        o: "90-day mRS ordinal shift (higher OR = worse outcome)."
      },
      metrics: {
        primaryLabel: "ICH Subgroup Benefit vs AIS Harm (mRS 0–2 in ICH shown)",
        intVal: 46.2,
        ctrlVal: 38.7,
        effectStat: "Overall OR 1.00 • ICH Subgroup OR 0.75 (Benefit!) vs Ischemic Subgroup OR 1.30 (Harm!)",
        sichInt: null,
        sichCtrl: null,
        mortInt: 19.6,
        mortCtrl: 20.1,
        higherIsBetter: true
      },
      pearl: "Key physiology: penumbral collateral flow in AIS depends on systemic BP (dropping SBP starves penumbra -> OR 1.30 worse!), whereas ultra-early BP control in <2h ICH halts active bleeding (OR 0.75 better!). NEVER lower BP aggressively in the ambulance unless a Mobile Stroke Unit CT confirms ICH!",
      pitfall: "Overall OR 1.00 only happened because Chinese cohort had ~46% ICH; in Western EMS (~15% ICH / 85% AIS), blind ambulance BP lowering would cause net population HARM.",
      socraticPrompt: "Why would repeating INTERACT4 in a North American EMS system (where 85% of code strokes are ischemic) likely have been stopped early for net patient harm?"
    },
    {
      id: "annexa-i",
      refs: [{ label: "Paper", doi: "10.1056/NEJMoa2313040" }],
      name: "ANNEXA-I",
      year: 2024,
      journal: "NEJM 2024",
      category: "ich-bp",
      verdict: "positive",
      verdictLabel: "Hemostatic Win • Drug Since Withdrawn (US)",
      n: 530,
      window: "< 6 hours (FXa dose <15h)",
      headline: "Andexanet alfa reduced hematoma expansion vs usual care (mostly 4F-PCC) in Factor Xa ICH, but doubled thrombotic events with no 30d mRS gain.",
      pico: {
        p: "Acute ICH within 6h of symptom onset and <15h from last oral Factor Xa inhibitor dose (apixaban, rivaroxaban, edoxaban).",
        i: "Andexanet alfa bolus + 2-hour infusion.",
        c: "Usual care (~85.5% received 4-factor PCC).",
        o: "Hemostatic efficacy at 12h (≤35% hematoma growth, <7 point NIHSS rise, no rescue therapy)."
      },
      metrics: {
        primaryLabel: "12-Hour Hemostatic Efficacy (%)",
        intVal: 67.0,
        ctrlVal: 53.1,
        effectStat: "+13.4% adjusted diff (p = 0.003) • Thrombotic events 10.3% vs 5.6% (p = 0.048)",
        sichInt: null,
        sichCtrl: null,
        mortLabel: "30d mortality",
        mortInt: 27.8,
        mortCtrl: 25.5,
        higherIsBetter: true
      },
      pearl: "Classic boards/ICU nuance: Andexanet beats PCC on radiographic hemostasis (NNT ≈ 7), BUT triggers rebound thrombin generation (ischemic stroke 6.5% vs 1.5%; NNH ≈ 21 for thrombosis) and did NOT improve 30-day mRS or mortality. Note: FASTEST (ISC 2026) similarly showed rFVIIa <2h slowed spontaneous ICH growth without improving 180d mRS 0–2 (46% vs 45%).",
      pitfall: "Andexanet left the US market in December 2025 after the FDA judged that its risks outweigh its benefits, and the 2026 AHA/ASA ICH guideline no longer includes it. Check local availability; 4F-PCC is the option to consider. Weigh baseline thrombotic risk (recent MI/PE, mechanical valve/high-CHADS2VASc) and restart prophylaxis promptly once hemostasis is stable.",
      socraticPrompt: "Why did shrinking hematoma expansion in both ANNEXA-I and FASTEST (2026) fail to translate into clean 30-to-180-day mRS disability gains?"
    },
    {
      id: "oceanic-stroke",
      refs: [{ label: "Paper", doi: "10.1056/NEJMoa2513880" }],
      name: "OCEANIC-STROKE",
      year: 2026,
      journal: "NEJM 2026",
      category: "prevention",
      verdict: "positive",
      verdictLabel: "Positive • Factor XIa Breakthrough",
      n: 12327,
      window: "< 72 hours of AIS / High-Risk TIA",
      headline: "Oral Factor XIa inhibitor asundexian + antiplatelet started <72h cuts recurrent ischemic stroke by 26% WITHOUT increasing major bleeding.",
      pico: {
        p: "Acute non-cardioembolic ischemic stroke or high-risk TIA randomized within 72 hours across >12,300 patients globally.",
        i: "Asundexian 50 mg PO daily (Factor XIa inhibitor) + standard antiplatelet therapy (SAPT or DAPT).",
        c: "Placebo + standard antiplatelet therapy.",
        o: "Time to recurrent ischemic stroke; ISTH major bleeding."
      },
      metrics: {
        primaryLabel: "Freedom from Recurrent AIS (% Event-Free Shown)",
        intVal: 93.8,
        ctrlVal: 91.6,
        effectStat: "Recurrent AIS 6.2% vs 8.4% (HR 0.74, 26% RRR) • Major bleeding 1.9% vs 1.7% (HR 1.10, 95% CI 0.85–1.44)",
        sichInt: 0.3,
        sichCtrl: 0.3,
        mortInt: 3.1,
        mortCtrl: 3.5,
        higherIsBetter: true
      },
      pearl: "Uncouples pathological thrombosis (intrinsic Factor XI amplification) from physiological hemostasis (extrinsic Tissue Factor/VIIa plug)—solving the century-old 'more antithrombotic = more brain bleed' ceiling in non-cardioembolic stroke!",
      pitfall: "Remember OCEANIC-AF failed at 50 mg against apixaban in atrial fibrillation—Factor XIa inhibition shines specifically AS AN ADD-ON in non-cardioembolic atherosclerotic/small-vessel/cryptogenic AIS, NOT as monotherapy replacement for DOACs in AFib!",
      socraticPrompt: "Why did asundexian 50 mg fail against apixaban in atrial fibrillation (OCEANIC-AF) yet succeed in non-cardioembolic stroke on top of antiplatelets (OCEANIC-STROKE)?"
    }
  ],

  cases: [
    {
      id: "case-1",
      title: "Case 1: The 'Too Much Dark Brain' Pager",
      difficulty: "PGY-2 Core",
      tag: "Large-Core EVT",
      pager: "02:14 AM • CODE STROKE ED BAY 1 • 63M sudden left hemiplegia, gaze preference & neglect",
      vitals: { lkw: "4.0 hours ago", nihss: "19", bp: "168/92 mmHg", meds: "Amlodipine only" },
      imagingType: "large-core",
      imagingSummary: "NCCT: Early hypoattenuation across right insula, lentiform, M1, M2, M4, M5, M6, caudate -> ASPECTS = 2. CTA: Right proximal M1 MCA occlusion. No CTP performed yet.",
      stages: [
        {
          prompt: "The interventional fellow glances at the CT and hesitates: 'ASPECTS is 2—historically we stop at ASPECTS 6, or maybe 3. Should we cancel angio and admit for medical management + osmotherapy watch?' What is your evidence-based call?",
          options: [
            {
              label: "Cancel EVT; ASPECTS 0–2 has futile recanalization and unacceptable sICH mortality.",
              correct: false,
              feedback: "Not supported by current evidence. In LASTE (NEJM 2024), 55.9% of enrolled patients (<6.5h) had ASPECTS 0–2, and 90-day mortality was 36.1% with EVT vs 55.5% without, while nearly tripling independent ambulation (mRS 0–3: 33.5% vs 12.2%)."
            },
            {
              label: "Proceed urgently to Mechanical Thrombectomy without waiting for CTP, and ask Stroke Senior to review the CT before any IV Tenecteplase.",
              correct: true,
              feedback: "Correct. LASTE (ASPECTS 0–5, <6.5h) cut 90-day mortality from 55.5% to 36.1%. The 2026 AHA/ASA guideline calls EVT reasonable (Class 2a) within 6h for ASPECTS 0–2 if age <80, NIHSS ≥6, prestroke mRS 0–1 and no significant mass effect, so confirm his baseline function. IV TNK is a separate decision: extensive, clearly dark hypodensity is a reason to withhold it, so a senior should review the CT first. Do not let that delay EVT."
            },
            {
              label: "Hold everything to obtain CT Perfusion and MRI first; only proceed to EVT if core volume is strictly <50 mL.",
              correct: false,
              feedback: "Dangerous delay! SELECT2 specifically enrolled cores ≥50 mL, TENSION selected patients with NCCT, without needing CTP, and LASTE required no core upper limit within 6.5 hours."
            },
            {
              label: "Skip EVT, lower SBP aggressively to <130 mmHg immediately, and book prophylactic hemicraniectomy now.",
              correct: false,
              feedback: "Dropping SBP <130 before recanalization collapses collateral perfusion to surviving islands of tissue (INTERACT4 lesson!). Keep BP ≤185/110 before EVT, then ≤180/105 for 24h after, without driving SBP below 140."
            }
          ],
          linkedTrials: ["laste", "tension", "select2", "angel-aspect"]
        }
      ],
      attendingNote: "Remind residents to set realistic family expectations before large-core EVT: NNT ≈ 5 for independent walking (mRS 0–3) and survival, NOT guaranteed mRS 0, and watch closely for malignant edema in the Neuro-ICU."
    },
    {
      id: "case-2",
      title: "Case 2: The Cortical Branch Temptation",
      difficulty: "PGY-2 / PGY-3",
      tag: "MeVO / Distal EVT",
      pager: "10:40 AM • ED RESUS 4 • 71F sudden fluent aphasia & mild right hand clumsiness while gardening",
      vitals: { lkw: "2.5 hours ago", nihss: "6 (disabling aphasia)", bp: "154/86 mmHg", meds: "Atorvastatin" },
      imagingType: "mevo",
      imagingSummary: "NCCT: ASPECTS 10, no bleed. CTA: Isolated left posterior division M3 cortical branch occlusion. CTP: 28 mL Tmax >6s wedge in posterior temporal lobe, 0 mL core.",
      stages: [
        {
          prompt: "You push IV Tenecteplase 0.25 mg/kg at 2h 48m. Your eager junior resident says: 'Angio Room 2 is wide open! Let's take her straight up for distal microcatheter thrombectomy of that M3 branch!' What do the 2025 RCTs say?",
          options: [
            {
              label: "Proceed to routine M3 thrombectomy—penumbral mismatch + disabling aphasia guarantees EVT superiority just like DAWN/DEFUSE-3.",
              correct: false,
              feedback: "Trap! Extrapolating proximal LVO trials to distal cortical vessels failed across ESCAPE-MeVO, DISTAL, and DISCOUNT."
            },
            {
              label: "Treat with IV Tenecteplase + ICU monitoring; avoid routine M3 mechanical thrombectomy.",
              correct: true,
              feedback: "Exactly right! ESCAPE-MeVO (NEJM 2025), DISTAL (NEJM 2025), and DISCOUNT all showed no functional benefit from routine MeVO/DVO thrombectomy—and ESCAPE-MeVO showed higher sICH (5.4% vs 2.2%) and higher 90-day mortality (13.3% vs 8.4%). IV TNK remains first-line for eligible patients."
            },
            {
              label: "Reverse IV TNK with cryoprecipitate so the neurointerventionalist can safely stent the M3 branch.",
              correct: false,
              feedback: "Never reverse indicated IV thrombolysis to attempt an unproven distal procedure!"
            },
            {
              label: "Hold IV TNK too because NIHSS 6 in an M3 branch is a 'medium stroke' that resolves spontaneously.",
              correct: false,
              feedback: "No—disabling aphasia <4.5h is a Class I indication for IV thrombolysis, and ~43–45% of MeVO patients suffer persistent disability if untreated!"
            }
          ],
          linkedTrials: ["escape-mevo", "distal", "discount"]
        }
      ],
      attendingNote: "Make sure residents distinguish a dominant proximal M2 (often acts like an M1 territory) from non-dominant/distal M2 and M3/A3/P3 occlusions studied in ESCAPE-MeVO & DISTAL."
    },
    {
      id: "case-3",
      title: "Case 3: Grounded Helicopter at the Spoke",
      difficulty: "PGY-3 / Fellow",
      tag: "Extended-Window TNK",
      pager: "06:50 AM • TELESTROKE CONSULT (Rural Spoke 190 miles away) • 68M wake-up right hemiparesis & aphasia",
      vitals: { lkw: "10.5 hours ago (bedtime)", nihss: "14", bp: "162/88 mmHg", meds: "Metformin" },
      imagingType: "penumbra",
      imagingSummary: "NCCT: ASPECTS 9. CTA: Left M1 MCA occlusion. Automated CTP: Core 14 mL, Tmax >6s Penumbra 92 mL (Mismatch ratio 6.6).",
      stages: [
        {
          prompt: "Severe freezing fog has grounded all air transport, and mountain highways are closed—ground transfer to your EVT hub will take >8 hours (effectively no timely EVT access). The spoke ED stocks Tenecteplase. What do you advise?",
          options: [
            {
              label: "Do NOT give IV TNK; TIMELESS was neutral at 4.5–24h so thrombolysis never works after 4.5 hours.",
              correct: false,
              feedback: "Classic misinterpretation of TIMELESS! TIMELESS was neutral because 77% of patients got ultra-fast EVT ~15 min after TNK. When EVT is NOT accessible, TRACE-III directly applies!"
            },
            {
              label: "Administer IV Tenecteplase 0.25 mg/kg now based on CTP penumbral mismatch while still arranging transfer when roads clear.",
              correct: true,
              feedback: "Correct. TRACE-III (NEJM 2024) specifically tested 4.5–24h anterior LVO with perfusion mismatch WITHOUT EVT access. IV TNK raised 90d mRS 0–1 from 24.2% to 33.0% (RR 1.37, p=0.03) with identical mortality (13.3% vs 13.1%)."
            },
            {
              label: "Give dual antiplatelet loading (aspirin + clopidogrel) instead; late-window TNK triples mortality.",
              correct: false,
              feedback: "Incorrect—90d mortality in TRACE-III was virtually identical (13.3% vs 13.1%), while disability-free survival rose significantly."
            },
            {
              label: "Give half-dose IV TNK (0.125 mg/kg) because the patient is past 4.5 hours.",
              correct: false,
              feedback: "TRACE-III, TIMELESS, and OPTION all validated the standard stroke dose of 0.25 mg/kg (max 25 mg) in the 4.5–24h window."
            }
          ],
          linkedTrials: ["trace-3", "timeless", "option"]
        },
        {
          prompt: "BONUS TWIST: Suppose the NEXT telestroke call is ALSO at 10 hours with a 55 mL CTP penumbra (0 mL core) and NIHSS 8—but CTA shows NO LVO (distal non-LVO branch). Can you still use CTP-guided IV TNK?",
          options: [
            {
              label: "Yes—the OPTION trial (JAMA 2026) showed 4.5–24h IV TNK improves mRS 0–1 (43.6% vs 34.2%) in non-LVO stroke with CTP salvageable tissue.",
              correct: true,
              feedback: "Nailed the 2026 update! OPTION extended perfusion-guided 4.5–24h IV TNK to non-LVO stroke (mRS 0–1: 43.6% vs 34.2%, p=0.02), acknowledging a small sICH trade-off (2.8% vs 0%)."
            },
            {
              label: "No—late-window thrombolysis only works on proximal ICA/M1 clots.",
              correct: false,
              feedback: "Actually the opposite biologically: fibrinolytics lyse smaller non-LVO clots even more readily, which OPTION (JAMA 2026) confirmed clinically!"
            }
          ],
          linkedTrials: ["option", "escape-mevo"]
        }
      ],
      attendingNote: "Use this 2-part case on rounds to connect TRACE-III (LVO without EVT), TIMELESS (LVO with fast EVT), and OPTION (Non-LVO with CTP penumbra) into one unified mental model!"
    },
    {
      id: "case-4",
      title: "Case 4: From Mothership Door to Capillary Bed",
      difficulty: "PGY-3 / Neuro-IR",
      tag: "Bridging & IA Lytics",
      pager: "03:15 PM • MOTHERSHIP CSC • 59F witnessed collapse at work, global aphasia & R hemiplegia",
      vitals: { lkw: "75 minutes ago", nihss: "17", bp: "148/84 mmHg", meds: "None" },
      imagingType: "macro-micro",
      imagingSummary: "NCCT: ASPECTS 9. CTA: Proximal Left M1 occlusion. Angio team is in-house and table can be ready in 22 minutes.",
      stages: [
        {
          prompt: "Stage 1 (ED Bay): Because the angio suite is ready downstairs in 22 minutes, someone suggests skipping IV Tenecteplase so you 'don't increase groin/brain bleeding.' What does BRIDGE-TNK (NEJM 2025) say?",
          options: [
            {
              label: "Give IV Tenecteplase 0.25 mg/kg bolus immediately en route to EVT (Bridging).",
              correct: true,
              feedback: "Correct! BRIDGE-TNK (NEJM 2025) directly randomized <4.5h LVO patients to IV TNK + EVT vs Direct EVT alone: bridging raised 90d functional independence (mRS 0–2: 52.9% vs 44.1%, p=0.04) with 6.1% pre-EVT reperfusion and no significant excess sICH!"
            },
            {
              label: "Skip IV TNK and go Direct-to-EVT whenever door-to-puncture is under 45 minutes.",
              correct: false,
              feedback: "In BRIDGE-TNK, functional independence was about 9 percentage points lower when IV TNK was skipped."
            }
          ],
          linkedTrials: ["bridge-tnk"]
        },
        {
          prompt: "Stage 2 (Different Patient in Angio Room 1): A 67M presented at 7 hours (so NO prior IV lytic given) with R M1 occlusion. After 1 stent-retriever pass, macro-DSA looks great (eTICI 2c), yet capillary blush is sluggish ('no-reflow'). The operator asks whether to give an intra-arterial lytic. What does the evidence support?",
          options: [
            {
              label: "Perform 4 more distal microcatheter aspiration passes into M3/M4 branches to clear microemboli mechanically.",
              correct: false,
              feedback: "Whoa—chasing microthrombi mechanically in M3/M4 cortical vessels risks vessel perforation and sICH (ESCAPE-MeVO / DISCOUNT lesson)!"
            },
            {
              label: "It is an option to discuss with the senior operator under a local protocol, not routine care: two trials were positive, two were neutral, and CHOICE-2 found higher mortality.",
              correct: true,
              feedback: "Correct. mRS 0–1 improved in ANGEL-TNK (40.5% vs 26.4%) and CHOICE-2 (57.5% vs 42.5%), but not significantly in POST-TNK (49.1% vs 44.1%) or POST-UK (45.1% vs 40.2%). In CHOICE-2, 90-day mortality was 12.1% with IA alteplase vs 6.4% without (p = 0.03). If it is used, confirm eTICI ≥2b50 and no extravasation first."
            },
            {
              label: "Start full-intensity IV unfractionated heparin bolus + infusion on the table.",
              correct: false,
              feedback: "MR CLEAN-MED showed that periprocedural IV heparin/high-dose aspirin during EVT increases sICH, without better outcomes."
            }
          ],
          linkedTrials: ["angel-tnk", "choice-2", "post-tnk", "post-uk"]
        }
      ],
      attendingNote: "Highlight the contrast with MR CLEAN-MED: systemic antithrombotics (heparin/IV aspirin) during EVT harmed patients, while IA lytic after recanalization has mixed evidence. Ask residents to weigh the mRS 0–1 gain in CHOICE-2 against its higher mortality."
    },
    {
      id: "case-5",
      title: "Case 5: The NIHSS 2 CTA Surprise",
      difficulty: "PGY-1 / PGY-2",
      tag: "Minor Stroke w/ Clot",
      pager: "08:20 PM • ED STROKE FAST-TRACK • 73M mild slurred speech & slight left nasolabial flattening",
      vitals: { lkw: "4.2 hours ago", nihss: "2 (mild dysarthria + facial droop; non-disabling)", bp: "158/86 mmHg", meds: "Lisinopril" },
      imagingType: "minor-clot",
      imagingSummary: "NCCT: Normal (ASPECTS 10). CTA: Focal distal right M2 branch occlusion with robust pial collaterals. Patient feels '95% normal' and can walk, write, and speak clearly.",
      stages: [
        {
          prompt: "The ED resident mixes Tenecteplase: 'I know PRISMS & ARAMIS favored DAPT for minor non-disabling stroke, BUT look at the CTA—there's an intracranial M2 clot! Shouldn't we lyse every visible vessel occlusion?'",
          options: [
            {
              label: "Yes—push IV Tenecteplase immediately; visible intracranial occlusion overrides non-disabling NIHSS.",
              correct: false,
              feedback: "That exact hypothesis was tested—and refuted—by TEMPO-2 (Lancet 2024)! TNK showed NO functional gain (72% vs 75% return to baseline) and increased sICH (2.0% vs 0.4%) and 90d mortality (4.6% vs 1.0%)."
            },
            {
              label: "Withhold routine IV TNK; load Dual Antiplatelet Therapy (DAPT) and admit to Stroke Unit for Q1h neuro checks (with rescue plan if clinical deterioration occurs).",
              correct: true,
              feedback: "Correct. TEMPO-2 showed that in minor, truly non-disabling stroke (NIHSS 0–5), even WITH a confirmed intracranial occlusion on CTA, standard antiplatelet therapy beats routine IV TNK on safety without losing efficacy."
            },
            {
              label: "Skip TNK and take him straight to mechanical thrombectomy for the distal M2 clot.",
              correct: false,
              feedback: "Double jeopardy: neither TEMPO-2 nor DISTAL/ESCAPE-MeVO supports invasive reperfusion for a non-disabling NIHSS 2 distal occlusion!"
            }
          ],
          linkedTrials: ["tempo-2", "escape-mevo"]
        }
      ],
      attendingNote: "Always stress bedside exam nuance: 'minor NIHSS' ≠ 'non-disabling.' Test gait, hand dexterity, visual fields, and reading—if truly non-disabling, TEMPO-2 says DAPT + vigilant monitoring beats TNK."
    },
    {
      id: "case-6",
      title: "Case 6: Ambulance Siren & The 52 mL Lobar Bleed",
      difficulty: "All Levels • Must-Know",
      tag: "ICH & Prehospital BP",
      pager: "05:05 PM • EMS RADIO PATCH (12 min ETA, standard ambulance—no CT) • 65F acute left hemiplegia",
      vitals: { lkw: "40 minutes ago", nihss: "16 (estimated)", bp: "198/106 mmHg", meds: "Hydrochlorothiazide" },
      imagingType: "ich-lobar",
      imagingSummary: "Stage 1: Prehospital undifferentiated stroke (no CT yet). Stage 2 (On ED Arrival): NCCT reveals 52 mL right parietal-occipital LOBAR intracerebral hemorrhage without IVH; GCS 11.",
      stages: [
        {
          prompt: "Stage 1 (EMS Radio Call): Paramedics have IV labetalol/nicardipine in hand and ask: 'BP is 198/106—should we drop her SBP down to 135 mmHg right now in the rig in case this is a brain bleed?'",
          options: [
            {
              label: "Yes—ultra-early prehospital BP lowering to 130–140 mmHg improves outcomes across all suspected strokes.",
              correct: false,
              feedback: "Stop. INTERACT4 (NEJM 2024) showed that while ambulance BP lowering helped ICH (OR 0.75), it HARMED acute ischemic stroke patients (OR 1.30) by collapsing collateral penumbral flow!"
            },
            {
              label: "NO—hold aggressive BP lowering in the ambulance until ED CT differentiates ischemic vs hemorrhagic stroke (treat prehospital only if extreme >220/120).",
              correct: true,
              feedback: "Correct. INTERACT4 found opposite effects in ICH and ischemic stroke: never aggressively lower BP in undifferentiated stroke before CT scan confirms ICH!"
            }
          ],
          linkedTrials: ["interact4"]
        },
        {
          prompt: "Stage 2 (ED CT confirms 52 mL superficial Right Parietal LOBAR ICH, GCS 11, onset 65 min ago): What combination represents the 2024–2026 gold standard?",
          options: [
            {
              label: "Start the INTERACT3 <1h care bundle (target SBP 130–140, normoglycemia, temp ≤37.5°C) AND consult Neurosurgery urgently for <24h Minimally Invasive Parafascicular Surgery (MIPS).",
              correct: true,
              feedback: "Masterclass! INTERACT3 (Lancet 2023) established the rapid <1h physiological care bundle, and ENRICH (NEJM 2024) became the first positive surgical ICH RCT in history—driven specifically by 30–80 mL LOBAR hemorrhages evacuated within 24 hours!"
            },
            {
              label: "Give empiric recombinant Factor VIIa (rFVIIa) as the primary curative therapy and avoid surgery based on STICH-II.",
              correct: false,
              feedback: "Outdated on both counts! ENRICH showed <24h MIPS improves 180-day functional outcomes in lobar ICH, whereas FASTEST (ISC 2026) showed ultra-early rFVIIa <2h was neutral on 180d mRS 0–2 (46% vs 45%) with thrombotic risk."
            },
            {
              label: "Perform MIPS surgery ONLY if the bleed were in the deep anterior basal ganglia rather than lobar cortex.",
              correct: false,
              feedback: "Backwards! ENRICH benefited LOBAR ICH (+0.127 UW-mRS), whereas the anterior basal ganglia arm was stopped early for futility!"
            }
          ],
          linkedTrials: ["enrich", "interact3", "interact4"]
        }
      ],
      attendingNote: "This two-step scenario is the single highest-yield ICH sequence for incoming PGY-1/PGY-2 residents: hold BP drop in the rig (INTERACT4) -> slam the 1-hour bundle once CT shows blood (INTERACT3) -> call neurosurgery early for 30–80 mL lobar ICH (ENRICH)."
    },
    {
      id: "case-7",
      title: "Case 7: The Apixaban Reversal Dilemma",
      difficulty: "PGY-3 / Neuro-ICU",
      tag: "FXa-Associated ICH",
      pager: "11:15 PM • ED TRAUMA/STROKE BAY • 77M sudden right numbness/weakness & drowsiness",
      vitals: { lkw: "2.0 hours ago", nihss: "11", bp: "176/94 mmHg", meds: "Apixaban 5 mg BID (last dose 4h ago; recent DVT + prior LAD stent)" },
      imagingType: "ich-deep",
      imagingSummary: "NCCT: 22 mL deep left thalamic ICH with mild mass effect; CTA shows punctate contrast 'spot sign'.",
      stages: [
        {
          prompt: "Pharmacy calls: 'Andexanet alfa left the US market in December 2025 and we do not stock it. What do you want for this patient, and what did ANNEXA-I teach us?' What is your best answer?",
          options: [
            {
              label: "Wait for an anti-Xa level before reversing, because the last dose was 4 hours ago.",
              correct: false,
              feedback: "Do not wait. The 2026 AHA/ASA ICH guideline recommends reversal as soon as possible, and starting within 60 minutes of arrival is reasonable. A dose 4 hours ago is likely still active."
            },
            {
              label: "Consider 4-Factor PCC now per local protocol, alongside the ICH bundle. ANNEXA-I showed better hemostasis with andexanet (67.0% vs 53.1%) but more thrombotic events (10.3% vs 5.6%) and no clear gain in 30-day mRS or death.",
              correct: true,
              feedback: "Correct. The 2026 AHA/ASA ICH guideline lists 4F-PCC or activated PCC as options to consider for factor Xa inhibitor ICH and no longer includes andexanet. PCC also carries thrombotic risk, which matters here with a recent DVT and an LAD stent, so involve Hematology and Stroke Senior."
            },
            {
              label: "Give idarucizumab, the specific DOAC reversal agent.",
              correct: false,
              feedback: "Idarucizumab reverses dabigatran only. It has no effect on apixaban, rivaroxaban or edoxaban."
            },
            {
              label: "Give IV vitamin K and fresh frozen plasma.",
              correct: false,
              feedback: "Vitamin K works for warfarin, not for factor Xa inhibitors. For warfarin ICH with INR ≥2, the guideline prefers 4F-PCC over plasma, followed by IV vitamin K."
            }
          ],
          linkedTrials: ["annexa-i", "interact3"]
        }
      ],
      attendingNote: "Great ICU teaching point: radiographic surrogate endpoints (limiting 12h hematoma expansion by a few mL) don't automatically move 30-day mRS when baseline thalamic disruption + 10.3% thrombotic events pull the other way."
    },
    {
      id: "case-8",
      title: "Case 8: Breaking the Bleeding Ceiling at 36 Hours",
      difficulty: "Stroke Fellow / Senior",
      tag: "Factor XIa Frontier",
      pager: "MORNING STROKE UNIT ROUNDS • 62M admitted 36h ago with non-cardioembolic left MCA stroke",
      vitals: { lkw: "36 hours ago", nihss: "4 (recovering)", bp: "136/78 mmHg", meds: "Aspirin + Clopidogrel started" },
      imagingType: "prevention",
      imagingSummary: "MRI: Scattered embolic-appearing left MCA cortical/subcortical infarcts; CTA shows 40% non-stenosing ulcerated carotid plaque; telemetry negative for AFib.",
      stages: [
        {
          prompt: "On rounds, a medical student asks: 'Even on antiplatelets, patients have an ~8% risk of recurrent stroke, yet adding warfarin or full DOACs causes brain bleeds. Did ISC 2026 finally show a pathway that cuts recurrent AIS without increasing major bleeding?'",
          options: [
            {
              label: "Yes—OCEANIC-STROKE (NEJM 2026) showed oral Factor XIa inhibition (asundexian 50 mg daily) added to antiplatelet therapy <72h reduced recurrent ischemic stroke by 26% (6.2% vs 8.4%) without increasing major bleeding.",
              correct: true,
              feedback: "Correct. By selectively inhibiting intrinsic Factor XIa thrombus amplification while sparing Tissue Factor/VIIa hemostatic plug formation, OCEANIC-STROKE (N>12,300) reduced recurrent ischemic stroke without a detected increase in major bleeding."
            },
            {
              label: "Yes—switching all non-cardioembolic strokes from aspirin to apixaban monotherapy (ARCADIA/NAVIGATE ESUS).",
              correct: false,
              feedback: "NAVIGATE ESUS, RE-SPECT ESUS, ATTICUS, and ARCADIA all failed to show DOAC superiority over aspirin in embolic stroke of undetermined source!"
            },
            {
              label: "No—Factor XIa inhibitors failed in both atrial fibrillation AND non-cardioembolic stroke.",
              correct: false,
              feedback: "Crucial distinction! Asundexian failed as monotherapy against apixaban in AFib (OCEANIC-AF), but SUCCEEDED as add-on therapy to antiplatelets in non-cardioembolic AIS/TIA (OCEANIC-STROKE)!"
            }
          ],
          linkedTrials: ["oceanic-stroke"]
        }
      ],
      attendingNote: "Use Coagulation Cascade physiology here: Factor XI sits in the intrinsic amplification loop (contact/thrombin feedback), whereas Tissue Factor + Factor VIIa seals injured brain microvessels!"
    }
  ],

  flashcards: [
    {
      id: "fc-1",
      category: "TNK & Late IVT",
      q: "Why was TIMELESS neutral on 90d mRS shift while TRACE-III was clearly positive—even though BOTH gave IV Tenecteplase 0.25 mg/kg at 4.5–24h for LVO with penumbra?",
      a: "EVT Access! In TIMELESS, ~77% had rapid EVT (~15 min after TNK), mechanically removing the clot before TNK could separate outcomes (though proving safety: sICH 3.2% vs 2.3%). In TRACE-III, patients had NO access to EVT—revealing IV TNK's true efficacy (mRS 0–1: 33.0% vs 24.2%, RR 1.37)."
    },
    {
      id: "fc-2",
      category: "TNK & Late IVT",
      q: "What clinical gap did the OPTION trial (JAMA 2026) fill in the 4.5–24 hour window?",
      a: "Non-LVO acute ischemic stroke with CT perfusion salvageable tissue! IV TNK improved 90d mRS 0–1 (43.6% vs 34.2%, p=0.02), offering a medical reperfusion option for late-presenting MeVO/non-LVO patients (with a 2.8% vs 0% sICH trade-off)."
    },
    {
      id: "fc-3",
      category: "TNK & Late IVT",
      q: "Should you skip IV Tenecteplase for an eligible <4.5h M1 occlusion arriving directly at a Comprehensive Stroke Center ('Direct-to-EVT')?",
      a: "NO! BRIDGE-TNK (NEJM 2025) showed IV TNK + EVT beat Direct EVT alone for 90d mRS 0–2 (52.9% vs 44.1%, RR 1.20, p=0.04) with 6.1% pre-EVT reperfusion and no significant sICH penalty."
    },
    {
      id: "fc-4",
      category: "TNK & Late IVT",
      q: "A patient presents 5h from onset with NIHSS 2 (mild non-disabling dysarthria), and CTA reveals a distal M2 occlusion. Does the visible clot justify IV TNK?",
      a: "NO—per TEMPO-2 (Lancet 2024)! Even with a proven intracranial occlusion, minor non-disabling stroke (NIHSS 0–5) saw NO functional benefit from TNK (72% vs 75%) and higher sICH (2.0% vs 0.4%) & mortality (4.6% vs 1.0%). Treat with DAPT + close neuro checks."
    },
    {
      id: "fc-5",
      category: "MeVO / Distal EVT",
      q: "Name the 3 landmark RCTs (2025–2026) testing mechanical thrombectomy for Medium/Distal Vessel Occlusions (MeVO/DVO) and their collective verdict.",
      a: "ESCAPE-MeVO (NEJM 2025), DISTAL (NEJM 2025), and DISCOUNT (JAMA 2026). Shared verdict: routine EVT does NOT improve 90d disability over best medical therapy/IVT, and increases sICH (plus higher mortality 13.3% vs 8.4% in ESCAPE-MeVO)."
    },
    {
      id: "fc-6",
      category: "Large-Core EVT",
      q: "How did TENSION (Lancet 2023) simplify imaging selection for large-core thrombectomy?",
      a: "TENSION enrolled anterior LVO within 12h with ASPECTS 3–5 using routine NCCT (82%) or MRI ALONE—no CT perfusion required! EVT boosted mRS 0–2 (17% vs 2%, acOR 2.58) and cut mortality from 51% to 40%."
    },
    {
      id: "fc-7",
      category: "Large-Core EVT",
      q: "Which trial included ASPECTS 0–2 patients and showed benefit from thrombectomy in the early window?",
      a: "LASTE (NEJM 2024)! Enrolling unrestricted ASPECTS 0–5 within 6.5h (55.9% had ASPECTS 0–2, mostly MRI-selected), EVT achieved Gen OR 1.63, and 90d mortality was 36.1% vs 55.5%."
    },
    {
      id: "fc-8",
      category: "Large-Core EVT",
      q: "Why did TESLA narrowly miss its 90-day Bayesian threshold yet succeed at 1 year?",
      a: "Large-core stroke brains recover over longer trajectories! Pure NCCT ASPECTS 2–5 (<24h) hit Bayesian prob 0.957 at 90d (threshold 0.975), then reached clear statistical significance at 1-year follow-up as rehab gains accrued."
    },
    {
      id: "fc-9",
      category: "Post-EVT IA Lytics",
      q: "What is the 'no-reflow' phenomenon after TICI 2c/3 thrombectomy, and what do the trials of adjunct intra-arterial lytic show?",
      a: "Persistent capillary plugging despite open large arteries on DSA. The evidence is mixed. Positive for mRS 0–1: ANGEL-TNK (40.5% vs 26.4%) and CHOICE-2 (57.5% vs 42.5%). Neutral: POST-TNK and POST-UK. CHOICE-2 also found higher 90-day mortality (12.1% vs 6.4%). Not routine care."
    },
    {
      id: "fc-10",
      category: "ICH & Prehospital BP",
      q: "Explain the famous bidirectional subgroup interaction in INTERACT4 (NEJM 2024).",
      a: "Prehospital ambulance BP lowering (SBP 130–140 via urapidil <2h) was neutral overall (OR 1.00) ONLY because opposite effects cancelled out: significant BENEFIT in ICH (OR 0.75 for poor outcome) vs significant HARM in ischemic stroke (OR 1.30 for poor outcome). Never drop BP in the rig without CT confirmation of ICH!"
    },
    {
      id: "fc-11",
      category: "ICH & Prehospital BP",
      q: "Which ICH patients benefited from surgical evacuation in ENRICH (NEJM 2024)?",
      a: "Supratentorial LOBAR hemorrhages (30–80 mL) treated within 24h via Minimally Invasive trans-sulcal Parafascicular Surgery (MIPS) (180d UW-mRS 0.458 vs 0.374 overall; +0.127 in lobar). Anterior basal ganglia bleeds did NOT benefit."
    },
    {
      id: "fc-12",
      category: "ICH & Prehospital BP",
      q: "What are the 4 pillars of the INTERACT3 <1-hour acute ICH care bundle?",
      a: "(1) Intensive SBP lowering to 130–140 mmHg within 1h, (2) Strict glycemic control (6.1–7.8 mmol/L non-DM; 7.8–10.0 DM), (3) Antipyrexia (temp ≤37.5°C), and (4) Rapid reversal of warfarin anticoagulation."
    },
    {
      id: "fc-13",
      category: "ICH & Prehospital BP",
      q: "What is the core bedside trade-off of Andexanet alfa in ANNEXA-I (NEJM 2024)?",
      a: "Superior 12h hemostatic efficacy vs usual care/4F-PCC (67.0% vs 53.1%, p=0.003), BUT higher thrombotic events (10.3% vs 5.6%; ischemic stroke 6.5% vs 1.5%) and NO appreciable difference in 30-day mRS or mortality. Andexanet left the US market in December 2025, and the 2026 AHA/ASA ICH guideline no longer includes it."
    },
    {
      id: "fc-14",
      category: "Early Prevention",
      q: "How did OCEANIC-STROKE (NEJM 2026) change the paradigm of early (<72h) non-cardioembolic secondary prevention?",
      a: "Oral Factor XIa inhibitor asundexian (50 mg daily) added to standard antiplatelet therapy reduced recurrent ischemic stroke by 26% (6.2% vs 8.4%, HR 0.74) WITHOUT increasing ISTH major bleeding."
    },
    {
      id: "fc-15",
      category: "TNK & Late IVT",
      q: "Contrast bridging IV Tenecteplase before EVT in the early (<4.5h) vs. late (4.5–24h) windows.",
      a: "Early (<4.5h): BRIDGE-TNK showed IV TNK + EVT beats direct EVT (mRS 0–2: 52.9% vs 44.1%). Late (4.5–24h) with direct EVT access: TIMELESS, TNK-PLUS (44.2% vs 43.2%), and ATTENTION LATE (basilar: 30.3% vs 30.5%) were ALL neutral—go straight to rapid EVT, reserving late TNK for no-EVT spokes (TRACE-III) or non-LVO penumbra (OPTION)!"
    }
  ],

  quizQuestions: [
    {
      q: "A 61-year-old arrives 3.5h after LKW with right M1 occlusion, NIHSS 20, and NCCT ASPECTS 2. Based on LASTE, what effect did EVT have on 90-day mortality in unrestricted ASPECTS 0–5 (<6.5h)?",
      choices: [
        "Increased mortality from 35% to 52% due to malignant edema",
        "Reduced 90-day mortality from 55.5% to 36.1% while improving mRS shift",
        "Had identical mortality (41% vs 41%) with zero functional change",
        "Only helped patients whose CTP core was <30 mL"
      ],
      answer: 1,
      domain: "Large-Core EVT",
      explain: "LASTE (NEJM 2024, 56% ASPECTS 0–2) showed a 19.4 percentage point lower mortality (36.1% vs 55.5%, NNT ≈ 5 to save a life) alongside Gen OR 1.63 on 90d mRS."
    },
    {
      q: "Across ESCAPE-MeVO, DISTAL, and DISCOUNT, what happened when routine mechanical thrombectomy was added to best medical care for medium/distal vessel occlusions?",
      choices: [
        "mRS 0–1 improved by 15% across all three trials",
        "Only M3 occlusions benefited while M2 occlusions worsened",
        "No improvement in functional outcomes, with higher sICH (and higher 90d mortality in ESCAPE-MeVO)",
        "Lower sICH than IV thrombolysis alone"
      ],
      answer: 2,
      domain: "MeVO / Distal EVT",
      explain: "All three RCTs failed to show functional benefit; ESCAPE-MeVO reported mRS 0–1 of 41.6% vs 43.1% (p=0.61) and higher mortality (13.3% vs 8.4%)."
    },
    {
      q: "An ambulance crew evaluates an aphasic, hemiplegic patient 35 minutes after symptom onset (BP 194/102, standard rig without CT). Per INTERACT4, why must you avoid dropping SBP to 135 mmHg en route?",
      choices: [
        "Prehospital antihypertensives double ICH hematoma expansion",
        "Ambulance BP lowering harms acute ischemic stroke patients (OR 1.30 for worse mRS) by impairing collateral perfusion",
        "Urapidil and nicardipine inactivate subsequent IV Tenecteplase",
        "BP lowering doesn't help ICH even when given within 2 hours"
      ],
      answer: 1,
      domain: "ICH & Prehospital BP",
      explain: "In INTERACT4, ambulance BP lowering helped patients with ICH (OR 0.75) but harmed those with AIS (OR 1.30), so never aggressively lower BP before CT rules out ischemia."
    },
    {
      q: "Which patient is the BEST match for late-window (4.5–24h) IV Tenecteplase based on TRACE-III and OPTION?",
      choices: [
        "NIHSS 1 non-disabling paresthesia at 8h with distal M2 occlusion (TEMPO-2 population)",
        "Wake-up M1 LVO at a rural spoke without EVT access OR non-LVO disabling stroke—both with CTP salvageable penumbra",
        "ASPECTS 0 well-demarcated hypodense pan-hemispheric infarct at 20 hours",
        "Spontaneous 45 mL lobar ICH at 6 hours"
      ],
      answer: 1,
      domain: "TNK & Late IVT",
      explain: "TRACE-III (NEJM 2024) validated 4.5–24h IV TNK in LVO without EVT access, and OPTION (JAMA 2026) validated 4.5–24h IV TNK in non-LVO with CTP penumbra."
    },
    {
      q: "In ENRICH (NEJM 2024), which surgical cohort drove the positive 180-day utility-weighted mRS outcome?",
      choices: [
        "Deep thalamic ICH >40 mL with intraventricular extension",
        "Pontine hemorrhages evacuated within 6 hours",
        "Supratentorial LOBAR ICH (30–80 mL) evacuated within 24h via minimally invasive parafascicular surgery",
        "Anterior basal ganglia ICH treated between 24 and 72 hours"
      ],
      answer: 2,
      domain: "ICH & Prehospital BP",
      explain: "ENRICH's adaptive design halted anterior basal ganglia enrollment for futility while confirming robust functional gains in 30–80 mL lobar ICH (<24h MIPS)."
    },
    {
      q: "After achieving eTICI 2c recanalization of an M1 occlusion at 8 hours (no prior IV lytic), what do the trials of adjunct intra-arterial lytic show?",
      choices: [
        "Immediate IV heparin + aspirin doubles mRS 0–1",
        "Mixed results: mRS 0–1 improved in two trials, two were neutral, and CHOICE-2 found higher mortality",
        "Routine stenting of normal intracranial M1 segments prevents re-occlusion",
        "Aggressive induced hypothermia to 33°C is required"
      ],
      answer: 1,
      domain: "Post-EVT IA Lytics",
      explain: "ANGEL-TNK and CHOICE-2 raised mRS 0–1; POST-TNK and POST-UK did not. In CHOICE-2, 90-day mortality was 12.1% vs 6.4% (p = 0.03). Treat IA lytic as a senior operator decision."
    },
    {
      q: "A mothership CSC receives an M1 stroke 90 minutes from onset; angio puncture is 20 minutes away. According to BRIDGE-TNK (NEJM 2025), how did IV TNK + EVT compare to Direct EVT?",
      choices: [
        "Direct EVT won because IV TNK delayed puncture by 40 minutes",
        "IV TNK + EVT significantly increased 90d mRS 0–2 (52.9% vs 44.1%, p=0.04) without significant excess sICH",
        "IV TNK tripled sICH to 24%",
        "Outcomes were identical at 31% in both arms"
      ],
      answer: 1,
      domain: "TNK & Late IVT",
      explain: "In BRIDGE-TNK, pre-EVT IV Tenecteplase improved 90-day functional independence compared with skipping lytics."
    },
    {
      q: "What distinguished Asundexian's success in OCEANIC-STROKE (NEJM 2026) from traditional oral anticoagulants in non-cardioembolic AIS?",
      choices: [
        "It replaced aspirin completely in mechanical heart valves",
        "Added to antiplatelets <72h, Factor XIa inhibition cut recurrent AIS by 26% (HR 0.74) WITHOUT increasing major bleeding",
        "It reversed intracerebral hemorrhage within 12 hours",
        "It only worked in chronic atrial fibrillation"
      ],
      answer: 1,
      domain: "Early Prevention",
      explain: "Factor XIa inhibition uncoupled intrinsic thrombus amplification from Tissue Factor hemostasis, reducing recurrent stroke without major bleeding cost."
    },
    {
      q: "A patient with a proximal M1 or basilar artery occlusion arrives directly at an EVT-capable hub 9 hours after LKW (with immediate angio access). What did TNK-PLUS and ATTENTION LATE (JAMA 2026) show about routine pre-EVT IV Tenecteplase?",
      choices: [
        "Late-window bridging TNK doubled mRS 0–2 in both M1 and basilar occlusions",
        "Neither trial showed functional improvement over direct EVT (44.2% vs 43.2% in TNK-PLUS; 30.3% vs 30.5% in ATTENTION LATE)",
        "Late-window bridging TNK cut mortality in half",
        "EVT alone was inferior to IV TNK alone"
      ],
      answer: 1,
      domain: "TNK & Late IVT",
      explain: "Confirming TIMELESS, both TNK-PLUS (MCA) and ATTENTION LATE (basilar) were neutral for routine 4.5–24h bridging when rapid EVT is directly available—unlike early <4.5h bridging (BRIDGE-TNK)."
    }
  ],

  paradigmShifts: [
    {
      domain: "Large Ischemic Core (ASPECTS 0–5)",
      oldDogma: "Withhold EVT if ASPECTS <6 or core >70 mL ('futile & hemorrhagic').",
      modernRule: "Offer EVT for anterior LVO with ASPECTS 3–5 <24h (SELECT2, ANGEL-ASPECT, TENSION—no CTP needed <12h!) and selected ASPECTS 0–2 in the early window (LASTE <6.5h; AHA/ASA 2026 Class 2a <6h if age <80, NIHSS ≥6, prestroke mRS 0–1, no significant mass effect). Get a senior CT review before IV TNK.",
      trials: ["SELECT2", "ANGEL-ASPECT", "TENSION", "LASTE"],
      prompt: "Ask residents: How does counseling a family for an ASPECTS 3 thrombectomy differ from an ASPECTS 9 thrombectomy?"
    },
    {
      domain: "Medium & Distal Occlusions (MeVO: M3/A2/P2)",
      oldDogma: "'Smaller catheters mean we should pull every distal branch clot we can reach!'",
      modernRule: "Do not use routine EVT for distal or non-/co-dominant M2 occlusions. Dominant proximal M2 is different: discuss EVT within 6h (AHA/ASA 2026, Class 2a). ESCAPE-MeVO, DISTAL & DISCOUNT showed no functional benefit and more sICH. Prioritize IV TNK (<4.5h, or 4.5–24h w/ CTP per OPTION).",
      trials: ["ESCAPE-MeVO", "DISTAL", "DISCOUNT", "OPTION"],
      prompt: "Ask residents: Why did registry data mislead the field before randomized MeVO trials reported in 2025?"
    },
    {
      domain: "Bridging IV TNK at Mothership Centers",
      oldDogma: "'Skip IV lytics whenever angio is downstairs—or bridge the exact same way in early and late windows.'",
      modernRule: "Bridge with IV TNK <4.5h (BRIDGE-TNK: 52.9% vs 44.1% mRS 0–2), but skip routine 4.5–24h bridging when rapid EVT is immediately available (TIMELESS, TNK-PLUS, ATTENTION LATE all neutral).",
      trials: ["BRIDGE-TNK", "TNK-PLUS", "ATTENTION LATE"],
      prompt: "Ask residents: Why does bridging IV TNK win in <4.5h (BRIDGE-TNK) yet turn neutral in 4.5–24h direct-EVT centers (TNK-PLUS / ATTENTION LATE)?"
    },
    {
      domain: "Extended-Window (4.5–24h) IV Thrombolysis",
      oldDogma: "'IV thrombolysis dies at 4.5 hours unless it's a DWI-FLAIR wake-up.'",
      modernRule: "CTP-guided IV TNK 0.25 mg/kg improves mRS 0–1 at 4.5–24h for LVO without EVT access (TRACE-III) and non-LVO with penumbra (OPTION); safe pre-EVT (TIMELESS).",
      trials: ["TRACE-III", "OPTION", "TIMELESS"],
      prompt: "Ask residents: Why do TIMELESS and TRACE-III complement rather than contradict each other?"
    },
    {
      domain: "Minor Non-Disabling Stroke w/ Visible Clot",
      oldDogma: "'DAPT for NIHSS 0–5—UNLESS CTA shows a vessel occlusion, then push lytics!'",
      modernRule: "Even WITH an intracranial occlusion, routine IV TNK failed in non-disabling NIHSS 0–5 and raised sICH/death (TEMPO-2). Use DAPT + Q1h neuro checks.",
      trials: ["TEMPO-2"],
      prompt: "Ask residents: What specific bedside tests prove an NIHSS 2 stroke is truly 'non-disabling'?"
    },
    {
      domain: "Angiographic 'TICI 3' Endpoint",
      oldDogma: "'Once the large artery opens on DSA (TICI 2c/3), reperfusion is complete.'",
      modernRule: "Macro-recanalization ≠ micro-reperfusion! Adjunct post-EVT IA lytic remains unsettled: ANGEL-TNK and CHOICE-2 raised mRS 0–1, POST-TNK and POST-UK were neutral, and CHOICE-2 found higher mortality. Not routine.",
      trials: ["ANGEL-TNK", "CHOICE-2", "POST-TNK", "POST-UK"],
      prompt: "Ask residents: Would you offer IA lytic after a TICI 2c result, given better mRS 0–1 but higher mortality in CHOICE-2?"
    },
    {
      domain: "Prehospital Ambulance Blood Pressure",
      oldDogma: "'Lowering high BP early in the ambulance is probably harmless or helpful.'",
      modernRule: "NEVER aggressively lower BP in undifferentiated ambulance stroke! INTERACT4 found it helps ICH (OR 0.75) but HARMS ischemic stroke (OR 1.30). Wait for CT!",
      trials: ["INTERACT4"],
      prompt: "Ask residents: How does a Mobile Stroke Unit (CT in the ambulance) flip the INTERACT4 equation?"
    },
    {
      domain: "Spontaneous Lobar ICH & Hyperacute Care",
      oldDogma: "'Surgery never improves functional outcomes in supratentorial ICH (STICH/MISTIE).'",
      modernRule: "Deliver <1h physiological care bundle (INTERACT3) AND consult neurosurgery <24h for 30–80 mL LOBAR ICH (ENRICH MIPS). Reverse anticoagulation by drug: warfarin with 4F-PCC + IV vitamin K, dabigatran with idarucizumab, factor Xa inhibitors with 4F-PCC considered.",
      trials: ["ENRICH", "INTERACT3", "ANNEXA-I"],
      prompt: "Ask residents: Why did trans-sulcal MIPS work in lobar cortex but not in deep basal ganglia?"
    }
  ],

  secondaryPrevention: {
    trials: [
      {
        id: "sp-chance-point",
        refs: [{ label: "CHANCE", doi: "10.1056/NEJMoa1215340" }, { label: "POINT", doi: "10.1056/NEJMoa1800410" }],
        name: "CHANCE & POINT",
        year: 2018,
        journal: "NEJM 2013 & 2018",
        verdict: "positive",
        verdictLabel: "Class I • 21-Day DAPT",
        n: 10051,
        window: "< 24 hours of Minor AIS / High-Risk TIA",
        headline: "Short-term Aspirin + Clopidogrel (21 days) significantly reduces 90-day recurrent ischemic stroke in minor non-cardioembolic AIS (NIHSS ≤3) or high-risk TIA (ABCD² ≥4).",
        pico: {
          p: "Acute minor ischemic stroke (NIHSS ≤3) or high-risk TIA (ABCD² ≥4) randomized within 24h (CHANCE N=5,170; POINT N=4,881).",
          i: "Clopidogrel 300–600 mg load then 75 mg daily + Aspirin (for 21d in CHANCE; 90d in POINT).",
          c: "Aspirin monotherapy.",
          o: "90-day recurrent stroke / major ischemic events."
        },
        metrics: { intVal: 5.0, ctrlVal: 6.5, effectStat: "CHANCE HR 0.68 (8.2% vs 11.7%) • POINT HR 0.75 (5.0% vs 6.5%), with major hemorrhage 0.9% vs 0.4%" },
        pearl: "Pooled CHANCE+POINT analysis found that most ischemic stroke prevention occurs in the first 21 days, while major hemorrhage accumulates linearly past day 21—the basis for stopping DAPT at 21 days.",
        pitfall: "Never leave minor-stroke patients on indefinite DAPT—write the exact 21-day stop date in the discharge summary.",
        socraticPrompt: "Why do guidelines specify 21 days of Aspirin + Clopidogrel even though POINT treated patients for 90 days?"
      },
      {
        id: "sp-inspires",
        refs: [{ label: "Paper", doi: "10.1056/NEJMoa2309137" }],
        name: "INSPIRES",
        year: 2023,
        journal: "NEJM 2023",
        verdict: "positive",
        verdictLabel: "Positive • Extends DAPT to 72h (ABCD² ≥4)",
        n: 6100,
        window: "< 72h (NIHSS ≤5 or TIA ABCD² ≥4)",
        headline: "Clopidogrel + Aspirin initiated up to 72 hours after symptom onset reduces 90-day stroke in mild atherosclerotic AIS (NIHSS ≤5) or high-risk TIA (ABCD² ≥4).",
        pico: {
          p: "Presumed atherosclerotic mild ischemic stroke (NIHSS ≤5) or high-risk TIA (ABCD² ≥4) presenting within 72 hours (not receiving thrombolysis/EVT).",
          i: "Clopidogrel 300 mg load then 75 mg daily (days 1–90) + Aspirin (days 1–21).",
          c: "Aspirin monotherapy.",
          o: "90-day new ischemic or hemorrhagic stroke."
        },
        metrics: { intVal: 7.3, ctrlVal: 9.2, effectStat: "HR 0.79 (95% CI 0.66–0.94), p = 0.008 • Mod-severe bleed 0.9% vs 0.4%" },
        pearl: "Useful for late-presenting ward/clinic patients (24–72h) who previously 'missed' the 24h CHANCE/POINT window—provided imaging supports atherosclerotic etiology (≥50% stenosis or multiple acute infarcts) with NIHSS ≤5 or TIA ABCD² ≥4.",
        pitfall: "Modest bleeding increase (0.9% vs 0.4%); step down aspirin after day 21.",
        socraticPrompt: "A patient with NIHSS 4 (or high-risk TIA with ABCD² ≥4) and atherosclerotic stenosis presents at hour 48. Which trial supports starting DAPT?"
      },
      {
        id: "sp-thales",
        refs: [{ label: "CHANCE-2", doi: "10.1056/NEJMoa2111749" }, { label: "THALES", doi: "10.1056/NEJMoa1916870" }],
        name: "CHANCE-2 & THALES",
        year: 2021,
        journal: "NEJM 2021 & 2020",
        verdict: "positive",
        verdictLabel: "Positive • 21d (CHANCE-2) / 30d (THALES) Ticagrelor DAPT",
        n: 17428,
        window: "< 24h (CHANCE-2: ABCD² ≥4 • THALES: ABCD² ≥6)",
        headline: "Ticagrelor + Aspirin for 21 days beats Clopidogrel + Aspirin in CYP2C19 LOF carriers (CHANCE-2: NIHSS ≤3 / TIA ABCD² ≥4), and 30 days beats Aspirin alone in NIHSS ≤5 or TIA ABCD² ≥6 (THALES).",
        pico: {
          p: "CHANCE-2 (N=6,412): Minor AIS (NIHSS ≤3) or high-risk TIA (ABCD² ≥4) <24h in CYP2C19 LOF carriers. THALES (N=11,016): Non-cardioembolic AIS (NIHSS ≤5) or high-risk TIA (ABCD² ≥6 or symptomatic ≥50% stenosis) <24h.",
          i: "CHANCE-2: Ticagrelor 180 mg load -> 90 mg BID + Aspirin for 21 DAYS (then Ticagrelor alone days 22–90). THALES: Ticagrelor + Aspirin for 30 DAYS.",
          c: "Clopidogrel + Aspirin × 21d (CHANCE-2) or Aspirin alone (THALES).",
          o: "90-day stroke (CHANCE-2); 30-day stroke/death (THALES)."
        },
        metrics: { intVal: 6.0, ctrlVal: 7.6, effectStat: "CHANCE-2 (21d DAPT): 6.0% vs 7.6% (HR 0.77, p=0.008) • THALES (30d DAPT): 5.5% vs 6.6% (HR 0.83, p=0.02; severe bleed 0.5% vs 0.1%)" },
        pearl: "Keep the durations distinct: CHANCE-2 uses 21 days of DAPT (mirroring CHANCE, followed by Ticagrelor monotherapy), whereas THALES used 30 days of DAPT. Especially valuable for CYP2C19 loss-of-function carriers (common in East/SE Asian populations) or clopidogrel non-responders.",
        pitfall: "Higher severe/intracranial bleeding (THALES 0.5% vs 0.1%) and dyspnea than clopidogrel—stop Aspirin strictly at day 21 (CHANCE-2) or day 30 (THALES).",
        socraticPrompt: "Why did CHANCE-2 stop Aspirin at Day 21 (continuing Ticagrelor alone through Day 90) rather than continuing dual therapy for 30 or 90 days?"
      },
      {
        id: "sp-sammpris",
        refs: [{ label: "SAMMPRIS", doi: "10.1056/NEJMoa1105335" }, { label: "CASSISS", doi: "10.1001/jama.2022.12000" }],
        name: "SAMMPRIS & CASSISS",
        year: 2022,
        journal: "NEJM 2011 / JAMA 2022",
        verdict: "positive",
        verdictLabel: "Class I • 90-Day DAPT for ICAD",
        n: 809,
        window: "Symptomatic 70–99% Intracranial Stenosis",
        headline: "Aggressive medical therapy—90 days of Aspirin + Clopidogrel, SBP <140, high-intensity statin—beats intracranial stenting for severe 70–99% ICAD.",
        pico: {
          p: "Recent TIA or stroke attributed to severe (70–99%) atherosclerotic stenosis of a major intracranial artery (MCA, ICA, basilar, vertebral).",
          i: "Intensive Medical Therapy (Aspirin 325 mg + Clopidogrel 75 mg × 90d, SBP <140, LDL <1.8 mmol/L [70 mg/dL], lifestyle) alone.",
          c: "Intracranial stenting + intensive medical therapy.",
          o: "30-day stroke/death or ipsilateral stroke beyond 30 days."
        },
        metrics: { intVal: 5.8, ctrlVal: 14.7, effectStat: "SAMMPRIS 30d stroke/death: 5.8% medical vs 14.7% stenting • CASSISS confirmed no stent benefit" },
        pearl: "The #1 exception to the 21-day DAPT rule AND the <130 BP rule: severe symptomatic 70–99% ICAD gets 90 days of DAPT and an initial SBP target of <140 mmHg!",
        pitfall: "Do not jump to intracranial stenting as first-line therapy, and avoid rapid BP drops below 130 mmHg in flow-limiting ICAD.",
        socraticPrompt: "How do both the DAPT duration and blood pressure target change when a stroke is caused by 80% M1 intracranial stenosis?"
      },
      {
        id: "sp-elan",
        refs: [{ label: "Paper", doi: "10.1056/NEJMoa2303048" }],
        name: "ELAN",
        year: 2023,
        journal: "NEJM 2023",
        verdict: "positive",
        verdictLabel: "Supports Early Imaging-Guided DOAC",
        n: 2013,
        window: "Minor/Mod <48h • Major Day 6–7",
        headline: "Early imaging-guided DOAC after AFib stroke: 30-day events 2.9% vs 4.1%. The confidence interval crosses zero, so benefit was likely but not certain.",
        pico: {
          p: "Acute ischemic stroke with atrial fibrillation across 103 stroke units (infarct sized on CT/MRI as minor ≤1.5 cm, moderate cortical branch, or major >1 territory/brainstem).",
          i: "Early DOAC: within 48h for minor/moderate stroke; Day 6–7 for major stroke.",
          c: "Later DOAC: Day 3–4 (minor), Day 6–7 (moderate), Day 12–14 (major).",
          o: "30-day composite of recurrent AIS, systemic embolism, major bleeding, sICH, or vascular death."
        },
        metrics: { intVal: 2.9, ctrlVal: 4.1, effectStat: "Risk difference -1.18% (95% CI -2.84% to +0.47%) • sICH 0.2% in BOTH arms!" },
        pearl: "Supports starting DOACs within 48 hours for minor/moderate AFib strokes: sICH was 0.2% in both arms (2 patients each).",
        pitfall: "Patients with frank parenchymal hematoma (PH1/PH2) were excluded; repeat imaging before Day 6–7 start in major infarcts.",
        socraticPrompt: "How did ELAN classify infarct size differently from the old NIHSS-based 1-3-6-12 rule?"
      },
      {
        id: "sp-optimas",
        refs: [{ label: "Paper", doi: "10.1016/S0140-6736(24)02197-4" }],
        name: "OPTIMAS",
        year: 2024,
        journal: "Lancet 2024",
        verdict: "positive",
        verdictLabel: "Non-Inferior • DOAC ≤4 Days",
        n: 3621,
        window: "≤ 4 days vs 7–14 days",
        headline: "Starting a DOAC within 4 days of AFib-related ischemic stroke (across a broad spectrum of severity) was non-inferior to delaying 7–14 days with no excess sICH.",
        pico: {
          p: "3,621 patients with acute ischemic stroke and atrial fibrillation across 100 UK hospitals (including moderate-to-severe strokes and post-thrombolysis patients).",
          i: "Early DOAC initiation within 4 days of symptom onset.",
          c: "Delayed DOAC initiation at Days 7–14.",
          o: "90-day composite of recurrent AIS, sICH, unclassifiable stroke, or systemic embolism."
        },
        metrics: { intVal: 3.3, ctrlVal: 3.3, effectStat: "Risk diff 0.000 (95% CI -0.011 to 0.012), p_noninferiority = 0.0003 • sICH 0.6% vs 0.7%" },
        pearl: "Pragmatic real-world confirmation: even without MRI infarct-volume measurements, starting DOACs within 4 days had similar sICH to delayed starts (0.6% vs 0.7%) and simplifies discharge planning.",
        pitfall: "Still exclude frank parenchymal hematoma (PH1/PH2) on imaging before starting anticoagulation.",
        socraticPrompt: "How does OPTIMAS simplify ward discharge logistics for general neurologists compared to waiting 14 days?"
      },
      {
        id: "sp-catalyst",
        refs: [{ label: "Paper", doi: "10.1016/S0140-6736(25)00439-8" }],
        name: "CATALYST",
        year: 2025,
        journal: "Lancet 2025 (IPD Meta-Analysis)",
        verdict: "positive",
        verdictLabel: "Positive • DOAC ≤4 Days",
        n: 5441,
        window: "≤ 4 days vs ≥ 5 days (Pooled 4 RCTs)",
        headline: "Individual participant data meta-analysis (ELAN, OPTIMAS, TIMING, START; N=5,441) found early DOAC (≤4d) reduced 30-day events (2.1% vs 3.0%) without a detected increase in sICH.",
        pico: {
          p: "5,441 patients with AFib-related acute ischemic stroke pooled from TIMING, ELAN, OPTIMAS, and START.",
          i: "Early DOAC initiation (≤ 4 days after stroke onset).",
          c: "Delayed DOAC initiation (≥ 5 days).",
          o: "30-day composite of recurrent ischemic stroke, sICH, or unclassified stroke."
        },
        metrics: { intVal: 2.1, ctrlVal: 3.0, effectStat: "OR 0.70 (95% CI 0.50–0.98), p = 0.039 • sICH 0.4% vs 0.4% (NO excess bleed!)" },
        pearl: "Strong evidence against the old '1-3-6-12 day rule': starting DOAC within 4 days prevents ~1 recurrent stroke per 110 patients in the first month with similar sICH (0.4% vs 0.4%).",
        pitfall: "Individualize large infarcts with frank parenchymal hematoma (PH) or uncontrolled hypertension; avoid LMWH bridging.",
        socraticPrompt: "Why did CATALYST achieve statistical superiority (p=0.039) when individual trials like OPTIMAS were powered for non-inferiority?"
      },
      {
        id: "sp-nascet",
        refs: [{ label: "NASCET", doi: "10.1056/NEJM199108153250701" }, { label: "CREST", doi: "10.1056/NEJMoa0912321" }],
        name: "NASCET & CREST",
        year: 2010,
        journal: "NEJM 1991 / NEJM 2010",
        verdict: "positive",
        verdictLabel: "Foundation • Symptomatic Carotid",
        n: 3161,
        window: "Symptomatic <14 Days Ideal",
        headline: "Endarterectomy reduces recurrent stroke in symptomatic 70–99% carotid stenosis (NNT ≈ 6); CEA carried less periprocedural stroke than CAS in CREST, and is preferred at ≥70 years.",
        pico: {
          p: "NASCET: Recent (<6 mo) hemispheric TIA or non-disabling stroke with ipsilateral carotid stenosis. CREST: CEA vs CAS head-to-head.",
          i: "Carotid Endarterectomy (CEA) or Carotid Artery Stenting (CAS) + medical therapy.",
          c: "Medical therapy (NASCET) or CEA vs CAS (CREST).",
          o: "Ipsilateral stroke (NASCET); periprocedural stroke/MI/death + 4y ipsilateral stroke (CREST)."
        },
        metrics: { intVal: 9.0, ctrlVal: 26.0, effectStat: "NASCET 70–99%: 2-yr ipsilateral stroke 9% vs 26% (ARR 17%, NNT ≈ 6) • CREST periprocedural: stroke 4.1% CAS vs 2.3% CEA; MI 1.1% vs 2.3%" },
        pearl: "Timing is everything in symptomatic carotid disease: pooled NASCET/ECST data showed NNT = 5 when operated within 14 days, climbing to NNT = 125 if delayed >12 weeks!",
        pitfall: "No surgical benefit in <50% stenosis or chronic total occlusion—treat medically!",
        socraticPrompt: "Why should a symptomatic 80% carotid stenosis patient be referred to Vascular Surgery / Neuro-IR BEFORE hospital discharge rather than as a routine 6-week clinic follow-up?"
      },
      {
        id: "sp-crest2",
        refs: [{ label: "Paper", doi: "10.1056/NEJMoa2508800" }],
        name: "CREST-2",
        year: 2025,
        journal: "NEJM 2025/2026",
        verdict: "positive",
        verdictLabel: "Stenting Positive • Endarterectomy Neutral",
        n: 2480,
        window: "Asymptomatic ≥70% Carotid Stenosis",
        headline: "Against modern Intensive Medical Management (IMM), CAS + IMM significantly lowered 4-year stroke/death (2.8% vs 6.0%), with more early strokes. CEA + IMM did not reach statistical significance (3.7% vs 5.3%).",
        pico: {
          p: "Two parallel observer-blinded RCTs across 155 centers enrolling asymptomatic severe (≥70%) carotid stenosis receiving protocolized Intensive Medical Management (IMM).",
          i: "Trial 1: CAS + IMM. Trial 2: CEA + IMM.",
          c: "Intensive Medical Management (IMM) alone (high-intensity statin, tight BP, antiplatelet, lifestyle coaching).",
          o: "4-year composite of periprocedural stroke/death or ipsilateral ischemic stroke."
        },
        metrics: { intVal: 2.8, ctrlVal: 6.0, effectStat: "CAS trial: 2.8% vs 6.0% (p = 0.02) • CEA trial: 3.7% vs 5.3% (p = 0.24) • Day 0–44: CAS 7 strokes + 1 death vs 0; CEA 9 vs 3 strokes" },
        pearl: "First, stroke risk on modern IMM alone is low (~1.3–1.5%/yr). Second, when revascularization IS pursued in asymptomatic ≥70% stenosis at high-volume centers, CAS showed a 4-year advantage whereas routine open CEA no longer showed automatic superiority over IMM.",
        pitfall: "The benefit of stenting comes later, but its strokes come early (7 strokes and 1 death by day 44, vs none on IMM alone). Tell patients both. Requires highly experienced low-complication operators (<3%) and >3–5 yr life expectancy; NEVER skip Intensive Medical Management!",
        socraticPrompt: "How does CREST-2 change your clinic conversation with an asymptomatic 74-year-old who has an incidental 75% ICA stenosis?"
      },
      {
        id: "sp-ecst2",
        refs: [{ label: "Paper", doi: "10.1016/S1474-4422(25)00107-3" }],
        name: "ECST-2",
        year: 2025,
        journal: "Lancet Neurol 2025",
        verdict: "neutral",
        verdictLabel: "Neutral • No Benefit Shown at 2 Years",
        n: 429,
        window: "Asymptomatic / Low-Risk ≥50% Stenosis",
        headline: "Over the first 2 years, adding carotid revascularization to Optimized Medical Therapy (OMT) showed no benefit in low-to-intermediate risk stenosis (≥50%).",
        pico: {
          p: "Asymptomatic or low-to-intermediate-risk symptomatic carotid stenosis ≥50% (predicted 5-year stroke risk <20% on Carotid Artery Risk [CAR] score).",
          i: "Immediate CEA or CAS + Optimized Medical Therapy.",
          c: "Optimized Medical Therapy alone.",
          o: "2-year hierarchical outcome: periprocedural death, fatal stroke or fatal MI; then non-fatal stroke; non-fatal MI; new silent infarct on imaging."
        },
        metrics: { intVal: null, ctrlVal: null, effectStat: "Win ratio 1.01 (95% CI 0.60–1.70), p = 0.97" },
        pearl: "Supports modern OMT alone (statin, BP, antiplatelet) for patients with a low or intermediate predicted stroke risk. With 429 patients and a wide confidence interval, it does not prove the two strategies are equal.",
        pitfall: "Does NOT apply to high-risk recent symptomatic 70–99% stenosis, which still needs urgent <14d revascularization.",
        socraticPrompt: "Which plaque and clinical features make an asymptomatic carotid stenosis 'high risk' vs. 'low risk'?"
      },
      {
        id: "sp-sps3",
        refs: [{ label: "Paper", doi: "10.1016/S0140-6736(13)60852-1" }],
        name: "SPS3 (BP Arm)",
        year: 2013,
        journal: "Lancet 2013",
        verdict: "positive",
        verdictLabel: "Supports SBP <130 • -63% ICH",
        n: 3020,
        window: "Outpatient Post-Lacunar Stroke (≥2 wks)",
        headline: "Targeting SBP <130 mmHg after recent lacunar stroke reduced all stroke by 19% (not significant) and intracerebral hemorrhage by 63%.",
        pico: {
          p: "3,020 patients with MRI-confirmed recent symptomatic lacunar (small-vessel) stroke randomized ≥2 weeks post-event.",
          i: "Lower systolic BP target (<130 mmHg).",
          c: "Higher systolic BP target (130–149 mmHg).",
          o: "All recurrent stroke (ischemic + hemorrhagic)."
        },
        metrics: { intVal: 2.25, ctrlVal: 2.77, effectStat: "All stroke HR 0.81 (p=0.08) • Intracerebral Hemorrhage HR 0.37 (63% RRR, p=0.03)!" },
        pearl: "Cornerstone of AHA/ASA's <130/80 mmHg outpatient post-stroke BP target! Tight BP control in small-vessel disease reduced intracerebral hemorrhage, but the reduction in all stroke was not significant (p = 0.08). Treatment-related serious adverse events were infrequent.",
        pitfall: "Start titration gradually once neurologically stable (>72h / outpatient)—not aggressively in the first 24 hours.",
        socraticPrompt: "Why did SPS3 show a 63% reduction in intracerebral hemorrhage with SBP <130 mmHg?"
      },
      {
        id: "sp-progress",
        refs: [{ label: "PROGRESS", doi: "10.1016/S0140-6736(01)06178-5" }, { label: "RESPECT", doi: "10.1001/jamaneurol.2019.2167" }],
        name: "PROGRESS & RESPECT",
        year: 2019,
        journal: "Lancet 2001 / JAMA Neurol 2019",
        verdict: "positive",
        verdictLabel: "Class I • Thiazide + ACEi/ARB <130/80",
        n: 7368,
        window: "Long-Term Secondary Stroke Prevention",
        headline: "BP lowering with Perindopril + Indapamide cut recurrent stroke by 43% (PROGRESS), and meta-analysis with RESPECT confirmed <130/80 mmHg reduces recurrent stroke by ~22%.",
        pico: {
          p: "Patients with prior ischemic stroke, ICH, or TIA (both hypertensive and normotensive in PROGRESS; N=6,105 + RESPECT N=1,263).",
          i: "Perindopril + Indapamide (PROGRESS) or intensive BP target <120/80 vs <140/90 (RESPECT).",
          c: "Placebo or standard BP target (<140/90).",
          o: "Recurrent stroke."
        },
        metrics: { intVal: 10.0, ctrlVal: 14.0, effectStat: "PROGRESS overall RRR 28% (95% CI 17–38%); perindopril + indapamide RRR 43% (30–54%) • RESPECT alone HR 0.73 (p = 0.15); pooled RR 0.78 (p = 0.02)" },
        pearl: "Note the pharmacology pearl from PROGRESS: ACEi monotherapy lowered BP only 5/3 mmHg with minimal stroke reduction, whereas ACEi + thiazide-like diuretic (Indapamide) lowered BP 12/5 mmHg and reduced recurrent stroke by 43%.",
        pitfall: "In clinic, combining a thiazide-like diuretic or CCB (amlodipine) with an ACEi/ARB achieves reliable BP control and lowers visit-to-visit BP variability.",
        socraticPrompt: "Why is a thiazide-like diuretic or dihydropyridine CCB preferred over a beta-blocker as first-line post-stroke antihypertensive therapy?"
      }
    ]
  }
};
