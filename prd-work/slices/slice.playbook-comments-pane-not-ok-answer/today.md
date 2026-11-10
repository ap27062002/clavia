---
slice: slice.playbook-comments-pane-not-ok-answer
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb341
made_at: 2026-11-03T06:05:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: the Playbook comments panel keeps old threads after a failed read, and takes a status-less answer as success

## 1. The ask
> when a read of the comments fails, the panel says so and stops showing old threads as current. An answer with no status is not taken as success.

(Saumya Pandey, Atlas LB-341: `prd-work/pm/request-2026-11-03-lb-341-playbook-comments-failed-read.md`.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.playbook-comments-pane.comment.not-ok-answer | rule-differs | screen.playbook-comments-pane.comment | refused: a refused write shows the automation's own words in a toast; a refused list read shows its reason in the pane. failed: a list read that fails after threads were shown is not told: the error is drawn only while there are no threads, so the old threads stay on screen as if current, with Reply, Resolve, Edit and Delete still live. no status: an answer with no success field is taken as success (fe:data/callable.ts tests only success === false), so the draft closes and Delete says Thread deleted. new scope: n/a, the pane reads one playbook. dialog input: the new-comment box keeps its words after a failure, and the Delete question stays open. |

Seeds given to find_touched.py: screen.playbook-comments-pane, obj-lb-playbook.r.the-comments-panel-says-a-read-failed. The gap's own id, screen.playbook-comments-pane.comment, is a control row the book does not have yet: the panel's control rows wait for the action pages (prd-work/findings.md, f.playbook-comments-have-no-action-pages).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | reads | thing of the new rule; the panel sits on a playbook | t.01 |
| obj-lb-playbook.r.the-comments-panel-says-a-read-failed | part-2-playbooks/obj-lb-playbook/00-about.md | changes | seed; added by chg.2026-11-03.playbook-comments-say-a-read-failed, the code must follow it | t.01, t.02, t.03 |
| screen.playbook-comments-pane | screens/part-2-playbooks.md | changes | seed; added by the same change note, its Error state names the new rule | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/playbookComments.ts | n/a | n/a | yes | added by reader: the list read hook and every write of the panel |
| fe:clavia/playbooks/PlaybookComments.tsx | n/a | n/a | yes | added by reader: the panel, its error line and its Delete question |
| fe:data/callable.ts | n/a | n/a | yes | added by reader: `unwrap`, shared by every automation call |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: the playbook header, which reads the comments once and draws the Comment button's badge |
| fe:clavia/intake/CommentsPane.tsx | n/a | n/a | yes | added by reader: the request's comments, a brother with the same error line |
| fe:clavia/chat/ChatComments.tsx | n/a | n/a | yes | added by reader: the chat's comments, a brother |
| be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_2.json | 2 | 2 | yes | added by reader: Legal Playbook \| Comments; every answer carries success |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The panel draws its error line only while it has no thread, so a failed read after threads were shown leaves the old threads and their buttons on screen. | screen.playbook-comments-pane | fe:clavia/playbooks/PlaybookComments.tsx "available && !!error && total === 0" | no |
| t.02 | The list is read again every 30 seconds while the panel is open. | screen.playbook-comments-pane | fe:data/playbookComments.ts "refetchInterval: PLAYBOOK_COMMENTS_POLL_MS" | yes |
| t.03 | A write fails only on `success === false`; an answer with no `success` field is taken as success, so the draft closes and Delete says Thread deleted. | obj-lb-playbook.r.the-comments-panel-says-a-read-failed | fe:data/callable.ts "if (result.success === false) {" | no |
| t.04 | Every answer of Legal Playbook \| Comments carries `success`. | none | be:entities/WORKFLOW_DEFINITION/6ae85901f6f76639f80ab5ec_2.json "\"success\": true" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no JSON id path; the panel reads `legal_comment` through one automation | 0 |
| used-by | grep for callers of `usePlaybookComments`, `usePlaybookCommentActions` and `openCount` | 1 |
| history | the panel reads and writes no history row of its own | 0 |
| timer | the 30 second refetch of the list | 1 |
| shared-code | `unwrap` in callable.ts is used by every automation call of the app | 1 |
| copy | none: the panel copies nothing | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | playbook header | `usePlaybookComments` | the Comment button's badge | the badge counts the open threads of the same read; on a failed read it must not count old threads either | screen.playbook-comments-pane | fe:clavia/artifact/viewers/PlaybookArtifact.tsx "const comments = usePlaybookComments(row?.id)" |
| h.02 | timer | the panel | the list read | the 30 second refetch | a failed refetch keeps the last good data in the query, which is what kept old threads on screen | screen.playbook-comments-pane | fe:data/playbookComments.ts "refetchInterval: PLAYBOOK_COMMENTS_POLL_MS" |
| h.03 | shared-code | every automation call | `unwrap` | data/callable.ts | failing a missing `success` there would change every call in the app, not this panel alone | obj-lb-playbook.r.the-comments-panel-says-a-read-failed | fe:data/callable.ts "export function unwrap<T extends AutomationOutcome>(envelope: unknown, fallback: string): T {" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.03, t.04 | obj-lb-playbook.r.the-comments-panel-says-a-read-failed | before LB-341 nothing; now the panel shows no old thread after a failed read, and a status-less answer is a failure | old threads stay live; a status-less answer is success, though every answer of the automation carries `success` | missing-in-book |

## 7. Already true?
Answer: no
- The panel keeps old threads after a failed read (t.01) and takes a status-less write as success (t.03). Before LB-341 the book had no row for the panel at all (d.01): a book bug, fixed first by chg.2026-11-03.playbook-comments-say-a-read-failed.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open. Settled by dec.2026-11-03.playbook-comments-say-a-read-failed: a missing `success` fails
the playbook comments only, never `unwrap` for every call (h.03); the brothers go to prd-work/findings.md.
