---
slice: slice.legal-review-chat-point-to-the-control
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: rt-exports-reader
made_at: 2026-12-04T09:40:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-30.review-tables-feature
skill_version: git:217936b40 files:15578cd5
---

# Today: the table chat told Edit people they could not share, and answered restore with the archived words

Read on QA (qa.unifyapps.com) on 2026-12-04, from the Review Tables exports in this PR
(`backend/docs/features/review-tables/`) and the ledgers `ledger-fix-1901-skill.json` and
`ledger-fix-overview-share.json`. Before: LB | Review Table Chat Table v4 gave `shareArchiveDelete` to the owner and
Legal Admins only, and skill review-table-chat v7 (and agent v11) answered a restore ask with the archived words.

Start checks (check-today start_checks.py, 2026-12-04): two lines stop and are left as they are. "stop automation": the
repo keeps no `backend/entities/WORKFLOW_DEFINITION/<id>_<version>.json` export of this automation; its export is the
TypeScript file in `backend/docs/features/review-tables/automations/` read here, and sync_items.py was not run from this
worktree on purpose (it writes the main checkout's backend/). "stop sign-in": this worktree has no TEST_SESSION_COOKIE,
so no deployed test row was run from it; the tests are the ones in the ledgers. Open PR, questions: ok.

## 1. The ask

> Atlas LB-1901: the table chat says where Share, Save as template and Restore are, with the book's words for who
> may and may not.

Atlas LB-1901 (Book id slice.legal-review-chat-point-to-the-control). No gap row: the book rows were written by
chg.2026-11-30.review-tables-feature and are decided; the code must follow them. Two of the three rules it fixes are
edge rules (restore, share or save asked by who may not); this PR carries them on LB-1901, the ticket that found them.

Seeds given to find_touched.py: legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table,
legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not,
legal-review-chat.point-to-the-control.r.share-use-share-top-table-add.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table | part-10-review-tables/legal-review-chat/point-to-the-control.md | changes | seed: restore got the archived words | t.01, t.05 |
| legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not | part-10-review-tables/legal-review-chat/point-to-the-control.md | changes | seed: role words naming the owner | t.06 |
| legal-review-chat.point-to-the-control.r.share-use-share-top-table-add | part-10-review-tables/legal-review-chat/point-to-the-control.md | changes | seed: the Share line with role words; Edit may share | t.02, t.03, t.07 |
| legal-review-chat.point-to-the-control.t.use-share | part-10-review-tables/legal-review-chat/point-to-the-control.md | changes | the Share words | t.07 |
| legal-review-chat.point-to-the-control.x.grace-asks-to-restore | part-10-review-tables/legal-review-chat/point-to-the-control.md | changes | the restore example | t.05 |
| legal-review-chat.point-to-the-control.x.lena-asks-to-share-and-save | part-10-review-tables/legal-review-chat/point-to-the-control.md | changes | the Review person example | t.06 |
| legal-review-chat.point-to-the-control.x.share-export-and-save | part-10-review-tables/legal-review-chat/point-to-the-control.md | changes | the happy path example | t.07 |
| legal-review-table.c.may-share | part-10-review-tables/legal-review-table/00-about.md | changes | the overview's `you.may.share` | t.03 |
| legal-review-table.c.may-rename-duplicate-and-save | part-10-review-tables/legal-review-table/00-about.md | changes | the overview's `you.may.saveTemplate` | t.03 |
| legal-review-table.c.may-archive-and-delete | part-10-review-tables/legal-review-table/00-about.md | changes | the overview's `you.may.archiveDelete` | t.04 |
| legal-review-chat.point-to-the-control | part-10-review-tables/legal-review-chat/point-to-the-control.md | changes | the action the seeds sit on; this is its main slice | t.05, t.06, t.07 |
| legal-review-chat | part-10-review-tables/legal-review-chat/00-about.md | reads | the thing; built by slice.legal-review-chat-open-a-table | n/a: thing page |
| legal-review-table.f.owner | part-10-review-tables/legal-review-table/00-about.md | reads | the owner the role words name; built by slice.legal-review-table-start-from-a-question | t.06 |
| legal-review-table.f.people | part-10-review-tables/legal-review-table/00-about.md | reads | the roles the overview reads; built by slice.legal-review-table-share | t.03 |
| legal-review-table.f.status | part-10-review-tables/legal-review-table/00-about.md | reads | archived or not; built by slice.legal-review-table-archive | t.04 |
| legal-review-table.s.archived | part-10-review-tables/legal-review-table/00-about.md | reads | the archived state restore is asked in; built by slice.legal-review-table-archive | t.05 |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision on the seeds | n/a: a decision page |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:docs/features/review-tables/automations/review-table-chat-table.ts | n/a | n/a | yes | added by reader: LB \| Review Table Chat Table (6b11a0a752d0f03f2988ac58) v5, deploy 3, the review_table_overview tool |
| be:docs/features/review-tables/agent/skill-review-table-chat.md | n/a | n/a | yes | added by reader: skill review-table-chat v8 (live) |
| be:docs/features/review-tables/agent/clavia_review_tables_agent.instructions.md | n/a | n/a | yes | added by reader: agent clavia_review_tables_agent instructions, published v14 on 2026-12-04 (was v11) |
| be:docs/features/review-tables/ledger-fix-1901-skill.json | n/a | n/a | yes | added by reader: what v7 and v11 did, and the tests |
| be:docs/features/review-tables/ledger-publish-agent-v14.json | n/a | n/a | yes | added by reader: the agent publish of 2026-12-04, v11 to v14 |
| be:docs/features/review-tables/ledger-fix-overview-share.json | n/a | n/a | yes | added by reader: what Chat Table v4 did, and the tests |
| be:docs/features/review-tables/automations/review-table-share.ts | n/a | n/a | yes | added by reader: the real Share gate, unchanged |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Before this work, skill v7 answered a restore ask on an archived table with the archived refusal. | legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table | be:docs/features/review-tables/ledger-fix-1901-skill.json "Restore line, carved out of the archived refusal" | no |
| t.02 | Before this work, Chat Table v4 told Clavia that Edit people may not share or save as template. | legal-review-table.c.may-share | be:docs/features/review-tables/ledger-fix-overview-share.json "told Clavia that Edit people may not share or save as template" | no |
| t.03 | Now (v5) the overview says the owner, a Legal Admin or Edit may share, on a table that is not archived. | legal-review-table.c.may-share | be:docs/features/review-tables/automations/review-table-chat-table.ts "share: !readOnly && (full" | yes |
| t.04 | Archive and delete stay with the owner and Legal Admins, in either status. | legal-review-table.c.may-archive-and-delete | be:docs/features/review-tables/automations/review-table-chat-table.ts "archiveDelete: full," | yes |
| t.05 | Skill v8 answers restore, from the owner or a Legal Admin, with the Restore line. | legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table | be:docs/features/review-tables/agent/skill-review-table-chat.md "list: Restore or Delete.\" Nothing is restored." | yes |
| t.06 | Skill v8 answers share or save asked by someone who may not with the role words naming the owner. | legal-review-chat.point-to-the-control.r.share-or-save-asked-by-who-may-not | be:docs/features/review-tables/agent/skill-review-table-chat.md "sees no Share or Save): point to no control" | yes |
| t.07 | Skill v8 gives the Share line with the role words when the person gave them. | legal-review-chat.point-to-the-control.r.share-use-share-top-table-add | be:docs/features/review-tables/agent/skill-review-table-chat.md "at the top of the table to add <name> as <role>." | yes |
| t.08 | Agent clavia_review_tables_agent v14 is published (was v11); the copilot reads its instructions copy, which holds the same lines as skill v8. | legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table | be:docs/features/review-tables/ledger-publish-agent-v14.json "\"publishedVersionBefore\": 11, \"publishedVersionAfter\": 14" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the overview's `you.may` map; grep of app/ and the agent texts for shareArchiveDelete | 1 |
| used-by | grep for review_table_overview: the agent and its skill | 0 |
| history | the overview writes nothing | 0 |
| timer | none | 0 |
| shared-code | the real Share and Save Template gates read the same roles; unchanged | 0 |
| copy | the skill text is copied into the agent's instructions (a copilot chat has no LoadSkill) | 1 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | older readers | the overview's `you.may` | `you.may.shareArchiveDelete` | a reader of the old key would lose it; it is kept, equal to archiveDelete | legal-review-table.c.may-archive-and-delete | be:docs/features/review-tables/automations/review-table-chat-table.ts "shareArchiveDelete: full," |
| h.02 | copy | skill review-table-chat v8 | the agent's instructions | THE TABLE'S CHAT part of clavia_review_tables_agent | the copilot runs the published agent; v14, published on 2026-12-04, carries v8's lines | legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table | be:docs/features/review-tables/agent/clavia_review_tables_agent.instructions.md "list: Restore or Delete.\" Nothing is restored." |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-review-chat.point-to-the-control.r.restore-asked-of-an-archived-table | restore gets the Restore line | v7 gave the archived words; fixed in skill v8 (t.05) | wrong-fact |
| d.02 | t.02 | legal-review-table.c.may-share | owner, Legal Admin or Edit may share | v4 said owner and Legal Admin only; fixed in v5 (t.03) | wrong-fact |

## 7. Already true?
Answer: no

Before this work it was not (t.01, t.02). The tool, the skill and the published agent v14 now do what the book says
(t.03, t.04, t.05, t.06, t.07, t.08); the book rows stay as they are and the code follows them.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The new lines are tested only from the builder account (not Legal, so refused at the gate); a Legal QA user should see them in the copilot. | no | t.08 |
