---
slice: slice.obj-lb-playbook-list-paging
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb308
made_at: 2026-11-02T22:30:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: the Playbooks list hides a refusal's reason, a failed count and a cut count

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.playbooks-list-screen.not-ok-answer | rule-differs | screen.playbooks-list-screen | refused: the list read shows These playbooks could not be loaded, not the reason; Duplicate shows the refusal words. failed: a failed clause-count read leaves a dash in every Clauses cell with no error, and past 300 clause rows the counts are short but shown as true, because the screen never reads the hook's complete flag. no status: an answer with no success field is taken as success. new scope: n/a, tabs and status filter work on one read. dialog input: Rename stays open with the name after a failure. |

Seeds given to find_touched.py: screen.playbooks-list-screen.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.playbooks-list-screen | screens/part-2-playbooks.md | changes | seed; its Error state and its piece-fails case write today's behaviour, not a decided answer | t.01, t.03, t.05 |
| obj-lb-playbook.r.the-list-figures | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: the Clauses count rule (status today); a cut count shown as true needs a decided rule first | t.04, t.05 |
| obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | part-2-playbooks/obj-lb-playbook/00-about.md | reads | added by reader: the list read and its error words (status today) | t.01, t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | yes | added by reader: the list, its status line and its Clauses column |
| fe:data/playbooks.ts | n/a | n/a | yes | added by reader: `useAllPlaybooks` and `usePlaybookClauseCounts` |
| fe:data/callable.ts | n/a | n/a | yes | added by reader: `unwrap` and `failureMessage`, how Duplicate and Delete read an answer |
| fe:lib/data.ts | n/a | n/a | yes | added by reader: `useData`, how a read's refusal becomes an error |
| fe:data/callables.ts | n/a | n/a | yes | added by reader: the two calls of the gap, ARCHIVE_PLAYBOOK (6ae182cc…) and DUPLICATE_PLAYBOOK (6ae185ae…) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | When the list read fails or is refused, the list shows one fixed sentence and never the reason. | screen.playbooks-list-screen | fe:clavia/playbooks/PlaybooksListScreen.tsx "These playbooks could not be loaded. Check your connection and try again." | yes |
| t.02 | A refused read becomes an error that carries the automation's own words, so the reason is there to show. | none | fe:lib/data.ts "refused: new Error(out.message" | not-in-book |
| t.03 | The screen takes only the counts from the clause-count read, not its error or its complete flag. | screen.playbooks-list-screen | fe:clavia/playbooks/PlaybooksListScreen.tsx "const { counts: clauseCounts } = usePlaybookClauseCounts(keys)" | yes |
| t.04 | A Clauses cell with no count shows a dash, the same while the read is out and after it fails. | obj-lb-playbook.r.the-list-figures | fe:clavia/playbooks/PlaybooksListScreen.tsx "render: (p) => p.clauseCount ?? '—'," | yes |
| t.05 | The count read takes at most 300 clause rows across every listed playbook, and says `complete: false` when cut; past that the list shows short counts as true. | obj-lb-playbook.r.the-list-figures | fe:data/playbooks.ts "return { counts, complete: !hasMore, loading, error }" | yes |
| t.06 | Duplicate and Delete fail only on `success === false`; an answer with no `success` field is taken as success. | none | fe:data/callable.ts "if (result.success === false) {" | not-in-book |
| t.07 | The list read takes up to 200 playbooks and drops `hasMore`, so it never knows it was cut. | obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | fe:data/playbooks.ts "return { playbooks: data ?? [], loading, error }" | yes |
| t.08 | A failed Duplicate shows the automation's words in a toast. | none | fe:clavia/playbooks/PlaybooksListScreen.tsx "toast(failureMessage(failure, \"Couldn't duplicate this playbook. Try again.\"))" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no JSON id path; the counts read `properties.playbook` IN the listed keys, read | 0 |
| used-by | grep for callers of `usePlaybookClauseCounts` and `useAllPlaybooks` | 1 |
| history | the list reads and writes no history row | 0 |
| timer | no refetch timer on these reads | 0 |
| shared-code | `unwrap` in callable.ts is used by every automation call of the app | 1 |
| copy | none: the list copies nothing | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | list screen | `useAllPlaybooks` | the playbook-counts read | the project page and the playbook chat also read every playbook; a change to the hook's return reaches them | obj-lb-playbook.r.the-list-reads-200-and-shows-25-at-a-time | fe:data/playbooks.ts "useData<PlaybookRow[]>('playbook-counts', 'storage', {" |
| h.02 | shared-code | every automation call | `unwrap` | data/callable.ts | treating a missing `success` as failure there would change every call in the app, not this screen alone | screen.playbooks-list-screen | fe:data/callable.ts "export function unwrap<T extends AutomationOutcome>(envelope: unknown, fallback: string): T {" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02, t.06, t.08 | screen.playbooks-list-screen | the Error state is today's fixed sentence, and piece-fails is n/a with today's dash; nothing says what a refused, failed, cut or status-less answer must show | the reason is there but not shown; a missing status is success | missing-in-book |

## 7. Already true?
Answer: no
- The code does what the book's screen page says today (t.01, t.03, t.04, t.05, t.07). The gap's ask is not in the book as a decided rule (d.01). This is a book bug: the book must say what the list shows for each not-ok answer before the code changes.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Refused list read: show the automation's reason, or keep the fixed sentence? | no | t.01, t.02 |
| o.02 | Failed or cut clause count (past 300 rows): an error line, a "not complete" mark per cell, or a read per page so counts are true? | no | t.03, t.05 |
| o.03 | An answer with no `success` field: fail it for Duplicate and Delete here only, or in `unwrap` for every call? | no | t.06 |
| o.04 | Past 200 playbooks the list says nothing (t.07); the dropped gap seed:obj-lb-playbook-past-200-playbooks needs a PM rule first. In this slice or not? | no | t.07 |
