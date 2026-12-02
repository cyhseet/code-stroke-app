# CodeStroke: Hyperacute Stroke Trials Lab (2023–2026 Edition)

An interactive, zero-dependency web application designed for **Neurology, Emergency Medicine, Neurocritical Care, and Neurointerventional Residents** to master the 2023–2026 hyperacute stroke clinical trial landscape.

## Learning Modules

1. **🩺 JMO Quick Start (ABCs & Brief Indications)** — Designed for interns and Junior Medical Officers: interactive first-15-minute ABCDE checklist, 10-second bedside triage check, BP target cheat-strip, plain-English hyperacute therapy indications (IV thrombolysis, EVT, ICH bundle, ward basics), and a 2 AM SBAR call script.
2. **📟 Night-Float Pager Simulator (8 Multi-Stage Clinical Cases)** — Realistic ED, telestroke, ambulance, and angio-suite scenarios with SVG neuroimaging schematics and linked primary trial readouts.
3. **🧭 Bedside Patient-to-Trial Matcher** — Live clinical parameter configurator (`AIS` / `ICH` / `Prehospital EMS`, `LKW slider 0.5–24h`, `Vessel Site`, `ASPECTS Core`, `EVT Access`, `Anticoagulation`) that synthesizes trial-backed decisions on the fly.
4. **📊 Landmark Trial Explorer & Showdown Comparator (22 RCTs)** — Covers:
   - *Tenecteplase & Extended Window*: `BRIDGE-TNK` (2025), `TRACE-III` (2024), `TIMELESS` (2024), `TNK-PLUS` (2026), `ATTENTION LATE` (2026), `OPTION` (2026), `TEMPO-2` (2024)
   - *Microvascular Post-EVT IA Thrombolysis*: `ANGEL-TNK` (2025), `CHOICE-2` (ISC 2026)
   - *Large-Core Thrombectomy*: `SELECT2`, `ANGEL-ASPECT`, `TENSION`, `LASTE` (2024), `TESLA` (2024/2025)
   - *Medium/Distal Vessel Occlusions (MeVO)*: `ESCAPE-MeVO` (2025), `DISTAL` (2025), `DISCOUNT` (2025)
   - *Hyperacute ICH & Prehospital BP*: `ENRICH` (2024), `INTERACT3` (2023), `INTERACT4` (2024), `ANNEXA-I` (2024)
   - *Early (<72h) Secondary Prevention*: `OCEANIC-STROKE` (ISC 2026)
5. **🧠 Spaced-Repetition Flashcards & Morning-Report Quiz** — Active recall with local progress persistence (`localStorage`).
6. **🗺️ Legacy Dogma vs. 2026 Evidence Matrix + Attending Facilitator Mode** — Printable orientation table with toggleable Socratic rounds questions (`👩‍⚕️ Attending Mode`).
7. **📰 Live Hyperacute Stroke Literature Watch** — Automatically surfaces newly published NEJM/Lancet/JAMA/*Stroke* RCTs (Europe PMC) and active/completed Phase III studies (ClinicalTrials.gov API v2) with a weekly GitHub Actions auto-refresh (`latest-feed.json`) plus a live in-browser **Fetch Live Now** button.

## Automatic Weekly Content Refresh (GitHub Actions)

This repository includes `.github/workflows/refresh-literature.yml` and `scripts/fetch_latest_trials.py`:
- Runs automatically every **Monday at 06:00 UTC** (or on demand via **GitHub → Actions → Refresh Stroke Literature Feed → Run workflow**).
- Fetches the latest stroke RCTs from Europe PMC and Phase III trials from ClinicalTrials.gov v2 (Python stdlib only), updates `latest-feed.json`, and commits it so GitHub Pages republishes automatically.
- Curated clinical rules (`JMO Quick Start`, `Pager Simulator`, `Bedside Matcher`) stay protected in `trials-data.js` until an attending reviews and promotes a new trial.

## Running or Sharing with Residents

- **Zero build step required**: Open `index.html` directly in any desktop or mobile browser, or serve locally:
  ```powershell
  python -m http.server 8080
  ```
- **Share with your residency**: Drop this folder onto GitHub Pages, Netlify, Cloudflare Pages, or a hospital intranet static folder.
