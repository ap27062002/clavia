---
id: chg.2026-11-06.lb-523-requester-view
kind: change
title: The requester view names who is signed in and holds comments under Messages; the assignee's reply is asked (LB-523)
slice: slice.legal-comment-lb-523-requester-view
status: open
---

# The requester view names who is signed in and holds comments under Messages; the assignee's reply is asked (LB-523)

## 1. Why
Apoorva Ankit reported on LB-523 that the requester view's banner names the requester whoever is signed in, that comments and messages should be one Messages section, and that a tagged or assigned Non-Legal person cannot respond. The first two are fixed in the app (app/src only, no backend change). The third is a privacy and permission door and goes to her as a question; nothing is built for it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.requester-portal.signed-in-as | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.01, d.01 |
| screen.requester-portal.comment-reply | changed | screens/part-4-requests.md | target text kept; the code must follow it; why: request, t.02, t.03, d.02 |
| legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | changed | part-4-requests/legal-activity/00-about.md | target text kept; the code must follow it; why: request, d.02 |
| legal-comment.r.a-non-legal-assignee-may-read-and-reply | changed | part-4-requests/legal-comment/00-about.md | target text kept: unknown, nothing is built until the PM answers; why: request, t.05, t.06, d.03; decided: dec.2026-11-06.a-non-legal-assignee-is-tagged: assigning a thread to a Non-Legal person also @mentions them, so the mention stays the one grant of sight and they keep the thread after a resolve or a reassign |
| q.legal-comment-a-doc-comment-tag-outside-the-deal-team | changed | part-4-requests/legal-comment/00-about.md | target text kept: asked, nothing is built until the PM answers; why: t.07, d.04 |
| legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them | changed | part-4-requests/legal-comment/00-about.md | decided: dec.2026-11-06.a-comment-tag-off-the-deal-team-asks-to-add-them: yes, as a note: legal is asked to add them to the deal team first, the tag lands once they are on it, and a Non-Legal writer cannot tag someone off the deal team |

## 3. New and changed rows in full

```change
id: chg.2026-11-06.lb-523-requester-view
why: the PM reported the requester view's banner, its two sections and that a tagged or assigned person cannot respond, on LB-523
decisions: [dec.2026-11-06.a-comment-tag-off-the-deal-team-asks-to-add-them, dec.2026-11-06.a-non-legal-assignee-is-tagged]
added: []
changed: [screen.requester-portal.signed-in-as, screen.requester-portal.comment-reply, legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags, legal-comment.r.a-non-legal-assignee-may-read-and-reply, q.legal-comment-a-doc-comment-tag-outside-the-deal-team, legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them]
removed: []
```

### screens/part-4-requests.md, Controls

| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.requester-portal.signed-in-as | Signed in as <the signed-in person's name, else their email> | the banner at the top, before Exit requester view | no action: names whoever the session is, never the request's submitter, since legal previewing the view and a stakeholder open it too (LB-523) | actor.requester, actor.stakeholder, actor.lawyer, actor.legal-admin | pm:request-2026-11-07-lb-523-requester-view.md "is always displayed even if I am logged in through another user" · fe:clavia/intake/RequesterPortal.tsx "Signed in as {signedInAs(me)}" |
| screen.requester-portal.comment-reply | Reply, under the @mention or reply box of a comment | the Messages section, which holds in one list, newest first, the message lines that reach this person and the comments that mention them or that they wrote, each comment under its document's name and version; there is no Comments section of its own (LB-523, legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags). With nothing in either, it says No messages yet. Drawn for a thread that mentions them or that they wrote; a thread only assigned to them waits on q.legal-comment-a-non-legal-assignee-may-reply | no action: calls `Legal Intake \| Change Comment` `op: "reply"`, the same as screen.request-page.comment-reply | actor.requester, actor.stakeholder | pm:request-2026-11-07-lb-523-requester-view.md "the comments and messages should come under one section messages only" · fe:clavia/intake/RequesterPortal.tsx "canReply={mayReply(c, isLegal, meId)}" · fe:clavia/intake/RequesterPortal.tsx "const feed = oneFeed(" |

### part-4-requests/legal-comment/00-about.md, 9. Always-true rules

#### legal-comment.r.a-non-legal-assignee-may-read-and-reply · Whether a Non-Legal person a thread is assigned to reads it and may reply to it
**Where** a thread is assigned to a Non-Legal person who is not mentioned in it, **the system shall** do what q.legal-comment-a-non-legal-assignee-may-reply decides; until the PM answers, a mention stays the one grant of sight and reply (legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned), and the assignee gets neither.

### part-4-requests/legal-activity/00-about.md, 9. Always-true rules

#### legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags · A Non-Legal reader's messages column is what they are tagged in, junior their own only, senior all their tags, and they may reply to it
**Where** the reader is on the Non-Legal team, **the system shall** show them, as the requester view's messages column, the lines of the request they are tagged in together with the document comments they are tagged in — a Junior Non-Legal only their own, a Senior Non-Legal everything they are tagged in — and **shall** let them reply to what it shows, per item and in both places alike; what that reply does to the request — nothing beyond landing — is legal-activity.r.a-tagged-reply-moves-nothing. **Where** the reader is on the Legal team, the whole thread stays theirs, as [legal-request.r.who-may-read-a-request](../legal-request/00-about.md) already gives it; which requests a reader has at all is their role's, per the matrix on dec.2026-11-01.teams-and-roles-decide-visibility, which this rule does not restate.
