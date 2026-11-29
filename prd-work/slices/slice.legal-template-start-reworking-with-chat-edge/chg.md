---
id: chg.2026-11-30.legal-template-start-reworking-with-chat-edge
kind: change
title: A rework syncs at once into a template someone has open in Word
slice: slice.legal-template-start-reworking-with-chat-edge
status: open
---

# A rework syncs at once into a template someone has open in Word

## 1. Why
The Templates book work in this PR already put this slice's rows in the book (split change note chg.2026-11-29.split-rework-with-chat, and before it the Edit with Chat pages). This note records that the slice adds **no new book rows**: it builds rules that are already in `prd/part-3-templates/legal-template/start-reworking-with-chat.md`. Written after the build: the front end was built first on this branch with an in-memory backend (Harshal, 2026-11-29); this records what it does.

## 2. Rows
No new book rows in this slice. It builds these rules (none added, changed or removed):

| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-template.start-reworking-with-chat.r.while-someone-has-it-open-in-word | none (built) | part-3-templates/legal-template/start-reworking-with-chat.md | built on templates-fe; why: gap rows in today.md section 1 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.legal-template-start-reworking-with-chat-edge
why: build the rules already in the book; no book rows change
decisions: []
added: []
changed: []
removed: []
```

None: no row is added or changed. Where the build and the book differ (today.md section 6), the book stands and the code is owed (tasks.md).
