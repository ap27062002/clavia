---
id: feat.template-extract
kind: feature
title: Extract from signed contracts
part: part-3-templates
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.clavia, actor.signature-check, actor.ocr]
load: [target.template-extract-load]
cost: [cost.template-extract-run]
---

# Extract from signed contracts

## 1. Job
When the company has signed the same kind of contract many times but keeps no template of it, I want Clavia to build one from those contracts, keeping what most of them agreed and showing me where they differ, so our template reflects what we actually sign.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.template-extract.scope.dialog | in | New Template → Extract from signed contracts opens its dialog: a drop zone, Choose Files and Add From (Repository, DocuSign, SharePoint, OneDrive, Google Drive, iManage); PDF, DOC and DOCX, scans included; an optional Context note; Continue in Chat. Renaming a file here changes nothing. Only Legal roles start it | the request's third way to make a template | pm:request-2026-11-26-templates.md "Renaming a file here changes nothing (names come from the contracts)." |
| feat.template-extract.scope.checks | in | the checks before anything is built: signatures (a Repository file is not checked again), the other side's paper, an amendment, side letter or renewal notice read with its main contract, files that cannot be read, scans; a file that doesn't read like a contract, or doesn't match its name, asked about with a card before the grouping card, as in Upload (Hitansh Chandra, 2026-12-01); when every file is left out, nothing is built | a template must come from contracts that were really signed on our paper | pm:request-2026-11-26-templates.md "Left out unless the person says *Use it anyway*" · pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "Clavia is one agent and must behave the same in every flow" |
| feat.template-extract.scope.grouping | in | the grouping card, always shown before anything is built, even for one template; contracts with the same contract type, language, jurisdiction and side make one template; Use it, Use it anyway and Choose contract bring a file back | the person checks what was left out and why before Clavia compares anything | pm:request-2026-11-26-templates.md "always shown before anything is built (even for one template, so the left-out list and the grouping can be checked)." |
| feat.template-extract.scope.plan-and-questions | in | per template, research and a plan, not posted, that counts how many contracts hold each section, shown in the reply after drafting; then, only when they apply, at most four at a time, the Wording question (What most of them agreed, recommended) and the Existing question | where signed contracts differ, the lawyer decides, and Clavia's default is what most agreed | pm:request-2026-11-26-templates.md "What most of them agreed (Recommended)" · pm:request-2026-11-26-templates.md "yes" |
| feat.template-extract.scope.blanks | in | the blanks card, one group per template, each row with the first contract's value and +N for the others' | the deal values of signed contracts must become blanks | pm:request-2026-11-26-templates.md "Each row shows the value from the first contract" |
| feat.template-extract.scope.reply | in | building, one step per template, with its name, its wording per clause by the chosen rule and certificate pages, signature images and envelope ids removed; the reply lists where the contracts differed and what was left out | the person must see each place the contracts disagreed and what was kept | pm:request-2026-11-26-templates.md "certificate pages, signature images and envelope ids removed." |
| feat.template-extract.scope.playbook-wording-option | out | the prototype's wording option Our playbook position, and a context example that names a playbook | templates use no playbooks in any way | pm:request-2026-11-26-templates.md "(The design's example mentions the playbook — replaced, since playbooks are out.)" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.template-extract.step.open | pick Extract from signed contracts from New Template | screen.templates-list.new-extract | n/a: it opens screen.extract-contracts-dialog and writes nothing |
| feat.template-extract.step.add-from | add signed envelopes from DocuSign | screen.extract-contracts-dialog.add-from-item | n/a: it opens that source's own picker |
| feat.template-extract.step.continue | continue in the chat | screen.extract-contracts-dialog.continue-in-chat | legal-template.start-extracting |
| feat.template-extract.step.use-it-anyway | bring back a contract not signed by every party | screen.template-grouping-card.use-it-anyway | n/a: the person's answer brings that contract back into the grouping |
| feat.template-extract.step.choose-contract | say which contract an amendment changes | screen.template-grouping-card.choose-contract | n/a: the person's answer, which the grouping follows |
| feat.template-extract.step.wording | answer the Wording question | screen.question-card.next | chat-thread.ask |
| feat.template-extract.step.apply | apply the placeholders | screen.template-blanks-card.apply | n/a: the person's answer, which the flow builds from |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.template-extract.work.signatures | each contract not from the Repository is checked for every party's signature | actor.signature-check | legal-template.start-extracting |
| feat.template-extract.work.scan | a scanned contract is read with text recognition before the checks | actor.ocr | legal-template.start-extracting |
| feat.template-extract.work.new-version | a template the person makes a new version of goes into that template's draft | actor.clavia | legal-template.take-a-new-version-from-a-file |

## 5. Targets
| target | why it matters here |
|---|---|
| target.template-extract-load | Extract from signed contracts carries its expected use with no run refused or queued for load: 3 runs at once, 10 signed contracts a run; 20 runs a day; the cost of one is cost.template-extract-run (dec.2026-11-29.template-extract-load-and-cost) |

## 6. Slices
None: Extract has no slice yet.

## 7. Questions about scope
Depth: full (decided on 2026-11-27, dec.2026-11-26.templates-depth).

```question
id: q.feat-template-extract-load-and-cost
blocks: [feat.template-extract]
ask: How many extracts run at once, how many signed contracts go into one, how many a day, and what may one run cost? Each contract is read, maybe with text recognition, checked for signatures and paper, grouped and compared clause by clause, then researched against market samples and the law. The request gives no number.
options: [3 runs at once, 10 contracts a run, 20 runs a day, a run under 2 dollars; 10 runs at once, 50 contracts a run, 100 runs a day, a run under 10 dollars]
recommended: 3 runs at once, 10 contracts a run, 20 runs a day, a run under 2 dollars
default_if_no_answer: 3 runs at once, 10 contracts a run, 20 runs a day, a run under 2 dollars
door: two-way
level: main
who: [engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-29 - pm:answers.md "3 runs at once, 10 contracts a run, 20 runs a day, a run under 2 dollars". Carried by dec.2026-11-29.template-extract-load-and-cost
```
