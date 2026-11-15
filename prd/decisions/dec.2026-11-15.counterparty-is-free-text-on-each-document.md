---
id: dec.2026-11-15.counterparty-is-free-text-on-each-document
kind: decision
title: A document's counterparty names are free text, kept on the document, with no company-wide list
status: agreed
---

# A document's counterparty names are free text, kept on the document, with no company-wide list

## 1. Question
The details page offered a dropdown of every stored counterparty name, and every name a document or
request held joined one company-wide list that never shrank. Should the Counterparty field stay a
pick from that list, or become free text kept on each document?

## 2. Choice

```decision
id: dec.2026-11-15.counterparty-is-free-text-on-each-document
question: Does a Repository document's Counterparty stay a pick from a company-wide stored list of names, or become free text kept on each document?
options: [remove the stored list: each document keeps its own names, as typed or as read, with no matching to earlier names | keep the stored list, hidden: names read on arrival are still matched to earlier names, and a typed name is kept as typed]
chosen: remove the stored list: each document keeps its own names, as typed or as read, with no matching to earlier names
reason: Hitansh Chandra asked for it in chat on 2026-11-15, pm:request-2026-11-15-repository-counterparty-free-text.md "I dont want to show a list of all counter parties, lets make it free form", and picked on a question card pm:request-2026-11-15-repository-counterparty-free-text.md "Remove it (Recommended)". The other three cards set how the names are edited, saved and shown on the list.
door: one-way
decided_by: Hitansh Chandra
date: 2026-11-15
replaces: [dec.2026-11-12.the-counterparty-list-is-stored-names, dec.2026-11-13.a-persons-counterparty-name-is-kept]
answers: [q.legal-repository-document-several-counterparty-names-filters-and-groups, q.legal-repository-document-several-counterparty-names-matching-on-arrival, q.legal-repository-document-counterparty-fuzzy-score]
changes: [legal-repository-document.f.counterparty, legal-repository-document.r.read-counterparty-names-are-kept-as-read, legal-repository-document.r.a-blank-counterparty-is-not-a-name, legal-repository-document.r.several-counterparty-names-on-the-list, legal-repository-document.r.nine-document-fields-in-order, legal-repository-document.set-counterparty.r.a-saved-name-replaces-that-name, legal-repository-document.set-counterparty.r.add-counterparty-adds-a-name, legal-repository-document.set-counterparty.r.the-cross-removes-that-name, legal-repository-document.add.r.read-names-are-stored-on-the-document, legal-repository-document.set-counterparty.t.set-to, legal-repository-document.set-counterparty.t.added, legal-repository-document.set-counterparty.t.removed, legal-repository-document.set-counterparty.t.add-link]
may_change_if: the PM team wants one spelling per company across documents again, which would need a stored list and a way to merge names
```

## 3. Why
Hitansh Chandra decided this for the PM team in chat on 2026-11-15
(prd-work/pm/request-2026-11-15-repository-counterparty-free-text.md). It is one-way because it
changes the stored data shape: the table `legal_counterparty_name` is no longer made, and a
document's names are never matched to another record's names. It replaces
dec.2026-11-12.the-counterparty-list-is-stored-names, which made that list, and
dec.2026-11-13.a-persons-counterparty-name-is-kept, which kept a person's name in it for good: with
no list, a person's name lives only on the documents that hold it and goes when they are deleted or
erased.

The four cards, in plain words:
- the list goes: each document keeps its names as the AI read them or as a Legal user typed them;
  "Acme Ltd" and "Acme Limited" stay two names;
- on the details page each name is a value that opens a box with Cancel and Save, as a custom text
  field does; each name has a remove ×; "Add counterparty" adds one; the list may end up empty;
- on the list, the Counterparty cell shows the first name and "+N"; the chip, the search and Group
  by Counterparty use every name, so a document sits in each of its groups.

It answers three open questions:
- how filters and groups treat several names: under every name;
- how names read on arrival are matched: they are not;
- how close a fuzzy match must be: no match is made, so no score is needed.
