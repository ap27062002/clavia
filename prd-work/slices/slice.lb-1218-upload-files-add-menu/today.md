---
slice: slice.lb-1218-upload-files-add-menu
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory-2026-11-26/inventory.json
reader: today-reader-lb1218
made_at: 2026-11-29T18:20:00Z
status: draft
slice_kind: bug
---

# Today: the Add menu's first row, and the book's Add-menu rows

## 1. The ask
The confirmed gap row of this slice (Atlas LB-1218), and the ticket's own words: the Add menu's
first row reads "Add photos & files" where the PM's own 2026-11-28 list says "Upload files", and
the book's row for it names no action where the action chat-thread.attach-context now serves that
menu. The cloud rows and the Create section follow under Atlas LB-1434.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.composer.upload-file.lb-1218 | rule-differs | screen.composer.upload-file | The Add menu's first row reads 'Add photos & files' and is drawn as a live file picker; the PM's Add-menu list and this row's action say Upload files through the attach-context action (Atlas LB-1218) |

Seeds given to find_touched.py: screen.composer.upload-file, screen.composer.apps,
screen.composer.create-document, screen.composer.skills.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.composer.upload-file | screens/part-1-chat.md | changes | seed: the add menu's first row; the PM's list reads Upload files and the row now names chat-thread.attach-context | t.01, t.02 |
| screen.composer.apps | screens/part-1-chat.md | not touched | the row is already gone with the old composer (dec.2026-11-28.the-new-composer-replaces-the-old-one), so naming a live action on it would say a person can press a control that is not drawn; the cloud rows and the Create section follow under Atlas LB-1434 | n/a: the row keeps the book's own gone wording |
| screen.composer.create-document | screens/part-1-chat.md | not touched | the Create section follows under Atlas LB-1434 (the ticket's own words); its chip is not a file or source the attach page brings in | n/a: out of this ticket |
| screen.composer.skills | screens/part-1-chat.md | not touched | the row belongs to the Projects ask box, whose Add the attach page leaves to q.chat-thread-attach-context-projects-box; Atlas LB-1434 owns it | n/a: out of this ticket |
| chat-thread.attach-context | part-1-chat/chat-thread/attach-context.md | reads | added by reader: the action the Add menu runs and the row is pointed at | n/a: context only |

## 3. Code read
The code was read at origin/main 9f4621e8a, in this checkout's app/.

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | added by reader: the one composer; the + menu's agent branch (where an agent answers) and its other branch; the first row, the folder row, the Repository row, the SharePoint row |
| fe:clavia/projects/ProjectPage.tsx | n/a | n/a | yes | added by reader: a third mount of the same Composer, with no copilot |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | yes | listed for the legal_template table; holds no field the composer reads or writes |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | yes | Legal Intake, Create Request: no part of the composer |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | yes | Legal Intake, Update Draft: no part of the composer |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | yes | Legal Document, Add: no part of the composer |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | yes | Legal Intake, List Templates: no part of the composer |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | yes | Legal Intake, Show Request: no part of the composer |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | yes | Legal Document, Add (LB-561 test): no part of the composer |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | yes | Legal Intake, Slack Form Submit: no part of the composer |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | yes | Legal Intake, Slack Form Step: no part of the composer |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | yes | Legal Intake, Slack Form Views: no part of the composer |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Where an agent answers, the + menu's first row drew the words "Add photos & files" at origin/main 9f4621e8a (the quote in this row's source is that line as main had it), and it runs pickFiles, which opens the computer's own file picker: it brings files in as chips, it is no stub. | screen.composer.upload-file | fe:clavia/chat/Composer.tsx "onClick: pickFiles," · fe:clavia/chat/Composer.tsx "Upload files', null" | no |
| t.02 | The other branch of the same menu (no agent answers — the Projects ask box) draws its own first row, "Upload file", which shows the toast File upload comes with the Vault, in a later phase. and takes no file. | screen.composer.upload-file | fe:clavia/chat/Composer.tsx "row('upload', 'Upload file', null" · fe:clavia/chat/Composer.tsx "toast('File upload comes with the Vault, in a later phase.')" | no |
| t.03 | The code holds no Apps row and no Apps cascade in either branch of the + menu; grepped Composer.tsx for 'Apps': one hit, the comment that the Apps menu came out with the new bar. | screen.composer.apps | fe:clavia/chat/Composer.tsx "Apps menu came out with the new bar" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json lists no json paths; the composer keeps its chips in useState and its files in the uppy store, and neither is a stored field | 0 |
| used-by | grepped app/src for an edge or used-by list naming the composer; it writes none | 0 |
| history | chat-thread.history.none holds; Composer.tsx writes no history row and calls no automation | 0 |
| timer | read every setTimeout in Composer.tsx; the one near the menu closes a cascade 260 ms after the pointer leaves and stores nothing | 0 |
| shared-code | grepped app/src for imports of clavia/chat/Composer: five mounts share the one component, so the first row's words reach all of them | 1 |
| copy | nothing copies a box or its menu; no second copy of the + menu exists outside Composer.tsx | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | screen.composer.upload-file (the chat's box) | the Projects ask box, Build with AI and Submit with AI | n/a: one shared component, app/src/clavia/chat/Composer.tsx | the first row's words are drawn in every box the composer is mounted in, and the attach page's k.which-boxes has not settled whether the Projects box is one of them | chat-thread.attach-context | fe:clavia/projects/ProjectPage.tsx "ariaLabel=\"Ask about this project\"" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | screen.composer.upload-file | Upload file; first item of the add menu; a stub that shows the Vault sentence and takes no file | the agent's first row reads Add photos & files and is a live file picker | wrong-fact |
| d.02 | t.02 | screen.composer.upload-file | the first item of the add menu is that stub | the stub is the other branch's row, where no agent answers; the PM's list gives the menu's first row as Upload files | wrong-fact |

## 7. Already true?
Answer: no
- t.01 and t.02: the agent's first row is neither the book's words nor the PM's list.
- screen.composer.upload-file names no action while chat-thread.attach-context is the action the menu runs.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Which boxes draw the Add menu, and therefore where this row is reached: New Chat, a conversation and Build with AI by dec.2026-11-29.the-decided-bar-reaches-every-box, with the Projects ask box on q.chat-thread-attach-context-projects-box and a requester's box on q.chat-composer-who-may-use-the-bar-controls | no | t.01 |
