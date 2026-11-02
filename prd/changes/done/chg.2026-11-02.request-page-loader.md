---
id: chg.2026-11-02.request-page-loader
kind: change
title: The request page loads with a circular loader in the middle
status: done
---

# The request page loads with a circular loader in the middle

## 1. Why
Harshal Kotti asked on 2026-11-02 for the request page's first loading state to be a circular loader at the centre of the page (`prd-work/pm/request-2026-11-02-request-page-loader.md`). The page showed the words Loading this request… at its top left instead. The book had **missed** this: the rule quoted the words from the code and said nothing about how the wait looks. The words stay, as the loader's label for a screen reader. Nothing about what is read, or when, changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.the-request-page-loads-the-request-first | changed | part-4-requests/legal-request/00-about.md | a circular loader in the middle of the page until the request is read |
| legal-request.x.a-link-to-rq-1052-opens-it | changed | part-4-requests/legal-request/00-about.md | the first then-line says the loader |

## 3. New and changed rows in full

```change
id: chg.2026-11-02.request-page-loader
why: the PM asked for a circular loader in the middle of the request page while it loads; the rule quoted only the code's words
decisions: []
added: []
changed: [legal-request.r.the-request-page-loads-the-request-first, legal-request.x.a-link-to-rq-1052-opens-it]
removed: []
```

The rows are on their pages.
