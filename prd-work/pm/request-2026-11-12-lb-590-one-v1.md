---
who: Vinay Khatri
date: 2026-11-12
kind: request
part: part-4-requests
source: chat, word for word below; Atlas LB-590 and its thread
---

The request, word for word:

> https://atlas.unifyapps.com/issue/LB-590/details check this ticket 2 v1 happening when I upload a document , make some inline edit and then upload another document on it , why showing 2 v1s when the inline edit is made that is the new v1 and only that should be shown

On LB-590 the PM answered: "The version needs to be created only when the user uploads a new version no new system generated version is required" (Apoorva Ankit), in line with pm:answers.md "a new version comes only from a user's own act".

What it changes: legal-document.edit-in-place.r.typed-text-stays-on-its-version listed a version's typed words as a second row, "v<n> with edits", beside v<n> in the version menu. Now the version keeps one row, still noting "Edited in place by <name>", and opening it shows the words typed into it, read only.

Why the book missed it: LB-459 kept the typed words without making a version, but showed them as their own menu entry, which reads as a second v<n>; nothing checked the menu against "only an upload makes a version".
