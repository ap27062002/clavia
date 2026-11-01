---
id: chg.2026-11-01.web-review-redline
kind: change
title: Redline on the web Review screen, written while the Doc API is down
status: done
---

# Redline on the web Review screen, written while the Doc API is down

## 1. Why
Sujal Aggarwal asked on 2026-11-01 for the book pages and PM questions of the web Review screen's redline: suggestion cards with Accept and Reject, Accept all and Reject all, Show changes, Track changes, Edit per clause, History, Restore original and Finish review (`prd-work/pm/request-2026-11-01-web-review-redline.md`). part-7-contracts had no pages, so the book had missed this work. Every control is a target with no code yet, and every behaviour is an open question for the PM.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.web-review-redline | added | part-7-contracts/feature-web-review-redline.md | the feature, depth open |
| obj-lb-contract-review-clause | added | part-7-contracts/obj-lb-contract-review-clause/00-about.md | the review clause, for the redline only; the Word add-in writes the same rows |
| obj-lb-document-version | added | part-7-contracts/obj-lb-document-version/00-about.md | the contract version the web reads its text from |
| obj-lb-contract-review-clause.accept-suggestion | added | part-7-contracts/obj-lb-contract-review-clause/accept-suggestion.md | target |
| obj-lb-contract-review-clause.reject-suggestion | added | part-7-contracts/obj-lb-contract-review-clause/reject-suggestion.md | target |
| obj-lb-contract-review-clause.accept-all | added | part-7-contracts/obj-lb-contract-review-clause/accept-all.md | target |
| obj-lb-contract-review-clause.reject-all | added | part-7-contracts/obj-lb-contract-review-clause/reject-all.md | target |
| obj-lb-contract-review-clause.edit-clause | added | part-7-contracts/obj-lb-contract-review-clause/edit-clause.md | target, with Track changes |
| obj-lb-contract-review-clause.restore-original | added | part-7-contracts/obj-lb-contract-review-clause/restore-original.md | target |
| obj-lb-document-version.finish-review | added | part-7-contracts/obj-lb-document-version/finish-review.md | target |
| screen.web-review | added | screens/part-7-contracts.md | the screen, with eleven target controls |
| q.web-review-redline-depth | added | part-0-front/features.md | the feature's depth |

## 3. New and changed rows in full

```change
id: chg.2026-11-01.web-review-redline
why: the web Review screen's redline is to be built while the Doc API is down, and part-7 had no pages
decisions: []
added: [feat.web-review-redline, obj-lb-contract-review-clause, obj-lb-document-version, obj-lb-contract-review-clause.accept-suggestion, obj-lb-contract-review-clause.reject-suggestion, obj-lb-contract-review-clause.accept-all, obj-lb-contract-review-clause.reject-all, obj-lb-contract-review-clause.edit-clause, obj-lb-contract-review-clause.restore-original, obj-lb-document-version.finish-review, screen.web-review, q.web-review-redline-depth]
changed: []
removed: []
```

The rows are on their pages.
