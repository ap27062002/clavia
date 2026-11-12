---
who: Vinay Khatri
date: 2026-11-11
kind: request
part: part-4-requests
source: chat, word for word below
---

The request, word for word:

> On creating a new version using compare, while the creation is in progress a preview appears in the documents list showing it as a new document rather than an upload, which is incorrect. (this preview should only appear when new document created using compare) can you check this once scope how to fix it , raise PR test it with agent and review it too

What it changes: screen.request-page.compare-pending drew its pending row for every compare. A
comparison kept as the next version of a document is no new document, so it adds no row; its
document's own row says the version is being made (Making v<n> · redline of v<a> and v<b>), with
the same ring. A comparison kept as a new document keeps the pending row as before.

Why the book missed it: the screen row described one pending row for both ways a comparison is
kept, and named the version case's row <document> — v<a> vs v<b>, as the prototype does
(proto:src/modules-work.js draws pendingCmp for both). Nothing compared the row with Upload a New
Version, which adds no row while it works.
