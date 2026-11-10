---
slice: slice.legal-comment-lb-523-reply-reach
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-523-part3
made_at: 2026-11-10T05:00:00Z
status: draft
slice_kind: bug
---

# Today: legal's message cannot be answered line by line, a tag in a reply reaches nobody, and a comment tag skips the deal team

## 1. The ask
> 3> In the requester view when a non legal signed person is tagged / assigned they are not yet able to respond to that message/comment

(Apoorva Ankit, Atlas LB-523, saved in `prd-work/pm/request-2026-11-07-lb-523-requester-view.md`.) Parts 1 and 2 shipped in PR #412
(slice.legal-comment-lb-523-requester-view). On 2026-11-06 she answered the two questions that slice asked, with yes
(Atlas comment e_6aeddc86fca19c09b49a43e4). Naman Kumar built the server half in PR #420 (Add Note v7, Change Comment v18 /
deployed v13) and listed three app changes on Atlas comment e_6aee21c0fca19c09b49c0c6c. Code read at origin/main 25d4e90b.

| gap id | kind | book id | code does |
|---|---|---|---|
| request | request | legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message | the requester view draws a Reply only under a line that names the reader |
| request | request | legal-comment.r.a-tag-in-legals-reply-is-a-mention | the reply box sends no `mentions`, and says "A reply stores no mention" |
| request | request | legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them | the comments pane posts a tag or hand-over off the deal team with no question |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-comment.r.a-non-legal-assignee-may-read-and-reply | part-4-requests/legal-comment/00-about.md | changes | unknown until the PM's yes; now decided | t.04 |
| legal-comment.r.a-tag-in-legals-reply-is-a-mention | part-4-requests/legal-comment/00-about.md | changes | new: the server stores legal's reply tags since v18 | t.02 |
| legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them | part-4-requests/legal-comment/00-about.md | changes | new: the PM's second yes | t.03 |
| legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message | part-4-requests/legal-activity/legal-intake-add-note.md | changes | new: Add Note v7 takes the submitter's answer | t.01 |
| legal-activity.legal-intake-add-note.r.a-mention-outside-the-deal-team-is-refused-or-adds-them | part-4-requests/legal-activity/legal-intake-add-note.md | reads | the note box's step, reused | t.03 |
| screen.requester-portal.comment-reply | screens/part-4-requests.md | changes | an assignee is now named | t.04 |
| screen.request-page.comment-reply | screens/part-4-requests.md | changes | the reply sends tags | t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | yes | the Reply under a line, gated by `namesUser` |
| fe:clavia/intake/CommentsPane.tsx | n/a | n/a | yes | the comment composer, reply and reassign |
| fe:clavia/intake/mentions.ts | n/a | n/a | yes | `mentionGate`, the note box's deal-team step |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | the note box's "Add to the deal team?" dialog |
| be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json | 7 | 7 | yes | Add Note v7, `n_plan`: who may answer a line |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json | 18 | 18 | yes | Change Comment v18: reply tags and assignee tags |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The requester view gives a Reply only to the person a line names, so legal's Message the requester, which names nobody, cannot be answered under it; Add Note v7 now accepts that answer from the submitter. | legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message | fe:clavia/intake/RequesterPortal.tsx "const mayAnswer = namesUser(a, meId)" (before) · be:entities/WORKFLOW_DEFINITION/6add009a4c0e205463f23018_7.json "str(asMap(asked.submitter).userId) == meId && !isMine(toLine.who)" | not-in-book |
| t.02 | The comment reply sends text and assignTo only; its @ list says "A reply stores no mention". Change Comment v18 stores a Legal writer's reply tags. | legal-comment.r.a-tag-in-legals-reply-is-a-mention | fe:clavia/intake/CommentsPane.tsx "A reply stores no mention" (before) · be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json "(legal ? asList(p.mentions).collect { asMap(it) } : [])" | not-in-book |
| t.03 | Only the note box runs `mentionGate`; a comment, a reply or a reassign that names someone off the deal team goes straight through. | legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them | fe:clavia/intake/RequestPage.tsx "const gate = mentionGate(named, r, { legal: legalView })" | not-in-book |
| t.04 | Change Comment v18 tags a Non-Legal assignee on assign, reply-assign and add; the app's reply gate already passes anyone a thread names. | legal-comment.r.a-non-legal-assignee-may-read-and-reply | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json "if (str(to.userId) && !asgLegal)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | `mentions` on legal_comment is the grant of sight; the reply's tags land there | 1 |
| used-by | grep for `CommentCard`, `Composer`, `mentionGate` callers | 1 |
| history | a reply and an add to the deal team each write their own line already; nothing new is written | 0 |
| timer | none | 0 |
| shared-code | `CommentCard` is shared with the requester view and playbook comments; both keep their tags as words | 1 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal_comment | platform user | `mentions[].userId` | a tag or hand-over off the deal team names a person the gated read refuses | legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_18.json "if (rAdd) set('mentions', rHad + rAdd" |
| h.02 | shared-code | requester view, playbook comments | `CommentCard` | CommentsPane.tsx | the reply box's hint must stay true where no tag is sent | legal-comment.r.a-tag-in-legals-reply-is-a-mention | fe:clavia/intake/CommentsPane.tsx "storesMentions={replyTags}" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-activity.legal-intake-add-note.r.the-person-who-asked-may-answer-legals-message | nothing: only a named person may answer a line | the server takes the submitter's answer; the screen offers none | missing-in-book |
| d.02 | t.02 | legal-comment.r.a-tag-in-legals-reply-is-a-mention | a reply stores no mention | the server stores legal's; the screen sends none | missing-in-book |
| d.03 | t.03 | legal-comment.r.a-tag-outside-the-deal-team-asks-legal-to-add-them | asked of the PM | nothing asked | missing-in-book |

## 7. Already true?
Answer: no
- The server is done (PR #420); the three screen changes are not (t.01, t.02, t.03).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Who gets a Reply on legal's message: exactly whom Add Note v7 accepts. | no | t.01 |
| o.02 | Whose reply sends tags: a Legal writer's only, since the server drops the rest. | no | t.02 |
| o.03 | Which sends ask the deal-team question: a comment, a reply, and a reassign from the Assigned to menu; the same people and words as the note box. Decided by the PM's yes. | yes, decided | t.03 |
