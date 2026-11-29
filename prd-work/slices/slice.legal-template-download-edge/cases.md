---
id: cases.legal-template-download-edge
kind: cases
slice: slice.legal-template-download-edge
change: chg.2026-11-30.legal-template-download-edge
status: draft
---

# Cases: slice.legal-template-download-edge

## 1. What changes
The header Download in Clavia mode, a download that holds accepted text only, and a never-published template given as its draft. All in the browser on the in-memory store.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-template.download | legal-template | read | its edge rules | yes |
| legal-intake-settings.set-template-edit-mode | legal-intake-settings | update | the mode decides the header button | yes |

## 3. Ripple rows
None: a download writes nothing

## 4. Part-way rows
None: one call; a mode switch while someone downloads changes only the next render of the button

## 5. Step kind rows
None: one call

## 6. History rows
None: n/a: no Activity line

## 7. Other rows
None: none

## 8. Grid by case
Every case the brief names, answered by a book row or n/a.

| case | answered by |
|---|---|
| happy path | legal-template.download.r.the-header-download-in-clavia-mode |
| not allowed | legal-template.download.r.who-may |
| not found | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| bad / empty input | legal-template.download.r.when-there-is-no-version-for-them (legal-template.download.k.empty-input) |
| too many | n/a: one template |
| two at once | n/a: writes nothing |
| half-done step | n/a: one read |
| linked thing gone | legal-template.download.k.deleted-link |
| part way | n/a |
| history | n/a |
| screen states | header Download vs Open in Word by mode; SharePoint-missing band |

## 9. Questions
None: no new questions; the open ones are in questions.md.
