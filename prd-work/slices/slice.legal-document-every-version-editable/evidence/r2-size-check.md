# Evidence: size check, round 2

Read by the round-2 size checker (S5) under the plan as written in tasks.md, judged hash
9e44286ef7955ad0b15d2050c684461586ae844a3b2dfc0aff30f8557155ffa5.

```evidence
id: ev.size-check-test-twins.2
proof: none (a plan reading, not a proof run)
kind: stored
counts: test task pairs in section 3 of tasks.md whose -stored twin holds only the proof's stored, api and run parts and whose -screen twin holds only its screen parts, each compared part by part with the proof's expected in prd/proofs.md (before its fail if)
tool: python3 (a local parse of tasks.md section 3 and prd/proofs.md)
call: split each twin's span between "parts: " and "; fail if any of these is not so" and each proof's expected on the markers "screen: ", "stored: ", "api: ", "run: "; compare the -stored twin with the non-screen parts and the -screen twin with the screen parts, in order
seen:
  - 148 task rows; 107 test; 54 proofs named by tests; 53 proofs with a -stored (ua:automation-agent) and a -screen (ua:test-author-agent) twin; 1 (proof.a-comparison-takes-v1-as-it-stands, oracle screen) with one ua:test-author-agent task
  - 53 of 53 pairs: each twin holds exactly its own parts, in the proof's order, and none of the other twin's
  - 1 flag from the parser on proof.switching-to-v1-shows-v1s-own-run was the words "v1's run: no Term card" read as a run: marker; by eye the split is right
  - the proof's own "fail if:" list is in neither twin; hand-to-nebula's brief carries each proof's expected word for word (brief-writer.md line 10), so no check is lost
at: 2026-11-11T06:24:00+05:30
```

```evidence
id: ev.size-check-reconnect.2
proof: none (a plan reading, not a proof run)
kind: stored
counts: places in the code and the inventory that hold the Reconnect action of legal-document.reconnect-editor (a "Not syncing, reconnect" band, a Reconnect control or a reconnect op), and tasks in this plan that build it
tool: grep -rni and python3 json scan
call: grep -rni "not syncing" app/src backend/entities; grep -li reconnect backend/entities/WORKFLOW_DEFINITION/*.json; grep -rli reconnect app/src; scan prd-work/inventory-2026-11-11/inventory.json screen_controls, screen_texts, actions, automations for "reconnect" and "not syncing"; grep -i reconnect tasks.md section 3 build rows
seen:
  - "not syncing": 0 hits in app/src, 0 in backend/entities
  - reconnect in the 88 workflow files: 0; in app/src: 3 files, all the connector settings state label "Reconnect" (app/src/data/intakeRecords.ts line 988, settings pages), none on a document
  - inventory: 0 hits in 65 screen_controls, 311 screen_texts, 79 actions, 88 automations
  - prd/part-4-requests/legal-document/reconnect-editor.md section 1: "Not built yet (`ours: no-code-yet`)"
  - tasks.md: 0 build tasks name Reconnect; the row legal-document.reconnect-editor~legal-document.l.request is in section 4 (no build), re-checked by task:test-reconnecting-v1s-word-file-catches-up-in-order-stored and -screen, whose expected needs the "Not syncing, reconnect" band and a press of Reconnect
  - prd-work/slices/slice.legal-document-open-in-editor/tasks.md also lists the row as no build; no slice builds Reconnect
at: 2026-11-11T06:24:00+05:30
```
