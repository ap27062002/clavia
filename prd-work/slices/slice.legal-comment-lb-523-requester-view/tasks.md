---
id: tasks.legal-comment-lb-523-requester-view
kind: tasks
slice: slice.legal-comment-lb-523-requester-view
change: chg.2026-11-06.lb-523-requester-view
planned_by: planner-lb523
status: draft
---

# Tasks: slice.legal-comment-lb-523-requester-view

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.intake-requester-view | features.md row whose part holds the touched action |
| depth | medium | features.md |
| rows to cover | 12 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 0 | section 4 |
| rows to build | 12 | rows to cover minus section 4 |
| proofs | 0 | <book>/proofs.md |
| build items | 2 | section 2 |
| layers | 2 | automation, page |
| data moves | 0 | section 2 |
| rows per task at most | 5 | medium depth |
| range | 3 to 24 | weigh.py, the size sum in SKILL.md |
| first range | 3 to 12 | size-first.json |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| code-app: requester view | page | the banner and the one Messages list | fe:clavia/intake/RequesterPortal.tsx "Signed in as {signedInAs(me)}" | fe |
| automation: Legal Intake Change Comment | automation | waits on the PM: the assignee's reply and the tag gate | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_16.json "you can reply only to a comment that mentions you" | 6add009cf14ba609d4f88640 |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-comment.k.assignee-reads-and-replies  (cases.md)
     legal-comment.k.tag-outside-the-deal-team  (cases.md)
     screen.requester-portal.k.banner-names-the-session  (cases.md)
     screen.requester-portal.k.one-list-newest-first  (cases.md)
     screen.requester-portal.k.legal-preview-shows-what-reaches-the-requester  (cases.md)
     legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags  (chg.md changed)
     legal-comment.r.a-non-legal-assignee-may-read-and-reply  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:banner-names-the-session | the requester view's banner reads Signed in as the session's own name, else email, for every viewer; searched: signedInAs\|signed in as in app/src | frontend | code-app: requester view | screen.requester-portal.k.banner-names-the-session, screen.requester-portal.k.banner-with-no-name-or-email | proof.requester-portal-banner-names-the-session | none | page | ua:code-app-agent | none: reads the session only | none |
| task:one-messages-list | doc comments and message lines are one Messages list newest first, placed by when each thread started; searched: oneFeed\|merge.*comments in app/src | frontend | code-app: requester view | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags, screen.requester-portal.k.one-list-newest-first | proof.requester-portal-one-messages-list | none | page | ua:code-app-agent | paging: lines 50 a page as today | none |
| task:one-list-keeps-its-order-while-paging | Show earlier messages only adds to the list's foot, nothing is drawn before the first lines read answers, and a comment's document reads "A document" until the documents read answers; searched: linesReachBack in app/src | frontend | code-app: requester view | screen.requester-portal.k.earlier-messages-never-hide-a-comment, screen.requester-portal.k.list-waits-for-the-first-lines-read, screen.requester-portal.k.document-name-while-documents-load | proof.requester-portal-earlier-messages-never-hide-a-comment | task:one-messages-list | page | ua:code-app-agent | paging: comments older than the lines read are held back until their page is read | none |
| task:legal-preview-shows-what-reaches-the-requester | legal previewing the view sees only the threads that mention the person who asked or that they wrote, and replies as itself | frontend | code-app: requester view | screen.requester-portal.k.legal-preview-shows-what-reaches-the-requester, screen.requester-portal.k.legal-preview-replies-as-legal | proof.requester-portal-legal-preview | none | page | ua:code-app-agent | none: the comments read is unchanged | none |
| task:test-banner | a screen test opens the requester view as the requester and as legal and reads the banner | test | test: requester view banner | screen.requester-portal.k.banner-names-the-session | proof.requester-portal-banner-names-the-session | task:banner-names-the-session | test | ua:test-author-agent | none: one request | none |
| task:test-one-list | a screen test opens a request with a mentioned comment and a note that names the requester and finds both under Messages, newest first | test | test: requester view one Messages list | screen.requester-portal.k.one-list-newest-first | proof.requester-portal-one-messages-list | task:one-messages-list | test | ua:test-author-agent | none: one request | none |
| task:test-earlier-messages | a screen test presses Show earlier messages and checks no drawn comment disappears | test | test: requester view paging | screen.requester-portal.k.earlier-messages-never-hide-a-comment | proof.requester-portal-earlier-messages-never-hide-a-comment | task:one-list-keeps-its-order-while-paging | test | ua:test-author-agent | paging: a request with more than 50 activity lines | none |
| task:test-legal-preview | a screen test opens the requester view as legal and sees only the requester's threads | test | test: requester view legal preview | screen.requester-portal.k.legal-preview-shows-what-reaches-the-requester | proof.requester-portal-legal-preview | task:legal-preview-shows-what-reaches-the-requester | test | ua:test-author-agent | none: one request | none |
| task:assignee-and-tag-gates | once the PM answers: Change Comment's assign path adds a Non-Legal assignee to mentions (recommended), or List Comments (gated) and Change Comment test the assignee; a doc-comment tag off the deal team asks legal to add them first and refuses a Non-Legal writer | backend | automation: Legal Intake Change Comment | legal-comment.r.a-non-legal-assignee-may-read-and-reply, legal-comment.k.assignee-reads-and-replies, legal-comment.k.tag-outside-the-deal-team | proof.legal-comment-assignee-replies | none | automation | ua:automation-agent | none: no read limit changes | q.legal-comment-a-non-legal-assignee-may-reply, q.legal-comment-a-doc-comment-tag-outside-the-deal-team |

## 4. Rows that need no build
None: every row of this slice is built by a task above, or waits on a question.

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 50 | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json:559 | unknown | left out: the gated read is not changed by this slice |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json:682 | legal_document | left out: out of slice: slice.legal-comment-gated-read-paging (hp.deleted-documents-cap) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json:785 | legal_comment | left out: out of slice: slice.legal-comment-gated-read-paging (hp.comment-read-cap-200) |
| 200 | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json:959 | legal_comment | left out: out of slice: slice.legal-comment-gated-read-paging (hp.legal-preview-cap-before-narrowing) |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.
