---
id: book.proofs
kind: proofs
title: Proofs
status: draft
---

# Proofs

Each proof is an expected result that a test can check. An agent that does not build the change wrote it.

| id | proves | setup | action | expected | oracle | status | last run | test case | source |
|---|---|---|---|---|---|---|---|---|---|
| proof.widget-delete-in-use | widget.widget-delete.r.in-use | "widget W-1 is named by gadget G-1" | "actor.member presses Delete on W-1 on screen.widget-list" | "screen: screen.widget-list names G-1 as the holder and keeps W-1; fail if: W-1 is deleted" | screen | agreed | pass 2026-11-03 work/slices/slice.widget-delete/evidence/r2-p.01.md | TS-1 | n/a: written from the book |
| proof.widget-delete-name-shown | widget.widget-delete.r.name-shown | "widget W-1 is named Alpha" | "actor.member presses Delete on W-1 on screen.widget-list" | "screen: the confirm dialog shows Alpha; fail if: the dialog has no name" | screen | agreed | pass 2026-11-03 work/slices/slice.widget-delete/evidence/r1-p.02.md | TS-2 | n/a: written from the book |
| proof.widget-clone-name-unique | widget.clone.r.name-unique | "widgets W-1 and W-2 exist; W-2 is named Alpha" | "actor.member clones W-1 as Alpha on screen.widget-list" | "stored: 0 new widget rows; screen: screen.widget-list shows the name Alpha is taken; fail if: a second widget named Alpha is written" | screen, stored | agreed | fail 2026-11-03 work/slices/slice.widget-clone/evidence/r1-p.03.md | TS-3 | n/a: written from the book |
