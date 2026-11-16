---
who: Harshal Kotti
date: 2026-11-17
---

Harshal Kotti's words, 17 Nov 2026, word for word, about the role checks that use two tenant-wide
UAT "Admin" roles (`66f6619ee1b7374cd11869e1`, `69d62dc61f85b1915f7de6fd`) in place of the
Clavia Legal App's own roles. On QA nobody holds those two, so Email with Outlook is hidden for a
QA admin who holds the app's own Admin roles.

Earlier:

the role IDs and team IDs and admin IDs and everything will remain same

Then:

don't you think that early should have been taken from the app roles and teams itself?

What was done with them: the two tenant-wide ids are swapped 1:1 for the app's own Admin roles,
`66f6619ee1b7374cd11869e1` -> `6ae5d9479bb47a32e2e92165` (the app's Admin role) and
`69d62dc61f85b1915f7de6fd` -> `6ae6e7c19bb47a32e2e9219a` (the app's Teams by Roles Admin role).
Both are roles of app-7d0745e1e831, so they keep their ids when the app moves by changeset (QA's
/api/user-context lists them for the QA admin as "Admin").
