---
id: dec.2026-11-30.who-added-a-row-is-not-recorded
kind: decision
title: Who added a review-table row, and when, is not recorded in this version; table activity comes later
status: agreed
---

# Who added a review-table row, and when, is not recorded in this version; table activity comes later

## 1. Question
Nothing in the request shows who added a row or when. Keep the two fields (added by, added on), and who reads them?

## 2. Choice

```decision
id: dec.2026-11-30.who-added-a-row-is-not-recorded
question: Nothing in the request shows who added a row or when. Keep these two fields, and who reads them?
options: [keep both for the record, shown nowhere in this version and giving no rights; a duplicate's rows name the person who duplicated, at that moment | drop both: a row added through the chat stays visible in the chat, a row added by hand is not recorded, and activity at table level comes later]
chosen: drop both: a row added through the chat stays visible in the chat, a row added by hand is not recorded, and activity at table level comes later
reason: Hitansh Chandra, for the PM team, in chat, 2026-11-30, answering q.legal-review-row-added-by-and-on: pm:request-2026-11-30-review-tables.md "In future we an have the activity at table level as well (for now if it added through chat, it remains in the chat, if added manually then we dont have it recorded)".
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-30
answers: [q.legal-review-row-added-by-and-on]
changes: [legal-review-row.r.who-added-a-row-is-not-recorded, feat.review-table-documents.scope.table-activity]
may_change_if: activity at table level is built, when who added each row and when comes back as part of it
```

## 3. Why
One-way: it changes the stored shape (two fields and one link are dropped before anything is built) and the
scope (table-level activity is later). The second option is his answer in words; the request's own choice
"drop both" is close, and his words add that a chat add stays visible in the chat.
