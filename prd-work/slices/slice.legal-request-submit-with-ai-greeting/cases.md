---
id: cases.legal-request-submit-with-ai-greeting
kind: cases
slice: slice.legal-request-submit-with-ai-greeting
change: chg.2026-11-06.submit-with-ai-greeting-goes
status: draft
---

# Cases: slice.legal-request-submit-with-ai-greeting

## 1. What changes
The PM's LB-485 answer removes the greeting LB-475 kept in the thread: Clavia's written greeting goes with the suggestions and their box once the first message or suggestion is sent, and does not come back.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| none | n/a | n/a | the change is to what `/assistant` draws, a screen the book defines no action on (feat.chat-ask.scope.copilot). The one row is the screen row screen.intake-list.new-with-ai, which opens it. No automation, object or field is read or written differently | yes: screen.intake-list.new-with-ai |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| screen.intake-list.new-with-ai~legal-request.l.draft-case | ripple | legal-request.l.draft-case | n/a | n/a | the greeting was never stored and was never part of the agent's thread; the draft and its chat id are made by Update Draft as before | none | two-way | fe:clavia/assistant/AssistantScreen.tsx "{!started && <Opening onStart={begin} />}" |

## 4. People part way through
| id | state | answer | what happens to the person | source |
|---|---|---|---|---|
| screen.intake-list.new-with-ai~chat-open-now | a Submit with AI chat already open when the new build loads | keep | their thread stays as it is; after a reload it shows without the greeting above the first message. Nothing they wrote changes | dec.2026-11-06.submit-with-ai-greeting-goes-after-the-first-message |
| screen.intake-list.new-with-ai~chat-reopened-from-history | a chat started before this change, reopened from History | keep | it opens on its own thread from the first message, with no greeting above it, as the PM chose for every chat after the first message | dec.2026-11-06.submit-with-ai-greeting-goes-after-the-first-message |

## 5. Other cases
| id | case | answer |
|---|---|---|
| screen.intake-list.new-with-ai.k.first-send-is-a-suggestion | a suggestion is picked instead of typing | the same as a typed message: the opening, greeting included, goes once the message shows in the thread (#389's rule, unchanged) |
| screen.intake-list.new-with-ai.k.send-not-taken | the copilot does not take the first message within 8 s | the opening stays, greeting included, and the words go back to the box with "Clavia is still starting. Try again in a moment." (#389, unchanged) |
| screen.intake-list.new-with-ai.k.reply-fails | the first reply fails | the opening does not come back; the thread shows the person's message and the failure, with no greeting |
| screen.intake-list.new-with-ai.k.empty | nothing sent yet | the opening shows the greeting and the three suggestions, as before |
| screen.intake-list.new-with-ai.k.history | history row | n/a: nothing is written; the greeting is drawn, not stored |
