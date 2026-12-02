---
id: cases.legal-template-extract-group-and-ask
kind: cases
slice: slice.legal-template-extract-group-and-ask
change: chg.2026-11-30.extract-group-and-ask-as-built
status: draft
---

# Cases: slice.legal-template-extract-group-and-ask

## 1. What changes
After the checks, Extract shows the grouping card; once it is confirmed, it writes the plan with counts per section, asks which wording to keep where the signed versions differ, then shows the blanks card. Building is the next slice.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.extract-group-and-ask | legal-template | create (part of the run) | the slice's action | yes |
| legal-template.take-a-new-version-from-a-file | legal-template | update | the new-or-version question can be asked in this step | yes |

## 3. Ripple rows
None: the page sets no link row; the flow's ripple rows are on legal-template.start-extracting.

## 4. Part-way rows
None: legal-template.start-extracting answers for people part way through.

## 5. Step kind rows
None: no step kinds change.

## 6. History rows
None: asking writes no history.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| happy path | other | grouping card, plan, wording, blanks | in that order | keep | built | none | two-way | see legal-template.extract-group-and-ask.r.the-grouping-card-is-always-shown |
| legal-template.extract-group-and-ask.k.empty-input | other | the wording question skipped | keep what most agreed; a tie keeps the newest | keep | majority built, tie not (today.md d.04) | none | two-way | see legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest |
| bad input | other | Something else that cannot be followed | asked once more | keep | not built (today.md d.05) | none | two-way | see legal-template.extract-group-and-ask.r.something-else-is-followed-or-asked-once |
| one contract | other | a template of one contract | no wording question | keep | asked only when a template has more than one contract | none | two-way | see legal-template.extract-group-and-ask.r.the-wording-question |
| legal-template.extract-group-and-ask.k.who-may | other | not allowed | refused | block | allow('describe') on every card answer | none | two-way | see legal-template.start-extracting.r.who-may |
| legal-template.extract-group-and-ask.k.same-time | other | two at once | a card answered twice | block | a settled card refuses a second answer ("That card was already answered.") | none | two-way | see legal-template.extract-build-and-reply.x.two-msas-two-laws |
| legal-template.extract-group-and-ask.k.deleted-link | other | a picked contract gone | left out, never counted | clear | the gone file is never grouped | none | two-way | see legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked |
| too many | other | many rows on the blanks card | Show N more | keep | 8 rows for one group, 5 for several, then Show N more | none | two-way | see legal-template.extract-group-and-ask.r.a-blanks-row-shows-the-first-contracts-value |
| screen states | other | cards | grouping, question, blanks; Build these off with no group | keep | drawn by GroupingCard, QuestionCard, BlanksCard | none | two-way | see legal-template.extract-group-and-ask.r.the-grouping-card-is-always-shown |

## 8. Questions
None: every rule on the page is decided.
