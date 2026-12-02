---
slice: slice.lb-1752-bar-left-group-spacing
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-1752-bar-left-group-spacing
made_at: 2026-12-01T15:20:00Z
status: draft
slice_kind: bug
skill_version: git:37cdd11a5 files:882d9a07
---

# Today: the gaps between the chat input's left controls

The code was read on origin/main (c4c32bdb6b) and measured in a browser against the prototype the
ticket names, `prototype/chat-input-v1/chat-input.html`, both by computed style.

## 1. The ask
> Chat input: gaps between the left controls (+, @, Improve Prompt, Save prompt) must match the prototype.

(Atlas LB-1752, Bug, UI, parent LB-1681. Related LB-1746 / LB-1750 put the Create tag right after +
in the same row; this slice changes no order, only the gap.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves.lb-1752 | rule-differs | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | In New Chat's first-turn box the Save as prompt button is tucked 4px into Improve Prompt (.askbar .ask-savep carries margin-left:-4px), so the gap between Improve Prompt and Save as prompt reads -4px where the prototype's own bar has 0px between every left control |
| rule-differs:screen.composer.lb-1752 | rule-differs | screen.composer | the same tuck: the two left controls' hit areas overlap by 4px, where the prototype's .b.ic controls stand 28px wide with 0px between them |

Seeds given to find_touched.py: chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves,
screen.composer.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| chat-thread | part-1-chat/chat-thread/00-about.md | reads | thing of the seed rule; nothing stored on it changes | n/a: a gap on the screen changes no stored thing |
| chat-thread.attach-context | part-1-chat/chat-thread/attach-context.md | reads | action of the seed rule; the bar it draws | n/a: the bar's order is kept |
| chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | part-1-chat/chat-thread/attach-context.md | reads | seed and gap row: it fixes the bar's order, no gap, so the prototype decides the spacing | t.01, t.02, t.03 |
| chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts | part-1-chat/chat-thread/attach-context.md | reads | the docked line the ticket also names | t.04 |
| screen.composer | screens/part-1-chat.md | reads | seed and gap row: the ask box whose bar this is | t.01, t.03 |
| dec.2026-12-01.dictate-comes-back-and-works | decisions/dec.2026-12-01.dictate-comes-back-and-works.md | reads | decision the seed rule names; nothing here changes it | n/a |
| q.chat-composer-bar-labels | part-1-chat/feature-chat-composer.md | reads | question the seed rule names; already answered by the PM's labels ruling | n/a |
| q.chat-composer-dictate-and-model-picker | part-1-chat/feature-chat-composer.md | reads | question the seed rule names; answered | n/a |
| q.chat-composer-dictate-comes-back | part-1-chat/feature-chat-composer.md | reads | question the seed rule names; answered | n/a |
| q.chat-composer-docked-box-holds-only-the-words-and-send | part-1-chat/feature-chat-composer.md | reads | question the seed rule names; answered | n/a |
| q.chat-composer-model-picker-comes-back | part-1-chat/feature-chat-composer.md | reads | question the seed rule names; answered | n/a |
| q.chat-composer-replaces-the-model-picker-and-apps | part-1-chat/feature-chat-composer.md | reads | question the seed rule names; answered | n/a |
| q.chat-composer-save-as-prompt-button | part-1-chat/feature-chat-composer.md | reads | question the seed rule names; answered | n/a |

## 3. Code read
The fe code was read on origin/main c4c32bdb6b, and measured live in the dev server and in the
prototype file, both by computed style.

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/chat/prompts/prompts.css | n/a | n/a | yes | added by reader: `.askbar .ask-savep` carries the -4px tuck the ticket reports; it is the only place the Save as prompt control's own spacing is set |
| fe:clavia/chat/chat-input.css | n/a | n/a | yes | added by reader: New Chat's bar (`.lb-copilot-dock .ask.ci .askbar`, gap 0, padding 0 2px, margin 6px -4px 0 0), its 28px round iconbtn and the docked row's own numbers |
| fe:clavia/chat/Composer.tsx | n/a | n/a | yes | added by reader: draws the bar in one row: +, Add context, Improve Prompt, the Create tag, Save as prompt, the spacer, Dictate, Send |
| fe:clavia/chat/prompts/SaveAsPrompt.tsx | n/a | n/a | yes | added by reader: the Save as prompt control itself, an `.iconbtn .ask-savep` |
| fe:clavia/clavia.css | n/a | n/a | yes | added by reader: the base `.askbar` (gap 4px, padding 8px 14px 14px 17px) and `.askbar .iconbtn` 32px, both overridden for New Chat |
| fe:clavia/chat/composer-plus.css | n/a | n/a | yes | added by reader: `.askbar .ask-tag, .askbar .ask-improve { width: 32px; height: 32px }`, overridden for New Chat |
| fe:clavia/chat/dictation.css | n/a | n/a | yes | added by reader: `.dict-anchor` and the mic's 4px, which matches the prototype's mic |
| fe:data/automationTypes.ts | n/a | n/a | yes | names legal_template.properties_key; no part of the chat box |
| fe:data/bindings.ts | n/a | n/a | yes | maps legalTemplate to the legal_template table; no part of the chat box |
| fe:data/intakeActions.ts | n/a | n/a | yes | intake template keys; no part of the chat box |
| fe:clavia/intake/requestFormTemplates.ts | n/a | n/a | yes | names the legal_template table; no part of the chat box |
| fe:clavia/templates/chat/serverCards.ts | n/a | n/a | yes | names the legal_template table; no part of the chat box |
| be:entities/ENTITY_TYPE/legal_template_12.json | 12 | 12 | yes | listed for the legal_template table (a link to chat-thread); holds no field the bar reads or writes |
| be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json | 64 | 64 | yes | Legal Intake, Create Request: names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6adcfd7f230de622dde3affc_60.json | 60 | 60 | yes | Legal Intake, Update Draft: names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_55.json | 55 | 55 | yes | Legal Document, Add: names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6add09274c0e205463f33859_18.json | 18 | 18 | yes | Legal Intake, List Templates: names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6ae4fdc7b8d22b2196987ba9_29.json | 29 | 29 | yes | Legal Intake, Show Request: names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6af4cc5ab9a14c13dd505758_3.json | 3 | 3 | yes | Legal Document, Add (LB-561 test): names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6b041a7c9d836a3dd1c9253e_36.json | 36 | 36 | yes | Legal Intake, Slack Form Submit: names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6b04817441f6a14c91d040e4_0.json | 0 | 0 | yes | Legal Intake, Slack Form Step: names legal_template; no part of the chat box |
| be:entities/WORKFLOW_DEFINITION/6b05641b3765934f18495f5c_23.json | 23 | 23 | yes | Legal Intake, Slack Form Views: names legal_template; no part of the chat box |

## 4. What the code does now
Measured side by side, computed style, at 1440x900: the prototype file opened from disk, the app on
its dev server (`/` for the first-turn box, a New Chat conversation for the docked one).

| control | prototype | app | same? |
|---|---|---|---|
| `.bar` / `.askbar` of the first-turn box | display flex, gap normal (0), height 32, padding 0 2px, margin 6px -4px 0 0 | display flex, gap 0px, height 32, padding 0 2px, margin 6px -4px 0 0 | yes |
| + (Add files) | 28x28, radius 999px, svg 16, left 2 | 28x28, radius 999px, svg 16, left 2 | yes |
| @ (Add context) | 28x28, radius 999px, svg 16, left 30 | 28x28, radius 999px, svg 16, left 30 | yes |
| Improve Prompt | 28x28, radius 999px, svg 16, left 58 | 28x28, radius 999px, svg 16, left 58 | yes |
| Save as prompt | 28x28, radius 999px, svg 16, left 86, margin 0, gap 0 from Improve Prompt | 28x28, radius 999px, svg 16, left 82, margin 0 0 0 -4px, gap -4px | **no** |
| box left edge to the first control | box padding-left 8px + .5px border, bar padding-left 2px | the same 9px | yes |
| docked line (`.chdock .cmpu` / `.ask-under.is-docked`) | gap 2px, padding 0 7px 0 8px, height 30, margin-top 6px; + and Improve Prompt 28x28, Prompts 87 wide | gap 2px, padding 0 7px 0 8px, height 30, margin-top 6px; + and Improve Prompt 28x28, Prompts 89 wide | yes but for the Prompts control's own text width (2px, its words' font metric, no spacing rule) |
| docked bar (`.chdock .ask .bar` / `.ask.ci.ci-dock .askbar`) | padding 0 2px, margin 6px -4px 0 0, spacer, mic 32x32 with 4px, Send 32x32 with 6px | the same | yes |

| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | New Chat's first-turn bar puts its left controls at 2, 30, 58 and 86 with 28px round buttons, the prototype's own numbers. | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | fe:clavia/chat/chat-input.css "gap: 0;\n  height: 32px;\n  margin: 6px -4px 0 0;\n  padding: 0 2px;" | yes |
| t.02 | Save as prompt is tucked 4px into Improve Prompt by its own margin, so the gap between them is -4px and their hit areas overlap, where the prototype has 0px. | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | fe:clavia/chat/prompts/prompts.css "margin: 0 0 0 -4px;" | no |
| t.03 | The box's left edge to the first control is 9px in the app (box padding-left 8px plus its .5px border, bar padding-left 2px), the prototype's own. | screen.composer | fe:clavia/chat/chat-input.css "padding: 16px 8px 6px;" | yes |
| t.04 | The docked line's controls stand 2px apart with 8px from the box's left edge, the prototype's own. | chat-thread.attach-context.x.the-bar-docks-once-a-conversation-starts | fe:clavia/chat/chat-input.css ".lb-copilot-dock .ask-under.is-docked .iconbtn {" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing is stored: a gap and a size are CSS only (grep of app/src for the control's id) | 0 |
| used-by | grep for `ask-savep` in app/src: prompts.css (the rule) and SaveAsPrompt.tsx only | 0 |
| history | a gap writes no history row | 0 |
| timer | no timer reads a spacing rule | 0 |
| shared-code | `.askbar .ask-savep` is not scoped to New Chat, but SaveAsPrompt draws nothing when `docked` or not allowed, so the control exists only in New Chat's first-turn bar (SaveAsPrompt.tsx "if ((docked || !allowed) && editing === null) return null") | 0 |
| copy | grep of app/src for the tuck; the prototype's own #svp keeps its own copy and is not changed | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.02 | chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves | the first-turn bar draws Add files, Add context, Improve Prompt, Save as prompt, with no gap given, so the prototype's own bar (0px between every left control, 28px each) decides the spacing | Save as prompt is tucked 4px into Improve Prompt | wrong-fact |

## 7. Already true?
Answer: part
- t.01, t.03 and t.04 already hold: the bar's gap, its buttons' size and hit area, the box's left
  inset and the docked line all measure the prototype's own numbers.
- t.02 does not: Save as prompt carries `margin: 0 0 0 -4px`. Code error: the book is right (the
  order is fixed and the prototype decides the spacing), so the fix is the code, one margin.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Whether the Create tag's own 6px left margin (LB-1746 / LB-1750) is kept as it is. | no | t.01 |
