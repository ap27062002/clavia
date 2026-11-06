#!/usr/bin/env python3
"""Planted faults for backend_age.py, on the sample app. Run: python3 test_backend_age.py"""
import json
import os
import subprocess
import sys
import tempfile
from datetime import datetime, timedelta, timezone

HERE = os.path.dirname(os.path.abspath(__file__))
SCRIPT = os.path.join(HERE, "backend_age.py")
SAMPLE = os.path.join(HERE, "..", "fixtures", "taskboard.product-book.json")


def days_ago(days):
    return (datetime.now(timezone.utc) - timedelta(days=days)).strftime("%Y-%m-%dT%H:%M:%S.000Z")


def refresh(days, **extra):
    return {"status": "ok", "endedAt": days_ago(days), "changed": 3, "failed": 0, **extra}


def run(limit, record):
    with tempfile.TemporaryDirectory() as repo:
        sample = json.load(open(SAMPLE))
        if limit is not None:
            sample["backend_copy"] = {"max_age_days": limit}
        path = os.path.join(repo, "product-book.json")
        json.dump(sample, open(path, "w"))
        entities = os.path.join(repo, "backend", "entities", "WORKFLOW_DEFINITION")
        os.makedirs(entities)
        # A ticket's own item, written just now. It must never make the copy look fresh.
        open(os.path.join(entities, "tb_task_save_8.json"), "w").write("{}")
        os.makedirs(os.path.join(repo, "backend", ".nebula"))
        if record is not None:
            text = record if isinstance(record, str) else json.dumps(record)
            open(os.path.join(repo, "backend", ".nebula", "sync.json"), "w").write(text)
        env = {**os.environ, "PRODUCT_BOOK_SETTINGS": path}
        return subprocess.run([sys.executable, SCRIPT], capture_output=True, text=True, env=env, cwd=repo)


def case(name, limit, record, want_exit, want_words):
    r = run(limit, record)
    assert r.returncode == want_exit, f"{name}: exit {r.returncode}, wanted {want_exit}\n{r.stdout}{r.stderr}"
    assert want_words in r.stdout, f"{name}: {want_words!r} not in\n{r.stdout}"
    print(f"ok  {name}")


case("a fresh refresh passes", 3, refresh(1), 0, "The limit is 3")
case("no limit set: the check is off, even with no record", None, None, 0, "this check is off")
case("an old refresh fails and says how to fix it", 3, refresh(5), 1, "solution refresh")
case("a ticket's item written today does not make an old copy fresh", 3, refresh(13), 1, "13.0 days old")
case("no record fails", 3, None, 1, "does not exist")
case("a record that is not JSON fails", 3, "{ not json", 1, "not valid JSON")
case("a refresh still running does not count", 3, {"status": "running", "endedAt": None}, 1, "did not finish")
case("a refresh with failed items does not count", 3, refresh(1, failed=4), 1, "failed on 4 items")
case("an endedAt that is not a date fails", 3, refresh(1, endedAt="soon"), 1, "not a date")
case("a limit of zero is refused", 0, refresh(0), 1, "whole number")
case("a limit in words is refused", "three", refresh(0), 1, "whole number")
print("all passed")
