---
slice: slice.lb-1764-send-tools-to-backend
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1764-send-tools-to-backend
made_at: 2026-12-02T08:55:00Z
status: draft
slice_kind: bug
---

# Today: the Web search and Deep research ticks never reach the agent

The code was read on origin/main (27972ac06).

## 1. The ask
> Chat input: send Web search and Deep research to the backend. The labels stay in front of the
> message as today, and the tick also turns the tool on for that message. Once ticked, the tool
> stays on after a send until the person unticks it.

(Atlas LB-1764, decided by Harshal Kotti on 2026-12-02; LB-1761 is the same bug.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.ask.r.pills-are-flattened-into-the-text.lb-1764 | rule-differs | chat-thread.ask.r.pills-are-flattened-into-the-text | the ticked Web search and Deep research never leave the browser: the send carries no tools, so nothing searches the web and no research runs |
| rule-differs:screen.composer.web-search.lb-1764 | rule-differs | screen.composer.web-search | the same: the tick joins the words and switches nothing on (screen.composer.deep-research is the other name of the same one defect) |
| rule-differs:chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag.lb-1764 | rule-differs | chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag | the same: Web search is a + menu tool and does not run |

Seeds given to find_touched.py: chat-thread.ask.r.pills-are-flattened-into-the-text, screen.composer.web-search, screen.composer.deep-research, chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | the thing both seed rules belong to | t.01 |
| chat-thread.ask | part-1-chat/chat-thread/ask.md | reads | the action of the first seed rule | t.01 |
| chat-thread.ask.r.pills-are-flattened-into-the-text | part-1-chat/chat-thread/ask.md | changes | it now says a tick also turns the tool on and stays on | t.01, t.02 |
| chat-thread.ask.x.pills-are-flattened-into-the-text | part-1-chat/chat-thread/ask.md | changes | its then lines now say the request carries the tool and the tick stays on | t.01, t.02 |
| chat-thread.tag-in-an-ask | part-1-chat/chat-thread/tag-in-an-ask.md | reads | the action of the last seed rule | t.04 |
| chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag | part-1-chat/chat-thread/tag-in-an-ask.md | changes | Web search stays a tool, and now runs | t.04 |
| chat-thread.tag-in-an-ask.x.add-context-picks-two-playbooks | part-1-chat/chat-thread/tag-in-an-ask.md | reads | its then lines follow the rule | n/a: no Web in it, unchanged |
| chat-turn.f.text | part-1-chat/chat-turn/00-about.md | reads | the field the rule declares in uses | n/a: the words of a turn are unchanged |
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | reads | the floor decision the two rules named before | n/a: unchanged |
| q.chat-composer-web-in-add-context | part-1-chat/feature-chat-composer.md | reads | it answered that Web is not a kind to tag; the rule keeps it | n/a: answered, unchanged |
| screen.composer.deep-research | screens/part-1-chat.md | changes | it now says the tick turns deep research on | t.03 |
| screen.composer.web-search | screens/part-1-chat.md | changes | it now says the tick turns web search on | t.03 |
| feat.chat-ask.scope.pills-are-only-words | part-1-chat/feature-chat-ask.md | changes | added by reader: it said a pill is thrown away and nothing downstream knows | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/composerAttachments.ts | n/a | n/a | yes | defaultToolsOf, the tools a message carries; toolsOffered, the + menu's rows |
| fe:data/modelPick.ts | n/a | n/a | yes | caseSendParams, the one merged createCaseParams |
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | the + menu's tool rows, the chip row, and what a send carries |
| fe:clavia/chat/CopilotDock.tsx | n/a | n/a | yes | the sendMessage call and its createCaseParams |
| fe:data/composerAttachments.test.ts | n/a | n/a | yes | the existing defaultToolsOf test |
| fe:clavia/chat/CopilotDock.send.dom.test.ts | n/a | n/a | yes | the send's own test, where the tools are proved |
| fe:clavia/chat/input/chipsFrom.ts | n/a | n/a | yes | the tool chip's label and key |
| fe:clavia/chat/input/ContextChips.tsx | n/a | n/a | yes | the chip row above the box |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | no | skipped: names table legal_template, reached through the action's thing; no send touches it |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json | 55 | 55 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | no | skipped: names table legal_template; not on this path |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | no | skipped: names table legal_template; not on this path |
| fe:clavia/intake/requestFormTemplates.ts | n/a | n/a | no | skipped: names table legal_template; not on this path |
| fe:clavia/templates/chat/serverCards.ts | n/a | n/a | no | skipped: names table legal_template; not on this path |
| fe:data/automationTypes.ts | n/a | n/a | no | skipped: names table legal_template; not on this path |
| fe:data/bindings.ts | n/a | n/a | no | skipped: names table legal_template; not on this path |
| fe:data/intakeActions.ts | n/a | n/a | no | skipped: names table legal_template; not on this path |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The box already builds the ticked tools as `defaultTools` on the send's extra, and absent while none is on. | chat-thread.ask.r.pills-are-flattened-into-the-text | fe:clavia/chat/Composer.tsx "...(defaultToolsOf(tools) ? { defaultTools: defaultToolsOf(tools)! } : {})" | no |
| t.02 | The dock's send drops that key: its createCaseParams holds the model pick and a Create mode only. | chat-thread.ask.r.pills-are-flattened-into-the-text | fe:clavia/chat/CopilotDock.tsx "const caseParams = caseSendParams(" | no |
| t.03 | The + menu draws the two tool rows as checkable rows and ticks them into the box's tools set. | screen.composer.web-search | fe:clavia/chat/Composer.tsx "role: 'menuitemcheckbox'," | no |
| t.04 | Web search is not a kind to tag: it is only a + menu row. | chat-thread.tag-in-an-ask.r.web-is-not-a-kind-to-tag | fe:clavia/chat/Composer.tsx "const SRC_LABEL = { web: 'Web search', deep: 'Deep research' } as const" | yes |
| t.05 | The send clears the files and the pills but never the tools set, so a tick stays on. | chat-thread.ask.r.pills-are-flattened-into-the-text | fe:clavia/chat/Composer.tsx "// the files went with it; the tools stay on, as there" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep of app/src for defaultTools and createCaseParams: no JSON store holds the send's parameters | 0 |
| used-by | grep -rn "caseSendParams" app/src: CopilotDock.tsx and modelPick.test.ts only | 0 |
| history | no history row records a message's tools | 0 |
| timer | nothing here is timed | 0 |
| shared-code | composerAttachments.ts and modelPick.ts are shared: composerAttachments.ts by every box, modelPick.ts by CopilotDock.tsx and its test | 0 |
| copy | the prototype (proto:chat-input-v1) keeps its own two tool rows; it is a screens source and is not changed | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | chat-thread.ask.r.pills-are-flattened-into-the-text | a tick puts its label in the line and does nothing else, and both ticks are cleared with the pills | the box builds the tools but the send drops them, and the tick is never cleared | wrong-fact |
| d.02 | t.03 | screen.composer.web-search | the row puts a chip on the row and nothing searches the web | the row ticks the tool into the box, which no send carries | wrong-fact |
| d.03 | t.03 | screen.composer.deep-research | the same chip behaviour as Web search | the same: the tool is ticked and no send carries it | wrong-fact |
| d.04 | t.05 | chat-thread.ask.r.pills-are-flattened-into-the-text | both ticks are cleared with the pills once the message has gone | the tools set is never cleared, so a tick stays on | wrong-fact |

## 7. Already true?
Answer: no
- t.01 to t.03: the tick is built and never sent, so the code must follow the rule.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Is a chat sent with Deep research on marked as a deep-research chat after it has gone? | no | t.02 |
| o.02 | Which screen draws the research steps while the research runs? | no | t.02 |
