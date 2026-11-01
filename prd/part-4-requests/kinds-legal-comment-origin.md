---
id: kind.legal-comment-origin
kind: kinds
title: Legal comment origin kinds
of: legal_comment.origin
closed: yes
status: draft
---

# Legal comment origin kinds

## 1. What the list is
Not built yet (`ours: no-code-yet`). The closed list of where a comment thread's first comment
was written, held in `legal-comment.f.origin`. Two of the four values exist only because the sync
does: a thread made in Clavia before this pass had no other kind to be.

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.legal-comment-origin.internal | `internal` | written in Clavia | planned | n/a: a thread LB-162 starts today has no origin column to be given at all; the value is what the comment sync (owed, see below) writes on a thread it did not make | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | pm:request-2026-10-31.md:11 "is just UI and nothing else" |
| kind.legal-comment-origin.in-word | `in-word` | in Word | planned | n/a: the comment sync has no action page yet, owed under dec.2026-10-31.comment-word-sync-in-full | n/a: it is a value on the record, and stores no id | yes | n/a: it is not a trigger | pm:request-2026-10-31.md:12 "fetching, for a particular version, the comments that are in Word for that version" |
| kind.legal-comment-origin.in-google | `in-google` | in Google Docs | planned | n/a: the same sync, owed under dec.2026-10-31.comment-word-sync-in-full | n/a: it is a value on the record, and stores no id | yes | n/a: it is not a trigger | pm:answers.md:99 "full two-way, both editors" |
| kind.legal-comment-origin.external | `external` | External | planned | n/a: the same sync, owed under dec.2026-10-31.comment-word-sync-in-full | n/a: it is a value on the record, and stores no id | no | n/a: it is not a trigger | see legal-comment.r.origin-does-not-change-who-may-read-it |

## 3. Open questions

```question
id: q.legal-comment-external-visibility
blocks: [kind.legal-comment-origin.external, legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned]
ask: A synced comment can arrive from someone with no Clavia account at all — the counterparty, writing in a shared Google Doc. `legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned` already hides a comment from the person who asked unless they are mentioned in it. Does an External comment follow that same rule unchanged, or does being External change who may see it — for instance, should the person who asked always see a comment their own counterparty wrote, mention or not?
options: [unchanged: External only marks who wrote it, and the mention rule alone still decides who may read it (recommended); an External comment is always visible to the person who asked, on the ground that it is the counterparty's own words about their own document; an External comment is legal-only until a lawyer explicitly shares it, stricter than an internal comment rather than the same]
recommended: unchanged: External only marks who wrote it, and the mention rule alone still decides who may read it
default_if_no_answer: wait
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: unchanged, the recommended option — pm:answers.md:100 "unchanged: an External comment is marked by who wrote it and nothing more" and pm:answers.md:100 "legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned still decides who may read it, mention by mention, with no special case for a comment that arrived with no Clavia account behind it". Carried by legal-comment.r.origin-does-not-change-who-may-read-it
```
