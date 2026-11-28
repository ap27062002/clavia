---
finder: code
slice: slice.slack-token-messages-under-own-box
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | The tokens are secrets typed into password boxes and dropped after the call. | A change to the check must not keep or send a token while a box is wrong. | fe:clavia/settings/DeploymentsModal.tsx "They live only in this form's state, and are dropped once the" | closed: the check still returns before onSave when either box is wrong; the test proves connect is not called |
| code.2 | Typing into a box clears the message. | Both messages must go when either box is typed into, as the one did before. | fe:clavia/settings/DeploymentsModal.tsx "setTried(false)" | closed: both messages hang on the same tried flag |
