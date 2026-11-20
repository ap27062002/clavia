---
finder: code
slice: slice.share-dialog-footer
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The changed selector, `.sh-card-pub .sh-foot`, is shared by all four dialogs that use the `sh-card-pub` card (Share Chat, playbook Share, Repository Share, Publish Playbook), not only the three the PR describes. A future edit to this rule touches all four at once, whether that is intended or not. Today it is safe only because `.pbp .pbp-foot` is a more specific rule that already wins on padding and border for Publish Playbook, with nothing written down that says so. | fe:clavia/clavia.css ".sh-card-pub { max-width: 560px; }" |
| code.2 | The new `.sh-card-pub .sh-foot > :only-child { margin-left: auto; }` rule depends on the footer having exactly one DOM child. That is true only for Share Chat's, playbook Share's and Repository Share's *main-step* footer (`<footer className="sh-foot">{copyBtn}</footer>`); their invite-step footer has two children (`copyBtn` plus a `sh-foot-end` wrapper) and is unaffected, and Publish Playbook's footer always wraps its one button in `sh-foot-end` too, so it never relies on `:only-child`. A later wrap of any of the three main-step footers' `copyBtn` in an extra element would silently drop the right-alignment, with no test failing. | fe:clavia/chat/ShareChat.tsx "foot = copyBtn" · fe:clavia/playbooks/playbookRowDialogs.tsx "<footer className=\"sh-foot\">{copyBtn}</footer>" |
| code.3 | Publish Playbook's footer only shows the new top rule once `published` is true (`is-published`); before the first publish its footer already has the 18/22/20 padding but no top rule. `.sh-card-pub .sh-foot` now shows the top rule unconditionally for the other three dialogs, so the match is to Publish Playbook's *published* look, not its default one — visible only by reading both rules together. | fe:clavia/playbooks/PublishPlaybookDialog.tsx ".pbp .pbp-foot.is-published { border-top: 1px solid var(--line-soft); }" |
