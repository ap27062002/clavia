---
slice: slice.chat-thread-comments-delete-icon
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb589
made_at: 2026-11-11T10:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: a chat comment's own delete is the word Delete, not the comments' trash icon

The code was read on origin/main 3424187f, before PR #476 (LB-270, Intake QA). On main,
`app/src/clavia/chat/ChatComments.tsx` drew, for each of the signed-in person's own comments,
`<button className="cc-del" type="button" onClick={() => remove(c.id)}>Delete</button>`: the word, in
11.5px grey text (`.cc-del` in clavia.css). The claims below quote the PR's code, which keeps the same
button and the same author check and draws the trash icon instead.

## 1. The ask
> Chat Comments pane: the "Delete" word should be the trash icon playbook comments use

(Atlas LB-589, a child of LB-270 "Intake QA | Identified Issues". The playbook comments pane, and the
request page's comments pane it shares code with, draw a comment's delete as a trash can.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.thread-screen.comment.delete-icon | rule-differs | screen.thread-screen.comment | each of the person's own comments in the chat's Comments panel carried the word Delete as grey text, not the trash icon the other comment panes use |

Seeds given to find_touched.py: screen.thread-screen.comment (the gap row's book id).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.thread-screen.comment | screens/part-1-chat.md | changes | seed and gap row; its text is kept and the panel's look must follow the other comment panes | t.01, t.02 |
| feat.playbooks-build.scope.comments | part-2-playbooks/feature-playbooks-build.md | reads | added by reader: the playbook comments, whose trash icon the chat's panel now wears | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/ChatComments.tsx | n/a | n/a | yes | added by reader: the chat's Comments panel, its list and each comment's delete |
| fe:clavia/intake/CommentsPane.tsx | n/a | n/a | yes | added by reader: the request and playbook comments pane; owns `TRASH_ICON`, now exported |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: `.cc-del`, the delete's look |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A comment's delete is drawn only on the signed-in person's own comments, before and after this PR. | screen.thread-screen.comment | fe:clavia/chat/ChatComments.tsx "c.ownerUserId && c.ownerUserId === selfId" | yes |
| t.02 | Before this PR the delete was the word Delete in grey text; now it is a 24px icon button holding the trash can, named "Delete comment" for a screen reader and titled Delete. The book row is silent on how the panel's delete is drawn. | screen.thread-screen.comment | fe:clavia/chat/ChatComments.tsx "import { TRASH_ICON } from '@/clavia/intake/CommentsPane'" | yes |
| t.03 | The trash can is the same one the comments pane uses for Delete thread and Delete reply. | feat.playbooks-build.scope.comments | fe:clavia/intake/CommentsPane.tsx "delete: { key: 'delete', name: 'Delete thread', icon: TRASH_ICON, danger: true }," | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the button reads `c.id` and calls the panel's own remove; nothing stored changes shape | 0 |
| used-by | grep for `cc-del` in app/src: only ChatComments.tsx and its rule in clavia.css | 0 |
| history | the look writes nothing; the remove it calls is unchanged | 0 |
| timer | none | 0 |
| shared-code | `TRASH_ICON` moved from a local constant to an export of CommentsPane.tsx, used by both panes | 1 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the chat's Comments panel | the comments pane's trash icon | CommentsPane.tsx | a change to the icon now changes both panes, which is the point | feat.playbooks-build.scope.comments | fe:clavia/intake/CommentsPane.tsx "export const TRASH_ICON = (" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

None: the book row names the panel and says nothing of how a comment's delete is drawn (t.02).

## 7. Already true?
Answer: no
- On main the delete was the word, not the icon (t.02).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The chat comment's delete asks nothing first, where the playbook comments ask. Whether it should ask is for the PM; this PR leaves it as it was. | yes | t.01 |
