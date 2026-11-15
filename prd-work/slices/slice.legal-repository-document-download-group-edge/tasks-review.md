---
id: tasks-review.legal-repository-document-download-group-edge
kind: tasks-review
slice: slice.legal-repository-document-download-group-edge
reviewed_by: sonnet-size-checker
verdict: pass
goes_to: none
cost: 1 reader run of check.py, 1 of judged.py, 1 backend automation code read (n_grp groovy, full body); about 10 minutes
task_count: 7
range: 6 to 8
judged: 5419646a2ba88b2190f61d4cb99551b505c47b6c8aacfb6fb67cd5c1441172d3
---

# Size check: slice.legal-repository-document-download-group-edge

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen (dec.2026-11-12.repository-depth) | yes |
| c.rows | rows to cover | 8 | counted section 3's row-list comment: 8 rows | yes |
| c.nobuild | rows that need no build | 6 | counted section 4: 6 rows | yes |
| c.build-rows | rows to build | 2 | 8 - 6 = 2 | yes |
| c.proofs | proofs | 5 | counted the proof list in section 3's comment: 5 | yes |
| c.build-items | build items | 1 | section 2: one automation entity | yes |
| c.count | tasks | 7 | 7 rows in the table | yes, inside 6 to 8 |
| c.check | check.py | 0 blocking | ran it myself: 0 blocking, 7 tasks, range 6-8 | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-document.download-group.r.files-in-the-zip-are-named-apart (the strip/cap/multi-counterparty part) | task:download-zip-sanitize-and-multi-counterparty | yes: `n_grp`'s groovy today only does `base = str(d.name).replaceAll(/[\\\/:*?"<>|]/, '-')` (Windows-reserved characters) plus the " (1)" duplicate-number loop — no trailing dot/space strip, no 150-char cap, and the file-building loop (`order.each { String id -> ... }`) runs against one `p.group` value only, never filing a document into more than one group's .zip. All three gaps the task names are real and un-built | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json, n_grp groovy body (id at line 868), specifically the `base =` line and the `order.each` loop |
| s.2 | legal-repository-document.download-group.r.nothing-ready-says-so (section 4) | task:recheck-download-zip-nothing-to-download | yes: the same groovy's last branch is `if (!files) return [ok: false, error: 'Nothing to download yet.', ...]`, matching the row's reason and quoted text exactly | same file, end of n_grp groovy body |
| s.3 | legal-repository-document.download-group.t.nothing-to-download (section 4) | task:recheck-download-zip-nothing-to-download | same evidence as s.2; one task correctly carries both rows since they share the same source and trigger | same file |
| s.4 | legal-repository-document.f.name / legal-repository-document.f.file-format (section 4) | task:recheck-download-add-context / -stored | the task's reason ("the field this slice's naming rule reads") is consistent: `n_grp` reads `d.name` and `d.fileFormat` directly off the document row to build `base` and `ext` | same file, `String ext = str(d.fileFormat) ?: 'pdf', base = str(d.name)...` |
| s.5 | the 5000-limit read in section 5, left out as out-of-slice | row for limit 5000 at line 838 | plausible: that line is inside `n_gdocs`'s own object read (op "group"), a different node than `n_grp`, which only transforms the already-fetched `docs` list; the left-out reason correctly separates the scale concern from this slice's naming/filing change | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json line 838 vs n_grp at line 868 |
| s.6 | proof.repository-download-zip-strips-trailing-dots-and-spaces-and-caps-at-150-chars (oracle `screen`) | task:test-download-zip-strip-cap | yes, correctly one task (ua:test-author-agent only), matching the screen-only oracle | prd/proofs.md oracle column for this proof |
| s.7 | proof.repository-download-zip-files-a-multi-counterparty-document-under-each-name (oracle `screen`) | task:test-download-zip-multi-counterparty | yes, correctly one task, screen-only oracle | prd/proofs.md oracle column for this proof |

That is 7 opened items against 2 build rows and 6 no-build rows plus proof-agent checks — well past the 1-in-5 and 5-row floors.

## 3. Send back
None: nothing to send back. The one build task genuinely merges two changes that land in the same `n_grp` edit (the strip/cap and the multi-counterparty filing), correctly flagged for the automation owner since this plan cannot touch backend itself, and its description matches what the code does and does not do today. The scale limit at line 838 is correctly separated from this slice's own node.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.
