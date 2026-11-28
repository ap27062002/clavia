---
finder: code
slice: slice.playbook-delete-long-name-wraps
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | .pb-confirm-lead is shared by every ClaviaConfirm question and by the Request page's and WordPausedDialog's own paragraphs. | A wrap rule could change how short leads look. | fe:clavia/shared/ClaviaConfirm.tsx "<p className=\"pb-confirm-lead\">{lead}</p>" | closed: overflow-wrap: anywhere breaks a word only when it alone is wider than the line; leads made of normal words wrap as before |
| code.2 | The ordered steps list in WordPausedDialog carries the class too. | A list could reflow. | fe:clavia/intake/WordPausedDialog.tsx "<ol className=\"pb-confirm-lead rqp-word-paused-steps\">" | closed: same rule, only an over-long word is broken |
