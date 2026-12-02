---
finder: code
slice: slice.lb-1752-bar-left-group-spacing
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The Save as prompt button's own margin is the only spacing that must change, and it is one rule shared by a shown and a hidden control. | The same rule carries the hidden state (opacity 0, max-width 0, min-width 0, overflow hidden) that the control shows before 20 characters; the margin must read 0 in both states so the button stands at the prototype's 86px once shown and pulls nothing while hidden. | fe:clavia/chat/prompts/prompts.css "margin: 0 0 0 -4px;" | closed: one margin, both states |
| code.2 | When a Create mode is set (LB-1746 / LB-1750), another rule overrides that margin, so the Create tag's own spacing must be kept. | `.askbar .ci-mode + .ask-savep { margin-left: 2px; }` already gives the button its own 2px after the Create tag; removing the base tuck must not remove that rule, or the control follows the tag's words with no space. | fe:clavia/chat/chat-input.css ".askbar .ci-mode + .ask-savep { margin-left: 2px; }" | closed: the mode rule is left as it is |
| code.3 | The right-hand group must not move with the left one: the mic and Send are held by auto margins on their own elements, not by the tuck. | The space between the left group and the right group is `.dict-anchor { margin-left: auto }` and `.srcchips { margin-right: auto }`, and Send's own 6px; none of them reads the Save as prompt margin, so the tuck's removal cannot shift Send. | fe:clavia/chat/dictation.css ".dict-anchor { position: relative; display: inline-flex; margin-left: auto; }" | closed: the right group is unaffected |
