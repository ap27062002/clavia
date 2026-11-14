---
id: cases.legal-comment-lb-523-requester-view
kind: cases
slice: slice.legal-comment-lb-523-requester-view
change: chg.2026-11-06.lb-523-requester-view
status: draft
---

# Cases: slice.legal-comment-lb-523-requester-view

## 1. What changes
The requester view's banner names the signed-in person, and doc comments and message lines become one Messages list, newest first; both are screen changes in app/src with nothing new read or written. Whether a Non-Legal assignee may read and reply to a thread that does not name them, and what a doc-comment tag off the deal team does, are asked of the PM and nothing is built for them.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

No book action changes: the banner and the one list are screen rows (screen.requester-portal.signed-in-as, screen.requester-portal.comment-reply), the reply still calls Change Comment `op: "reply"` and Add Note unchanged, and Change Comment has no action page in this book (legal-comment section 10, f.comment-action-table-rows-need-a-caller-pass). The questions' answers would change Change Comment and List Comments (gated); that work is out of this PR.

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-comment.k.assignee-reads-and-replies | other | legal-comment.f.assignee | legal-comment.r.a-non-legal-assignee-may-read-and-reply (unknown) | keep | o.01: a thread assigned to a Non-Legal person and not naming them never reaches them; giving them sight is a privacy and permission door. Decided: dec.2026-11-06.a-non-legal-assignee-is-tagged. | q.legal-comment-a-non-legal-assignee-may-reply | one-way | see legal-comment.r.a-non-legal-assignee-may-read-and-reply |
| legal-comment.k.tag-outside-the-deal-team | other | legal-comment.f.mentions | none | block | o.02: a person tagged in a doc comment while off the deal team is refused the whole request; who may see the request is a permission door. Decided: dec.2026-11-06.a-comment-tag-off-the-deal-team-asks-to-add-them. | q.legal-comment-a-doc-comment-tag-outside-the-deal-team | one-way | see q.legal-comment-a-doc-comment-tag-outside-the-deal-team |
| screen.requester-portal.k.banner-names-the-session | other | screen.requester-portal.signed-in-as | none | keep | o.03: the banner shows whoever the session is, legal previewing included, as the PM's words ask; it reads the session only and shows no one else's data | none | two-way | fe:clavia/intake/RequesterPortal.tsx "Signed in as {signedInAs(me)}" |
| screen.requester-portal.k.one-list-newest-first | other | screen.requester-portal.comment-reply | none | keep | comments and lines are drawn in one list ordered by when each thread started, newest first; both reads are unchanged, so nobody sees an item they did not see before | none | two-way | fe:clavia/intake/RequesterPortal.tsx "const feed = oneFeed(" |
| screen.requester-portal.k.legal-preview-shows-what-reaches-the-requester | other | screen.requester-portal.comment-reply | none | keep | legal previewing the view sees only the threads that mention the person who asked or that they wrote, what the gated read sends them today, so the preview never shows more than they get | none | two-way | fe:clavia/intake/RequesterPortal.tsx "reachesNonLegal(c, r?.submitter_user_id)" |
| screen.requester-portal.k.earlier-messages-never-hide-a-comment | other | screen.requester-portal.comment-reply | none | keep | a comment once drawn stays drawn: the hold-back of comments older than the lines read must be measured from the oldest row the lines read has answered with, not the oldest message line on screen, so while no line is on screen the list does not draw every comment and then take the older ones away when a line arrives; Show earlier messages only ever adds to the foot | none | two-way | fe:clavia/intake/requesterFeed.ts "export function linesReachBack(" |
| screen.requester-portal.k.document-name-while-documents-load | other | screen.requester-portal.comment-reply | none | keep | a comment keeps its place while its document's name is not known yet: "A document no longer on the request" is said only when the documents read has answered without that document; while the read runs or has failed the comment is drawn under "A document" | none | two-way | fe:clavia/intake/RequesterPortal.tsx "const docRows = useMemo(() => allDocRows ?? []" |
| screen.requester-portal.k.legal-preview-replies-as-legal | other | screen.requester-portal.comment-reply | none | keep | legal previewing the view replies to, resolves and reopens a comment as themselves, the same as on the request page; Change Comment checks them as legal and the banner now names them, so nothing is posted under the requester's name; a line's Reply stays drawn only for the person the line names | none | two-way | fe:clavia/intake/RequesterPortal.tsx "canReply={mayReply(c, isLegal, meId)}" |
| screen.requester-portal.k.banner-with-no-name-or-email | other | screen.requester-portal.signed-in-as | none | keep | a session with neither a name nor an email reads Signed in as you, never the submitter's name; it reads the session only and shows no one else's data | none | two-way | fe:clavia/intake/requesterFeed.ts "export function signedInAs(me" |
| screen.requester-portal.k.list-waits-for-the-first-lines-read | other | screen.requester-portal.comment-reply | none | keep | until the first lines read answers or fails, Messages shows Loading the messages… and draws no comment, so comments are never drawn and then moved or held back when the lines arrive; once it answers, the comments already read are drawn beside the lines and No messages yet shows only when both reads answered empty | none | two-way | fe:clavia/intake/RequesterPortal.tsx "(commentsLoading && comments.length === 0 && !commentsError)" |

## 8. Questions

```question
id: q.legal-comment-a-non-legal-assignee-may-reply
blocks: [legal-comment.k.assignee-reads-and-replies]
ask: On LB-523 you said a Non-Legal person who is tagged or assigned cannot respond to a comment. A tagged (mentioned) person may already read and reply. A thread can also be assigned to a Non-Legal person without naming them, and today they cannot see it at all, because on 2026-11-01 you ruled that a Non-Legal reader sees only what they are tagged in (pm:answers.md:185 and :186), so a mention is the one grant of sight. How should an assignment reach them? Note: resolving a thread clears its assignee (pm:answers.md:173), and an assignee off the deal team cannot open the request at all.
options: [assigning a thread to a Non-Legal person also @mentions them, so the mention stays the one grant of sight and they keep the thread after a resolve or a reassign, and an assignee off the deal team is handled like a tag off the deal team: legal is asked to add them first, and if legal declines the assignment is not saved (recommended); the assignee field itself grants sight and reply but not resolve or reopen, widening the 2026-11-01 rule, and the thread leaves their view when legal resolves or reassigns it; no, an assignment is a label, and legal must also @mention the person by hand]
recommended: assigning a thread to a Non-Legal person also @mentions them, so the mention stays the one grant of sight and they keep the thread after a resolve or a reassign, and an assignee off the deal team is handled like a tag off the deal team: legal is asked to add them first, and if legal declines the assignment is not saved
default_if_no_answer: no, an assignment is a label, and legal must also @mention the person by hand
level: main
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: assigning a thread to a Non-Legal person also @mentions them, so the mention stays the one grant of sight and they keep the thread after a resolve or a reassign (dec.2026-11-06.a-non-legal-assignee-is-tagged)
```

```question
id: q.legal-comment-a-doc-comment-tag-outside-the-deal-team
blocks: [legal-comment.k.tag-outside-the-deal-team]
ask: On LB-523 you said a tagged Non-Legal person cannot respond. One reason is that legal can @mention anyone in a document comment, but only legal, the person who asked and the deal team can open the request at all, so someone tagged while off the deal team gets "Request not found". A note on the request already asks legal to add such a person to the deal team before the tag lands (your answer of 2026-11-01). Should a document comment work the same way?
options: [yes, as a note: legal is asked to add them to the deal team first, the tag lands once they are on it, and a Non-Legal writer cannot tag someone off the deal team (recommended); a tag in a document comment lets that person open the request and see that one comment, without joining the deal team; leave it as it is, and legal adds them to the deal team by hand]
recommended: yes, as a note: legal is asked to add them to the deal team first, the tag lands once they are on it, and a Non-Legal writer cannot tag someone off the deal team
default_if_no_answer: leave it as it is, and legal adds them to the deal team by hand
level: main
door: one-way
who: the PM, Apoorva Ankit
status: answered
answer: yes, as a note: legal is asked to add them to the deal team first, the tag lands once they are on it, and a Non-Legal writer cannot tag someone off the deal team (dec.2026-11-06.a-comment-tag-off-the-deal-team-asks-to-add-them)
```

