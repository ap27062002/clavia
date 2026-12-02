---
slice: slice.legal-template-start-extracting
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: slice-writer agent (Opus 5.5, templates-next-step)
made_at: 2026-11-30T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-29.split-extract
---

Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

# Today: Extract from Signed Contracts, the dialog and Continue in Chat

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.start-extracting | missing-action | legal-template.start-extracting | (gap row, written before the build) New Template's "From a document" row only showed a not-available toast; no Extract dialog |

Seeds given to find_touched.py: legal-template.start-extracting.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.start-extracting.r.who-may | part-3-templates/legal-template/start-extracting.md | reads | only Legal roles may start Extract | t.01, t.02 |
| legal-template.start-extracting.r.only-pdf-doc-docx-scans-included | part-3-templates/legal-template/start-extracting.md | reads | the dialog's file types | t.03 |
| legal-template.start-extracting.r.renaming-a-file-changes-nothing | part-3-templates/legal-template/start-extracting.md | reads | rename in the dialog | t.04 |
| legal-template.start-extracting.r.continue-in-chat-opens-a-chat | part-3-templates/legal-template/start-extracting.md | reads | Continue in Chat, first message, empty list | t.05, t.06 |
| legal-template.start-extracting.r.runs-all-six-steps-with-contract-counts | part-3-templates/legal-template/start-extracting.md | reads | the steps shown | t.07 |
| legal-template.start-extracting.r.case-one-signed-contract | part-3-templates/legal-template/start-extracting.md | reads | one contract | t.08 |
| legal-template.start-extracting.r.case-many-signed-contracts | part-3-templates/legal-template/start-extracting.md | reads | many contracts | t.08 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/chat/ExtractDialog.tsx | n/a | n/a | yes | the dialog's Continue in Chat |
| fe:clavia/templates/chat/FileDialog.tsx | n/a | n/a | yes | the file list, Add From, rename, Context note |
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | startExtracting, the in-memory run |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | readFile, checkChatFiles, REPOSITORY_SAMPLE |
| fe:clavia/templates/list/NewTemplateMenu.tsx | n/a | n/a | yes | the menu row that opens the dialog |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | the Extract (LB-1503) tests |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The API refuses a person outside the Legal roles (the who.ts `describe` test). | legal-template.start-extracting.r.who-may | fe:clavia/templates/api/chat.ts "allow('describe')" | yes |
| t.02 | A dialog already open re-checks the viewer at Continue in Chat and shows a refusal toast. | legal-template.start-extracting.r.who-may | fe:clavia/templates/chat/ExtractDialog.tsx "return void toast('You do not have permission to do this.')" | yes |
| t.03 | The picker takes only PDF, DOC and DOCX; other files are refused as added with checkChatFiles' messages. | legal-template.start-extracting.r.only-pdf-doc-docx-scans-included | fe:clavia/templates/chat/FileDialog.tsx "accept=\".pdf,.doc,.docx\"" | yes |
| t.04 | Files can be renamed only in the Upload dialog; the Extract dialog shows no rename control. | legal-template.start-extracting.r.renaming-a-file-changes-nothing | fe:clavia/templates/chat/FileDialog.tsx "renamable={up}" | no |
| t.05 | Continue in Chat opens a new chat whose first message is the note, or the book's first-message words, with the contracts as chips. | legal-template.start-extracting.r.continue-in-chat-opens-a-chat | fe:clavia/templates/chat/ExtractDialog.tsx "'Build a template from this signed contract.'" | yes |
| t.06 | An empty contract list is refused by the API. | legal-template.start-extracting.r.continue-in-chat-opens-a-chat | fe:clavia/templates/api/chat.ts "throw new TemplateError('empty', 'Add a signed contract first.'" | yes |
| t.07 | The steps shown are canned: read note, read contracts, checked signatures, grouped, compared, built, checked. Extract shows no research (web) step and asks no shape cards. | legal-template.start-extracting.r.runs-all-six-steps-with-contract-counts | fe:clavia/templates/api/chat.ts "steps.push(step('think', 'Checked signatures'" | no |
| t.08 | One and many contracts run the same code path; there is no concession or outlier logic, and the counts in the plan are canned. | legal-template.start-extracting.r.case-many-signed-contracts | fe:clavia/templates/api/chat.ts "'**Kept from your signed contracts**'," | no |
| t.09 | Nothing is stored on a server: the run lives in a browser Map and the templates in the zustand store. | none | fe:clavia/templates/OWNERS.md "There is no backend." | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep repositoryId and chatId in api/chat.ts | 0 |
| used-by | grep startExtracting in app/src | 0 |
| history | logActivity calls in api/chat.ts (written only at build) | 0 |
| timer | grep setTimeout and latency in api/chat.ts | 0 |
| shared-code | readFile and FileDialog are shared with Upload and Describe | 0 |
| copy | none | 0 |

### Found
None: the run holds file names and Repository ids only for the length of the run.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.04 | legal-template.start-extracting.r.renaming-a-file-changes-nothing | a rename in the Extract dialog stays only in the list | there is no rename in the Extract dialog at all; the outcome (names come from the contracts) holds | wrong-fact |
| d.02 | t.07 | legal-template.start-extracting.r.runs-all-six-steps-with-contract-counts | all six steps run, research included | no research step in Extract; canned until the agent exists | wrong-fact |
| d.03 | t.08 | legal-template.start-extracting.r.case-one-signed-contract | one contract: concessions go back to the company's usual position, deal details listed | not modelled in the front end | wrong-fact |
| d.04 | t.09 | none | the run is stored by the platform | in-memory only | missing-in-book |

## 7. Already true?
Answer: part
- The dialog, who may, file types, Continue in Chat and the first message are built (t.01 to t.06). The thinking (t.07, t.08) waits on the real agent; storage waits on the backend (t.09).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Add a rename control to the Extract dialog, or change the rule to say files are not renamed in Extract? | no | t.04 |
| o.02 | The real Extract agent and automation replace startExtracting function for function. | no | t.07, t.08, t.09 |
