---
finder: code
slice: slice.repository-look-matches-prototype
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | `PopMenu.tsx`'s `MenuEntry` union is shared by 14 other callers across chat, playbooks, requests and projects | the new `{ head: string }` branch had to be additive: every existing caller's `label`/`rule` entries must draw exactly as before, or every menu in the app regresses at once | fe:clavia/chat/PopMenu.tsx "export type MenuEntry =" |
| code.2 | the drive item stays `disabled` (`legal-repository-import.add-from-connection` is still ours: no-code-yet) | the heading and logo must not be read as "this now works"; only the look changes, the item still does nothing on click | fe:clavia/repository/RepositoryListScreen.tsx "disabled: true, why: NEXT, run: () => {}" |
