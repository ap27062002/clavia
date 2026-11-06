---
slice: slice.legal-comment-lb-523-requester-view
round: 1
status: done
---

# Case review: slice.legal-comment-lb-523-requester-view (round 1)

Reviewer: a fresh agent; answered no row and judged nothing.

- Rows checked: 3 (2 one-way, 1 sampled), plus 1 seen outside the sample.
- One-way rows checked: 2 of 2 (legal-comment.k.assignee-reads-and-replies, legal-comment.k.tag-outside-the-deal-team).
- Sample: sections 3 to 6 hold no rows. The 8 non-one-way rows of section 7, in file order, are 1 screen.requester-portal.k.banner-names-the-session, 2 screen.requester-portal.k.one-list-newest-first, 3 screen.requester-portal.k.legal-preview-shows-what-reaches-the-requester, 4 screen.requester-portal.k.earlier-messages-never-hide-a-comment, 5 screen.requester-portal.k.document-name-while-documents-load, 6 screen.requester-portal.k.legal-preview-replies-as-legal, 7 screen.requester-portal.k.banner-with-no-name-or-email, 8 screen.requester-portal.k.list-waits-for-the-first-lines-read. Sampled: 5.
- Findings: 2, blocking 0.

## What was checked

- **legal-comment.k.assignee-reads-and-replies** (one-way, unknown): holds. The gated read narrows a non-legal reader by mention id only (be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json "properties_mentions_userId"), and Change Comment refuses a reply that does not name the caller or is not theirs (be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_16.json "you can reply only to a comment that mentions you"). The change builds nothing here; granting sight is a privacy and permission door, so one-way with q.legal-comment-a-non-legal-assignee-may-reply is right. The default if no answer keeps today's behaviour.
- **legal-comment.k.tag-outside-the-deal-team** (one-way, unknown): holds. The gated read lets in only legal, the submitter and the deal team (be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json "allowed: signedIn && exists && (legal || submitter || dealTeam)"). The question's reference to the note rule matches pm:answers.md:187 "A non-legal writer cannot tag someone outside the deal team". One-way is right.
- **screen.requester-portal.k.document-name-while-documents-load** (sample 5, keep): holds. `docName` says "A document" while `documentsState` is loading or failed, and "A document no longer on the request" only once the read answered without the document (fe:clavia/intake/RequesterPortal.tsx "return docsShow === 'loading' || docsShow === 'failed' ? 'A document' : 'A document no longer on the request'"). Given/When/Then tried: the documents read answers after the comments, so a comment first reads "A document" and then its name, and keeps its place in the list. Covered.

## Findings

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | screen.requester-portal.k.list-waits-for-the-first-lines-read | unclear | fe:clavia/intake/RequesterPortal.tsx "(said.length === 0 && (activityLoading \|\| autoPending))" · fe:clavia/intake/RequesterPortal.tsx "{feed.map((f) => (f.kind === 'comment' ? commentThread(f.item) : lineThread(f.item)))}" · outside sample. The row covers only the first lines read. While the auto-read of up to 4 pages runs, the rows are already in, so `linesReachBack` lets newer comments through. "Loading the messages…" is then drawn above comments already in the list, because `feed.map` runs after the loader no matter what. The comments are never taken away (the hold-back only goes down), but the row does not say what the screen shows in this state. slice:hard-parts.md "while the lines read or the auto-read of up to 4 pages runs" names it. Either the row says it, or the loader is not drawn once the feed has items. | no | open |
| r1.02 | legal-comment.k.assignee-reads-and-replies | unclear | slice:cases.md "legal-comment.k.assignee-reads-and-replies \| other \| legal-comment.f.assignee \| none \| unknown" · book:part-4-requests/legal-comment/00-about.md "the system shall** do what q.legal-comment-a-non-legal-assignee-may-reply decides". The "book says" cell reads none, but the book change already added legal-comment.r.a-non-legal-assignee-may-read-and-reply (unknown). The cell should name that rule and its unknown state. The answer and door are right. | no | open |
