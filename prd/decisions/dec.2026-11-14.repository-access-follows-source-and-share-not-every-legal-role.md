---
id: dec.2026-11-14.repository-access-follows-source-and-share-not-every-legal-role
kind: decision
title: A Repository document is seen by its source's people and whoever it is shared with, not by every Legal role
status: agreed
---

# A Repository document is seen by its source's people and whoever it is shared with, not by every Legal role

## 1. Question
Should every Legal role, the lowest Legal role included, see every document in the Repository,
Atlas LB-789?

## 2. Choice

```decision
id: dec.2026-11-14.repository-access-follows-source-and-share-not-every-legal-role
question: Is it fine that every Legal role sees every document in the Repository?
options: [yes for now, and the difference from Intake is accepted on purpose; a Repository document follows the same rule as its request in Intake; the lowest Legal role does not see the Repository]
chosen: none of the options as written. Legal Admin sees every document. A document from Intake is seen by Legal Admin, the assignee, the request's deal team (Legal roles only), the request owner if Legal, and everyone the request is shared with (Legal roles only). A document from any other source is seen by whoever uploaded it, Legal Admin, and whoever they share it with. A Share option on each row's ⋯ menu shares a document with other Legal roles, without giving them the Intake request. No Non-legal role ever sees the Repository.
reason: Hitansh Chandra answered on Atlas LB-789, pm:request-2026-11-14-repository-hitansh-answers.md "None of the options as written." Access to a document, in his own words: pm:request-2026-11-14-repository-hitansh-answers.md "can see every document." for Legal Admin; pm:request-2026-11-14-repository-hitansh-answers.md "by default, Legal Admin, the assignee, the request's deal team members (Legal roles only), the request owner (if Legal), and everyone the request is shared with (Legal roles only)." for a document from Intake; pm:request-2026-11-14-repository-hitansh-answers.md "the person who uploaded it, Legal Admin, and whoever they share it with." for a document from any other source; and pm:request-2026-11-14-repository-hitansh-answers.md "add a Share option in the three-dot menu of each row in the Repository list. A document can be shared from the Repository with other Legal roles, but they do not automatically get access to the Intake request." for Share. No Non-legal role ever sees the Repository, pm:request-2026-11-14-repository-hitansh-answers.md "for now."
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-14
answers: []
changes: [legal-repository-document.r.only-legal-roles-use-the-repository, legal-repository-document.r.every-call-is-checked-at-the-server]
may_change_if: n/a
```

## 3. Why
Permissions are a one-way door, so the PM team decided it, not an agent, and did not pick any of
the three filed options. This replaces the earlier decided rule that every Legal role sees every
document (pm:request-2026-11-12-repository.md "see the Repository and can do everything in it")
with per-document access by source and by Share. A Non-legal role still sees nothing of the
Repository, so legal-repository-document.r.only-legal-roles-use-the-repository stands for that
part. What is new is who, among Legal roles, sees a given document: a document from Intake follows
its request's own visibility (dec.2026-11-01.teams-and-roles-decide-visibility, for the deal team,
assignee and sharing on the request), and a document from any other source follows who uploaded it
and who they shared it with through the new Share option. Who may use Share, what Share looks like,
and what happens to a shared Intake document's access when the request's deal team changes are not
settled by this answer and stay open (q.legal-repository-document-who-may-share,
q.legal-repository-document-what-share-looks-like,
q.legal-repository-document-share-and-a-changed-deal-team).
