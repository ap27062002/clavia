---
id: chg.2026-11-16.split-clause-section-numbers
kind: change
title: A clause the document holds in two places shows each section number, and Go to finds its quoted words
status: open
---

# A clause the document holds in two places shows each section number, and Go to finds its quoted words

## 1. Why
Sujal Aggarwal, QA, real Word on the web, 16 Nov 2026, Mutual NDA: the playbook clause "General
Provisions" is split across the document as 8.3 Entire Agreement and 8.5 Severability, with 8.4
Assignment between them, so the run's analysis sends no `clauseText` for it (it is not one
clause's own wording). The book
(legal-document.run-playbook.r.a-clause-shows-its-section-number) says such a clause, "whose place
is not found, shall show no number" — before this fix the card showed no number and opening it
made Word search for the clause's title, which is not in the document as written text. That text
no longer matches what the app should do: a clause split across the document is not the same case
as a clause truly missing, and showing no number and guessing at a search term left Ana unable to
find where the clause actually lives. This is a **book bug**: the book's rule, as written, has no
case for a clause the document holds in two places, so it reads as if "not found" covers it. Sujal
Aggarwal (engineering, playbooks owner) chose a fix in chat on 16 Nov: number such a clause from
the quoted words its reasons already keep (each kept by the run only when it is word for word in
the document), one number per section, in document order, joined `", "` ("8.3, 8.5"); Go to opens
Word at the first quote. This is **not yet PM-confirmed** — Legal Brain's book only marks a rule
`decided` once a PM answer confirms it (CLAUDE.md, "The PM team is the reference"), so the rule
below stays `status: unknown` with Sujal's built behaviour as the recommended option, and a new
question asks Apoorva Ankit to confirm or change it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-document.run-playbook.r.a-clause-shows-its-section-number | changed | part-4-requests/legal-document/run-playbook.md | the rule's sentence now covers a clause the document holds in two places (numbered from its reasons' quotes, one number per section, in document order); status moves from `decided` back to `unknown` until a PM answer confirms it; why: bug.split-clause-no-number |
| q.legal-document-split-clause-section-number | added | part-4-requests/legal-document/run-playbook.md | new question to Apoorva Ankit, Sujal's built behaviour as the recommended option; why: bug.split-clause-no-number |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.split-clause-section-numbers
why: QA, 16 Nov, Mutual NDA (bug.split-clause-no-number) - a clause the document holds in two places (8.3 and 8.5, with 8.4 between) sent no clauseText, so the book's "not found" wording made the card show no number and Go to search the clause's title instead of the document; the book had no case for a split clause, so it is a book bug
decisions: []
added: [q.legal-document-split-clause-section-number]
changed: [legal-document.run-playbook.r.a-clause-shows-its-section-number]
removed: []
bug: bug.split-clause-no-number
```

### part-4-requests/legal-document/run-playbook.md, 2. Rules

#### legal-document.run-playbook.r.a-clause-shows-its-section-number · Each clause in the review list shows its section number
**While** a run's list is on show, **the system shall** show before each clause's title the section number the document shows for that clause (for example 9.2), as Word numbers it or as it is typed at the start of the clause or of its heading; a clause with no wording of its own, because the document holds it in more than one place (for example 8.3 and 8.5, with another clause between), **shall** show each of its places' numbers once, in document order, joined by ", " (for example "8.3, 8.5"), read from the quoted words its reasons keep (kept only when word for word in the document); a clause missing from the document altogether, or one whose place cannot be found this way either, **shall** show no number. In a request document's side pane no number shows until the live doc carries Word's numbering (f.2026-11-06-the-live-doc-drops-numbering-and-tracked-changes). For now only the review list shows it, not Clavia's chat replies.

### part-4-requests/legal-document/run-playbook.md, 8. Questions

```question
id: q.legal-document-split-clause-section-number
blocks: [legal-document.run-playbook.r.a-clause-shows-its-section-number]
ask: A playbook clause can be split across the document (QA, 16 Nov, Mutual NDA: "General Provisions" is 8.3 Entire Agreement and 8.5 Severability, with 8.4 Assignment between, so the run's analysis sends no wording for it). Today the card showed no number and Go to searched the clause's title. What should the card show, and where should Go to open Word?
options: [number it from its reasons' quoted words (each kept by the run only when word for word in the document), one number per section in document order, joined ", " ("8.3, 8.5"), and Go to opens Word at the first quote (recommended, as built 16 Nov); keep it as a clause with no number, and leave Go to searching the title]
recommended: number it from its reasons' quoted words, one number per section in document order, joined ", " ("8.3, 8.5"), and Go to opens Word at the first quote
default_if_no_answer: number it from its reasons' quoted words, one number per section in document order, joined ", " ("8.3, 8.5"), and Go to opens Word at the first quote
door: two-way
who: the PM, Apoorva Ankit
status: open
level: edge
```
