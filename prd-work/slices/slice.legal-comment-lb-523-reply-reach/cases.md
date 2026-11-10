---
id: cases.legal-comment-lb-523-reply-reach
kind: cases
slice: slice.legal-comment-lb-523-reply-reach
change: chg.2026-11-10.lb-523-reply-reach
status: draft
---

# Cases: slice.legal-comment-lb-523-reply-reach

## 1. What changes
Three screen changes in app/src on a server PR #420 already built: the requester view draws a Reply under legal's message for the person who asked; the comment reply box sends a Legal writer's tags as `mentions`; and a comment, a reply or a reassign that names someone off the deal team asks "Add to the deal team?" first (legal) or is refused (a Non-Legal hand-over). Nothing new is stored: each write is one the server already takes.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-activity.legal-intake-add-note | legal-activity | add note | the submitter's answer to legal's message is a `replyTo` call | yes |
| legal-activity.legal-intake-change-deal-team | legal-activity | change deal team | the dialog's add | yes |

Change Comment has no action page in this book (legal-comment section 10); its reply and assign calls are screen rows.

## 3. Ripple rows
None: no link is created or removed beyond the deal-team add, whose ripples legal-activity.legal-intake-change-deal-team already answers.

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-comment.k.threads-assigned-before-v13 | partway | legal-comment.f.assignee | legal-comment.r.a-non-legal-assignee-may-read-and-reply | unknown | a thread assigned to a Non-Legal person before Change Comment v13 was deployed does not name them, and nothing back-fills it. The PM's words do not say whether old threads are tagged; back-filling writes stored data for people part way through, so it is asked. Nothing is written until she answers | q.legal-comment-threads-assigned-before-the-tag | one-way | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json "if (str(to.userId) && !asgLegal)" |
| legal-activity.k.old-messages-answerable | partway | legal-activity.f.ev | legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message | keep | legal's messages written before v7 (RQ-2013's included) get the Reply too: the run and the screen test the line as it is | none | two-way | fe:data/intakeRecords.ts "export function mayAnswerLine(" |

## 5. Step kind rows
None: no list of kinds with an outside effect is edited.

## 6. History rows
None new: the reply, the answer and the deal-team add each write the line they already write.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-activity.k.who-gets-reply-on-a-line | other | screen.requester-portal.line-reply | legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message | keep | exactly whom Add Note v7 takes: the person named, and the submitter on a `reply` marked for them that answers no line and that they (or Clavia for them) did not write; a stakeholder, the author and legal previewing get none | none | two-way | be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "str(asMap(asked.submitter).userId) == meId && !isMine(toLine.who)" |
| legal-comment.k.non-legal-reply-tags | other | legal-comment.f.mentions | legal-comment.r.a-tag-in-legals-reply-is-a-mention | gap | the PM's words let a Non-Legal writer tag anyone on the deal team in a reply; Change Comment v18 drops their tags and the app sends none, so the rule's Non-Legal half is `ours: no-code-yet`, written as f.a-non-legal-reply-tag-is-dropped for the backend | none | n/a: decided by the PM | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json "(legal ? asList(p.mentions).collect { asMap(it) } : [])" |
| legal-comment.k.reassign-off-the-deal-team | other | legal-comment.f.assignee | legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them | keep | the Assigned to menu asks too, since assigning a Non-Legal person tags them; the app cannot see another person's roles, so it asks about a lawyer off the deal team as the note box does | none | two-way | fe:clavia/intake/CommentsPane.tsx "const throughDealTeam = " |
| legal-comment.k.cancel-gives-words-back | other | screen.request-page.comment-add-to-deal-team | legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them | keep | Cancel and a failed add send nothing and the words come back to the box; anyone added before a failed add stays added | none | two-way | fe:clavia/intake/dealTeamStep.tsx "held.settle(false)" |
| legal-comment.k.preview-reply-sends-no-tags | other | screen.requester-portal.comment-reply | legal-comment.r.a-tag-in-legals-reply-is-a-mention | keep | the requester view's reply sends no tags for anyone: legal tags from the request page, and a Non-Legal writer's are dropped today | none | two-way | fe:clavia/intake/RequesterPortal.tsx "await changeComment({ op: 'reply', commentId: c.id, text: body, assignTo: assignTo ?? undefined })" |
| legal-comment.k.requester-view-hand-over-asks | other | screen.requester-portal.comment-reply | legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them | keep | the requester view's reply asks about the person it hands the thread to, as the pane does: that is where a Non-Legal reader replies (the request page sends them there), so their hand-over off the deal team is refused there, and legal previewing is offered the add. Found by the decision review | none | n/a: decided by the PM | fe:clavia/intake/RequesterPortal.tsx "dealTeam.through(commentNamed([], assignTo, people.users, { legal: isLegal }), 'post', async () =>" |
| legal-comment.k.non-legal-hand-over-tags-on-team | other | legal-comment.f.mentions | legal-comment.r.a-tag-in-legals-reply-is-a-mention | keep | a Non-Legal writer handing a thread to somebody tags them (the run tags any Non-Legal assignee); the app lets that through only for somebody on the deal team, which is the reach the PM's words give a Non-Legal writer's tag | none | n/a: decided by the PM | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json "if (str(to.userId) && !asgLegal)" |
