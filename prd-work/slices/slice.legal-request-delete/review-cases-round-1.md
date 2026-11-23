---
slice: slice.legal-request-delete
round: 1
status: done
checked: [legal-request.delete~legal-repository-document.l.request, legal-request.delete~legal-activity.l.request, legal-request.delete~legal-document.l.request, legal-request.delete~legal-comment.l.request, legal-request.delete~legal-email.l.request, legal-request.delete.k.part-done-by-an-assignee, legal-request.delete.k.reassigned-before-the-call]
---

# Case review, round 1

Rows checked: 7 (all 7 rows of cases.md). One-way rows checked: 0 (there are none). The sample row by the
every-5th rule is number 5, legal-request.delete~legal-repository-document.l.request. Its blocking
finding opened its brothers (the other ripple rows and the two section 7 rows), so all were read; the
six others hold. There is no "no one is part way through" line in section 1 (section 4 says None).

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-request.delete~legal-repository-document.l.request | wrong-fact | be:docs/access-rollout/after/6ae43df83687116aedfd403d_v24.ts "Hard-deletes a request for good with its thread, its documents (and the versions held on each) and its comments" — the reason says an assignee's delete "also takes the signed Repository copy, after the same dialog warning", but v24 reads and deletes only legal_activity, legal_comment, legal_document and legal_request (and reads OBJ_lb_contract and legal_intake_settings); it never touches a Repository document. The dialog does not warn either: fe:clavia/intake/requestDelete.ts "its documents and its history are deleted." The cascade is the book's decided target (legal-request.delete.r.also-deletes-the-repository-copy) but is not built, so the answer may stay cascade only if the reason says it is not built (ours: no-code-yet) and a hard part or proof carries it; as written the reason states today's code wrongly. | yes | open |
| r1.02 | legal-request.delete~legal-repository-document.l.request | unclear | slice:chg.md "the dialog also warns that its signed copy in the Repository is removed too" — the new t.menu-item and t.row-item text, and their "match: yes", repeat the same claim; and hard-parts.md has no row for the unbuilt Repository cascade and warning, so the missing code is in no finder row (outside sample). | no | open |
