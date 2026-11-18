---
slice: slice.lb-920-chat-boxes-grow
kind: today-check
checker: today-checker-lb-920
made_at: 2026-11-19T10:00:00Z
status: done
---

# Today check: every chat box grows to 168 pixels, and the Comments tab's document list stays on screen

Sample from `check.py --sample`: t.07, t.08, t.13 (3 of 13 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.07 | yes | yes | yes | app/src/clavia/intake/RequestPage.tsx line 3627 returns on a non-Enter, Shift+Enter or composing key before preventDefault, so those keep the textarea's own new line; otherwise askClavia (line 2535) trims, stops on empty words, and navigates to /intake/<key>/ask?q=<words> with state wayBack |
| t.08 | yes | yes | yes | clavia.css line 2660 gives textarea.mt-ask-in field-sizing: content and max-height 168px with overflow-y auto; .rqp-ask-bar .mt-ask-in (line 3082) overrides only min-height to 40px and line-height, not the cap; .rqp-ask-bar (line 3079) is min-height 40px with no fixed height; .mt-ask sets no height; the one scrollHeight in RequestPage.tsx (line 1647) measures another box, none in AskAboutRequest.tsx |
| t.13 | yes | yes | yes | app/src/clavia/chat/PopMenu.tsx lines 134 to 146 clear the old cap, then when the menu's offsetHeight is over shown = min(h, room) set maxHeight to shown and overflowY auto; .menu in clavia.css (line 1032) sets no max-height or overflow of its own to undo it |
