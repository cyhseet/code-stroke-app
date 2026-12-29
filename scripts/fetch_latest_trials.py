#!/usr/bin/env python3
"""
Weekly automated fetcher for CodeStroke: Hyperacute Trials Lab.
Queries Europe PMC (high-impact stroke RCTs) and ClinicalTrials.gov API v2
(Phase III hyperacute stroke studies) using Python standard library only,
and writes latest-feed.json at the repository root.
"""

from datetime import datetime, timezone
import json
import pathlib
import re
import sys
import time
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT_FILE = ROOT / "latest-feed.json"
USER_AGENT = "CodeStrokeTrialsLab/1.0 (Medical Education Auto-Refresh)"


def fetch_json(url: str, timeout: int = 45, attempts: int = 4) -> dict:
    """Fetch JSON, retrying because Europe PMC sometimes times out."""
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept": "application/json"})
    for attempt in range(1, attempts + 1):
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                return json.loads(resp.read().decode("utf-8"))
        except Exception as exc:
            if attempt == attempts:
                raise
            print(f"Attempt {attempt} failed ({exc}); retrying", file=sys.stderr)
            time.sleep(15 * attempt)
    raise RuntimeError("unreachable")


def classify_topic(text: str) -> str:
    low = (text or "").lower()
    # Match "ich" as a whole word only, so "which" is not read as intracerebral hemorrhage.
    if re.search(r"hemorrhage|haemorrhage|\bich\b|hematoma|haematoma|andexanet|factor viia|blood pressure|parafascicular", low):
        return "ich"
    if any(k in low for k in ["thrombectomy", "endovascular", "mevo", "distal", "large core", "aspects", "basilar", "stent retriever"]):
        return "evt"
    if any(k in low for k in ["tenecteplase", "alteplase", "thrombolysis", "thrombolytic", "fibrinolysis", "intra-arterial", "bridging"]):
        return "ivt"
    return "other"


def fetch_europe_pmc() -> list:
    year_min = max(2024, datetime.now(timezone.utc).year - 2)
    query = (
        '(("acute ischemic stroke" OR "intracerebral hemorrhage" OR "intracerebral haemorrhage" '
        'OR "large vessel occlusion" OR "medium vessel occlusion") '
        'AND ("thrombectomy" OR "tenecteplase" OR "alteplase" OR "thrombolysis" '
        'OR "minimally invasive" OR "blood pressure" OR "asundexian" OR "andexanet" OR "factor viia") '
        'AND ("trial" OR "randomized" OR "randomised")) '
        'AND (JOURNAL:"N Engl J Med" OR JOURNAL:"Lancet" OR JOURNAL:"Lancet Neurol" '
        'OR JOURNAL:"JAMA" OR JOURNAL:"JAMA Neurol" OR JOURNAL:"Stroke") '
        f'AND PUB_YEAR:[{year_min} TO 2030]'
    )
    params = urllib.parse.urlencode({
        "query": query,
        "format": "json",
        "resultType": "lite",
        "pageSize": 24,
        "sort": "P_PDATE_D desc",
    })
    url = f"https://www.ebi.ac.uk/europepmc/webservices/rest/search?{params}"
    data = fetch_json(url)
    results = data.get("resultList", {}).get("result", [])
    papers = []
    seen = set()
    for r in results:
        title = (r.get("title") or "").strip().rstrip(".")
        if not title or title.lower() in seen:
            continue
        seen.add(title.lower())
        pmid = r.get("pmid") or ""
        doi = r.get("doi") or ""
        pmcid = r.get("pmcid") or ""
        if pmid:
            link = f"https://pubmed.ncbi.nlm.nih.gov/{pmid}/"
        elif doi:
            link = f"https://doi.org/{doi}"
        else:
            link = f"https://europepmc.org/search?query={urllib.parse.quote(title)}"
        papers.append({
            "id": pmid or doi or title[:32],
            "title": title,
            "journal": r.get("journalTitle") or r.get("source") or "Journal",
            "date": r.get("firstPublicationDate") or str(r.get("pubYear") or ""),
            "authors": (r.get("authorString") or "").split(",")[0] + (" et al." if "," in (r.get("authorString") or "") else ""),
            "pmid": pmid,
            "doi": doi,
            "openAccess": r.get("isOpenAccess") == "Y" or bool(pmcid),
            "topic": classify_topic(title),
            "url": link,
        })
    return papers[:20]


def fetch_clinical_trials() -> list:
    params = urllib.parse.urlencode({
        "query.cond": "Acute Ischemic Stroke OR Intracerebral Hemorrhage",
        "query.intr": "Tenecteplase OR Thrombectomy OR Alteplase OR Asundexian OR Factor VIIa OR Minimally Invasive",
        "filter.overallStatus": "RECRUITING,ACTIVE_NOT_RECRUITING,COMPLETED",
        "filter.advanced": "AREA[Phase]PHASE3 AND AREA[StudyType]INTERVENTIONAL",
        "fields": "NCTId,BriefTitle,Acronym,OverallStatus,Phase,EnrollmentCount,PrimaryCompletionDate,LastUpdatePostDate,ConditionsModule,ArmsInterventionsModule",
        "pageSize": 15,
        "sort": "LastUpdatePostDate:desc",
    })
    url = f"https://clinicaltrials.gov/api/v2/studies?{params}"
    data = fetch_json(url)
    studies = data.get("studies", [])
    items = []
    for s in studies:
        proto = s.get("protocolSection", {})
        ident = proto.get("identificationModule", {})
        status = proto.get("statusModule", {})
        design = proto.get("designModule", {})
        arms = proto.get("armsInterventionsModule", {})
        nct = ident.get("nctId") or ""
        title = ident.get("briefTitle") or ""
        acronym = ident.get("acronym") or ""
        interventions = [i.get("name", "") for i in (arms.get("interventions") or [])[:3] if i.get("name")]
        if not nct:
            continue
        items.append({
            "nctId": nct,
            "acronym": acronym,
            "title": title,
            "status": status.get("overallStatus") or "UNKNOWN",
            "enrollment": (design.get("enrollmentInfo") or {}).get("count"),
            "primaryCompletion": (status.get("primaryCompletionDateStruct") or {}).get("date") or "",
            "lastUpdated": (status.get("lastUpdatePostDateStruct") or {}).get("date") or "",
            "interventions": interventions,
            "topic": classify_topic(title + " " + " ".join(interventions)),
            "url": f"https://clinicaltrials.gov/study/{nct}",
        })
    return items


def load_previous() -> dict:
    try:
        return json.loads(OUT_FILE.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return {}


def build_payload(previous: dict, sources: dict, now: str) -> dict:
    """Refresh each list on its own. If a source fails or returns nothing, keep its last good list and date."""
    payload = {
        "updatedAt": now,
        "source": "GitHub Actions Weekly Sync (Europe PMC + ClinicalTrials.gov v2)",
        "errors": [],
    }
    for key, (label, fetch) in sources.items():
        date_key = f"{key}UpdatedAt"
        try:
            items = fetch()
            if not items:
                raise ValueError("no results returned")
            payload[key], payload[date_key] = items, now
        except Exception as exc:
            payload["errors"].append(f"{label} error: {exc}")
            payload[key] = previous.get(key) or []
            payload[date_key] = previous.get(date_key) or previous.get("updatedAt") or ""
    return payload


def main() -> int:
    sources = {
        "papers": ("Europe PMC", fetch_europe_pmc),
        "trialsToWatch": ("ClinicalTrials.gov", fetch_clinical_trials),
    }
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    payload = build_payload(load_previous(), sources, now)

    if len(payload["errors"]) == len(sources) and OUT_FILE.exists():
        print("Both APIs failed; keeping previous latest-feed.json", file=sys.stderr)
        return 1

    OUT_FILE.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {len(payload['papers'])} papers and {len(payload['trialsToWatch'])} trials to {OUT_FILE}")
    for error in payload["errors"]:
        print(f"::warning::{error}. Kept the last good list.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
