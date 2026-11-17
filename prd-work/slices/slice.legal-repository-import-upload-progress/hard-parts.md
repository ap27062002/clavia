---
id: hard-parts.slice.legal-repository-import-upload-progress
kind: hard-parts
slice: slice.legal-repository-import-upload-progress
change: chg.2026-11-17.legal-repository-import-upload-progress
status: done
skill_version: git:746d10f0 files:882d9a07
---

# Hard parts: slice.legal-repository-import-upload-progress

One agent (the line fork) read the five sources in turn and judged them, as list_rows.py allowed for a slice this small ("one finder reads all five sources in turn"). No fresh judge ran: a fork cannot start one.

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 5 |
| code | the code of the touched actions, at the newest version | finders/code.md | 8 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.cancel-takes-back-a-used-document | Cancel takes back documents others may already have opened, shared, corrected or downloaded | with files added one by one, a document is live before the batch ends; the book does not say what the take-back does to a share, an edited field or a download, or what history it leaves | book.1 | legal-repository-import.r.cancel-adds-nothing | q.legal-repository-import-cancel-takes-back-a-used-document; legal-repository-document.delete.k.taken-back-by-cancel | kept |
| hp.cancel-has-no-backend-op | Cancel was thought to have no backend op | Import v13 has one: it deletes the batch's files, documents and lines and answers "Upload cancelled. Nothing was added." | code.2 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "{{ n_cnPlan.outputs.result.docIds }}" | dropped: Cancel works today (today.md t.14); what it does to a used document is hp.cancel-takes-back-a-used-document | dropped |
| hp.stale-comment-on-when-files-are-added | The comment on when files are added | it is right for today's backend: Check v14 holds a passed file's document as waiting until the batch ends | code.5 | fe:clavia/repository/RepositoryUploads.tsx "The files are added together when the batch ends" | dropped: the comment is right today (today.md t.13); it changes with the one-by-one build | dropped |
| hp.waiting-documents-at-release | Batches running at release hold documents the old check wrote as waiting | a batch at release is mixed; old waiting documents show only if the build keeps the steps that finish a waiting batch; a one-off move must also set imports Added and wait for old check runs | code.6 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "doc.batch = str(imp.batch); doc.waiting = true" | legal-repository-import.check.k.waiting-documents-at-release; q.legal-repository-import-waiting-documents-at-release | kept |
| hp.cancel-finds-documents-by-batch | Cancel finds a batch's documents only by their batch field | Check v14 sets batch only inside its waiting branch; the one-by-one build must keep setting it on every upload's document, or Cancel takes back nothing whatever the PM picks (a constraint for S5) | code.7 | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "doc.batch = str(imp.batch); doc.waiting = true" | legal-repository-document.delete.k.taken-back-by-cancel; proof: after the one-by-one build, Cancel after one of 3 files was added leaves no document of the batch in the list | kept |
| hp.stale-book-sentences-on-waiting | The book says an In process import stores no document and that the add starts when the batch ends | both contradict today's code and the new a-pass-starts-the-add; they go to write-prd as findings | book.4 | legal-repository-import.r.each-file-is-added-as-it-passes | out of slice: slice.legal-repository-import-book-waiting-sentences | kept |
| hp.started-by-cleared-on-added | The book clears startedBy on Added; the code at card close | with one-by-one adding, a build that follows the book shrinks the card mid-batch; keeping it until the card closes keeps a personal field with no time limit, a privacy door | book.5, code.8 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "Retry all closed the old card: its added lines no longer name the person" | legal-repository-import.check.k.started-by-cleared-at-card-close; q.legal-repository-import-started-by-cleared-at-card-close | kept |
| hp.a-batch-document-deleted-mid-run | A person deletes a document of a batch that still runs | the card shows the count from its latest status read (while the batch runs, on open, after a reload, while a retry is unanswered), and a delete erases the import a few seconds after its message goes; the count must say what happens either side of that | book.3 | legal-repository-document.delete~legal-repository-import.l.document | legal-repository-document.delete.k.deleted-batch-file-in-the-count; q.legal-repository-import-a-deleted-file-in-the-count | kept |
| hp.failures-so-far-built-in-the-browser | The server sends no failed files until the batch ends | the browser's sections and the server's must agree on reason and count | code.1 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "List failedFiles = done ?" | proof: mid-run Upload details shows a failed file under its reason, and at the end the server's sections hold the same file under the same reason | kept |
| hp.time-left-is-a-rough-count | The time left counts 15 s a file | the line can read Less than a minute left for minutes; how it counts is ours (the rule's "Ours" note), so no PM question | code.4 | fe:data/repositoryImport.ts "export const SECONDS_PER_FILE = 15" | proof: the time left counts from the files still to check, About 2 min left with 5 files left and Less than a minute left with 3 | kept |
| hp.list-read-still-sends-in-process | The list read still sends in-process rows nobody draws | a wasted read on each list call; harmless to people | code.3 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_12.json "List inproc = off > 0 ? []" | out of slice: slice.legal-repository-list-drop-in-process-read | kept |
| hp.agreed-proofs-expect-old-screen | Agreed proof rows still expect In process rows and Step n of 6 | prove fails them until write-proofs rewrites them | book.2 | legal-repository-import.r.a-file-in-process-shows-in-no-row | proof: write-proofs rewrites the stale agreed rows of feat.repository-add | kept |
| hp.big-batch-in-upload-details | Show progress on a 1200-file batch draws up to 1200 rows | the dialog scrolls, but drawing them all at once may be slow | scale.1 | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "\"limit\": 5000," | proof: Show progress on a 1200-file batch opens and scrolls without freezing the page | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.waiting-documents-at-release (the waiting flag on documents the old check wrote) |
| Scale and read limits | hp.big-batch-in-upload-details; hp.list-read-still-sends-in-process |
| Abuse | does not apply: the change hides rows and adds a read-only view of one's own upload |
| Who may do it | hp.cancel-takes-back-a-used-document (a document others may see is taken back by its uploader) |
| How it reaches people | hp.time-left-is-a-rough-count; "We'll notify you" is the card itself, no message is sent (legal-repository-import.r.progress-is-one-card-per-batch) |
| Links to other things | hp.cancel-takes-back-a-used-document; hp.cancel-finds-documents-by-batch; hp.started-by-cleared-on-added; hp.a-batch-document-deleted-mid-run; hp.stale-comment-on-when-files-are-added (the comment names the wrong rule) |
| History that must survive a delete | hp.cancel-takes-back-a-used-document |
| People part way through | hp.waiting-documents-at-release; hp.cancel-takes-back-a-used-document (people already looking at a document when it is taken back) |
| Different behaviour per kind | hp.failures-so-far-built-in-the-browser (Not signed has no retry, Could not be read has one) |
| Two things at the same time | hp.cancel-takes-back-a-used-document (a share, edit or delete while Cancel runs); hp.a-batch-document-deleted-mid-run; hp.failures-so-far-built-in-the-browser |
| A trigger or timer that runs twice | does not apply: the status poll is unchanged |
| Old data and the move to the new rule | hp.waiting-documents-at-release; hp.stale-book-sentences-on-waiting; hp.agreed-proofs-expect-old-screen |
