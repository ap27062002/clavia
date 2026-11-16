---
id: chg.2026-11-16.lb-884-switcher-search
kind: change
title: The document switcher's search matches name, counterparty and type, by asking List as the main list does
slice: slice.lb-884-switcher-search
status: open
---

# The document switcher's search matches name, counterparty and type, by asking List as the main list does

## 1. Why
LB-884 (QA request 2026-11-16): on a document's details page, typing "birch" in the switcher said
"No documents match", though "Data Processing Addendum · Birch Labs" is in the Repository. The
switcher called Legal Repository | List in its own `switcher` mode, which matches the name alone
(t.01); the main list's search matches name, counterparty or type (t.02). The book (branch
book/repository-qa-871-887-888, rule legal-repository-document.r.switcher-search-matches-like-the-main-list,
decided) says the switcher's search matches like the main list's. The fix makes the switcher ask
List exactly as the main list does (t.03, t.04), keeping 25 at a time and added documents only
(t.05). No book text changes in this slice; this is a code error.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.r.what-the-switcher-lists | changed | part-6-vault/legal-repository-document/00-about.md | target text kept; the code must follow it: the switcher's server search is now the main list's own match; why: rule-differs:legal-repository-document.r.what-the-switcher-lists.search-matches-name-only, d.01, t.01, t.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-884-switcher-search
why: the switcher's search matched the name alone; it now asks List as the main list does, so it matches name, counterparty and type; the book text is kept
decisions: []
added: []
changed: [legal-repository-document.r.what-the-switcher-lists]
removed: []
```

### part-6-vault/legal-repository-document/00-about.md, 9. Always-true rules

#### legal-repository-document.r.what-the-switcher-lists · The switcher lists added documents, 25 at a time
**The system shall** list in the switcher only added documents, never In process ones, the open document among them with a tick at the end of its row, read 25 at a time as it scrolls, with its search run on the server.
