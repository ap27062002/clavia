---
slice: slice.legal-review-reading-read-the-rest-edge
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1894
made_at: 2026-12-04T01:20:00Z
status: draft
slice_kind: bug
---

# Today: a stopped reading offers no Read the other N, and nothing reads the rest of it

The code was read on branch agent/loop-lr11d84d132a78a5c03f7f47b0, off origin/main (217936b408f).

## 1. The ask
> Review table reading | Stop | Reading row in the table's chat › Read the other N | Pressing Read the other N twice never reads a document twice (Atlas LB-1894). A second press reads nothing twice, and the rest leaves out the rows and columns removed since the Stop and the cells another reading has written since; N counts what is left at the press.

Both rules the ticket names are decided in the book (dec.2026-10-27.pm-is-the-reference) and the page's own question
q.legal-review-reading-the-rest-after-changes was answered by Hitansh Chandra on 2026-11-30 with exactly the
recommended option, so nothing is left for a person to decide. The stop the ticket starts from is built
(legal-review-reading.stop); the reading the button offers is not built anywhere.

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice, legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the decision both rules of this slice are decided by | n/a: the decision is read, not changed |
| legal-review-reading | part-10-review-tables/legal-review-reading/00-about.md | reads | the thing the readings and their states belong to | t.01, t.06 |
| legal-review-reading.f.columns | part-10-review-tables/legal-review-reading/00-about.md | reads | named by the leaves-out rule: the columns the rest is read for | t.05 |
| legal-review-reading.f.rows | part-10-review-tables/legal-review-reading/00-about.md | reads | named by both rules: the rows the rest is read for | t.05 |
| legal-review-reading.f.state | part-10-review-tables/legal-review-reading/00-about.md | reads | named by the second-press rule: the states a reading passes through | t.03 |
| legal-review-reading.f.total | part-10-review-tables/legal-review-reading/00-about.md | reads | named by the leaves-out rule: N counts what is left at the press | t.05 |
| legal-review-reading.read-the-rest | part-10-review-tables/legal-review-reading/read-the-rest.md | changes | seed; the action this slice builds: the code must follow the book's text, kept word for word; why: d.01, d.02, d.06 | t.01, t.02 |
| legal-review-reading.read-the-rest.k.deleted-link | part-10-review-tables/legal-review-reading/read-the-rest.md | reads | the case the leaves-out rule covers: rows and columns gone since the Stop | t.05 |
| legal-review-reading.read-the-rest.k.empty-input | part-10-review-tables/legal-review-reading/read-the-rest.md | reads | the case the leaves-out rule covers: nothing left to read | t.05 |
| legal-review-reading.read-the-rest.k.lost-answer | part-10-review-tables/legal-review-reading/read-the-rest.md | reads | the case the second-press rule covers: a press whose reading is already taken | t.07 |
| legal-review-reading.read-the-rest.k.same-time | part-10-review-tables/legal-review-reading/read-the-rest.md | reads | the case the second-press rule covers: two people pressing at once | t.07 |
| legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice | part-10-review-tables/legal-review-reading/read-the-rest.md | changes | seed; the rule this slice builds: the code must follow the book's text, kept word for word; why: d.03 | t.03, t.07 |
| legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since | part-10-review-tables/legal-review-reading/read-the-rest.md | changes | seed; the rule this slice builds: the code must follow the book's text, kept word for word; why: d.04, d.05 | t.05 |
| legal-review-reading.read-the-rest.x.grace-and-matt-both-press | part-10-review-tables/legal-review-reading/read-the-rest.md | reads | the example the second-press rule must meet: one reading of the 39 starts and the second press starts nothing | t.07 |
| legal-review-reading.read-the-rest.x.two-rows-removed-meanwhile | part-10-review-tables/legal-review-reading/read-the-rest.md | reads | the example the leaves-out rule must meet: the button reads Read the other 36 | t.05 |
| legal-review-reading.s.done | part-10-review-tables/legal-review-reading/00-about.md | reads | named by the second-press rule: the button goes once its rest is read | t.07 |
| legal-review-reading.s.running | part-10-review-tables/legal-review-reading/00-about.md | reads | named by both rules: the state the rest is read in | t.03 |
| legal-review-reading.s.stopped | part-10-review-tables/legal-review-reading/00-about.md | reads | named by the second-press rule: the stopped reading the rest continues | t.06 |
| screen.review-chat-reading-row.read-the-rest | screens/part-10-review-tables.md | reads | added by reader: the screen control whose Read the other N this slice builds | t.04 |
| screen.review-chat-reading-row.stop | screens/part-10-review-tables.md | reads | added by reader: Stop, on the reading row the rest is offered on | t.04 |
| legal-review-reading.start | part-10-review-tables/legal-review-reading/start.md | reads | added by reader: the action a read-the-rest reading starts through | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/reviewTables.ts | n/a | n/a | yes | added by reader: the sample store; `startChatReading`, `aReading`, `advanceChatReading` and `stopChatReading` run a reading, tick it and stop it, and no function starts, queues or resumes the rest of a stopped one |
| fe:data/reviewTablesSample.ts | n/a | n/a | yes | added by reader: `ReviewTableReading` holds id, tableId, status, done and total only: no kind, and no link back to the stopped reading it would continue |
| fe:clavia/reviewTables/ReviewTableChat.tsx | n/a | n/a | yes | added by reader: the chat's reading row draws Reading the table… or Stopped after N of M with the bar, and Stop only while the reading is running |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A reading holds only its id, its table, its status, its done count and its total: no kind of reading and no link back to the stopped reading it continues. | legal-review-reading.f.kind | fe:data/reviewTablesSample.ts "export interface ReviewTableReading {" | no |
| t.02 | Starting a reading always starts a full reading of every document of the table: the only start sets total to the table's document count, so a reading of the rest of a stopped reading cannot be expressed. | legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left | fe:data/reviewTables.ts "const total = Math.max(1, t.documents)" | no |
| t.03 | A start while a reading of the table is running returns that running reading instead of starting one, which is the only guard that exists today. | legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice | fe:data/reviewTables.ts "if (running) return { ...running }" | no |
| t.04 | The chat's reading row draws Reading the table… while running and Stopped after N of M once stopped, with the bar and Stop only while running: no Read the other N is drawn anywhere. | legal-review-reading.read-the-rest.t.read-the-other-n | fe:clavia/reviewTables/ReviewTableChat.tsx "`Stopped after ${reading.done} of ${reading.total}`" | no |
| t.05 | Nothing works out what a stopped reading left: no function reads the table's rows, columns and answers to leave out the rows and columns removed since the Stop and the cells another reading has written since. | legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since | fe:data/reviewTables.ts "export async function stopChatReading(readingId: string)" | no |
| t.06 | A stop keeps what a reading reached by marking it stopped; nothing starts a reading from those counts. | legal-review-reading.s.stopped | fe:data/reviewTables.ts "r.status = 'stopped'" | no |
| t.07 | The reader for a table's reading returns the running one, else the last one that ended, so a screen can never be told that the rest of a stopped reading is already being read or read. | legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice | fe:data/reviewTables.ts "const last = running ?? mine[mine.length - 1]" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | read the inventory's json paths and `touched.json` (json paths: none); grepped app/src and backend/entities for a reading id kept in a JSON field, a filter or a share | 0 |
| used-by | grepped app/src for a used-by list or a delete check that reads a reading id back (removeRow, removeColumn, removeTable) | 0 |
| history | grepped app/src for a history row that keeps a reading's id, and backend/entities for an automation that reads the store's history | 0 |
| timer | grepped app/src for a timer that reads or changes readings (the only interval is the chat's tick over the reading it draws) and backend/entities for a scheduled automation on the reading | 0 |
| shared-code | grepped app/src for a function or handler that both runs a reading and does another job (`startChatReading`, `advanceChatReading`, `stopChatReading`, `rerunAnswer`) | 0 |
| copy | grepped app/src for a copy or clone that carries a reading to a new table (duplicate, Clone table) | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-review-reading.f.kind | the field kind records what started the reading, one of the kinds list including read-the-rest | the reading interface has no kind at all | wrong-fact |
| d.02 | t.02 | legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left | pressing Read the other N starts a new reading of the stopped reading's columns for the N documents it had not read | nothing starts, queues or resumes the rest: the only start reads every document of the table | wrong-fact |
| d.03 | t.03, t.07 | legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice | pressing it again while its rest is read starts no second reading, told apart from the stored readings | the only guard is a running reading of the same table, and no stored reading can say the rest of a stopped one is taken | wrong-fact |
| d.04 | t.04 | legal-review-reading.read-the-rest.t.read-the-other-n | the reading row shows Read the other N | the row shows Stopped after N of M with the bar and no Read the other N | wrong-fact |
| d.05 | t.05 | legal-review-reading.read-the-rest.r.leaves-out-what-is-gone-or-read-since | the rest leaves out the rows and columns removed since the Stop and the cells another reading has written since; N counts what is left | nothing computes what is left: no function reads the rows, columns and answers of a stopped reading | wrong-fact |
| d.06 | t.06 | legal-review-reading.s.stopped | the row reads Stopped after N of M with Read the other N | the row reads Stopped after N of M and offers Stop nothing more | wrong-fact |

## 7. Already true?
Answer: no
- t.01, t.02, t.03, t.04, t.05, t.06 and t.07: a stopped reading is drawn and keeps what it read, but no Read the other N is drawn, nothing starts a reading of the rest, and no stored reading can say a rest is already being read. Nothing of the action or of its two rules is built (`legal-review-reading.read-the-rest` is `ours: no-code-yet`).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
