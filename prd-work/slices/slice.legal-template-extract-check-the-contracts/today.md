---
slice: slice.legal-template-extract-check-the-contracts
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

# Today: Extract checks each signed contract before anything is built

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.extract-check-the-contracts | missing-action | legal-template.extract-check-the-contracts | (gap row, written before the build) no Extract dialog, no contract check |
| missing-action:legal-template.extract.r.a-repository-contract-deleted-after-it-was-picked | missing-action | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | edge row; taken by slice.legal-template-extract-check-the-contracts-edge |

Seeds given to find_touched.py: legal-template.extract-check-the-contracts.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.extract-check-the-contracts.r.the-working-steps-of-extract | part-3-templates/legal-template/extract-check-the-contracts.md | reads | the steps shown while checking | t.01, t.02 |
| legal-template.extract-check-the-contracts.r.file-from-the-repository | same | reads | a Repository contract is taken as signed | t.03 |
| legal-template.extract-check-the-contracts.r.file-signed-by-every-party | same | reads | the signature check | t.04 |
| legal-template.extract-check-the-contracts.r.file-not-signed-by-every-party | same | reads | left out, Use it anyway | t.04, t.05 |
| legal-template.extract-check-the-contracts.r.file-on-the-other-sides-paper | same | reads | left out, Use it; all theirs builds from theirs | t.05, t.06 |
| legal-template.extract-check-the-contracts.r.file-an-amendment | same | reads | under its contract, or left out with Choose contract | t.07, t.08 |
| legal-template.extract-check-the-contracts.r.file-cannot-be-read | same | reads | left out, no button | t.09 |
| legal-template.extract-check-the-contracts.r.file-a-scan | same | reads | read with text recognition | t.10 |
| legal-template.extract-check-the-contracts.r.nothing-usable-builds-nothing | same | reads | every contract out | t.11 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | startExtracting, groupItems, groupingCard, readFilesSteps, noneUsable, groupingAnswer |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | readFile: the canned checks from the file name |
| fe:clavia/templates/chat/GroupingCard.tsx | n/a | n/a | yes | the Left out list and its buttons |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | Extract (LB-1503) tests |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The steps shown: Read your note, Read N signed contracts (one row per file with its other party), Checked signatures (N signed, M not), Grouped them into K templates. | legal-template.extract-check-the-contracts.r.the-working-steps-of-extract | fe:clavia/templates/api/chat.ts "steps.push(step('think', 'Checked signatures'" | yes |
| t.02 | The compare step reads "Compared the wording · N contracts differ in 2 places", not "· differences found". | legal-template.extract-check-the-contracts.r.the-working-steps-of-extract | fe:clavia/templates/api/chat.ts "steps.push(step('think', 'Compared the wording'" | no |
| t.03 | A contract from the Repository is taken as signed: a not-signed result is cleared for it. | legal-template.extract-check-the-contracts.r.file-from-the-repository | fe:clavia/templates/api/chat.ts "else if (i.out === 'not-signed') i.out = undefined" | yes |
| t.04 | "Signed by every party" is canned from the file name (unsigned, not signed, draft, partly signed); there is no call to a signature check. | legal-template.extract-check-the-contracts.r.file-signed-by-every-party | fe:clavia/templates/api/chatLibrary.ts "r.out = 'not-signed'" | no |
| t.05 | Not signed is left out with "Use it anyway"; the other side's paper with "Use it"; pressing it brings the file back and regroups. | legal-template.extract-check-the-contracts.r.file-not-signed-by-every-party | fe:clavia/templates/api/chat.ts "{ 'not-signed': 'Use it anyway', 'their-paper': 'Use it', amendment: 'Choose contract' }" | yes |
| t.06 | When all contracts are on the other side's paper, all are left out and nothing is built ("None of the files could be used:"); the book says the template is built from their wording and the card says so. | legal-template.extract-check-the-contracts.r.file-on-the-other-sides-paper | fe:clavia/templates/api/chat.ts "if (r.items.every((i) => i.out)) {" | no |
| t.07 | An amendment is shown under its main contract when that contract (same other party) is in the set; otherwise left out with "I couldn’t tell which contract it changes" and Choose contract. | legal-template.extract-check-the-contracts.r.file-an-amendment | fe:clavia/templates/api/chat.ts "else a.out = 'amendment'" | yes |
| t.08 | An amendment that stays out is named in the reply as "Left out: <file> (I couldn’t tell which contract it changes)", not "<file> was not used: it changes another contract, so it isn't a template on its own." | legal-template.extract-check-the-contracts.r.file-an-amendment | fe:clavia/templates/api/chat.ts "if (out.length) lines.push(`Left out: ${out.map((i) =>" | no |
| t.09 | A file that cannot be read is left out with "it could not be read" and no button. | legal-template.extract-check-the-contracts.r.file-cannot-be-read | fe:clavia/templates/api/chatLibrary.ts "else if (/corrupt|broken|unreadable|damaged/i.test(words)) r.out = 'unreadable'" | yes |
| t.10 | A scan is only flagged from the file name and then checked like the others; no text recognition runs. | legal-template.extract-check-the-contracts.r.file-a-scan | fe:clavia/templates/api/chatLibrary.ts "scan: /scan/i.test(words)," | no |
| t.11 | Every contract out: nothing is built, and the message is "None of the files could be used:" with each file and its reason. | legal-template.extract-check-the-contracts.r.nothing-usable-builds-nothing | fe:clavia/templates/api/chat.ts "text: ['None of the files could be used:'" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | repositoryId in api/chat.ts | 1 |
| used-by | startExtracting, groupItems callers | 0 |
| history | logActivity in api/chat.ts | 0 |
| timer | none | 0 |
| shared-code | readFile, groupItems, groupingCard shared with Upload | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | Extract run | Repository document | `ChatFile.repositoryId` (run only) | a document deleted after it was picked; handled by the edge slice | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | fe:clavia/templates/api/chat.ts "if (f.repositoryId && (repoGone.has(f.repositoryId)" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | legal-template.extract-check-the-contracts.r.the-working-steps-of-extract | "Compared the wording · differences found" | "· N contracts differ in 2 places" | wrong-fact |
| d.02 | t.04 | legal-template.extract-check-the-contracts.r.file-signed-by-every-party | the Repository's signature check (actor.signature-check) | a guess from the file name | wrong-fact |
| d.03 | t.06 | legal-template.extract-check-the-contracts.r.file-on-the-other-sides-paper | all theirs: build from their wording, the card says so | nothing is built | wrong-fact |
| d.04 | t.08 | legal-template.extract-check-the-contracts.r.file-an-amendment | reply line legal-template.extract-check-the-contracts.t.amendment | the generic Left out line | wrong-fact |
| d.05 | t.10 | legal-template.extract-check-the-contracts.r.file-a-scan | text recognition (actor.ocr) first | no text recognition | wrong-fact |

## 7. Already true?
Answer: part
- Built: the Left out list with its reasons and buttons, Repository taken as signed, unreadable, amendment under its contract, nothing usable (t.01, t.03, t.05, t.07, t.09, t.11). Not built or different: t.02, t.04, t.06, t.08, t.10.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Build "all on the other side's paper" so the template is built from their wording and the card says so. | no | t.06 |
| o.02 | Use the book's amendment reply words when an amendment stays out. | no | t.08 |
| o.03 | The real signature check and text recognition come with the backend agent. | no | t.04, t.10 |
