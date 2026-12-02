---
id: chg.2026-11-27.lb-953-question-doors-one-way
kind: change
title: Five channel questions are one-way doors that wait, and a replaced deal-team decision says so
status: done
---

# Five channel questions are one-way doors that wait, and a replaced deal-team decision says so

## 1. Why

Atlas LB-953, the S3 decision review of slice.legal-activity-send-reply-to-channel (rv1.04, rv1.05,
rv1.14). Two open questions were marked two-way with a working default, though their options store
data, send to real people or show personal data. While two-way, the book let the default run before a
person chose. The hunt for the same miss in part-4-requests found three more with the same plain reason;
the rest are listed in prd-work/findings/part-4-requests.md (F-2026-11-27-463228) for a person to judge.

Two agreed decisions of Nishtha Sharma on 2026-11-23 pulled apart. The later one already holds
`replaces:` for the earlier one; the earlier page now says it was replaced, and what she chose is kept.

## 2. Rows

| id | added, changed or removed | page | what |
|---|---|---|---|
| q.legal-request-channel-who-is-in-the-room | changed | part-4-requests/legal-activity/legal-intake-add-note.md | door one-way, default wait; why: privacy (names and emails of channel members outside the request) and stored data (a list kept on the request); ask, options, recommended and who carry the slice's text (rv2.01) |
| q.legal-activity-channel-an-update-posted-once | changed | part-4-requests/legal-activity/post-update-to-channel.md | door one-way, default wait; why: stored data (a shared sent mark), people part way, and a retry that re-posts to real people; ask, options and recommended carry the slice's text (rv2.01) |
| q.legal-request-mail-who-may-give-the-details | changed | part-4-requests/legal-request/ask-for-mail-details.md | door one-way, default wait; why: permission and privacy (whoever replies becomes the requester) |
| q.legal-request-channel-a-reply-that-did-not-go-out | changed | part-4-requests/legal-request/read-channel-ask.md | door one-way, default wait; why: the default re-sends to real people |
| q.legal-request-channel-a-form-submitted-twice | changed | part-4-requests/legal-request/submit-slack-form.md | door one-way, default wait; why: stored data (Slack's form view id kept with the thread map) |
| q.legal-request-channel-a-reply-from-legal-that-did-not-go-out | changed | part-4-requests/legal-activity/send-reply-to-channel.md | ask, options, recommended and who carry the slice's text (decision review round 2, rv2.01), so the PM's card shows it; door one-way, default wait as before |
| dec.2026-11-23.a-deal-team-members-tag-of-the-requester-goes-out | changed | decisions/dec.2026-11-23.a-deal-team-members-tag-of-the-requester-goes-out.md | a "Replaced" section names dec.2026-11-23.a-deal-team-member-who-is-not-legal-writes-no-comment, whose `replaces:` ends it; the choice is unchanged |

## 3. New and changed rows in full

```change
id: chg.2026-11-27.lb-953-question-doors-one-way
why: LB-953 — S3 decision review found two-way question doors with running defaults over stored data, sends and privacy, and two contradicting agreed decisions
decisions: []
added: []
changed: [q.legal-request-channel-a-reply-from-legal-that-did-not-go-out, q.legal-request-channel-who-is-in-the-room, q.legal-activity-channel-an-update-posted-once, q.legal-request-mail-who-may-give-the-details, q.legal-request-channel-a-reply-that-did-not-go-out, q.legal-request-channel-a-form-submitted-twice, dec.2026-11-23.a-deal-team-members-tag-of-the-requester-goes-out]
removed: []
```

Of the five door changes, only the door and the default change, except on the first three rows: there
the book blocks take the ask, options, recommended option and who of the slice's blocks of the same id
(decision review round 2, rv2.01), because pm-loop shows the PM the book's block. Nothing is built from them yet; each waits for a person's answer.
