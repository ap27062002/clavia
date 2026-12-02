---
slice: slice.lb-1192-saving-an-unchanged-name-writes-nothing
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-1192-reader
made_at: 2026-11-30T14:20:00Z
status: draft
slice_kind: bug
---

# Today: saving a chat's own unchanged name

The code was read on origin/main (010d8f8d2).

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.rename.r.sets-the-name.lb-1192 | rule-differs | chat-thread.rename.r.sets-the-name | the rule did not say what saving the conversation's own name does, and the prose beside it said that very name was written again; the dialog returns before onSave when the typed name equals the name its field opened with, so nothing is written and no message shows (Atlas LB-1192) |

(Atlas LB-1192, "Saving a chat's same name writes nothing and says nothing", status In Dev. Engineering
decided it on 2026-11-30, Harshal Kotti: a save of the name the conversation already has closes the
dialog, writes nothing and shows no message, which is what the code already does, so only the book
changes.)

Seeds given to find_touched.py: chat-thread.rename.r.sets-the-name.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread.rename.r.sets-the-name | part-1-chat/chat-thread/rename.md | changes | seed; the rule now says what a save of the conversation's own name does, and names dec.2026-11-30.saving-an-unchanged-name-writes-nothing | t.01, t.02 |
| chat-thread.rename.x.sets-the-name | part-1-chat/chat-thread/rename.md | changes | the rule's example; its second press now saves the name the conversation already has, so the example carries the new line too | t.01, t.02 |
| chat-thread.rename | part-1-chat/chat-thread/rename.md | reads | the action the rule belongs to | t.01 |
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | the thing whose title the rule writes | n/a: the thing page is not changed |
| chat-thread.f.title | part-1-chat/chat-thread/00-about.md | not touched | the stored name; the save that changes nothing writes it nowhere | n/a: the field is not changed |
| dec.2026-11-30.saving-an-unchanged-name-writes-nothing | decisions/dec.2026-11-30.saving-an-unchanged-name-writes-nothing.md | reads | the decision the rule now names | n/a: the decision is written by this slice, not changed by the code |
| proof.chat-rename-an-unchanged-name-writes-nothing-and-says-nothing | proofs.md | reads | the proof row this rule gains | n/a: the proof row is written by this slice |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/RenameChatDialog.tsx | n/a | n/a | yes | added by reader: the one Rename Chat dialog; its save trims the typed name, returns before its write when that name equals the name the field opened with, and otherwise awaits onSave |
| fe:clavia/chat/ThreadScreen.tsx | n/a | n/a | yes | added by reader: a conversation's header, which opens the dialog and is the caller whose onSave renames the chat store's thread |
| fe:clavia/chat/chatStore.ts | n/a | n/a | yes | added by reader: the one writer of a chat-store conversation's title |
| fe:clavia/chat/caseControls.tsx | n/a | n/a | yes | added by reader: the caller that renames an agent's conversation on the platform and is where the success message Chat renamed. comes from |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: names table legal_template; it holds no chat-rename code |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: names table legal_template; it holds no chat-rename code |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: names table legal_template; it holds no chat-rename code |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json | 49 | 49 | no | skipped: names table legal_template; it holds no chat-rename code |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: names table legal_template; it holds no chat-rename code |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: names table legal_template; it holds no chat-rename code |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: names table legal_template; it holds no chat-rename code |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: names table legal_template; it holds no chat-rename code |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: names table legal_template; it holds no chat-rename code |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: names table legal_template; it holds no chat-rename code |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_template; it holds no chat-rename code |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_template; it holds no chat-rename code |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_template; it holds no chat-rename code |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The dialog compares the typed name with the name its field opened with and returns before its one write when the two are the same, so the dialog closes and nothing is written. | chat-thread.rename.r.sets-the-name | fe:clavia/chat/RenameChatDialog.tsx "if (next === name.trim()) return onClose()" | yes |
| t.02 | onSave is the dialog's only write and is reached only for a name that differs from the one the field opened with; the dialog raises no message of its own, so this path shows nothing. | chat-thread.rename.r.sets-the-name | fe:clavia/chat/RenameChatDialog.tsx "await onSave(next)" · fe:clavia/chat/RenameChatDialog.tsx "the same name is no change: nothing is written" | yes |
| t.03 | A save that does reach a caller writes the name: a conversation of the chat store maps its title, and an agent's conversation renames its case on the platform, where the success line Chat renamed. is the caller's and not the dialog's. | chat-thread.rename.r.update-waits-for-the-save | fe:clavia/chat/chatStore.ts "(t.id === threadId ? { ...t, title } : t)" · fe:clavia/chat/caseControls.tsx "act(() => actions.rename(caseId, name), 'Chat renamed.'" | yes |

## 5. Hidden links

### Searched
| kind | how i searched | found |
|---|---|---|
| json | touched.json lists no json_id_paths for this seed; the rule writes one text field on the conversation row | 0 |
| used-by | grep app/src for RenameChatDialog: the two callers, ThreadScreen.tsx (a conversation's header) and chatRowActions.tsx (a listed row's menu), both reach this rule's dialog | 0 |
| history | grep app/src for a history row on a rename: the chat store writes none, and an agent conversation's rename writes properties.subject only | 0 |
| timer | grep RenameChatDialog.tsx for setTimeout or an interval: none; the save runs on the press or on Enter | 0 |
| shared-code | RenameChatDialog.tsx is used by two screens (a chat's header, and the rail's or History page's row menu), so this one change reaches both; neither caller writes on the unchanged-name path | 0 |
| copy | grep app/src for a copy of a conversation: a chat is never copied, and nothing carries its title to a new holder | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None: the rule writes one piece of text on the conversation and keeps no id anywhere.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

None: the code does what the rule says now that the rule names this case, so nothing disagrees. What was wrong was that the rule never said it and the prose beside it said the opposite — a book gap, carried by chg.2026-11-30.lb-1192-saving-an-unchanged-name-writes-nothing.

## 7. Already true?
Answer: yes
- The dialog already closes, writes nothing and shows no message when the typed name is the name the
  conversation has (t.01, t.02), and a save that changes the name still writes it through the one caller
  (t.03). The book was silent on the unchanged case and its prose said the name was written again, so
  this slice holds the book fix alone; nothing is built.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
