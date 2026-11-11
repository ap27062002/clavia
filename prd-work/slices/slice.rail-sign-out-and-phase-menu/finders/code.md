---
finder: code
slice: slice.rail-sign-out-and-phase-menu
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | the person's row changes from a link to a menu | Settings gains one press | fe:clavia/RailUser.tsx "onClick={menu.toggle}" |
| code.2 | a failed logout must not look like a sign-out | only a 401 means the session is over; anything else stays signed in | fe:clavia/signOut.ts "=== 401" |
| code.3 | a second press while one runs | the row is off while a sign-out is running | fe:clavia/RailUser.tsx "disabled={signingOut}" |
| code.4 | what stays in the browser | a whole-page load drops cached reads but not browser storage | fe:data/mimicLegalAdmin.ts "const STORAGE_KEY = 'clavia.mimic-legal-admin'" |
| code.5 | unsaved typing in a document | the editor's leave warning fires after the session has ended | fe:clavia/intake/LiveDocEditor.tsx "window.addEventListener('beforeunload', warn)" |
