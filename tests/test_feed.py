"""Checks that one failed source never empties the literature feed. Run: python3 tests/test_feed.py"""
import pathlib
import sys

sys.dont_write_bytecode = True
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent.parent / "scripts"))
import fetch_latest_trials as feed


def fail():
    raise TimeoutError("timed out")


OLD = {"updatedAt": "2026-12-21", "papers": [{"id": "old"}], "trialsToWatch": [{"nctId": "old"}]}
NEW = lambda: [{"id": "new"}]


def build(papers, trials, previous=OLD):
    return feed.build_payload(previous, {"papers": ("A", papers), "trialsToWatch": ("B", trials)}, "2026-12-28")


for broken in (fail, lambda: []):
    out = build(broken, NEW)
    assert out["papers"] == OLD["papers"] and out["papersUpdatedAt"] == "2026-12-21"
    assert out["trialsToWatch"] == [{"id": "new"}] and out["trialsToWatchUpdatedAt"] == "2026-12-28"
    assert len(out["errors"]) == 1
    # A second failed week still keeps the original list and its true date.
    again = build(broken, NEW, out)
    assert again["papers"] == OLD["papers"] and again["papersUpdatedAt"] == "2026-12-21"
assert not build(NEW, NEW)["errors"]
assert build(fail, fail, {})["papers"] == []
assert feed.classify_topic("Trials in which patients had stroke") == "other"
assert feed.classify_topic("Surgery for ICH") == "ich"
print("OK: feed checks passed")
