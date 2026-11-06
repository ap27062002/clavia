---
id: hard-parts.slice.legal-request-submit-with-ai-greeting
kind: hard-parts
slice: slice.legal-request-submit-with-ai-greeting
change: chg.2026-11-06.submit-with-ai-greeting-goes
status: done
---

# Hard parts: slice.legal-request-submit-with-ai-greeting

## 1. Finders
| finder | source read | rows |
|---|---|---|
| book | screens/part-4-requests.md, legal-intake-update-draft.md section 7 and 8, the removed chat-thread.request-thread page, findings.md | 3 |
| code | app/src/clavia/assistant/AssistantScreen.tsx, RequestGreeting.tsx, clavia.css, chat/chatStart.ts on origin/main | 3 |
| findings | prd-work/findings.md (f.submit-with-ai-screen-has-no-page) | 1 |

## 2. Hard parts
| id | found by | what | becomes | status |
|---|---|---|---|---|
| hp.no-book-row-for-the-greeting | book.1, findings.1 | LB-475 kept the greeting with no book row, so the rule has nowhere to live but the screen row that opens `/assistant` | screen.intake-list.new-with-ai; f.2026-11-06-the-kept-greeting-had-no-book-row | kept |
| hp.keep-389-opening | code.1 | the opening's own rule from #389 (goes once the message shows, never comes back, back to the box if not taken) must not change | proof: the opening goes on the first send and does not come back; a send not taken in 8 s leaves the opening | kept |
| hp.reopened-from-history | code.2 | RequestGreeting also drew the greeting on a chat reopened from History; removing it changes that screen too | screen.intake-list.new-with-ai~chat-reopened-from-history | kept |
| hp.dead-css | code.3 | the `.lb-greeting*` rules are used only by RequestGreeting | dropped: removed with the component, nothing else reads the classes (grep) | dropped |

## 3. Prompts
| prompt | answer |
|---|---|
| stored data | does not apply: the greeting is drawn by the app and never stored |
| people part way | cases.md section 4 |
| permissions | does not apply: the same people open Submit with AI |
| scale | does not apply: one component fewer on one screen |
