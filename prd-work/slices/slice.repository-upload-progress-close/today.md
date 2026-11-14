---
slice: slice.repository-upload-progress-close
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-repo-upload
made_at: 2026-11-14T08:40:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-13.repository-failed-files-summary
---

# Today: Close on the upload progress card

Read on branch feat/repository-upload (commit 20a47aad). Each batch has a progress card above the Repository list's table, with Close in its corner. While the batch's files are sent or checked, Close only hides the card: the batch is still read every 3 seconds and the card comes back when every file is checked, if any file failed. Once the batch is done, Close does what Skip does: the card goes for good and the server is told to forget its not-added lines. The summary's Retry, Retry all and Skip are legal-repository-import.retry's and the progress card's own rule; they are read here only where Close shares their code.

## 1. The ask
> Gap row of this slice (scan-gaps): the progress card's Close is missing.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-screen-control:screen.repository-upload-progress.close | missing-screen-control | screen.repository-upload-progress.close | on main there was no Repository screen; on this branch Close hides a card while its files are checked and drops the failed files once the batch is done |

Seeds given to find_touched.py: screen.repository-upload-progress.close (the gap row's book id) and legal-repository-import.r.progress-is-one-card-per-batch (the rule that says what Close does).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-import | part-6-vault/legal-repository-import/00-about.md | reads | the thing of the seed rule; its imports are made by slice.legal-repository-import-add-from-device and checked by slice.legal-repository-import-check; built by slice.legal-repository-import-check | n/a: Close changes no import |
| legal-repository-import.r.progress-is-one-card-per-batch | part-6-vault/legal-repository-import/00-about.md | changes | the rule that says what Close does while files are checked and once the batch is done; target text kept; a card closed while checked whose files were all added does not come back (d.01) | t.02, t.03, t.04, t.05, t.07, t.08, t.09 |
| screen.repository-upload-progress.close | screens/part-6-vault.md | changes | the gap row's control: Close in the card's corner; target text kept | t.01, t.02, t.05, t.06 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryUploads.tsx | n/a | n/a | yes | added by reader: the batches, their polling, close, finish and the cards |
| fe:clavia/repository/uploadsContext.ts | n/a | n/a | yes | added by reader: the batch shape (hidden, phase) and the api the list screen uses |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: where the cards are drawn, and where focus goes when one goes |
| fe:clavia/Shell.tsx | n/a | n/a | yes | added by reader: the uploads provider sits around the Shell's pages |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Close is an × button in the card's corner, named Close. | screen.repository-upload-progress.close | fe:clavia/repository/RepositoryUploads.tsx "aria-label=\"Close\" title=\"Close\"" | yes |
| t.02 | While the batch's files are sent or checked, Close only hides the card; the hidden batch is still read every 3 seconds, so its imports go on and their In process rows stay in the list. | screen.repository-upload-progress.close | fe:clavia/repository/RepositoryUploads.tsx "patch(key, (x) => ({ ...x, hidden: true }))" · fe:clavia/repository/RepositoryUploads.tsx ".filter((b) => b.batch && (b.phase === 'checking' \|\| b.phase === 'retrying') && !b.sending)" | yes |
| t.03 | When every file is checked and any file was not added, a card closed before comes back, with the result and its summary. | legal-repository-import.r.progress-is-one-card-per-batch | fe:clavia/repository/RepositoryUploads.tsx "patch(key, (x) => ({ ...x, status: answer, phase: 'done', hidden: false }))" | yes |
| t.04 | A card closed while its files were checked does not come back when every file was added: the batch goes for good when it finishes. The book says the card comes back with the result when the batch finishes. | legal-repository-import.r.progress-is-one-card-per-batch | fe:clavia/repository/RepositoryUploads.tsx "if (at.hidden && !failedAny) {" | no |
| t.05 | Close on a finished card does what Skip does: the card goes for good, the Files kept for a Retry go with it, and Import is told to forget the batch's not-added lines (ack). | screen.repository-upload-progress.close | fe:clavia/repository/RepositoryUploads.tsx "else if (b.phase === 'done') finish(key, b.batch)" · fe:clavia/repository/RepositoryUploads.tsx "if (batch) void calls.ack(batch)" | yes |
| t.06 | When Close takes a card away, focus goes back to the Upload button, as it does after Retry, Retry all and Skip. | screen.repository-upload-progress.close | fe:clavia/repository/RepositoryListScreen.tsx "onGone={() => uploadRef.current?.focus()}" · fe:clavia/repository/RepositoryUploads.tsx "onClick={gone(() => api.close(b.key))}" | not-in-book |
| t.07 | The batches are kept around the Shell's pages, so a card closed while checked comes back even after the person went to another page and back; the cards are drawn only on the Repository list. | legal-repository-import.r.progress-is-one-card-per-batch | fe:clavia/repository/RepositoryListScreen.tsx "{uploads && <UploadCards api={uploads}" · fe:clavia/repository/RepositoryUploads.tsx "{wanted && REPOSITORY_IMPORT && <UploadEngine publish={setApi} />}" | not-in-book |
| t.08 | The cards and the Files kept for a Retry live only in the page's memory: a reload or leaving the app loses them, while the imports go on on the server. | legal-repository-import.r.progress-is-one-card-per-batch | fe:clavia/repository/RepositoryUploads.tsx "const [batches, setBatches] = useState<UploadBatch[]>([])" · fe:clavia/repository/RepositoryUploads.tsx "const kept = useRef(new Map<string, Map<string, File[]>>())" | yes |
| t.09 | After five status reads of a batch fail in a row, its card stops, comes back if it was closed, and shows the reason; Close then takes it away. | legal-repository-import.r.progress-is-one-card-per-batch | fe:clavia/repository/RepositoryUploads.tsx "const STATUS_FAILS_ALLOWED = 5" · fe:clavia/repository/RepositoryUploads.tsx "else patch(key, (x) => ({ ...x, phase: 'done', hidden: false, error: answer.error }))" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no JSON path; Close stores nothing; the not-added lines Import forgets on ack are its own records of the batch | 0 |
| used-by | grep in app/src for UploadCards, useRepositoryUploads and api.close: RepositoryListScreen.tsx only | 0 |
| history | grep for activity and history in clavia/repository and data/repositoryImport.ts: none; Close writes no history | 0 |
| timer | the 3 s status read (STATUS_POLL_MS) goes on for a hidden card, and stops for a finished one; no other timer | 0 |
| shared-code | close is also the api's skip; finish is shared by Close, Skip and the end of a retry; the Working card's MARK is reused unchanged | 0 |
| copy | the prototype's rpCard (prototype/src/repository.js) is the screens source, not app code | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.04 | legal-repository-import.r.progress-is-one-card-per-batch | Close while files are checked hides the card, and the card with its result comes back when the batch finishes | a closed card whose files were all added never comes back | wrong-fact |
| d.02 | t.06 | screen.repository-upload-progress.close | where focus goes is said for Retry, Retry all and Skip (legal-repository-import.retry.r.focus-after-a-retry), not for Close | focus goes back to Upload after Close too | missing-in-book |
| d.03 | t.07 | legal-repository-import.r.progress-is-one-card-per-batch | the card is drawn where Intake draws its working card | the card is drawn only on the Repository list, and is kept while the person is on other pages | missing-in-book |
| d.04 | t.09 | legal-repository-import.r.progress-is-one-card-per-batch | the card shows each file's line until the batch is done | after five failed status reads in a row the card stops and shows the reason | missing-in-book |

## 7. Already true?
Answer: part
- On this branch t.01 to t.03, t.05 and t.08 do what Close and the rule say. t.04 goes against the rule (d.01). t.06, t.07 and t.09 are cases the book does not name. On main there was no Repository screen (the gap row).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | A closed card whose files were all added does not come back (d.01); the rule says the card with its result comes back when the batch finishes; the code must follow it | no | t.04 |
| o.02 | Focus after Close (d.02): the code sends it to Upload as after Skip; a question for the PM, keyboard only | no | t.06 |
| o.03 | Where the cards show while the person is on another page (d.03): only on the Repository list, kept until they come back; a question for the PM, screen only | no | t.07 |
| o.04 | A card whose status reads keep failing (d.04): the code stops after five and shows the reason; a question for the PM, screen only | no | t.09 |
