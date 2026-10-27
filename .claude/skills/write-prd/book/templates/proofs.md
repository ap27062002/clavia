---
id: book.proofs
kind: proofs
title: Proofs
status: draft
---
<!-- TEMPLATE for <book>/proofs.md. Only scripts write rows here: write-proofs' lock.py adds them, prove (S8)
     fills "last run" and the Test Studio case id. Nobody edits a row by hand.
     One row per locked proof whose rows are all in the book. The full proof is in the slice folder.
     proves: the book row ids the proof proves, and the rule each of them names.
     setup, action: copied from the slice proof, in double quotes. oracle: stored, screen, api, run.
     status: locked, or changed (write-back changed it after the lock; the reason is in the slice file).
     last run: "not run" until prove runs it; for a screen proof also "test case: <Test Studio case id>" ("none yet" at first).
     source: the lock row in the slice file, as <alias>:<path>:<line> "<lock hash>", so the book check finds it. -->

# Proofs

Each proof is a locked expected result that a test can check. An agent that does not build the change wrote it.
The full proof (setup, action, expected and what counts as fail) is in the slice file named in "source".

| id | proves | setup | action | oracle | status | last run | source |
|---|---|---|---|---|---|---|---|
<!-- EXAMPLE ROW below (a made-up projects-and-tasks app). lock.py drops it when it makes the page. -->
| proof.remind-once | task.remind.r.send-once | "task T1 is due at 09:00 and waits for its reminder" | "actor.reminder-timer runs at 09:05" | stored, screen | locked | not run; test case: none yet | repo:prd-work/slices/slice.add-and-remind/proofs.md:31 "3f9a1c0d2b7e4a65" |
