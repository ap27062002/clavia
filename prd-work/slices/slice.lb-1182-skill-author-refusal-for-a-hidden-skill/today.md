---
slice: slice.lb-1182-skill-author-refusal-for-a-hidden-skill
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: build-loop-lb1182
made_at: 2026-12-01T03:20:00Z
status: draft
slice_kind: bug
---

# Today: a person changing someone else's skill is told it is gone

The code was read on the live QA version of `Legal Intake | Skills` (6afb046bd2aaf318a5db7891), saved
version 6, the same as the deployed one (deployment 2), and the same as the repo export `_6`.

## 1. The ask
> A legal admin changing a lawyer's skill is told the skill is gone (LB-1182). A requester changing a
> lawyer's skill is told the skill is gone (LB-1194). Changing another's skill says it is gone, not that it
> is not yours (LB-1381). Two adds at the same moment make two skills with one name (LB-1197).

All four came from the QA run of 28 Nov (LB-1123). No gap row in prd-work/gaps/gaps.json holds them.

Seeds: skill.edit-skill.r.only-the-author-changes-it, skill.delete-skill.r.only-the-author-deletes-it,
skill.r.no-two-clavia-skills-share-a-name.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| skill.edit-skill.r.only-the-author-changes-it | part-9-settings/skill/edit-skill.md | reads | seed; decided (Harshal Kotti, 2026-11-16) | t.01, t.02 |
| skill.delete-skill.r.only-the-author-deletes-it | part-9-settings/skill/delete-skill.md | reads | seed; decided | t.01, t.02 |
| skill.edit-skill.r.a-skill-that-is-gone | part-9-settings/skill/edit-skill.md | reads | must still answer "gone" for a row that is really gone | t.02 |
| skill.r.no-two-clavia-skills-share-a-name | part-9-settings/skill/00-about.md | changes | seed; two adds at once (skill.create-skill.k.same-time) | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json | 6 (live QA) | 6 | yes | reads the target row (n_4qo66) and Clavia's skills (n_n5d52), decides in Groovy (n_uqgi4), then deletes, updates or creates (n_ao2kv) and deploys |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The target read (n_4qo66, fetch by id) runs with the caller's rights. A person reads only their own skills and the shared ones, so for another person's skill the row is not found and the Groovy step answers "That skill is gone. It may have been deleted." before it reaches the author check. Seen on QA: qa-legal-admin and qa-requester on hk2's skill (28 Nov run; reproduced 1 Dec by direct reads as qa-legal-admin: fetch and count gave 0 rows). | skill.edit-skill.r.only-the-author-changes-it | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "That skill is gone. It may have been deleted." | no |
| t.02 | The platform's by-id read (storage_by_unifyapps_get_record_by_id) answers {_hasPermission: false} for a row the caller cannot read and {} for no row or a deleted one, and gives nothing of the row. Version 9 uses that answer: hidden → the author refusal, none → gone. | skill.delete-skill.r.only-the-author-deletes-it | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "outputs._hasPermission" | yes (v9, v10) |
| t.03 | The name check reads before the create; two adds at once both pass and both write (28 Nov: 2 rows). Version 10 reads the names again after the create; a later add of the same name (by the time the platform stamped on the row, the id breaking a tie) deletes its own row and refuses. The re-read also runs with the caller's rights, so only one person's own race is caught; two people at once still keep two rows (finding F-2026-12-01-118201). | skill.r.no-two-clavia-skills-share-a-name | be:entities/WORKFLOW_DEFINITION/6afb046bd2aaf318a5db7891_10.json "Read Clavia's skills again after the create" | partly (v10) |

## 5. Bug class
Code error: the book's rules are decided and the code did not follow them for a caller who cannot read the
row. Found by the book (the QA run's cases quote these rules). No book error. Brother looked for: every
other refusal in this automation that depends on reading the row (built-in, hidden, not Clavia's) cannot
fire for an unreadable row; those now answer the author refusal, which is true for any row the caller did
not add (finding F-2026-12-01-118202).
