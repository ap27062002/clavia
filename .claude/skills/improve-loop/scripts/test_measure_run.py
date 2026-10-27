#!/usr/bin/env python3
"""Planted faults for measure_run.py. Run: python3 test_measure_run.py"""
import json
import os
import sys
import tempfile

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import measure_run  # noqa: E402


def transcript(turns, context, reply_chars=100, minutes_apart=1, same_reads=0):
    lines = []
    for i in range(turns):
        stamp = f"2026-10-20T10:{i * minutes_apart:02d}:00Z"
        lines.append({"type": "assistant", "timestamp": stamp, "message": {"id": f"m{i}", "usage": {
            "cache_read_input_tokens": context, "cache_creation_input_tokens": 0, "output_tokens": 10},
            "content": [{"type": "tool_use", "id": f"t{i}", "name": "Read",
                         "input": {"file_path": "/same.json" if i < same_reads else f"/f{i}"}}]}})
        lines.append({"type": "user", "timestamp": stamp, "message": {"content": [
            {"type": "tool_result", "tool_use_id": f"t{i}", "content": "x" * reply_chars}]}})
    path = tempfile.mktemp(suffix=".jsonl")
    open(path, "w").write("\n".join(json.dumps(x) for x in lines))
    return path


lean = transcript(5, 50_000)
rows, ev = measure_run.measure([("main thread", lean, True), ("agent", transcript(5, 40_000), False)])
assert not [e for e in ev if e["where"] == "agent"], ev
print("ok    a lean agent gives no finding")

rows, ev = measure_run.measure([("main thread", transcript(10, 450_000), True), ("agent", transcript(5, 40_000), False)])
assert any("main thread is" in e["what"] for e in ev) and any("context per turn" in e["what"] for e in ev), ev
print("ok    planted: a heavy main thread is flagged, both for its share and its context")

rows, ev = measure_run.measure([("main thread", lean, True), ("agent", transcript(4, 40_000, reply_chars=50_000), False)])
assert any("over 20,000 characters" in e["what"] for e in ev), ev
print("ok    planted: big tool replies are flagged")

rows, ev = measure_run.measure([("main thread", lean, True), ("agent", transcript(20, 40_000, minutes_apart=2), False)])
assert any(e["what"].startswith("ran ") for e in ev), ev
print("ok    planted: a long part is flagged")

rows, ev = measure_run.measure([("main thread", lean, True), ("agent", transcript(5, 40_000, same_reads=4), False)])
assert any("same target 4 times" in e["what"] for e in ev), ev
print("ok    planted: the same file read again and again is flagged")
assert all(set(e) == {"id", "source", "where", "what", "fix_hint"} for e in ev)
print("ok    every finding has collect.py's shape, so improve-loop can group it")
print("all measure_run tests passed")
