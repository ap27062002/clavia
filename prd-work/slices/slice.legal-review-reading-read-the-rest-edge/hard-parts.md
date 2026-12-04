---
id: hard-parts.slice.legal-review-reading-read-the-rest-edge
kind: hard-parts
slice: slice.legal-review-reading-read-the-rest-edge
change: chg.2026-12-04.lb-1894-read-the-rest-of-a-stopped-reading
status: done
---

# Hard parts: slice.legal-review-reading-read-the-rest-edge

The change builds Read the other N on the reading row a Stop leaves: one new reading of kind read-the-rest of the
stopped reading's columns for the documents it did not reach, a count that leaves out the rows and columns removed
since the Stop and the cells another reading has written since, and no second reading on a second press. Everything
reads and writes the one sample store. The finders found four code hard parts and two book hard parts; the real ones
are the reading shape that cannot say what started it, and the guard that is not the rule.

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched action and its rules | finders/book.md | 2 |
| code | the code of the touched action, at the newest version | finders/code.md | 4 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.reading-shape | A reading records nothing about what started it or which stopped reading it continues | `startChatReading` builds a reading from the table's document count alone, so without a kind and a link back to the stopped reading, a second press has nothing to look up and N cannot count what is left | code.1 | fe:data/reviewTablesSample.ts "export interface ReviewTableReading {" | proof: a read-the-rest reading is a reading of kind read-the-rest of its table, and the stopped reading still reads Stopped after N of M | kept |
| hp.the-guard-is-not-the-rule | The only guard against a double start is "a reading of this table is already running", which is not the rule | the rest may be read while the table has no running reading, and once it is Done nothing running is left, so a second press would read everything again | code.2 | fe:data/reviewTables.ts "if (running) return { ...running }" | proof: two presses for the same stopped reading start one reading, and a press after its rest is Done starts none | kept |
| hp.what-is-left | What a stopped reading left has to be worked out from the store's rows, columns and answers, which no reader does today | the rule leaves out the rows and columns removed since the Stop and the cells another reading has written since, so the count needs the table's own rows and columns and the answers already written for them | code.3 | fe:data/reviewTables.ts "export async function stopChatReading(readingId: string)" | proof: with 2 of the 39 rows removed and one re-run since the Stop, N reads 36 and the re-run's row is left out | kept |
| hp.one-reading-row | A reading's progress is drawn from the single reading the chat keeps in its own state | the chat ticks the one reading it holds and draws Reading the table… or Stopped after N of M from it; a rest tracked beside it would draw a second row | code.4 | fe:clavia/reviewTables/ReviewTableChat.tsx "`Stopped after ${reading.done} of ${reading.total}`" | proof: while the rest is read the row shows Reading N of N with Stop, and the stopped reading's own line stays Stopped after N of M | kept |
| hp.the-stopped-reading-stays-stopped | The new reading is a reading of kind read-the-rest, not a resume of the stopped one | legal-review-reading.f.kind fixes the kind and legal-review-reading.stop.r.stop-keeps-what-was-read keeps the stopped reading as it was, so resuming it instead of starting a new one contradicts both rows | book.1 | legal-review-reading.read-the-rest.r.reads-what-the-stopped-reading-left | proof: after the rest is Done the stopped reading still says Stopped after 20 of 59 | kept |
| hp.the-button-goes | The button is offered only while its rest is neither being read nor read | the rule says the button goes once its rest is read, and a build that keeps drawing it would leave a control whose press does nothing | book.2 | legal-review-reading.read-the-rest.r.a-second-press-reads-nothing-twice | proof: once the rest is Done no Read the other N is drawn for that stopped reading | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.reading-shape: the reading's own shape is the whole shape this change stores, and it is in-memory sample state |
| Scale and read limits | does not apply: the sample holds six tables, 59 documents and seven columns, and the rest is worked out in one pass over arrays in memory; the 10,000-document and 100-column targets are the table's limits and are not changed by this slice |
| Abuse | does not apply: nothing here is reachable by a caller who skips the screen, and the who-may rule is legal-review-reading.read-the-rest.r.for-those-who-may-run-a-reading, which this slice does not build |
| Who may do it | does not apply: hp.who-may of the sibling slice; this slice builds the press and its two rules only |
| How it reaches people | does not apply: no message is sent, no timer runs and no outside client reads anything in this change |
| Links to other things | hp.what-is-left: the rest follows the table's own rows and columns, and a row or column removed since the Stop must be left out, so the links to the table are what can break |
| History that must survive a delete | does not apply: the action's writes_history is empty, and the sample's history rows are cleared with the table |
| People part way through | hp.one-reading-row: a reading is the one wait here, and the rest must wait its turn and be drawn as the one reading row |
| Different behaviour per kind | hp.the-stopped-reading-stays-stopped: the kind read-the-rest is what makes this a first reading of the rest rather than a re-run of the stop |
| Two things at the same time | hp.the-guard-is-not-the-rule: two presses at the same moment are the same-time case, and the stored readings, not the screen, must tell the second press that the rest is taken |
| A trigger or timer that runs twice | does not apply: nothing here is triggered and nothing is timed; the reading row is ticked by the chat's own interval over the reading it holds |
| Old data and the move to the new rule | does not apply: there is no stored review table anywhere to move, so nothing old has to be cleaned or rewritten |
