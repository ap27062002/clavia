---
slice: slice.late-comment-undo
---

# What went wrong in each skill's run

| skill | step | todo |
|---|---|---|
| check-today | `find_touched.py` / `check.py` read the committed `prd-work/inventory.json` as-is; its `sources[].root` pointed at another session's now-deleted worktree, so every code root resolved to nothing until a corrected copy was built for this run | todo.472813 |
| dev-loop | `pick` / `size_slice.py`'s door-word scan read chg.md's whole text, including an unchanged book rule's verbatim sentence (C8 requires the exact text), which happened to contain "who may" and flagged a text-only fix as `full` | todo.540338 |
