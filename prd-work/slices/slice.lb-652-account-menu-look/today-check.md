---
slice: slice.lb-652-account-menu-look
kind: today-check
checker: today-checker-lb-652
made_at: 2026-11-13T16:42:44Z
status: done
skill_version: git:a264ba28 files:829bc25f
---

# Today check: the account menu wears the rail's dark green, and says Log Out

Sample from `check.py --sample`: t.02, t.07 (2 of 9 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.02 | yes | yes | yes | clavia.css 225 is the comment; the real rules are 226 (.rail-user-chev), 228 (aria-expanded="true" rotates it 180deg) and 229 (.app[data-rail="collapsed"] sets opacity 0); RailUser.tsx 74 sets aria-expanded from menu.anchor and 81-83 draw a down-pointing chevron; Shell.tsx 109 sets data-rail="collapsed" on .app |
| t.07 | yes | yes | yes | RailUser.tsx 58-61: a save that returns false stops before logout.mutate and toasts the still-logged-in message; 29-32: any logout error that is not sessionAlreadyOver toasts "Could not log out. Try again." |
