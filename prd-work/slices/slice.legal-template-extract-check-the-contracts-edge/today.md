---
slice: slice.legal-template-extract-check-the-contracts-edge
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

# Today: a Repository contract deleted after it was picked in the Extract dialog

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-template.extract.r.a-repository-contract-deleted-after-it-was-picked | missing-action | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | (gap row, written before the build) no Repository pick to leave out |
| missing-action:legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | missing-action | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | dropped as the same as the row above |

Seeds given to find_touched.py: legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | part-3-templates/legal-template/extract-check-the-contracts.md | reads | the edge rule | t.01, t.02, t.03, t.04 |
| conv.template-drafting.r.never-reads-what-the-person-cannot-open | part-3-templates (conversation page) | reads | the reason for the rule | t.03 |
| legal-template.extract-check-the-contracts.r.the-working-steps-of-extract | part-3-templates/legal-template/extract-check-the-contracts.md | reads | "Read N signed contracts" must not count it | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/api/chat.ts | n/a | n/a | yes | repoGone, startExtracting, readFilesSteps, groupingCard |
| fe:clavia/templates/api/chatLibrary.ts | n/a | n/a | yes | REPOSITORY_SAMPLE |
| fe:clavia/templates/api/chat.test.ts | n/a | n/a | yes | proof.extract-a-picked-contract-deleted |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A Repository pick whose id was deleted (or is no longer in the sample Repository) is marked gone. | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | fe:clavia/templates/api/chat.ts "if (f.repositoryId && (repoGone.has(f.repositoryId)" | yes |
| t.02 | It is listed under Left out with "it is no longer in the Repository" and no button (gone has no bring-back). | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | fe:clavia/templates/api/chat.ts "gone: 'it is no longer in the Repository'," | yes |
| t.03 | A gone file is never grouped, so its words are never used in the plan counts, the blanks or the reply; the rest go on. | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | fe:clavia/templates/api/chat.ts "const usable = r.items!.filter((i) => !i.out && !i.amendment)" | yes |
| t.04 | The working step still counts and lists it: with three picks and one gone it reads "Read 3 signed contracts" with a row for the gone file, and the grouping card's title says "from these 3 files". The proof fails on "Read 3 signed contracts". | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | fe:clavia/templates/api/chat.ts "steps.push(step('read', `Read ${plural(items.length, 'signed contract')}`" | no |
| t.05 | The deletion is simulated: deleteFromRepository adds the id to an in-memory set; there is no Repository read. | none | fe:clavia/templates/api/chat.ts "export const deleteFromRepository = (id: string) => void repoGone.add(id)" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | repositoryId in api/chat.ts and chat/FileDialog.tsx | 1 |
| used-by | deleteFromRepository callers | 0 |
| history | none | 0 |
| timer | none | 0 |
| shared-code | none | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | Extract run | Repository document | `ChatFile.repositoryId` (run only) | a dead id read as a contract | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | fe:clavia/templates/api/chat.ts "if (f.repositoryId && (repoGone.has(f.repositoryId)" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.04 | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked | never counted; the step reads "Read 2 signed contracts" (x.a-picked-contract-is-deleted) | the step counts and lists the gone file ("Read 3 signed contracts") | wrong-fact |
| d.02 | t.05 | none | the platform's Repository is read | simulated | missing-in-book |

## 7. Already true?
Answer: part
- Left out with the reason and no button, and never used: t.01 to t.03. The step count: t.04 is wrong.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | readFilesSteps and the grouping card title must leave a gone file out of the count and the rows. | no | t.04 |
| o.02 | The real automation reads the Repository at run time and must not read a deleted document's words. | yes: privacy (it must never read what the person cannot open); already decided in the book | t.05 |
