---
finder: code
slice: slice.lb-1403-group-menu-keys
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence | status |
|---|---|---|---|---|
| code.1 | PopMenu is shared by about 18 screens. | Focusing the opener after every pick could steal focus from what the pick opens. | fe:clavia/chat/PopMenu.tsx "if (!it.stay) onClose()" | closed: the opener is focused only when the focus was inside the menu, and before run(), so a dialog or box the pick opens takes the focus after it |
| code.2 | Removing the key stop lets Enter and Space from the ⋯ button reach the group header. | The header would toggle the group on the button's Enter. | fe:clavia/repository/RepositoryListScreen.tsx "if (e.target !== e.currentTarget) return" | closed: the header already skips keys from inside it |
