---
id: chg.2026-11-02.review-as-their-changes
kind: change
title: Review a version as the other side's changes, in the code and hidden
status: done
---

# Review a version as the other side's changes, in the code and hidden

## 1. Why
Harshal Kotti asked on 2026-11-02 for the prototype's "Review v<n> as <side>’s Changes" (`prd-work/pm/request-2026-11-02-review-as-their-changes.md`). It reads the version on show as the other side's markup of the one before it, compares the two, and opens a review of each changed paragraph. It needs a compare, which is not available yet, so the ask was to build what the app can without the server and keep the item hidden; the server part is left out. The book had **missed** it: the version list named no review.

What is in the code, behind the flag REVIEW_IN_VERSION_MENU (off):
- the item, offered on a version that is not a comparison, not v1, and has no round yet;
- a round made from the two versions' text: one point per changed paragraph, under its clause;
- the review page: Accept theirs or Keep ours on each point, and where the round stands;
- the text of our response: their version with their changes taken, and our wording back as tracked changes where we kept ours.

What is not, and stays a question before the flag is turned on: where a round and its decisions are stored (a one-way door: stored data shape), the compare that gives a version's text, the Activity line, and making the response a .docx as the next version. No behaviour rule is written for it: nobody can reach it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.version-review | added | screens/part-4-requests.md | Review v<n> as <side>’s Changes, in the code and hidden, with its review page |

## 3. New and changed rows in full

```change
id: chg.2026-11-02.review-as-their-changes
why: the PM asked for the prototype's review of a version as the other side's changes; compare is not available, so it is built without the server and hidden
decisions: []
added: [screen.request-page.version-review]
changed: []
removed: []
```

The rows are on their pages.
