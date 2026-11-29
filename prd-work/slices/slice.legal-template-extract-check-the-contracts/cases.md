---
id: cases.legal-template-extract-check-the-contracts
kind: cases
slice: slice.legal-template-extract-check-the-contracts
change: chg.2026-11-30.extract-check-the-contracts-as-built
status: draft
---

# Cases: slice.legal-template-extract-check-the-contracts

## 1. What changes
Before anything is built, Extract checks each contract: from the Repository or not, signed by every party, on whose paper, an amendment, a scan, readable. Each contract left out is listed on the grouping card with its reason and, where the book gives one, a button to bring it back.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.extract-check-the-contracts | legal-template | create (part of the run) | the slice's action | yes |

## 3. Ripple rows
None: the checks store nothing; the page has no link rows.

## 4. Part-way rows
None: the run is one person's chat; legal-template.start-extracting answers for people part way through.

## 5. Step kind rows
None: no step kinds change.

## 6. History rows
None: the checks write no history.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| happy path | other | signed contracts on the company's paper | used | keep | grouped and built | none | two-way | see legal-template.extract-check-the-contracts.r.file-signed-by-every-party |
| legal-template.extract-check-the-contracts.k.outside | other | bad input: not signed by all | left out, Use it anyway | block | listed with the reason and button | none | two-way | see legal-template.extract-check-the-contracts.r.file-not-signed-by-every-party |
| bad input: other side's paper | other | the other side's form | left out, Use it; all theirs builds from theirs | block | listed with Use it; the all-theirs case is not built (today.md d.03) | none | two-way | see legal-template.extract-check-the-contracts.r.file-on-the-other-sides-paper |
| bad input: amendment | other | its main contract | under its contract, or left out with Choose contract | keep | built; the stays-out reply words differ (today.md d.04) | none | two-way | see legal-template.extract-check-the-contracts.r.file-an-amendment |
| bad input: unreadable | other | the file | left out, no button | block | built | none | two-way | see legal-template.extract-check-the-contracts.r.file-cannot-be-read |
| legal-template.extract-check-the-contracts.k.empty-input | other | every contract left out | nothing built | block | built | none | two-way | see legal-template.extract-check-the-contracts.r.nothing-usable-builds-nothing |
| legal-template.extract-check-the-contracts.k.deleted-link | other | Repository document gone | left out, no button | clear | built in the edge slice | none | two-way | see legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked |
| legal-template.extract-check-the-contracts.k.who-may | other | not allowed | refused at the start | block | allow('describe') on every card answer too | none | two-way | see legal-template.start-extracting.r.who-may |
| legal-template.extract-check-the-contracts.k.same-time | other | two at once | two runs are two chats | keep | runs keyed by chat id | none | two-way | see legal-template.extract-build-and-reply.x.two-msas-two-laws |
| legal-template.extract-check-the-contracts.k.outside-must-not-hold | other | outside research | search words hold no client data | keep | no outside call in the front end | none | two-way | see conv.template-drafting.r.search-words-hold-no-client-data |
| too many | other | many files | n/a: reads exactly the contracts added | keep | no paging | none | two-way | see legal-template.start-extracting.k.read-cap |
| screen states | other | grouping card | groups, Left out with reasons, buttons | keep | GroupingCard draws them; Build these off with no group | none | two-way | see legal-template.extract-group-and-ask.r.the-grouping-card-is-always-shown |

## 8. Questions
None: the book's one question here (q.legal-template-extract-picked-contract-deleted) is answered.
