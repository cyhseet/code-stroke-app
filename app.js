// CodeStroke: Hyperacute Stroke Trials Resident Learning Engine
(function () {
  const DATA = window.STROKE_DATA;

  function safeGet(key, fallback) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? val : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function safeSet(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (_) {}
  }

  const state = {
    tab: "jmo",
    attendingMode: false,
    dark: safeGet("cs_dark", "0") === "1",
    // JMO Essentials
    jmoChecks: {},
    jmoTriage: {
      glucoseOk: "yes",    // yes | low
      ctResult: "no-bleed", // no-bleed | bleed | pending
      disabling: "yes",    // yes | minor
      window: "early",     // early (<4.5h) | late (4.5-24h) | over (>24h)
      lvo: "yes",          // yes | no
      lyticContra: "no"    // no | yes
    },
    // Simulator
    caseIdx: 0,
    stageIdx: 0,
    selectedOpt: null,
    solvedCases: JSON.parse(safeGet("cs_solved_cases", "{}")),
    // Matcher
    matcher: {
      pathway: "ais", // ais | ich | ems
      lkw: 3.5,
      vessel: "lvo", // lvo | mevo | nonlvo | basilar
      severity: "disabling", // disabling | minor
      core: "small", // small | large | ultralarge
      evtAccess: "yes", // yes | no
      ichLoc: "lobar", // lobar | deep
      ichWindow: "hyperacute", // ultra | hyperacute | early
      ichOac: "none" // none | fxa
    },
    // Explorer
    search: "",
    category: "all",
    verdictFilter: "all",
    compareIds: ["bridge-tnk", "tnk-plus", "attention-late"],
    activePresetTakeaway: DATA.presets[0].takeaway,
    // Flashcards & Quiz
    deckMode: "flashcards", // flashcards | quiz
    fcCategory: "All",
    fcIdx: 0,
    fcFlipped: false,
    fcRatings: JSON.parse(safeGet("cs_fc_ratings", "{}")),
    quizIdx: 0,
    quizAnswers: {},
    modalTrialId: null,
    // Live Literature Watch Feed
    feedView: "papers", // papers | trials
    feedTopic: "all",   // all | ivt | evt | ich | other
    feedLoading: false,
    feedStatus: "",
    feedData: JSON.parse(safeGet("cs_live_feed_v1", "null"))
  };

  function escHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(url) {
    return typeof url === "string" && /^https:\/\//i.test(url) ? url : "https://pubmed.ncbi.nlm.nih.gov/";
  }

  function classifyTopic(text) {
    const low = String(text || "").toLowerCase();
    if (/hemorrhage|haemorrhage|\bich\b|hematoma|haematoma|andexanet|factor viia|blood pressure|parafascicular/.test(low)) return "ich";
    if (/thrombectomy|endovascular|mevo|distal|large core|aspects|basilar|stent retriever/.test(low)) return "evt";
    if (/tenecteplase|alteplase|thrombolysis|thrombolytic|fibrinolysis|intra-arterial|bridging/.test(low)) return "ivt";
    return "other";
  }

  async function fetchWithTimeout(url, ms = 12000) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), ms);
    try {
      const res = await fetch(url, { signal: ctrl.signal, cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally {
      clearTimeout(timer);
    }
  }

  async function loadSnapshotFeed() {
    try {
      const snap = await fetchWithTimeout("latest-feed.json?t=" + Date.now(), 6000);
      if (snap && (Array.isArray(snap.papers) || Array.isArray(snap.trialsToWatch))) {
        if (!state.feedData || (snap.updatedAt && (!state.feedData.updatedAt || snap.updatedAt > state.feedData.updatedAt))) {
          state.feedData = snap;
          safeSet("cs_live_feed_v1", JSON.stringify(snap));
        }
      }
    } catch (_) {
      // Opening directly via file:// blocks relative fetch; live API call below still works when online.
    }
  }

  async function refreshLiveFeed(forceLive) {
    if (state.feedLoading) return;
    state.feedLoading = true;
    state.feedStatus = "Checking weekly snapshot & live Europe PMC / ClinicalTrials.gov feeds...";
    render();

    await loadSnapshotFeed();

    const TWELVE_HOURS = 12 * 60 * 60 * 1000;
    const lastMs = state.feedData && state.feedData.updatedAt ? Date.parse(state.feedData.updatedAt) : 0;
    const isFresh = lastMs && (Date.now() - lastMs) < TWELVE_HOURS && state.feedData && state.feedData.liveSynced;

    if (!forceLive && isFresh) {
      state.feedLoading = false;
      state.feedStatus = "Up to date (synced within the last 12 hours).";
      render();
      return;
    }

    const yearMin = Math.max(2024, new Date().getFullYear() - 2);
    const epmcQuery =
      '(("acute ischemic stroke" OR "intracerebral hemorrhage" OR "intracerebral haemorrhage" ' +
      'OR "large vessel occlusion" OR "medium vessel occlusion") ' +
      'AND ("thrombectomy" OR "tenecteplase" OR "alteplase" OR "thrombolysis" ' +
      'OR "minimally invasive" OR "blood pressure" OR "asundexian" OR "andexanet" OR "factor viia") ' +
      'AND ("trial" OR "randomized" OR "randomised")) ' +
      'AND (JOURNAL:"N Engl J Med" OR JOURNAL:"Lancet" OR JOURNAL:"Lancet Neurol" ' +
      'OR JOURNAL:"JAMA" OR JOURNAL:"JAMA Neurol" OR JOURNAL:"Stroke") ' +
      `AND PUB_YEAR:[${yearMin} TO 2030]`;

    const epmcUrl =
      "https://www.ebi.ac.uk/europepmc/webservices/rest/search?" +
      new URLSearchParams({ query: epmcQuery, format: "json", resultType: "lite", pageSize: "24", sort: "P_PDATE_D desc" }).toString();

    const ctUrl =
      "https://clinicaltrials.gov/api/v2/studies?" +
      new URLSearchParams({
        "query.cond": "Acute Ischemic Stroke OR Intracerebral Hemorrhage",
        "query.intr": "Tenecteplase OR Thrombectomy OR Alteplase OR Asundexian OR Factor VIIa OR Minimally Invasive",
        "filter.overallStatus": "RECRUITING,ACTIVE_NOT_RECRUITING,COMPLETED",
        "filter.advanced": "AREA[Phase]PHASE3 AND AREA[StudyType]INTERVENTIONAL",
        fields: "NCTId,BriefTitle,Acronym,OverallStatus,Phase,EnrollmentCount,PrimaryCompletionDate,LastUpdatePostDate,ConditionsModule,ArmsInterventionsModule",
        pageSize: "15",
        sort: "LastUpdatePostDate:desc"
      }).toString();

    const [epmcRes, ctRes] = await Promise.allSettled([fetchWithTimeout(epmcUrl), fetchWithTimeout(ctUrl)]);

    let papers = (state.feedData && state.feedData.papers) || [];
    let trialsToWatch = (state.feedData && state.feedData.trialsToWatch) || [];
    let liveOk = 0;

    if (epmcRes.status === "fulfilled" && epmcRes.value && epmcRes.value.resultList && Array.isArray(epmcRes.value.resultList.result)) {
      const seen = new Set();
      const parsed = [];
      for (const r of epmcRes.value.resultList.result) {
        const title = String(r.title || "").trim().replace(/\.$/, "");
        if (!title || seen.has(title.toLowerCase())) continue;
        seen.add(title.toLowerCase());
        const pmid = r.pmid || "";
        const doi = r.doi || "";
        const authRaw = String(r.authorString || "");
        const firstAuth = authRaw.includes(",") ? authRaw.split(",")[0] + " et al." : authRaw;
        parsed.push({
          id: pmid || doi || title.slice(0, 32),
          title,
          journal: r.journalTitle || r.source || "Journal",
          date: r.firstPublicationDate || String(r.pubYear || ""),
          authors: firstAuth,
          pmid,
          doi,
          openAccess: r.isOpenAccess === "Y" || !!r.pmcid,
          topic: classifyTopic(title),
          url: pmid ? `https://pubmed.ncbi.nlm.nih.gov/${pmid}/` : doi ? `https://doi.org/${doi}` : `https://europepmc.org/search?query=${encodeURIComponent(title)}`
        });
      }
      if (parsed.length > 0) {
        papers = parsed.slice(0, 20);
        liveOk += 1;
      }
    }

    if (ctRes.status === "fulfilled" && ctRes.value && Array.isArray(ctRes.value.studies)) {
      const parsedTrials = ctRes.value.studies.map(s => {
        const proto = s.protocolSection || {};
        const ident = proto.identificationModule || {};
        const st = proto.statusModule || {};
        const des = proto.designModule || {};
        const arms = proto.armsInterventionsModule || {};
        const nct = ident.nctId || "";
        const title = ident.briefTitle || "";
        const interventions = (arms.interventions || []).slice(0, 3).map(x => x.name).filter(Boolean);
        return {
          nctId: nct,
          acronym: ident.acronym || "",
          title,
          status: st.overallStatus || "UNKNOWN",
          enrollment: des.enrollmentInfo ? des.enrollmentInfo.count : null,
          primaryCompletion: st.primaryCompletionDateStruct ? st.primaryCompletionDateStruct.date : "",
          lastUpdated: st.lastUpdatePostDateStruct ? st.lastUpdatePostDateStruct.date : "",
          interventions,
          topic: classifyTopic(title + " " + interventions.join(" ")),
          url: `https://clinicaltrials.gov/study/${nct}`
        };
      }).filter(x => x.nctId);
      if (parsedTrials.length > 0) {
        trialsToWatch = parsedTrials;
        liveOk += 1;
      }
    }

    if (liveOk > 0) {
      state.feedData = {
        updatedAt: new Date().toISOString(),
        source: "Live Browser Sync (Europe PMC + ClinicalTrials.gov v2)",
        liveSynced: true,
        papers,
        trialsToWatch
      };
      safeSet("cs_live_feed_v1", JSON.stringify(state.feedData));
      state.feedStatus = `Live sync succeeded (${papers.length} papers, ${trialsToWatch.length} Phase III trials).`;
    } else if (state.feedData) {
      state.feedStatus = "Live API unreachable (offline or hospital firewall) — showing latest cached/weekly snapshot.";
    } else {
      state.feedStatus = "Could not reach live APIs right now — check internet connection and click Fetch Live Now.";
    }

    state.feedLoading = false;
    render();
  }

  if (state.dark) document.documentElement.classList.add("dark");

  function saveProgress() {
    safeSet("cs_solved_cases", JSON.stringify(state.solvedCases));
    safeSet("cs_fc_ratings", JSON.stringify(state.fcRatings));
  }

  function calcNNT(intVal, ctrlVal) {
    const diff = Math.abs(intVal - ctrlVal);
    if (diff < 1.0) return null;
    return Math.round(100 / diff);
  }

  function verdictBadge(verdict, label) {
    const cls = verdict === "positive" ? "badge-pos" : verdict === "neutral" ? "badge-neu" : "badge-neg";
    return `<span class="badge ${cls}">${label}</span>`;
  }

  // Custom SVG neuroimaging visualizers per clinical scenario
  function renderImagingSVG(type) {
    const configs = {
      "large-core": {
        caption: "Axial NCCT Schematic: Extensive R MCA hypoattenuation (ASPECTS 2) + Proximal R M1 Clot",
        svg: `<svg viewBox="0 0 280 155" width="100%" height="150">
          <rect width="280" height="155" rx="10" fill="#0f172a"/>
          <ellipse cx="140" cy="78" rx="62" ry="58" fill="#334155" stroke="#94a3b8" stroke-width="2.5"/>
          <line x1="140" y1="20" x2="140" y2="136" stroke="#64748b" stroke-dasharray="3,2"/>
          <!-- Large dark ischemic core on radiological right (viewer left) -->
          <path d="M84,52 Q98,32 134,42 L134,112 Q92,118 82,82 Z" fill="#090d16" opacity="0.88" stroke="#ef4444" stroke-width="1.5"/>
          <circle cx="126" cy="76" r="5" fill="#ef4444"/>
          <text x="16" y="24" fill="#f8fafc" font-size="11" font-weight="700">R</text>
          <text x="254" y="24" fill="#94a3b8" font-size="11">L</text>
          <text x="86" y="79" fill="#fca5a5" font-size="10" font-weight="700">ASPECTS 2</text>
          <text x="150" y="146" fill="#38bdf8" font-size="10">R M1 Occlusion</text>
        </svg>`
      },
      "mevo": {
        caption: "CTA + CTP Schematic: Distal Left M3 Cortical Branch Clot • 28 mL Focal Wedge",
        svg: `<svg viewBox="0 0 280 155" width="100%" height="150">
          <rect width="280" height="155" rx="10" fill="#0f172a"/>
          <ellipse cx="140" cy="78" rx="62" ry="58" fill="#334155" stroke="#94a3b8" stroke-width="2.5"/>
          <line x1="140" y1="20" x2="140" y2="136" stroke="#64748b" stroke-dasharray="3,2"/>
          <path d="M140,78 L168,72 L185,84 L194,96" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
          <path d="M178,78 Q200,74 198,104 Q182,108 174,88 Z" fill="#f59e0b" opacity="0.55"/>
          <circle cx="185" cy="85" r="4.5" fill="#ef4444"/>
          <text x="186" y="68" fill="#fde68a" font-size="10" font-weight="700">M3 MeVO</text>
          <text x="16" y="144" fill="#94a3b8" font-size="10">Core 0 mL • Penumbra 28 mL</text>
        </svg>`
      },
      "penumbra": {
        caption: "Automated CTP Mismatch: Core 14 mL (Red) vs Salvageable Penumbra 92 mL (Green)",
        svg: `<svg viewBox="0 0 280 155" width="100%" height="150">
          <rect width="280" height="155" rx="10" fill="#0f172a"/>
          <ellipse cx="95" cy="78" rx="50" ry="50" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
          <path d="M98,34 Q142,42 142,82 Q138,116 98,120 Z" fill="#10b981" opacity="0.5"/>
          <circle cx="114" cy="76" r="11" fill="#ef4444"/>
          <text x="160" y="54" fill="#f8fafc" font-size="11" font-weight="700">Mismatch 6.6x</text>
          <rect x="160" y="66" width="18" height="10" rx="2" fill="#ef4444"/>
          <text x="184" y="75" fill="#cbd5e1" font-size="10">Core: 14 mL</text>
          <rect x="160" y="84" width="95" height="10" rx="2" fill="#10b981"/>
          <text x="160" y="110" fill="#6ee7b7" font-size="10">Tmax&gt;6s: 92 mL</text>
          <text x="160" y="128" fill="#f59e0b" font-size="10" font-weight="700">No EVT Access (&gt;8h)</text>
        </svg>`
      },
      "macro-micro": {
        caption: "Angiographic Macro-Reperfusion (eTICI 2c) vs Capillary Microthrombi ('No-Reflow')",
        svg: `<svg viewBox="0 0 280 155" width="100%" height="150">
          <rect width="280" height="155" rx="10" fill="#0f172a"/>
          <path d="M35,80 L125,80" stroke="#38bdf8" stroke-width="7" stroke-linecap="round"/>
          <path d="M125,80 L185,48 M125,80 L195,80 M125,80 L185,112" stroke="#38bdf8" stroke-width="4"/>
          <circle cx="212" cy="44" r="3.5" fill="#ef4444"/><circle cx="224" cy="54" r="3.5" fill="#ef4444"/>
          <circle cx="222" cy="80" r="3.5" fill="#ef4444"/><circle cx="212" cy="115" r="3.5" fill="#ef4444"/>
          <text x="32" y="62" fill="#7dd3fc" font-size="10" font-weight="700">Open M1 Trunk</text>
          <text x="172" y="28" fill="#fca5a5" font-size="10" font-weight="700">Capillary Microthrombi</text>
          <text x="32" y="142" fill="#cbd5e1" font-size="10">Target of Bridging TNK + Post-EVT IA Lysis</text>
        </svg>`
      },
      "minor-clot": {
        caption: "NIHSS 2 (Non-Disabling) • Distal R M2 Occlusion w/ Rich Pial Collaterals",
        svg: `<svg viewBox="0 0 280 155" width="100%" height="150">
          <rect width="280" height="155" rx="10" fill="#0f172a"/>
          <ellipse cx="140" cy="78" rx="58" ry="54" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="102" cy="68" r="5" fill="#f59e0b"/>
          <path d="M88,48 Q78,68 90,92" fill="none" stroke="#10b981" stroke-width="2.5" stroke-dasharray="3,2"/>
          <text x="16" y="30" fill="#fde68a" font-size="10.5" font-weight="700">NIHSS = 2 (Non-Disabling)</text>
          <text x="16" y="142" fill="#6ee7b7" font-size="10">Strong Pial Collaterals • ASPECTS 10</text>
        </svg>`
      },
      "ich-lobar": {
        caption: "ED NCCT: 52 mL Superficial Right Parietal LOBAR Hyperdense ICH (30–80 mL Window)",
        svg: `<svg viewBox="0 0 280 155" width="100%" height="150">
          <rect width="280" height="155" rx="10" fill="#0f172a"/>
          <ellipse cx="140" cy="78" rx="62" ry="58" fill="#334155" stroke="#94a3b8" stroke-width="2.5"/>
          <line x1="145" y1="20" x2="145" y2="136" stroke="#64748b" stroke-dasharray="3,2"/>
          <ellipse cx="102" cy="66" rx="22" ry="26" fill="#f8fafc" stroke="#ef4444" stroke-width="2.5"/>
          <text x="86" y="70" fill="#dc2626" font-size="10" font-weight="800">52 mL</text>
          <text x="16" y="143" fill="#fca5a5" font-size="10" font-weight="700">Superficial Lobar ICH • Trans-Sulcal Access</text>
        </svg>`
      },
      "ich-deep": {
        caption: "Factor Xa-Associated Deep Left Thalamic ICH (22 mL) w/ CTA 'Spot Sign'",
        svg: `<svg viewBox="0 0 280 155" width="100%" height="150">
          <rect width="280" height="155" rx="10" fill="#0f172a"/>
          <ellipse cx="140" cy="78" rx="62" ry="58" fill="#334155" stroke="#94a3b8" stroke-width="2.5"/>
          <ellipse cx="158" cy="80" rx="14" ry="16" fill="#f8fafc" stroke="#f59e0b" stroke-width="2"/>
          <circle cx="162" cy="77" r="3.5" fill="#ef4444"/>
          <text x="16" y="28" fill="#fde68a" font-size="10.5" font-weight="700">Apixaban 4h Ago • Spot Sign (+)</text>
          <text x="16" y="143" fill="#cbd5e1" font-size="10">Deep Thalamic Location • Reversal Trade-Off</text>
        </svg>`
      },
      "prevention": {
        caption: "Intrinsic FXIa Amplification (Thrombosis) vs Extrinsic TF-VIIa (Hemostasis)",
        svg: `<svg viewBox="0 0 280 155" width="100%" height="150">
          <rect width="280" height="155" rx="10" fill="#0f172a"/>
          <rect x="18" y="32" width="112" height="86" rx="8" fill="#1e293b" stroke="#ef4444"/>
          <text x="28" y="54" fill="#fca5a5" font-size="10.5" font-weight="700">FXIa Loop Blocked</text>
          <text x="28" y="74" fill="#cbd5e1" font-size="10">Pathologic Clot</text>
          <text x="28" y="92" fill="#6ee7b7" font-size="10" font-weight="700">-26% Recurrent AIS</text>
          <rect x="150" y="32" width="112" height="86" rx="8" fill="#1e293b" stroke="#10b981"/>
          <text x="160" y="54" fill="#6ee7b7" font-size="10.5" font-weight="700">TF / VIIa Spared</text>
          <text x="160" y="74" fill="#cbd5e1" font-size="10">Hemostatic Plug</text>
          <text x="160" y="92" fill="#38bdf8" font-size="10" font-weight="700">No Excess Bleed!</text>
        </svg>`
      }
    };
    const cfg = configs[type] || configs["large-core"];
    return `<div>${cfg.svg}<div style="font-size:11.5px;color:var(--text-muted);margin-top:6px;">${cfg.caption}</div></div>`;
  }

  // Bedside Matcher Logic Engine
  function evaluateMatcher() {
    const m = state.matcher;
    const recs = [];
    const trialIds = new Set();

    if (m.pathway === "ems") {
      recs.push({
        tone: "neg",
        title: "HOLD Aggressive Ambulance BP Lowering (Wait for CT!)",
        detail: "In undifferentiated suspected stroke without Mobile Stroke Unit CT, lowering SBP to 130–140 mmHg HARMS acute ischemic stroke (OR 1.30) while helping ICH (OR 0.75). Treat prehospital BP only if extreme (e.g., >220/120 mmHg or systemic emergency)."
      });
      trialIds.add("interact4");
      return { recs, trialIds: Array.from(trialIds) };
    }

    if (m.pathway === "ich") {
      recs.push({
        tone: "pos",
        title: "Activate <1-Hour Hyperacute ICH Care Bundle Immediately",
        detail: "Target SBP 130–140 mmHg within 60 min (avoid <130), strict glucose control, temperature ≤37.5°C, and urgent anticoagulation reversal (INTERACT3: cOR 0.86, NNT ≈ 35)."
      });
      trialIds.add("interact3");
      if (m.ichWindow === "ultra") trialIds.add("interact4");

      if (m.ichLoc === "lobar") {
        recs.push({
          tone: "pos",
          title: "Urgent Neurosurgery Consult for <24h Minimally Invasive Evacuation (MIPS)",
          detail: "For 30–80 mL supratentorial LOBAR ICH, ENRICH proved trans-sulcal MIPS within 24h significantly improves 180-day functional outcomes (+0.127 UW-mRS in lobar)."
        });
        trialIds.add("enrich");
      } else {
        recs.push({
          tone: "neu",
          title: "Avoid Routine Evacuation for Deep Basal Ganglia / Thalamic ICH",
          detail: "ENRICH stopped anterior basal ganglia enrollment early for futility; focus on the INTERACT3 medical bundle and EVD if obstructive hydrocephalus develops."
        });
        trialIds.add("enrich");
      }

      if (m.ichOac === "fxa") {
        recs.push({
          tone: "neu",
          title: "Factor Xa Reversal Nuance: Hemostasis vs Thrombotic Rebound",
          detail: "ANNEXA-I showed Andexanet alfa beat usual care/4F-PCC on 12h hemostatic efficacy (67.0% vs 53.1%) when <15h from last dose, BUT doubled thrombotic events (10.3% vs 5.6%) with no 30d mRS gain. Weigh baseline thrombotic history."
        });
        trialIds.add("annexa-i");
      }
      return { recs, trialIds: Array.from(trialIds) };
    }

    // AIS Pathway
    if (m.severity === "minor") {
      recs.push({
        tone: "neg",
        title: "Avoid Routine IV Tenecteplase & EVT in Truly Non-Disabling Minor Stroke (NIHSS 0–5)",
        detail: "Even WITH a visible intracranial occlusion on CTA, TEMPO-2 proved routine IV TNK failed to improve recovery (72% vs 75%) and raised sICH (2.0% vs 0.4%) & mortality. Load DAPT + monitor Q1h for any clinical worsening."
      });
      trialIds.add("tempo-2");
      trialIds.add("oceanic-stroke");
      return { recs, trialIds: Array.from(trialIds) };
    }

    // Disabling AIS — IV Thrombolysis check
    if (m.lkw <= 4.5) {
      if ((m.vessel === "lvo" || m.vessel === "basilar") && m.evtAccess === "yes") {
        recs.push({
          tone: "pos",
          title: "Bridge with IV Tenecteplase (0.25 mg/kg) -> Do NOT Skip for Direct EVT!",
          detail: "BRIDGE-TNK (NEJM 2025) proved IV TNK + EVT significantly increased 90d mRS 0–2 over Direct EVT alone (52.9% vs 44.1%, p=0.04) without delaying puncture."
        });
        trialIds.add("bridge-tnk");
      } else {
        recs.push({
          tone: "pos",
          title: "Standard <4.5h IV Tenecteplase (0.25 mg/kg single bolus)",
          detail: "First-line medical reperfusion for disabling ischemic stroke within 4.5 hours (especially critical in MeVO where distal EVT is unhelpful)."
        });
      }
    } else {
      // 4.5 to 24h IVT
      if (m.vessel === "lvo" && m.evtAccess === "no") {
        recs.push({
          tone: "pos",
          title: "Extended-Window (4.5–24h) CTP-Guided IV Tenecteplase Recommended!",
          detail: "Without timely EVT access, TRACE-III proved IV TNK (with favorable perfusion mismatch) boosts 90d mRS 0–1 from 24.2% to 33.0% (RR 1.37)."
        });
        trialIds.add("trace-3");
      } else if (m.vessel === "lvo" && m.evtAccess === "yes") {
        recs.push({
          tone: "neu",
          title: "Prioritize Direct Rapid EVT; Routine 4.5–24h Bridging TNK Neutral (TIMELESS & TNK-PLUS)",
          detail: "Both TIMELESS (acOR 1.13) and TNK-PLUS (JAMA 2026: mRS 0–2 44.2% vs 43.2%, p=0.89; sICH 5.1% vs 2.6%) showed routine late IV TNK before immediate EVT does not add functional gain. Reserve late TNK for spokes without rapid EVT (TRACE-III)."
        });
        trialIds.add("tnk-plus");
        trialIds.add("timeless");
        trialIds.add("trace-3");
      } else if (m.vessel === "basilar") {
        recs.push({
          tone: "neu",
          title: "Late Basilar Occlusion (4.5–24h): Prioritize Rapid EVT Over Routine Bridging TNK (ATTENTION LATE)",
          detail: "ATTENTION LATE (JAMA 2026) showed pre-EVT IV TNK in 4.5–24h moderate-to-severe basilar occlusion (NIHSS ≥10) did not improve 90d mRS 0–2 (30.3% vs 30.5%; mortality 40% vs 43%). Focus on rapid mechanical thrombectomy!"
        });
        trialIds.add("attention-late");
      } else if (m.vessel === "nonlvo" || m.vessel === "mevo") {
        recs.push({
          tone: "pos",
          title: "Consider CTP-Guided Late-Window IV Tenecteplase (OPTION 2026)",
          detail: "For 4.5–24h non-LVO / MeVO stroke with salvageable penumbra on CTP, OPTION (JAMA 2026) showed IV TNK raised 90d mRS 0–1 (43.6% vs 34.2%, p=0.007; sICH 2.8% vs 0%)."
        });
        trialIds.add("option");
      }
    }

    // Disabling AIS — Thrombectomy check
    if (m.vessel === "mevo" || m.vessel === "nonlvo") {
      recs.push({
        tone: "neg",
        title: "Avoid Routine Mechanical Thrombectomy for Medium/Distal Occlusions",
        detail: "ESCAPE-MeVO, DISTAL, and DISCOUNT (2025) unanimously showed NO disability benefit from routine MeVO/DVO thrombectomy, with higher sICH and higher 90d mortality (13.3% vs 8.4% in ESCAPE-MeVO)."
      });
      trialIds.add("escape-mevo");
      trialIds.add("distal");
      trialIds.add("discount");
    } else if (m.vessel === "lvo" || m.vessel === "basilar") {
      if (m.core === "small") {
        recs.push({
          tone: "pos",
          title: "Proceed Urgently to Mechanical Thrombectomy + Consider Post-EVT Micro-Reperfusion",
          detail: "Class I indication. If presenting 4.5–24h (no prior IVT) and achieving eTICI ≥2b50, ANGEL-TNK & CHOICE-2 (2026) show adjunct intra-arterial thrombolysis clears capillary no-reflow (+14–15% mRS 0–1)."
        });
        trialIds.add("angel-tnk");
        trialIds.add("choice-2");
      } else if (m.core === "large") {
        recs.push({
          tone: "pos",
          title: "Large Core (ASPECTS 3–5) Is Class I EVT Eligible! (No CTP Needed <12h)",
          detail: "SELECT2, ANGEL-ASPECT, and TENSION proved large-core EVT doubles/triples independence and reduces mortality. Per TENSION, routine NCCT ASPECTS 3–5 suffices within 12h without waiting for CTP."
        });
        trialIds.add("select2");
        trialIds.add("angel-aspect");
        trialIds.add("tension");
        trialIds.add("tesla");
      } else if (m.core === "ultralarge") {
        if (m.lkw <= 6.5) {
          recs.push({
            tone: "pos",
            title: "Early Window (<6.5h) ASPECTS 0–2 Still Benefits from EVT! (LASTE)",
            detail: "In LASTE (56% ASPECTS 0–2, <6.5h), EVT cut 90-day mortality from 55.5% to 36.1% and nearly tripled mRS 0–3 ambulation (33.5% vs 12.2%)."
          });
          trialIds.add("laste");
        } else {
          recs.push({
            tone: "neu",
            title: "Caution in Late (>6.5h) ASPECTS 0–2: Individualize by Clinical-Core / Flap",
            detail: "LASTE enrolled <6.5h; TESLA (NCCT ASPECTS 2–5 <24h) showed attenuated 90d gain in frank hypodense cores though 1-year recovery favored EVT. Avoid EVT in pan-hemispheric frank dark demarcated necrosis."
          });
          trialIds.add("laste");
          trialIds.add("tesla");
        }
      }
    }

    return { recs, trialIds: Array.from(trialIds) };
  }

  function renderSimulator() {
    const c = DATA.cases[state.caseIdx];
    const stg = c.stages[state.stageIdx];
    const solvedCount = Object.keys(state.solvedCases).length;

    return `
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;">
        ${DATA.cases.map((item, i) => {
          const done = state.solvedCases[item.id] ? "✓ " : "";
          const active = i === state.caseIdx ? "active" : "";
          return `<button class="chip ${active}" data-action="pick-case" data-idx="${i}">${done}Case ${i + 1}: ${item.tag}</button>`;
        }).join("")}
      </div>

      <div class="grid-2">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <span class="badge badge-info">${c.difficulty}</span>
            <span style="font-size:12px;color:var(--text-muted);">Stage ${state.stageIdx + 1} of ${c.stages.length} • ${solvedCount}/${DATA.cases.length} Cases Completed</span>
          </div>
          <h2 style="margin:0 0 10px;font-size:17px;">${c.title}</h2>
          <div class="pager-banner">📟 ${c.pager}</div>
          <div class="vitals-strip">
            <div class="vital-box"><span>Last Known Well</span><strong>${c.vitals.lkw}</strong></div>
            <div class="vital-box"><span>NIHSS</span><strong>${c.vitals.nihss}</strong></div>
            <div class="vital-box"><span>Blood Pressure</span><strong>${c.vitals.bp}</strong></div>
            <div class="vital-box"><span>Home Meds</span><strong>${c.vitals.meds}</strong></div>
          </div>
          ${renderImagingSVG(c.imagingType)}
          <div style="margin-top:10px;padding:10px 12px;border-radius:8px;background:var(--surface-alt);font-size:12.5px;">
            <strong>Imaging Readout:</strong> ${c.imagingSummary}
          </div>
        </div>

        <div class="card">
          <div style="font-weight:700;font-size:14.5px;margin-bottom:12px;">${stg.prompt}</div>
          <div>
            ${stg.options.map((opt, idx) => {
              let cls = "";
              if (state.selectedOpt !== null) {
                if (opt.correct) cls = "correct";
                else if (idx === state.selectedOpt) cls = "wrong";
              }
              return `<button class="option-btn ${cls}" ${state.selectedOpt !== null ? "disabled" : ""} data-action="answer-case" data-idx="${idx}">
                <strong>${String.fromCharCode(65 + idx)}.</strong> ${opt.label}
              </button>`;
            }).join("")}
          </div>

          ${state.selectedOpt !== null ? `
            <div style="margin-top:12px;padding:12px 14px;border-radius:10px;background:${stg.options[state.selectedOpt].correct ? "var(--success-soft)" : "var(--danger-soft)"};border:1px solid var(--border);">
              <div style="font-weight:700;margin-bottom:4px;">
                ${stg.options[state.selectedOpt].correct ? "✅ Strong Call!" : "⚠️ Teaching Moment — Review the Trial Signal:"}
              </div>
              <div style="font-size:13px;">${stg.options[state.selectedOpt].feedback}</div>
              <div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center;">
                <span style="font-size:11.5px;color:var(--text-muted);font-weight:600;">Inspect Anchor Trials:</span>
                ${stg.linkedTrials.map(tid => {
                  const t = DATA.trials.find(x => x.id === tid);
                  return t ? `<button class="btn" style="padding:4px 9px;font-size:11.5px;" data-action="open-modal" data-tid="${t.id}">📊 ${t.name} (${t.year})</button>` : "";
                }).join("")}
              </div>
            </div>

            ${state.attendingMode ? `<div class="attending-callout"><strong>👩‍⚕️ Attending Rounds Prompt:</strong> ${c.attendingNote}</div>` : ""}

            <div style="margin-top:14px;display:flex;justify-content:flex-end;gap:8px;">
              ${state.stageIdx < c.stages.length - 1
                ? `<button class="btn btn-primary" data-action="next-stage">Continue to Stage ${state.stageIdx + 2} →</button>`
                : `<button class="btn btn-primary" data-action="next-case">Next Pager Case →</button>`
              }
            </div>
          ` : `
            ${state.attendingMode ? `<div class="attending-callout"><strong>👩‍⚕️ Attending Facilitator Tip:</strong> Have a PGY-2 commit to an option aloud before clicking, then ask which 2024–2026 trial backs their choice. (${c.attendingNote})</div>` : ""}
          `}
        </div>
      </div>
    `;
  }

  function renderMatcher() {
    const m = state.matcher;
    const { recs, trialIds } = evaluateMatcher();
    const winBadge = m.lkw <= 4.5 ? "<4.5h Standard Window" : m.lkw <= 6.5 ? "4.5–6.5h Early-Extended" : m.lkw <= 12 ? "6.5–12h Mid-Extended" : "12–24h Late Window";

    return `
      <div class="grid-2">
        <div class="card">
          <h2 style="margin:0 0 4px;font-size:16.5px;">🧭 Bedside Patient-to-Trial Configurator</h2>
          <p style="margin:0 0 14px;font-size:12.5px;color:var(--text-muted);">Dial in your patient's real-time presentation to synthesize 2023–2026 RCT guidance.</p>

          <div style="margin-bottom:14px;">
            <label style="font-size:12px;font-weight:700;display:block;margin-bottom:6px;">1. Clinical Scenario Pathway</label>
            <div class="chip-group">
              <button class="chip ${m.pathway === "ais" ? "active" : ""}" data-action="set-matcher" data-key="pathway" data-val="ais">Acute Ischemic Stroke (AIS)</button>
              <button class="chip ${m.pathway === "ich" ? "active" : ""}" data-action="set-matcher" data-key="pathway" data-val="ich">Intracerebral Hemorrhage (ICH)</button>
              <button class="chip ${m.pathway === "ems" ? "active" : ""}" data-action="set-matcher" data-key="pathway" data-val="ems">Prehospital Ambulance (No CT)</button>
            </div>
          </div>

          ${m.pathway === "ais" ? `
            <div style="margin-bottom:14px;padding:10px 12px;border-radius:10px;background:var(--surface-alt);">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                <label style="font-size:12px;font-weight:700;">2. Time from Last Known Well: <span style="color:var(--primary);">${m.lkw} hrs</span></label>
                <span class="badge badge-info">${winBadge}</span>
              </div>
              <input type="range" min="0.5" max="24" step="0.5" value="${m.lkw}" id="lkw-slider" style="width:100%;accent-color:var(--primary);" />
            </div>

            <div style="margin-bottom:12px;">
              <label style="font-size:12px;font-weight:700;display:block;margin-bottom:6px;">3. Deficit Severity</label>
              <div class="chip-group">
                <button class="chip ${m.severity === "disabling" ? "active" : ""}" data-action="set-matcher" data-key="severity" data-val="disabling">Disabling Deficit (NIHSS ≥ 6 or disabling)</button>
                <button class="chip ${m.severity === "minor" ? "active" : ""}" data-action="set-matcher" data-key="severity" data-val="minor">Minor Non-Disabling (NIHSS 0–5)</button>
              </div>
            </div>

            <div style="margin-bottom:12px;">
              <label style="font-size:12px;font-weight:700;display:block;margin-bottom:6px;">4. CTA Occlusion Territory</label>
              <div class="chip-group">
                <button class="chip ${m.vessel === "lvo" ? "active" : ""}" data-action="set-matcher" data-key="vessel" data-val="lvo">Proximal LVO (ICA / M1)</button>
                <button class="chip ${m.vessel === "basilar" ? "active" : ""}" data-action="set-matcher" data-key="vessel" data-val="basilar">Basilar Artery LVO</button>
                <button class="chip ${m.vessel === "mevo" ? "active" : ""}" data-action="set-matcher" data-key="vessel" data-val="mevo">Medium/Distal (M2/M3/A2/P2)</button>
                <button class="chip ${m.vessel === "nonlvo" ? "active" : ""}" data-action="set-matcher" data-key="vessel" data-val="nonlvo">Non-LVO w/ CTP Penumbra</button>
              </div>
            </div>

            <div style="margin-bottom:12px;">
              <label style="font-size:12px;font-weight:700;display:block;margin-bottom:6px;">5. Baseline Ischemic Core (ASPECTS)</label>
              <div class="chip-group">
                <button class="chip ${m.core === "small" ? "active" : ""}" data-action="set-matcher" data-key="core" data-val="small">Small/Mod (ASPECTS 6–10)</button>
                <button class="chip ${m.core === "large" ? "active" : ""}" data-action="set-matcher" data-key="core" data-val="large">Large Core (ASPECTS 3–5)</button>
                <button class="chip ${m.core === "ultralarge" ? "active" : ""}" data-action="set-matcher" data-key="core" data-val="ultralarge">Ultra-Large (ASPECTS 0–2)</button>
              </div>
            </div>

            <div>
              <label style="font-size:12px;font-weight:700;display:block;margin-bottom:6px;">6. Thrombectomy Access</label>
              <div class="chip-group">
                <button class="chip ${m.evtAccess === "yes" ? "active" : ""}" data-action="set-matcher" data-key="evtAccess" data-val="yes">Mothership / Rapid EVT Available</button>
                <button class="chip ${m.evtAccess === "no" ? "active" : ""}" data-action="set-matcher" data-key="evtAccess" data-val="no">Spoke Without Timely EVT Access</button>
              </div>
            </div>
          ` : m.pathway === "ich" ? `
            <div style="margin-bottom:12px;">
              <label style="font-size:12px;font-weight:700;display:block;margin-bottom:6px;">2. Hematoma Location (30–80 mL)</label>
              <div class="chip-group">
                <button class="chip ${m.ichLoc === "lobar" ? "active" : ""}" data-action="set-matcher" data-key="ichLoc" data-val="lobar">Supratentorial LOBAR</button>
                <button class="chip ${m.ichLoc === "deep" ? "active" : ""}" data-action="set-matcher" data-key="ichLoc" data-val="deep">Deep Basal Ganglia / Thalamus</button>
              </div>
            </div>
            <div style="margin-bottom:12px;">
              <label style="font-size:12px;font-weight:700;display:block;margin-bottom:6px;">3. Time from Symptom Onset</label>
              <div class="chip-group">
                <button class="chip ${m.ichWindow === "ultra" ? "active" : ""}" data-action="set-matcher" data-key="ichWindow" data-val="ultra">&lt; 2 Hours</button>
                <button class="chip ${m.ichWindow === "hyperacute" ? "active" : ""}" data-action="set-matcher" data-key="ichWindow" data-val="hyperacute">2 – 6 Hours</button>
                <button class="chip ${m.ichWindow === "early" ? "active" : ""}" data-action="set-matcher" data-key="ichWindow" data-val="early">6 – 24 Hours</button>
              </div>
            </div>
            <div>
              <label style="font-size:12px;font-weight:700;display:block;margin-bottom:6px;">4. Anticoagulation Status</label>
              <div class="chip-group">
                <button class="chip ${m.ichOac === "none" ? "active" : ""}" data-action="set-matcher" data-key="ichOac" data-val="none">Spontaneous (No OAC)</button>
                <button class="chip ${m.ichOac === "fxa" ? "active" : ""}" data-action="set-matcher" data-key="ichOac" data-val="fxa">Oral Factor Xa Inhibitor (&lt;15h)</button>
              </div>
            </div>
          ` : `
            <div style="padding:12px;border-radius:10px;background:var(--surface-alt);font-size:13px;">
              <strong>Scenario:</strong> Paramedics are evaluating a patient with acute focal motor deficit (SBP 192/104 mmHg) 40 minutes from symptom onset in a standard ambulance without onboard CT imaging.
            </div>
          `}
        </div>

        <div class="card">
          <h3 style="margin:0 0 10px;font-size:16px;">⚡ Real-Time Evidence Synthesis</h3>
          ${recs.map(r => {
            const bg = r.tone === "pos" ? "var(--success-soft)" : r.tone === "neu" ? "var(--warning-soft)" : "var(--danger-soft)";
            const col = r.tone === "pos" ? "var(--success)" : r.tone === "neu" ? "var(--warning)" : "var(--danger)";
            return `<div style="padding:12px 14px;border-radius:10px;background:${bg};border-left:4px solid ${col};margin-bottom:10px;">
              <div style="font-weight:700;color:${col};margin-bottom:3px;">${r.title}</div>
              <div style="font-size:12.8px;">${r.detail}</div>
            </div>`;
          }).join("")}

          <div style="margin-top:14px;">
            <div style="font-size:12px;font-weight:700;color:var(--text-muted);margin-bottom:8px;text-transform:uppercase;">Matched Landmark Trials (Click to Inspect Data)</div>
            <div style="display:flex;flex-wrap:wrap;gap:8px;">
              ${trialIds.map(id => {
                const t = DATA.trials.find(x => x.id === id);
                if (!t) return "";
                return `<button class="btn" data-action="open-modal" data-tid="${t.id}">
                  <strong>${t.name}</strong> <span style="color:var(--text-muted);">(${t.journal})</span>
                </button>`;
              }).join("")}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderTrialCard(t) {
    const isCompared = state.compareIds.includes(t.id);
    const nnt = calcNNT(t.metrics.intVal, t.metrics.ctrlVal);
    const diff = (t.metrics.intVal - t.metrics.ctrlVal).toFixed(1);
    const sign = diff > 0 ? "+" : "";

    return `
      <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px;">
            <div>
              <span style="font-size:16px;font-weight:800;">${t.name}</span>
              <span style="font-size:12px;color:var(--text-muted);margin-left:6px;">${t.journal} • N=${t.n}</span>
            </div>
            ${verdictBadge(t.verdict, t.verdictLabel)}
          </div>
          <div style="font-size:11.5px;color:var(--primary);font-weight:600;margin-bottom:6px;">⏱ Window: ${t.window}</div>
          <p style="margin:0 0 10px;font-size:13px;font-weight:500;">${t.headline}</p>

          <div style="padding:10px 12px;border-radius:9px;background:var(--surface-alt);margin-bottom:10px;">
            <div style="font-size:11.5px;font-weight:700;margin-bottom:6px;display:flex;justify-content:space-between;">
              <span>${t.metrics.primaryLabel}</span>
              <span>${sign}${diff}% ${nnt && t.verdict === "positive" ? `(NNT ≈ ${nnt})` : ""}</span>
            </div>
            <div class="bar-row">
              <div class="bar-label"><span>Intervention</span><strong>${t.metrics.intVal}%</strong></div>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, t.metrics.intVal)}%;background:var(--primary);"></div></div>
            </div>
            <div class="bar-row">
              <div class="bar-label"><span>Control</span><strong>${t.metrics.ctrlVal}%</strong></div>
              <div class="bar-track"><div class="bar-fill" style="width:${Math.min(100, t.metrics.ctrlVal)}%;background:var(--text-muted);"></div></div>
            </div>
            <div style="font-size:11.5px;color:var(--text-muted);margin-top:6px;">
              ${t.metrics.effectStat}
            </div>
            <div style="display:flex;justify-content:space-between;font-size:11.5px;margin-top:6px;padding-top:6px;border-top:1px solid var(--border);">
              <span>sICH: <strong>${t.metrics.sichInt}%</strong> vs ${t.metrics.sichCtrl}%</span>
              <span>Mortality: <strong>${t.metrics.mortInt}%</strong> vs ${t.metrics.mortCtrl}%</span>
            </div>
          </div>
        </div>

        <div>
          ${state.attendingMode ? `<div class="attending-callout" style="margin-bottom:10px;"><strong>👩‍⚕️ Ask Resident:</strong> ${t.socraticPrompt}</div>` : ""}
          <div style="display:flex;justify-content:space-between;gap:8px;">
            <button class="btn" style="flex:1;justify-content:center;" data-action="open-modal" data-tid="${t.id}">Full PICO & Pearl</button>
            <button class="btn ${isCompared ? "btn-primary" : ""}" data-action="toggle-compare" data-tid="${t.id}">
              ${isCompared ? "✓ Comparing" : "+ Compare"}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderExplorer() {
    const q = state.search.trim().toLowerCase();
    const filtered = DATA.trials.filter(t => {
      if (state.category !== "all" && t.category !== state.category) return false;
      if (state.verdictFilter !== "all" && t.verdict !== state.verdictFilter) return false;
      if (q && !(t.name.toLowerCase().includes(q) || t.headline.toLowerCase().includes(q) || t.pearl.toLowerCase().includes(q) || t.pico.p.toLowerCase().includes(q))) return false;
      return true;
    });

    const comparedTrials = state.compareIds.map(id => DATA.trials.find(t => t.id === id)).filter(Boolean);

    return `
      <div class="card" style="margin-bottom:16px;">
        <div style="font-size:12px;font-weight:700;color:var(--text-muted);text-transform:uppercase;margin-bottom:8px;">🔥 One-Click Morning Report Showdowns (Compare Side-by-Side)</div>
        <div class="chip-group" style="margin-bottom:12px;">
          ${DATA.presets.map(p => `<button class="chip" data-action="load-preset" data-pid="${p.id}">⚡ ${p.label}</button>`).join("")}
        </div>

        ${comparedTrials.length > 0 ? `
          <div style="padding:12px;border-radius:10px;background:var(--surface-alt);border:1px solid var(--border);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong>Side-by-Side Trial Comparator (${comparedTrials.length}/3 selected)</strong>
              <button class="btn" style="padding:3px 8px;font-size:11.5px;" data-action="clear-compare">Clear</button>
            </div>
            ${state.activePresetTakeaway ? `<div style="font-size:12.5px;padding:8px 10px;border-radius:8px;background:var(--primary-soft);margin-bottom:10px;"><strong>Synthesis Takeaway:</strong> ${state.activePresetTakeaway}</div>` : ""}
            <div style="overflow-x:auto;">
              <table class="matrix">
                <thead>
                  <tr>
                    <th>Metric</th>
                    ${comparedTrials.map(ct => `<th>${ct.name} (${ct.year})</th>`).join("")}
                  </tr>
                </thead>
                <tbody>
                  <tr><td><strong>Window & Cohort</strong></td>${comparedTrials.map(ct => `<td><strong>${ct.window}</strong> — ${ct.pico.p}</td>`).join("")}</tr>
                  <tr><td><strong>Primary Outcome</strong></td>${comparedTrials.map(ct => `<td><strong>${ct.metrics.intVal}% vs ${ct.metrics.ctrlVal}%</strong><br><span style="font-size:11.5px;color:var(--text-muted);">${ct.metrics.effectStat}</span></td>`).join("")}</tr>
                  <tr><td><strong>Safety (sICH / Death)</strong></td>${comparedTrials.map(ct => `<td>sICH: ${ct.metrics.sichInt}% vs ${ct.metrics.sichCtrl}%<br>Death: ${ct.metrics.mortInt}% vs ${ct.metrics.mortCtrl}%</td>`).join("")}</tr>
                  <tr><td><strong>Key Pearl</strong></td>${comparedTrials.map(ct => `<td style="font-size:12px;">${ct.pearl}</td>`).join("")}</tr>
                </tbody>
              </table>
            </div>
          </div>
        ` : ""}
      </div>

      <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:14px;">
        <div class="chip-group">
          ${DATA.categories.map(c => `<button class="chip ${state.category === c.id ? "active" : ""}" data-action="set-cat" data-cat="${c.id}">${c.label}</button>`).join("")}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <select id="verdict-select" style="padding:7px 10px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface);color:var(--text);font-size:12.5px;">
            <option value="all" ${state.verdictFilter === "all" ? "selected" : ""}>All Verdicts</option>
            <option value="positive" ${state.verdictFilter === "positive" ? "selected" : ""}>Positive Only</option>
            <option value="neutral" ${state.verdictFilter === "neutral" ? "selected" : ""}>Neutral / Bidirectional</option>
            <option value="negative" ${state.verdictFilter === "negative" ? "selected" : ""}>Negative / Harm Signal</option>
          </select>
          <input type="search" id="trial-search" placeholder="Search trial, vessel, TNK, ASPECTS..." value="${state.search}" style="padding:7px 12px;border-radius:8px;border:1px solid var(--border-strong);background:var(--surface);color:var(--text);font-size:12.5px;min-width:220px;" />
        </div>
      </div>

      <div class="grid-trials">
        ${filtered.map(renderTrialCard).join("")}
      </div>
    `;
  }

  function renderFlashcardsAndQuiz() {
    const fcCategories = ["All", ...new Set(DATA.flashcards.map(f => f.category))];
    const deck = state.fcCategory === "All" ? DATA.flashcards : DATA.flashcards.filter(f => f.category === state.fcCategory);
    const card = deck[state.fcIdx % deck.length];
    const masteredCount = Object.values(state.fcRatings).filter(v => v === "mastered").length;

    if (state.deckMode === "quiz") {
      const qObj = DATA.quizQuestions[state.quizIdx];
      const chosen = state.quizAnswers[state.quizIdx];
      const answeredCount = Object.keys(state.quizAnswers).length;
      const correctCount = Object.entries(state.quizAnswers).filter(([i, ans]) => DATA.quizQuestions[i].answer === ans).length;

      return `
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <div class="chip-group">
            <button class="chip" data-action="set-deck-mode" data-mode="flashcards">🗂 Spaced-Repetition Flashcards (${DATA.flashcards.length})</button>
            <button class="chip active" data-action="set-deck-mode" data-mode="quiz">⏱ Rapid Morning-Report Quiz (${DATA.quizQuestions.length} Qs)</button>
          </div>
          <span class="pill-stat">Score: ${correctCount} / ${answeredCount}</span>
        </div>

        <div class="card" style="max-width:780px;margin:0 auto;">
          <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
            <span class="badge badge-info">${qObj.domain}</span>
            <span style="font-size:12px;color:var(--text-muted);">Question ${state.quizIdx + 1} of ${DATA.quizQuestions.length}</span>
          </div>
          <h3 style="margin:0 0 14px;font-size:16px;">${qObj.q}</h3>
          ${qObj.choices.map((ch, idx) => {
            let cls = "";
            if (chosen !== undefined) {
              if (idx === qObj.answer) cls = "correct";
              else if (idx === chosen) cls = "wrong";
            }
            return `<button class="option-btn ${cls}" ${chosen !== undefined ? "disabled" : ""} data-action="answer-quiz" data-idx="${idx}">
              <strong>${String.fromCharCode(65 + idx)}.</strong> ${ch}
            </button>`;
          }).join("")}

          ${chosen !== undefined ? `
            <div style="margin-top:12px;padding:12px;border-radius:9px;background:var(--surface-alt);font-size:13px;">
              <strong>${chosen === qObj.answer ? "✅ Correct!" : "❌ Key Distinction:"}</strong> ${qObj.explain}
            </div>
          ` : ""}

          <div style="display:flex;justify-content:space-between;margin-top:14px;">
            <button class="btn" data-action="prev-quiz" ${state.quizIdx === 0 ? "disabled" : ""}>← Previous</button>
            <div style="display:flex;gap:8px;">
              <button class="btn" data-action="reset-quiz">Reset Quiz</button>
              <button class="btn btn-primary" data-action="next-quiz">${state.quizIdx < DATA.quizQuestions.length - 1 ? "Next Question →" : "Restart from Q1"}</button>
            </div>
          </div>
        </div>
      `;
    }

    const curRating = state.fcRatings[card.id] || "unseen";
    return `
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
        <div class="chip-group">
          <button class="chip active" data-action="set-deck-mode" data-mode="flashcards">🗂 Spaced-Repetition Flashcards (${DATA.flashcards.length})</button>
          <button class="chip" data-action="set-deck-mode" data-mode="quiz">⏱ Rapid Morning-Report Quiz (${DATA.quizQuestions.length} Qs)</button>
        </div>
        <span class="pill-stat">Mastered: ${masteredCount} / ${DATA.flashcards.length} Cards</span>
      </div>

      <div class="chip-group" style="margin-bottom:14px;">
        ${fcCategories.map(cat => `<button class="chip ${state.fcCategory === cat ? "active" : ""}" data-action="set-fc-cat" data-cat="${cat}">${cat}</button>`).join("")}
      </div>

      <div class="card" style="max-width:740px;margin:0 auto;min-height:250px;display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <span class="badge badge-info">${card.category}</span>
            <span style="font-size:12px;color:var(--text-muted);">Card ${(state.fcIdx % deck.length) + 1} of ${deck.length} • Status: <strong>${curRating.toUpperCase()}</strong></span>
          </div>
          <div style="font-size:16px;font-weight:700;margin-bottom:14px;">Q: ${card.q}</div>
          ${state.fcFlipped ? `
            <div style="padding:14px;border-radius:10px;background:var(--primary-soft);border-left:4px solid var(--primary);font-size:14px;">
              <strong>Answer:</strong> ${card.a}
            </div>
          ` : `
            <button class="btn btn-primary" style="width:100%;justify-content:center;padding:12px;" data-action="flip-card">Show Evidence Answer (or press Space)</button>
          `}
        </div>

        <div style="margin-top:18px;padding-top:12px;border-top:1px solid var(--border);display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;">
          <div style="display:flex;gap:6px;">
            <button class="btn" data-action="prev-fc">← Prev</button>
            <button class="btn" data-action="next-fc">Next →</button>
          </div>
          ${state.fcFlipped ? `
            <div style="display:flex;gap:6px;">
              <button class="btn" style="border-color:var(--danger);color:var(--danger);" data-action="rate-fc" data-rate="review">1 • Review Again</button>
              <button class="btn" style="border-color:var(--warning);color:var(--warning);" data-action="rate-fc" data-rate="good">2 • Almost</button>
              <button class="btn" style="border-color:var(--success);color:var(--success);" data-action="rate-fc" data-rate="mastered">3 • Mastered ✓</button>
            </div>
          ` : `<span style="font-size:12px;color:var(--text-muted);">Active recall before rounds builds permanent trial retention.</span>`}
        </div>
      </div>
    `;
  }

  function renderMatrix() {
    return `
      <div class="card">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
          <div>
            <h2 style="margin:0;font-size:17px;">🗺️ Hyperacute Stroke Paradigm Shifts: Old Dogma vs. 2026 Evidence</h2>
            <p style="margin:2px 0 0;font-size:12.5px;color:var(--text-muted);">Pocket orientation table for residents starting Stroke Consults, Night Float, or Neuro-ICU.</p>
          </div>
          <button class="btn no-print" onclick="window.print()">🖨️ Print Pocket Sheet</button>
        </div>

        <div style="overflow-x:auto;">
          <table class="matrix">
            <thead>
              <tr>
                <th style="width:18%;">Clinical Domain</th>
                <th style="width:27%;">Legacy Dogma (Pre-2023)</th>
                <th style="width:37%;">2026 Evidence-Based Standard</th>
                <th style="width:18%;">Anchor RCTs</th>
              </tr>
            </thead>
            <tbody>
              ${DATA.paradigmShifts.map(row => `
                <tr>
                  <td><strong>${row.domain}</strong></td>
                  <td style="color:var(--text-muted);">${row.oldDogma}</td>
                  <td>
                    ${row.modernRule}
                    ${state.attendingMode ? `<div class="attending-callout" style="margin-top:6px;">👩‍⚕️ ${row.prompt}</div>` : ""}
                  </td>
                  <td>
                    <div style="display:flex;flex-wrap:wrap;gap:4px;">
                      ${row.trials.map(tName => {
                        const found = DATA.trials.find(x => x.name === tName);
                        return found
                          ? `<button class="btn" style="padding:3px 7px;font-size:11px;" data-action="open-modal" data-tid="${found.id}">${tName}</button>`
                          : `<span class="badge badge-info">${tName}</span>`;
                      }).join("")}
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function evaluateJmoTriage() {
    const t = state.jmoTriage;
    if (t.glucoseOk === "low") {
      return {
        tone: "danger",
        headline: "STOP — Treat Hypoglycemia Immediately (< 3.0 mmol/L / 55 mg/dL)!",
        action: "Give IV dextrose (e.g., 50 mL D50% or 100–200 mL D10%) right now and re-examine! Hypoglycemia is the #1 reversible stroke mimic."
      };
    }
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
    if (t.disabling === "minor") {
      return {
        tone: "warning",
        headline: "Non-Disabling Minor Stroke — Avoid Routine IV Lytics; Load DAPT",
        action: "Double-check gait, hand dexterity, vision, and speech to confirm truly non-disabling. Give Dual Antiplatelet Therapy (Aspirin + Clopidogrel) and monitor Q1h neuro obs; escalate immediately if symptoms worsen."
      };
    }
    if (t.window === "over") {
      return {
        tone: "warning",
        headline: "Outside 24h Reperfusion Window — Acute Stroke Unit Bundle",
        action: "Not a routine lytic/EVT candidate. Keep NPO until swallow screen passes, start antiplatelet + high-intensity statin + DVT prophylaxis, and discuss unusual fluctuating/basilar cases with Stroke Senior."
      };
    }

    const canLyse = t.lyticContra === "no";
    if (t.window === "early" && t.lvo === "yes") {
      return canLyse
        ? {
            tone: "success",
            headline: "DUAL REPERFUSION: Call Stroke Senior for IV Tenecteplase + Activate Neuro-IR for EVT!",
            action: "Ensure BP < 185/110 mmHg, push IV TNK (0.25 mg/kg bolus, max 25 mg), and move straight to Mechanical Thrombectomy—do NOT skip IV lytics and do NOT wait to see if TNK works!"
          }
        : {
            tone: "success",
            headline: "HOLD IV Lytics (Contraindication) — Activate Neuro-IR for Direct Mechanical Thrombectomy!",
            action: "Even when IV thrombolysis is contraindicated (e.g., recent DOAC/INR > 1.7/recent surgery), proximal LVO within 24h is STILL a Class I indication for urgent clot retrieval!"
          };
    }
    if (t.window === "early" && t.lvo === "no") {
      return canLyse
        ? {
            tone: "success",
            headline: "IV Thrombolysis Candidate — Call Stroke Senior for IV Tenecteplase (< 4.5h)",
            action: "Confirm BP < 185/110 mmHg, verify no hidden bleeding/DOAC exclusions, push IV TNK (0.25 mg/kg), then keep BP < 180/105 for 24h and hold antiplatelets for 24h until repeat CT."
          }
        : {
            tone: "warning",
            headline: "No LVO & Lytic Contraindication — Medical Stroke Unit Care",
            action: "Hold IV lytics, maintain permissive hypertension (up to 220/120), start Aspirin once bleed ruled out (or discuss anticoagulation reversal/timing with Stroke Senior), keep NPO until swallow screen."
          };
    }
    // Late window 4.5 - 24h
    if (t.lvo === "yes") {
      return {
        tone: "success",
        headline: "Late-Window LVO (4.5–24h) — Activate Stroke Senior & Neuro-IR for EVT!",
        action: "Proximal LVO remains EVT-eligible up to 24h (even with large core!). Obtain CT Perfusion if available; if EVT is unavailable/delayed at a spoke and CTP shows salvageable penumbra, discuss late-window IV TNK."
      };
    }
    return canLyse
      ? {
          tone: "warning",
          headline: "Late-Window Non-LVO (4.5–24h) — Obtain CT Perfusion & Call Stroke Senior",
          action: "Check CT Perfusion for salvageable penumbra: selected disabling non-LVO strokes with clear CTP mismatch may still qualify for extended-window IV Tenecteplase; otherwise start Aspirin + Stroke Unit care."
        }
      : {
          tone: "warning",
          headline: "Late-Window Non-LVO w/ Lytic Contraindication — Acute Stroke Unit Care",
          action: "Permissive hypertension up to 220/120, Aspirin (once bleed excluded), NPO until bedside swallow screen, IPC stockings, and neuro observations."
        };
  }

  function renderJMO() {
    const jmo = DATA.jmoEssentials;
    const doneCount = jmo.abcChecklist.filter(item => state.jmoChecks[item.id]).length;
    const t = state.jmoTriage;
    const verdict = evaluateJmoTriage();
    const verdictBg = verdict.tone === "success" ? "var(--success-soft)" : verdict.tone === "warning" ? "var(--warning-soft)" : "var(--danger-soft)";
    const verdictCol = verdict.tone === "success" ? "var(--success)" : verdict.tone === "warning" ? "var(--warning)" : "var(--danger)";

    return `
      <div class="card" style="margin-bottom:16px;border-left:4px solid var(--primary);">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:17.5px;">🩺 Junior Medical Officer (JMO) Code Stroke Survival Guide</h2>
            <p style="margin:3px 0 0;font-size:12.5px;color:var(--text-muted);">Zero trial jargon—just the first-15-minute ABCs, blood pressure rules, brief therapy indications, and what to say when calling your Stroke Senior.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button class="btn no-print" onclick="window.print()">🖨️ Print JMO Pocket Sheet</button>
            <button class="btn btn-primary" data-action="jump-tab" data-tab="simulator">Ready for Cases? → Pager Sim</button>
          </div>
        </div>
      </div>

      <div class="grid-2" style="margin-bottom:16px;">
        <!-- Left: Interactive ABC Checklist -->
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <h3 style="margin:0;font-size:15.5px;">⏱️ First 15 Minutes: Interactive ABCDE Checklist</h3>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="badge ${doneCount === jmo.abcChecklist.length ? "badge-pos" : "badge-info"}">${doneCount} / ${jmo.abcChecklist.length} Done</span>
              ${doneCount > 0 ? `<button class="btn" style="padding:3px 8px;font-size:11.5px;" data-action="reset-jmo-abc">Reset</button>` : ""}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px;">
            ${jmo.abcChecklist.map(item => {
              const checked = !!state.jmoChecks[item.id];
              return `
                <button data-action="toggle-jmo-abc" data-id="${item.id}" style="text-align:left;cursor:pointer;display:flex;gap:10px;align-items:flex-start;padding:10px 12px;border-radius:10px;border:1px solid ${checked ? "var(--success)" : "var(--border)"};background:${checked ? "var(--success-soft)" : "var(--surface-alt)"};color:var(--text);font-family:inherit;">
                  <span style="flex-shrink:0;width:26px;height:26px;border-radius:7px;display:grid;place-items:center;font-weight:800;font-size:13px;background:${checked ? "var(--success)" : "var(--primary)"};color:#fff;">
                    ${checked ? "✓" : item.letter}
                  </span>
                  <div style="font-size:12.5px;line-height:1.45;">
                    <strong style="font-size:13px;">${item.title}</strong><br/>
                    <span style="color:var(--text-muted);">${item.detail}</span>
                  </div>
                </button>
              `;
            }).join("")}
          </div>
        </div>

        <!-- Right: 10-Second JMO Quick Triage Tool + SBAR -->
        <div style="display:flex;flex-direction:column;gap:16px;">
          <div class="card">
            <h3 style="margin:0 0 4px;font-size:15.5px;">⚡ 10-Second JMO Triage Check ("Who Do I Call?")</h3>
            <p style="margin:0 0 10px;font-size:12px;color:var(--text-muted);">Tap the patient's bedside findings for an instant plain-English action plan.</p>

            <div style="display:grid;gap:9px;margin-bottom:12px;">
              <div>
                <div style="font-size:11.5px;font-weight:700;margin-bottom:4px;">1. Fingerstick Glucose</div>
                <div class="chip-group">
                  <button class="chip ${t.glucoseOk === "yes" ? "active" : ""}" data-action="set-jmo-triage" data-key="glucoseOk" data-val="yes">Normal (≥ 3.0 mmol/L / 55 mg/dL)</button>
                  <button class="chip ${t.glucoseOk === "low" ? "active" : ""}" data-action="set-jmo-triage" data-key="glucoseOk" data-val="low">Hypoglycemic (&lt; 3.0 / 55)</button>
                </div>
              </div>
              <div>
                <div style="font-size:11.5px;font-weight:700;margin-bottom:4px;">2. Non-Contrast CT Head</div>
                <div class="chip-group">
                  <button class="chip ${t.ctResult === "no-bleed" ? "active" : ""}" data-action="set-jmo-triage" data-key="ctResult" data-val="no-bleed">No Hemorrhage</button>
                  <button class="chip ${t.ctResult === "bleed" ? "active" : ""}" data-action="set-jmo-triage" data-key="ctResult" data-val="bleed">Acute Bleed (ICH)</button>
                  <button class="chip ${t.ctResult === "pending" ? "active" : ""}" data-action="set-jmo-triage" data-key="ctResult" data-val="pending">Pre-CT / En Route</button>
                </div>
              </div>
              ${t.glucoseOk === "yes" && t.ctResult === "no-bleed" ? `
                <div>
                  <div style="font-size:11.5px;font-weight:700;margin-bottom:4px;">3. Symptoms &amp; Time from Last Known Well</div>
                  <div class="chip-group" style="margin-bottom:6px;">
                    <button class="chip ${t.disabling === "yes" ? "active" : ""}" data-action="set-jmo-triage" data-key="disabling" data-val="yes">Disabling Deficit</button>
                    <button class="chip ${t.disabling === "minor" ? "active" : ""}" data-action="set-jmo-triage" data-key="disabling" data-val="minor">Minor Non-Disabling (NIHSS 0–5)</button>
                  </div>
                  ${t.disabling === "yes" ? `
                    <div class="chip-group">
                      <button class="chip ${t.window === "early" ? "active" : ""}" data-action="set-jmo-triage" data-key="window" data-val="early">LKW &lt; 4.5 hrs</button>
                      <button class="chip ${t.window === "late" ? "active" : ""}" data-action="set-jmo-triage" data-key="window" data-val="late">LKW 4.5 – 24 hrs / Wake-up</button>
                      <button class="chip ${t.window === "over" ? "active" : ""}" data-action="set-jmo-triage" data-key="window" data-val="over">LKW &gt; 24 hrs</button>
                    </div>
                  ` : ""}
                </div>
                ${t.disabling === "yes" && t.window !== "over" ? `
                  <div>
                    <div style="font-size:11.5px;font-weight:700;margin-bottom:4px;">4. CTA Large Vessel Occlusion (ICA / M1 / Basilar) &amp; Lytic Safety</div>
                    <div class="chip-group" style="margin-bottom:6px;">
                      <button class="chip ${t.lvo === "yes" ? "active" : ""}" data-action="set-jmo-triage" data-key="lvo" data-val="yes">Proximal LVO Present</button>
                      <button class="chip ${t.lvo === "no" ? "active" : ""}" data-action="set-jmo-triage" data-key="lvo" data-val="no">No Proximal LVO</button>
                    </div>
                    <div class="chip-group">
                      <button class="chip ${t.lyticContra === "no" ? "active" : ""}" data-action="set-jmo-triage" data-key="lyticContra" data-val="no">No Major Lytic Exclusion</button>
                      <button class="chip ${t.lyticContra === "yes" ? "active" : ""}" data-action="set-jmo-triage" data-key="lyticContra" data-val="yes">DOAC &lt;48h / INR &gt;1.7 / Major Bleed</button>
                    </div>
                  </div>
                ` : ""}
              ` : ""}
            </div>

            <div style="padding:12px 14px;border-radius:10px;background:${verdictBg};border-left:4px solid ${verdictCol};">
              <div style="font-weight:800;font-size:13.5px;color:${verdictCol};margin-bottom:4px;">${verdict.headline}</div>
              <div style="font-size:12.5px;">${verdict.action}</div>
            </div>
          </div>

          <div class="card">
            <h3 style="margin:0 0 8px;font-size:14.5px;">📞 2 AM SBAR Script: Calling Your Stroke Senior / Registrar</h3>
            <div style="display:flex;flex-direction:column;gap:5px;font-size:12.5px;">
              ${jmo.sbarScript.map(line => `<div style="padding:7px 10px;border-radius:8px;background:var(--surface-alt);">${line}</div>`).join("")}
            </div>
          </div>
        </div>
      </div>

      <!-- Blood Pressure Quick Strip -->
      <div class="card" style="margin-bottom:16px;">
        <h3 style="margin:0 0 10px;font-size:15.5px;">🩸 Blood Pressure Targets Cheat-Strip (Most Common JMO Pitfall!)</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;">
          ${jmo.bpRules.map(b => `
            <div style="padding:11px 12px;border-radius:10px;background:var(--surface-alt);border:1px solid var(--border);">
              <div style="font-size:11.5px;font-weight:700;color:var(--text-muted);text-transform:uppercase;">${b.scenario}</div>
              <div style="font-size:15px;font-weight:800;color:var(--primary);margin:3px 0;">${b.target}</div>
              <div style="font-size:12px;color:var(--text-muted);">${b.note}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <!-- Brief Indications Cards -->
      <div class="card">
        <h3 style="margin:0 0 10px;font-size:15.5px;">📋 Hyperacute Therapy Indications in Brief (Plain English)</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:12px;">
          ${jmo.indications.map(card => {
            const bCls = card.tone === "pos" ? "badge-pos" : card.tone === "info" ? "badge-info" : card.tone === "neg" ? "badge-neg" : "badge-neu";
            return `
              <div style="padding:13px 14px;border-radius:10px;border:1px solid var(--border);background:var(--surface-alt);display:flex;flex-direction:column;gap:7px;">
                <div><span class="badge ${bCls}">${card.badge}</span></div>
                <div style="font-size:14px;font-weight:800;">${card.title}</div>
                <div style="font-size:12.5px;"><strong>Indications:</strong> ${card.who}</div>
                <div style="font-size:12.5px;color:var(--text-muted);"><strong>Watch Out / Exclusions:</strong> ${card.avoid}</div>
                <div style="font-size:12px;padding:8px 10px;border-radius:8px;background:var(--surface);border-left:3px solid var(--primary);"><strong>JMO Takeaway:</strong> ${card.jmoTip}</div>
              </div>
            `;
          }).join("")}
        </div>
        ${state.attendingMode ? `
          <div class="attending-callout">
            <strong>👩‍⚕️ Attending Teaching Tip for New Interns/JMOs:</strong> Before quizzing on trial odds ratios, have every new JMO rehearse (1) fingerstick glucose first, (2) exact LKW definition for wake-up stroke, (3) DOAC-in-last-48h screen, and (4) why BP &lt; 185/110 differs from permissive hypertension 220/120!
          </div>
        ` : ""}
      </div>
    `;
  }

  function renderFeed() {
    const fd = state.feedData;
    const papers = (fd && Array.isArray(fd.papers)) ? fd.papers : [];
    const trials = (fd && Array.isArray(fd.trialsToWatch)) ? fd.trialsToWatch : [];
    const filterFn = item => state.feedTopic === "all" || item.topic === state.feedTopic;
    const shownPapers = papers.filter(filterFn);
    const shownTrials = trials.filter(filterFn);

    const topicLabels = { all: "All Topics", ivt: "Thrombolysis / TNK", evt: "Thrombectomy / EVT", ich: "ICH / Bleed", other: "Prevention / Other" };
    const topicBadge = tp => {
      const cls = tp === "ivt" ? "badge-pos" : tp === "evt" ? "badge-info" : tp === "ich" ? "badge-neg" : "badge-neu";
      return `<span class="badge ${cls}">${topicLabels[tp] || "Stroke"}</span>`;
    };
    const updatedLabel = fd && fd.updatedAt ? new Date(fd.updatedAt).toLocaleString() : "Not synced yet";

    return `
      <div class="card" style="margin-bottom:16px;border-left:4px solid var(--warning);">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;">
          <div>
            <h2 style="margin:0;font-size:17px;">📰 Live Hyperacute Stroke Literature Watch</h2>
            <p style="margin:3px 0 0;font-size:12.5px;color:var(--text-muted);">
              Auto-refreshes via weekly GitHub Actions + live <strong>Europe PMC</strong> &amp; <strong>ClinicalTrials.gov v2</strong> queries.
            </p>
          </div>
          <button class="btn btn-primary" data-action="refresh-feed" ${state.feedLoading ? "disabled" : ""}>
            ${state.feedLoading ? "⏳ Syncing Live..." : "↻ Fetch Live Now"}
          </button>
        </div>

        <div style="margin-top:10px;padding:9px 12px;border-radius:8px;background:var(--warning-soft);font-size:12px;">
          <strong>⚠️ Clinical Safety Separation:</strong> This automated feed highlights newly published high-impact papers &amp; Phase III trials for Journal Club awareness. Your curated <strong>JMO ABCs</strong>, <strong>Triage Check</strong>, and <strong>Bedside Matcher</strong> never auto-modify without attending review.
        </div>

        <div style="margin-top:10px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;font-size:12px;color:var(--text-muted);">
          <span><strong>Last Synced:</strong> ${escHtml(updatedLabel)} • ${escHtml((fd && fd.source) || "Waiting for first sync")}</span>
          ${state.feedStatus ? `<span style="color:var(--primary);font-weight:600;">${escHtml(state.feedStatus)}</span>` : ""}
        </div>
      </div>

      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:14px;">
        <div class="chip-group">
          <button class="chip ${state.feedView === "papers" ? "active" : ""}" data-action="set-feed-view" data-view="papers">📄 Published High-Impact RCTs (${shownPapers.length})</button>
          <button class="chip ${state.feedView === "trials" ? "active" : ""}" data-action="set-feed-view" data-view="trials">🔬 Phase III Trials to Watch (${shownTrials.length})</button>
        </div>
        <div class="chip-group">
          ${Object.entries(topicLabels).map(([k, lbl]) => `<button class="chip ${state.feedTopic === k ? "active" : ""}" data-action="set-feed-topic" data-topic="${k}">${lbl}</button>`).join("")}
        </div>
      </div>

      ${state.feedView === "papers" ? `
        ${shownPapers.length === 0 ? `
          <div class="card" style="text-align:center;padding:28px;">
            <p style="margin:0 0 10px;color:var(--text-muted);">${state.feedLoading ? "Fetching latest NEJM / Lancet / JAMA / Stroke RCTs..." : "No matching papers in this topic filter yet."}</p>
            <button class="btn btn-primary" data-action="refresh-feed">↻ Fetch Live from Europe PMC</button>
          </div>
        ` : `
          <div class="grid-trials">
            ${shownPapers.map(p => `
              <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
                    ${topicBadge(p.topic)}
                    <span style="font-size:11.5px;color:var(--text-muted);font-weight:600;">${escHtml(p.journal)} • ${escHtml(p.date)}</span>
                  </div>
                  <div style="font-size:14px;font-weight:700;line-height:1.4;margin-bottom:6px;">${escHtml(p.title)}</div>
                  <div style="font-size:12px;color:var(--text-muted);">${escHtml(p.authors)}${p.openAccess ? ' • <span style="color:var(--success);font-weight:700;">Open Access</span>' : ""}</div>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:8px;border-top:1px solid var(--border);">
                  <span style="font-size:11.5px;color:var(--text-muted);">${p.pmid ? "PMID " + escHtml(p.pmid) : "High-Impact Feed"}</span>
                  <a href="${safeUrl(p.url)}" target="_blank" rel="noopener noreferrer" class="btn" style="text-decoration:none;">Read Abstract / Paper ↗</a>
                </div>
              </div>
            `).join("")}
          </div>
        `}
      ` : `
        ${shownTrials.length === 0 ? `
          <div class="card" style="text-align:center;padding:28px;">
            <p style="margin:0 0 10px;color:var(--text-muted);">${state.feedLoading ? "Fetching Phase III stroke studies from ClinicalTrials.gov..." : "No matching trials in this filter yet."}</p>
            <button class="btn btn-primary" data-action="refresh-feed">↻ Fetch Live from ClinicalTrials.gov</button>
          </div>
        ` : `
          <div class="grid-trials">
            ${shownTrials.map(tr => {
              const stCls = tr.status === "RECRUITING" ? "badge-pos" : tr.status === "COMPLETED" ? "badge-info" : "badge-neu";
              return `
                <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
                  <div>
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:6px;flex-wrap:wrap;">
                      <span class="badge ${stCls}">${escHtml(String(tr.status || "").replace(/_/g, " "))}</span>
                      ${topicBadge(tr.topic)}
                    </div>
                    <div style="font-size:14px;font-weight:700;line-height:1.4;margin-bottom:6px;">
                      ${tr.acronym ? `<span style="color:var(--primary);">${escHtml(tr.acronym)}:</span> ` : ""}${escHtml(tr.title)}
                    </div>
                    <div style="font-size:12px;color:var(--text-muted);">
                      ${tr.enrollment ? `Target N=${escHtml(tr.enrollment)} • ` : ""}
                      ${tr.primaryCompletion ? `Est. Primary Completion: ${escHtml(tr.primaryCompletion)}` : ""}
                      ${tr.interventions && tr.interventions.length ? `<div style="margin-top:4px;"><strong>Interventions:</strong> ${escHtml(tr.interventions.join(", "))}</div>` : ""}
                    </div>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:8px;border-top:1px solid var(--border);">
                    <span style="font-size:11.5px;color:var(--text-muted);font-family:monospace;">${escHtml(tr.nctId)}</span>
                    <a href="${safeUrl(tr.url)}" target="_blank" rel="noopener noreferrer" class="btn" style="text-decoration:none;">ClinicalTrials.gov ↗</a>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        `}
      `}

      ${state.attendingMode ? `
        <div class="attending-callout" style="margin-top:16px;">
          <strong>👩‍⚕️ Attending Curation Workflow:</strong> GitHub Actions refreshes <code>latest-feed.json</code> automatically every Monday (or click <strong>Actions → Refresh Stroke Literature Feed → Run workflow</strong> after ISC/ESOC). When a new RCT genuinely changes bedside care, promote it into <code>trials-data.js</code> so it updates the Pager Cases, Matcher, and Flashcards safely!
        </div>
      ` : ""}
    `;
  }

  function renderModal() {
    const backdrop = document.getElementById("trial-modal");
    if (!state.modalTrialId) {
      backdrop.classList.remove("open");
      backdrop.innerHTML = "";
      return;
    }
    const t = DATA.trials.find(x => x.id === state.modalTrialId);
    if (!t) return;
    backdrop.classList.add("open");
    backdrop.innerHTML = `
      <div class="modal-card">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:10px;">
          <div>
            <h2 style="margin:0;font-size:20px;">${t.name} <span style="font-size:13px;font-weight:500;color:var(--text-muted);">(${t.journal} • N=${t.n})</span></h2>
            <div style="font-size:12px;color:var(--primary);font-weight:600;margin-top:2px;">Window: ${t.window}</div>
          </div>
          <button type="button" class="btn" data-action="close-modal">✕ Close</button>
        </div>
        <div style="margin-bottom:12px;">${verdictBadge(t.verdict, t.verdictLabel)}</div>
        <p style="font-size:14px;font-weight:600;margin:0 0 12px;">${t.headline}</p>

        <div style="padding:12px;border-radius:10px;background:var(--surface-alt);margin-bottom:12px;font-size:13px;">
          <div style="margin-bottom:5px;"><strong>Population (P):</strong> ${t.pico.p}</div>
          <div style="margin-bottom:5px;"><strong>Intervention (I):</strong> ${t.pico.i}</div>
          <div style="margin-bottom:5px;"><strong>Comparator (C):</strong> ${t.pico.c}</div>
          <div><strong>Primary Outcome (O):</strong> ${t.pico.o} -> <strong>${t.metrics.intVal}% vs ${t.metrics.ctrlVal}%</strong> (${t.metrics.effectStat})</div>
        </div>

        <div style="padding:11px 13px;border-radius:9px;background:var(--success-soft);margin-bottom:10px;font-size:13px;">
          <strong>💎 Morning Report Pearl:</strong> ${t.pearl}
        </div>
        <div style="padding:11px 13px;border-radius:9px;background:var(--warning-soft);margin-bottom:10px;font-size:13px;">
          <strong>⚠️ Clinical Caveat / Pitfall:</strong> ${t.pitfall}
        </div>
        <div class="attending-callout">
          <strong>👩‍⚕️ Socratic Rounds Question:</strong> ${t.socraticPrompt}
        </div>
      </div>
    `;
  }

  function render() {
    const solvedCasesCount = Object.keys(state.solvedCases).length;
    const masteredFcCount = Object.values(state.fcRatings).filter(v => v === "mastered").length;

    document.getElementById("header-stats").textContent =
      `Cases: ${solvedCasesCount}/${DATA.cases.length} • Cards Mastered: ${masteredFcCount}/${DATA.flashcards.length}`;

    const attBtn = document.getElementById("btn-attending");
    attBtn.className = "btn " + (state.attendingMode ? "btn-active-attending" : "");
    attBtn.textContent = state.attendingMode ? "👩‍⚕️ Attending Prompts: ON" : "👩‍⚕️ Attending Mode";

    document.querySelectorAll(".nav-tab").forEach(btn => {
      btn.classList.toggle("active", btn.dataset.tab === state.tab);
    });

    const view = document.getElementById("app-view");
    if (state.tab === "jmo") view.innerHTML = renderJMO();
    else if (state.tab === "simulator") view.innerHTML = renderSimulator();
    else if (state.tab === "matcher") view.innerHTML = renderMatcher();
    else if (state.tab === "explorer") view.innerHTML = renderExplorer();
    else if (state.tab === "deck") view.innerHTML = renderFlashcardsAndQuiz();
    else if (state.tab === "matrix") view.innerHTML = renderMatrix();
    else if (state.tab === "feed") view.innerHTML = renderFeed();

    const lkwSlider = document.getElementById("lkw-slider");
    if (lkwSlider) {
      lkwSlider.addEventListener("input", e => {
        state.matcher.lkw = parseFloat(e.target.value);
        render();
      });
    }
    const trialSearch = document.getElementById("trial-search");
    if (trialSearch) {
      trialSearch.addEventListener("input", e => {
        const pos = e.target.selectionStart;
        state.search = e.target.value;
        render();
        const el = document.getElementById("trial-search");
        if (el) { el.focus(); el.setSelectionRange(pos, pos); }
      });
    }
    const verdictSelect = document.getElementById("verdict-select");
    if (verdictSelect) {
      verdictSelect.addEventListener("change", e => {
        state.verdictFilter = e.target.value;
        render();
      });
    }

    renderModal();
  }

  document.addEventListener("click", e => {
    const target = e.target.closest("[data-action], .nav-tab");
    if (!target) return;

    if (target.classList.contains("nav-tab")) {
      state.tab = target.dataset.tab;
      render();
      if (state.tab === "feed" && !state.feedLoading) refreshLiveFeed(false);
      return;
    }

    const act = target.dataset.action;
    if (act === "refresh-feed") {
      refreshLiveFeed(true);
    } else if (act === "set-feed-view") {
      state.feedView = target.dataset.view;
      render();
    } else if (act === "set-feed-topic") {
      state.feedTopic = target.dataset.topic;
      render();
    } else if (act === "toggle-jmo-abc") {
      const id = target.dataset.id;
      state.jmoChecks[id] = !state.jmoChecks[id];
      render();
    } else if (act === "reset-jmo-abc") {
      state.jmoChecks = {};
      render();
    } else if (act === "set-jmo-triage") {
      state.jmoTriage[target.dataset.key] = target.dataset.val;
      render();
    } else if (act === "jump-tab") {
      state.tab = target.dataset.tab;
      render();
    } else if (act === "pick-case") {
      state.caseIdx = parseInt(target.dataset.idx, 10);
      state.stageIdx = 0;
      state.selectedOpt = null;
      render();
    } else if (act === "answer-case") {
      const idx = parseInt(target.dataset.idx, 10);
      state.selectedOpt = idx;
      const c = DATA.cases[state.caseIdx];
      if (c.stages[state.stageIdx].options[idx].correct && state.stageIdx === c.stages.length - 1) {
        state.solvedCases[c.id] = true;
        saveProgress();
      }
      render();
    } else if (act === "next-stage") {
      state.stageIdx += 1;
      state.selectedOpt = null;
      render();
    } else if (act === "next-case") {
      state.caseIdx = (state.caseIdx + 1) % DATA.cases.length;
      state.stageIdx = 0;
      state.selectedOpt = null;
      render();
    } else if (act === "set-matcher") {
      state.matcher[target.dataset.key] = target.dataset.val;
      render();
    } else if (act === "set-cat") {
      state.category = target.dataset.cat;
      render();
    } else if (act === "toggle-compare") {
      const tid = target.dataset.tid;
      state.activePresetTakeaway = "";
      if (state.compareIds.includes(tid)) {
        state.compareIds = state.compareIds.filter(x => x !== tid);
      } else if (state.compareIds.length < 3) {
        state.compareIds.push(tid);
      } else {
        state.compareIds = [state.compareIds[1], state.compareIds[2], tid];
      }
      render();
    } else if (act === "load-preset") {
      const p = DATA.presets.find(x => x.id === target.dataset.pid);
      if (p) {
        state.compareIds = [...p.trialIds];
        state.activePresetTakeaway = p.takeaway;
        render();
      }
    } else if (act === "clear-compare") {
      state.compareIds = [];
      state.activePresetTakeaway = "";
      render();
    } else if (act === "open-modal") {
      state.modalTrialId = target.dataset.tid;
      renderModal();
    } else if (act === "close-modal") {
      state.modalTrialId = null;
      renderModal();
    } else if (act === "set-deck-mode") {
      state.deckMode = target.dataset.mode;
      render();
    } else if (act === "set-fc-cat") {
      state.fcCategory = target.dataset.cat;
      state.fcIdx = 0;
      state.fcFlipped = false;
      render();
    } else if (act === "flip-card") {
      state.fcFlipped = !state.fcFlipped;
      render();
    } else if (act === "prev-fc") {
      state.fcIdx = Math.max(0, state.fcIdx - 1);
      state.fcFlipped = false;
      render();
    } else if (act === "next-fc") {
      state.fcIdx += 1;
      state.fcFlipped = false;
      render();
    } else if (act === "rate-fc") {
      const deck = state.fcCategory === "All" ? DATA.flashcards : DATA.flashcards.filter(f => f.category === state.fcCategory);
      const card = deck[state.fcIdx % deck.length];
      state.fcRatings[card.id] = target.dataset.rate;
      saveProgress();
      state.fcIdx += 1;
      state.fcFlipped = false;
      render();
    } else if (act === "answer-quiz") {
      state.quizAnswers[state.quizIdx] = parseInt(target.dataset.idx, 10);
      render();
    } else if (act === "prev-quiz") {
      state.quizIdx = Math.max(0, state.quizIdx - 1);
      render();
    } else if (act === "next-quiz") {
      state.quizIdx = (state.quizIdx + 1) % DATA.quizQuestions.length;
      render();
    } else if (act === "reset-quiz") {
      state.quizAnswers = {};
      state.quizIdx = 0;
      render();
    }
  });

  document.getElementById("trial-modal").addEventListener("click", e => {
    if (e.target.id === "trial-modal" || e.target.closest("[data-action='close-modal']")) {
      state.modalTrialId = null;
      renderModal();
    }
  });

  document.getElementById("btn-attending").addEventListener("click", () => {
    state.attendingMode = !state.attendingMode;
    render();
  });

  document.getElementById("btn-theme").addEventListener("click", () => {
    state.dark = !state.dark;
    document.documentElement.classList.toggle("dark", state.dark);
    safeSet("cs_dark", state.dark ? "1" : "0");
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && state.modalTrialId) {
      state.modalTrialId = null;
      renderModal();
    }
    if (state.tab === "deck" && state.deckMode === "flashcards" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      if (e.code === "Space") {
        e.preventDefault();
        state.fcFlipped = !state.fcFlipped;
        render();
      }
    }
  });

  render();
})();
