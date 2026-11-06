---
slice: slice.legal-comment-lb-523-requester-view
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb523
made_at: 2026-11-06T13:30:00Z
status: draft
slice_kind: bug
---

# Today: the requester view names the submitter, splits comments from messages, and an assignee cannot answer

## 1. The ask
> 1> In the requester towards top right signed as " requester "is always displayed even if I am logged in through another user
> 2> In the requester view the comments and messages should come under one section messages only
> 3> In the requester view when a non legal signed person is tagged / assigned they are not yet able to respond to that message/comment

(Apoorva Ankit, Atlas LB-523, saved in `prd-work/pm/request-2026-11-07-lb-523-requester-view.md`.) Code read at origin/main 3de95a09, before this slice's code; the book read with its book change (chg.2026-11-06.lb-523-requester-view) already in, since a book bug fixes the book first.

| gap id | kind | book id | code does |
|---|---|---|---|
| request | request | screen.requester-portal.signed-in-as | the banner names the request's submitter whoever is signed in |
| request | request | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | doc comments are a Comments section of their own, apart from Messages |
| request | request | legal-comment.r.a-non-legal-assignee-may-read-and-reply | a thread assigned to a Non-Legal person and not naming them never reaches them |

Seeds given to find_touched.py: screen.requester-portal.comment-reply, screen.requester-portal.signed-in-as, legal-comment.r.a-non-legal-assignee-may-read-and-reply, legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-activity | part-4-requests/legal-activity/00-about.md | reads | thing of a seed | n/a: the thing page itself; its rows are listed one by one |
| legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | part-4-requests/legal-activity/00-about.md | reads | seed; already says lines and doc comments together, the code must follow | t.02, t.03 |
| legal-comment | part-4-requests/legal-comment/00-about.md | reads | thing of a seed | n/a: the thing page itself; its rows are listed one by one |
| legal-comment.r.a-non-legal-assignee-may-read-and-reply | part-4-requests/legal-comment/00-about.md | changes | seed; added by the book change, unknown until the PM answers | t.04, t.05, t.06 |
| screen.requester-portal.comment-reply | screens/part-4-requests.md | changes | seed; says the Comments section | t.02, t.03 |
| screen.requester-portal.signed-in-as | screens/part-4-requests.md | changes | seed; added by the book change, the code must follow it | t.01 |
| legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned | part-4-requests/legal-comment/00-about.md | reads | added by reader: the mention is the one grant of sight today | t.04, t.05 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequesterPortal.tsx | n/a | n/a | yes | added by reader: the requester view, its banner, Comments and Messages |
| fe:clavia/intake/commentWays.ts | n/a | n/a | yes | added by reader: `mayReply`, who gets a reply box |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | added by reader: `mentionGate` runs for the note box only |
| be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json | 4 | 4 | yes | added by reader: List Comments (gated), what a non-legal reader is sent |
| be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_16.json | 16 | 16 | yes | added by reader: Change Comment, the reply gate |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The banner reads "Signed in as" and the request's submitter's name, or "the requester", whoever is signed in. | screen.requester-portal.signed-in-as | fe:clavia/intake/RequesterPortal.tsx "<span className=\"rqo-as\">Signed in as {submitter ?? 'the requester'}</span>" | not-in-book |
| t.02 | Doc comments are drawn in a section headed Comments, with its own empty state "No comments for you". | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | fe:clavia/intake/RequesterPortal.tsx "<h2 className=\"rqo-h\">Comments</h2>" · fe:clavia/intake/RequesterPortal.tsx "title=\"No comments for you\"" | no |
| t.03 | The message lines are a second section headed Messages, below Comments. | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | fe:clavia/intake/RequesterPortal.tsx "<h2 className=\"rqo-h\">Messages</h2>" | no |
| t.04 | The app draws a reply box for someone outside legal only on a thread that mentions them or that they wrote; the assignee field is not read. | legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned | fe:clavia/intake/commentWays.ts "return legal \|\| wroteIt(c, me) \|\| c.mentions.some((m) => isAuthor(me, m.user_id))" | yes |
| t.05 | List Comments (gated) sends a non-legal reader only threads whose mentions hold their id, so a thread assigned to them and naming nobody never reaches them. | legal-comment.r.a-non-legal-assignee-may-read-and-reply | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json "\"property\": \"properties_mentions_userId\"," | not-in-book |
| t.06 | Change Comment refuses a non-legal reply unless the thread names them or is theirs. | legal-comment.r.a-non-legal-assignee-may-read-and-reply | be:entities/WORKFLOW_DEFINITION/6add009cf14ba609d4f88640_16.json "if (!legal && !namesMe(c) && !isMine(c.author)) return [ok: false, error: 'you can reply only to a comment that mentions you']" | not-in-book |
| t.07 | The gated read lets in only legal, the submitter and the deal team, and only the request page's note box holds a tag to the deal team, so someone tagged in a doc comment while off the deal team is refused the whole request. | none | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json "allowed: signedIn && exists && (legal \|\| submitter \|\| dealTeam)" · fe:clavia/intake/RequestPage.tsx "const gate = mentionGate(named, r, { legal: legalView })" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no JSON id path; `mentions` and `assignee` on legal_comment are the ids that grant sight | 1 |
| used-by | grep for `mayReply` callers: RequesterPortal and CommentsPane | 1 |
| history | a reply writes the thread's `replies` and an activity line; this slice changes neither | 0 |
| timer | none: nothing here runs on a timer | 0 |
| shared-code | `CommentCard` is shared by the request page's pane and the requester view; read | 0 |
| copy | the Word download copies the threads a reader may read (legal-document.download), which also tests mentions only | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | json | legal_comment | platform user | `mentions[].userId`, `assignee` | sight is granted by the mention id only, so an assignee id grants nothing | legal-comment.r.a-non-legal-assignee-may-read-and-reply | be:entities/WORKFLOW_DEFINITION/6ae7293f2d67f044dba616d4_4.json "\"property\": \"properties_mentions_userId\"," |
| h.02 | used-by | requester view, request page pane | `mayReply` | commentWays.ts | a change to the reply gate reaches both screens | legal-comment.r.a-comment-is-legals-own-unless-you-are-mentioned | fe:clavia/intake/commentWays.ts "export function mayReply(c: Who, legal: boolean, me: string \| null \| undefined): boolean {" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.requester-portal.signed-in-as | nothing: no row said whose name the banner shows | the submitter's name for everyone | missing-in-book |
| d.02 | t.02, t.03 | legal-activity.r.the-messages-column-shows-a-non-legal-reader-their-tags | lines and doc comments together in one messages column | two sections, Comments then Messages | wrong-fact |
| d.03 | t.05, t.06 | legal-comment.r.a-non-legal-assignee-may-read-and-reply | nothing: no rule said what a Non-Legal assignee may see or do | the assignee gets nothing unless also mentioned | missing-in-book |
| d.04 | t.07 | none | nothing: no rule holds a doc-comment tag to the deal team | a mention off the deal team is refused the whole request | missing-in-book |

## 7. Already true?
Answer: no
- The banner and the two sections are not what the PM and the book want (t.01, t.02, t.03). The assignee part is not decided at all (t.05, t.06).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | May a Non-Legal person a thread is assigned to, and not named in, read that thread and reply to it? It grants sight of a comment, a privacy and permission door. | yes | t.05, t.06 |
| o.02 | A person legal tags in a doc comment while off the deal team cannot open the request. Should a doc-comment tag ask legal to add them to the deal team first, as a note's does? | yes | t.07 |
| o.03 | Legal previewing the requester view: whose name does the banner show? The PM's words say the signed-in person, so legal's own. | no | t.01 |
