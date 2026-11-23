---
slice: slice.legal-request-delete
round: 2
status: done
checked: [legal-request.delete~legal-repository-document.l.request, legal-request.delete~legal-activity.l.request, legal-request.delete~legal-document.l.request, legal-request.delete~legal-comment.l.request, legal-request.delete~legal-email.l.request, legal-request.delete.k.part-done-by-an-assignee, legal-request.delete.k.reassigned-before-the-call]
skill_version: git:746d10f0 files:882d9a07
---

# Case review, round 2

Rows checked: 7 (all 7 rows of cases.md, which are round 1's checked rows; none is one-way, and the decider
changed the Repository-copy row). One-way rows checked: 0 (there are none). Section 4 says None, so there is
no "no one is part way through" line.

r1.01 re-read: the reason now says the cascade is decided but "ours: no-code-yet" and names
hp.repository-copy-not-built. Against the code that holds: v24 deletes only legal_activity, legal_comment,
legal_document and legal_request and has no Repository object anywhere, and the dialog text has no Repository
warning. hp.repository-copy-not-built exists in hard-parts.md (out of slice:
slice.legal-request-delete-repository-copy, plus this row id). The other six rows were re-read and still hold.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-request.delete~legal-repository-document.l.request | wrong-fact | be:docs/access-rollout/after/6ae43df83687116aedfd403d_v24.ts "Hard-deletes a request for good with its thread, its documents (and the versions held on each) and its comments" - the reason now says Delete Request v24 never reads the Repository table and the dialog has no Repository warning; fe:clavia/intake/requestDelete.ts "its documents and its history are deleted." has no Repository sentence; slice:hard-parts.md "hp.repository-copy-not-built" carries it. | yes | fixed |
| r1.02 | legal-request.delete~legal-repository-document.l.request | unclear | slice:chg.md "the dialog also warns that its signed copy in the Repository is removed too" - the t.menu-item and t.row-item rows still show match: yes for that sentence, though the code shows no such warning; the missing code itself is now in hard-parts.md (hp.repository-copy-not-built), so only the chg.md match cell is stale. | no | open |
