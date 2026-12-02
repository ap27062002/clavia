---
id: cases.legal-template-download
kind: cases
slice: slice.legal-template-download
change: chg.2026-11-30.legal-template-download
status: draft
---

# Cases: slice.legal-template-download

## 1. What changes
Download gives the person a .docx of the template, the draft or the published version by role, with placeholders in the template's style. It is built in the browser from the in-memory store; nothing is stored and nothing goes in Activity.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.download | legal-template | read | the action this slice builds | yes |

## 3. Ripple rows
None: a download writes nothing, so no link changes (legal-template.download.k.copy, k.outside)

## 4. Part-way rows
None: a download is one call, nobody is part way through it

## 5. Step kind rows
None: no step kinds: one call

## 6. History rows
None: n/a: a download writes no Activity line (legal-template.download.r.a-docx-with-placeholders-in-the-style)

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-template.download.k.deleted-link | other | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends | refuse, say it is deleted | block | a gone template gives no file | none | two-way | fe:clavia/templates/api/word.ts "return e.code === 'not-found' && e.rule === 'legal-template.r.a-deleted-templates-link-says-so' ? 'This template has been deleted.' : e.message" |

## 8. Grid by case
Every case the brief names, answered by a book row or n/a.

| case | answered by |
|---|---|
| happy path | legal-template.download.r.who-gets-which-version, legal-template.download.r.a-docx-with-placeholders-in-the-style |
| not allowed | legal-template.download.r.who-may (no maySee: refused) |
| not found | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| bad / empty input | n/a: no typed input; a template never published is the edge slice (legal-template.download.r.when-there-is-no-version-for-them) |
| too many | n/a: one template per press (legal-template.download.k.read-cap) |
| two at once | n/a: writes nothing (legal-template.download.k.same-time) |
| half-done step | n/a: one read, nothing written |
| linked thing gone | legal-template.download.k.deleted-link |
| part way | n/a: no members, runs or queues |
| history | n/a: no Activity line |
| screen states | normal: "Downloading <name>.docx"; error: the refusal words in a toast; deleted: "This template has been deleted." |

## 9. Questions
None: no new questions; the open ones are in questions.md.
