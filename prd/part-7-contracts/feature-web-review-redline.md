---
id: feat.web-review-redline
kind: feature
title: Redline a contract on the web Review screen
part: part-7-contracts
depth: unknown
status: draft
actors: [actor.lawyer]
---

# Redline a contract on the web Review screen

## 1. Job
When the other side sends back their version of a contract, I want to accept or reject each of their changes, make my own edits and see what I decided, all in the browser, so I can finish the review without opening Word.

## 2. In and out
Every row here is a target with no code yet. The words come from the request of 2026-11-01. Every behaviour behind them is an open question on the thing pages.

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.web-review-redline.scope.suggestion-cards | in | one card per suggested change, each with Accept and Reject | asked for | pm:request-2026-11-01-web-review-redline.md:14 "Suggestion cards with Accept and Reject." |
| feat.web-review-redline.scope.accept-and-reject-all | in | Accept all and Reject all over every open card | asked for | pm:request-2026-11-01-web-review-redline.md:15 "Accept all and Reject all." |
| feat.web-review-redline.scope.show-changes | in | Show changes on or off: the marked-up text or the clean text. It changes only what is drawn | asked for | pm:request-2026-11-01-web-review-redline.md:16 "Show changes on or off: the marked-up text or the clean text." |
| feat.web-review-redline.scope.track-changes | in | Track changes on or off: an edit becomes a suggestion card, or it replaces the text | asked for; whether the off way is allowed is q.obj-lb-contract-review-clause-untracked-edit-allowed | pm:request-2026-11-01-web-review-redline.md:17 "Track changes on or off" |
| feat.web-review-redline.scope.edit-per-clause | in | Edit on each clause, off while that clause has open changes | asked for | pm:request-2026-11-01-web-review-redline.md:18 "Edit per clause, disabled while that clause has open changes." |
| feat.web-review-redline.scope.history | in | a History list of every accept, reject, edit and restore | asked for | pm:request-2026-11-01-web-review-redline.md:19 "History of decisions." |
| feat.web-review-redline.scope.restore-original | in | Restore original | asked for; what it covers is q.obj-lb-contract-review-clause-what-restore-original-undoes | pm:request-2026-11-01-web-review-redline.md:20 "Restore original." |
| feat.web-review-redline.scope.finish-review | in | Finish review, which saves the reviewed text | asked for; where it saves is q.obj-lb-contract-review-clause-where-redline-work-is-saved | pm:request-2026-11-01-web-review-redline.md:21 "Finish review." |
| feat.web-review-redline.scope.contracts-with-text-only | in, as a limit | only a contract that already has a version row with text can be redlined, until the Doc API answers | a legal_document version keeps the file and no text, and the Doc API answers 404 (LB-76); see obj-lb-document-version.r.no-text-means-nothing-to-redline | pm:request-2026-11-01-web-review-redline.md:22 "only contracts that already have a version row with text can be redlined" |
| feat.web-review-redline.scope.word-add-in | out | the Word add-in's own review pane, which accepts and rejects inside Word | another session owns it; it writes the same contract and review-clause rows, so any change to their shape is asked, not decided | fe:data/wordPlaybooks.ts:5 "OBJ_lb_contract (`source: 'word'`) with its OBJ_lb_contract_review_clause rows" |
| feat.web-review-redline.scope.grading | out | grading clauses against the playbook, Apply and Complete review as they are today | their actions are not-written rows on features.md, and this pass writes only the redline | fe:clavia/screens/ReviewScreen.tsx:3 "Every change goes through an automation" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.web-review-redline.step.accept-one | accept one suggested change | screen.web-review.suggestion-accept | obj-lb-contract-review-clause.accept-suggestion |
| feat.web-review-redline.step.reject-one | reject one suggested change | screen.web-review.suggestion-reject | obj-lb-contract-review-clause.reject-suggestion |
| feat.web-review-redline.step.accept-all | accept every open change | screen.web-review.accept-all | obj-lb-contract-review-clause.accept-all |
| feat.web-review-redline.step.reject-all | reject every open change | screen.web-review.reject-all | obj-lb-contract-review-clause.reject-all |
| feat.web-review-redline.step.edit | edit a clause with no open changes, and save | screen.web-review.clause-edit-save | obj-lb-contract-review-clause.edit-clause |
| feat.web-review-redline.step.restore | put a clause back to their version | screen.web-review.restore-original | obj-lb-contract-review-clause.restore-original |
| feat.web-review-redline.step.finish | finish the review and save the text | screen.web-review.finish-review | obj-lb-document-version.finish-review |

## 4. Work with no screen
None: nothing in the redline runs on its own. Making the .docx once the Doc API answers is asked on obj-lb-document-version.finish-review.

## 5. Targets
None: no target on [goals-duties-cost.md](../part-0-front/goals-duties-cost.md) names a contract review.

## 6. Slices
None: no slice is written yet.

## 7. Questions about scope
Depth: unknown, under q.web-review-redline-depth on [features.md](../part-0-front/features.md).
