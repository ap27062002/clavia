---
id: dec.2026-11-16.intake-search-every-word-any-order
kind: decision
title: Intake search finds a request by every word typed, in any order, in the number or the title
status: agreed
---

# Intake search finds a request by every word typed, in any order, in the number or the title

## 1. Question
The open question `q.feat-intake-list-search-several-words` on slice `slice.lb-899-intake-search-words-apart`.
QA found on Atlas LB-899 that two words of a request's title that are not next to each other
("Master Acme" for "Master Services Agreement Acme") found nothing: the whole search box was
looked for as one run of letters. The row said the search looks at the number and the title, and
was silent on several words.

## 2. Choice

```decision
id: dec.2026-11-16.intake-search-every-word-any-order
question: When someone types several words in the Intake search, where must each word be found?
options: [Every word, any order, in the number or the title | Every word, any order, in the number, the title or the request's details]
chosen: Every word, any order, in the number or the title
reason: pm:answers.md "Every word, any order, in the number or the title"
door: two-way
decided_by: Apoorva Ankit
date: 2026-11-16
answers: [q.feat-intake-list-search-several-words]
changes: [feat.intake-list.scope.search, feat.intake-list.step.search]
may_change_if: people ask to find a request by words in its details, or a word that is only a number should also match the request number
```

## 3. Why
Apoorva Ankit replied "1" on Atlas LB-899 (reply e_6afadea25d90531144c21bf2), 16 Nov 2026, to the
two options Vinay Khatri put to her. Option 1 is what PR #717 builds. Nothing is stored and nothing
is sent to anyone, so the choice can be changed back in one release.

How it is built: one word is sent as the server search, as before. Two or more words are each a
separate filter, and every one must match: a request number word (RQ-1107) on the number, any
other word on the title. The gated list read takes filters joined by AND only, so a word that is
only digits (1107) is looked for in the title, not the number too. Written by
`skills/dev-loop/scripts/sync_atlas.py decision`, then filled in by hand.
