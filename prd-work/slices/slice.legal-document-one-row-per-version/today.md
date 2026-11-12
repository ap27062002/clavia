---
slice: slice.legal-document-one-row-per-version
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb-590
made_at: 2026-11-12T05:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: a version typed into before the next upload shows as two v1 rows

Read on origin/main (2e059fcb) before this PR. When words were typed into v1 in place and v2 was
then uploaded, the upload kept v1's typed words on v1 (LB-459) and the version menu listed them as
their own row, "v1 with edits", beside v1: two v1 rows. Opening plain v1 showed the text as uploaded.
The rule said to show them that way. The rule is changed in this PR and the quotes below are on the
PR branch, where the code follows it.

## 1. The ask
> why showing 2 v1s when the inline edit is made that is the new v1 and only that should be shown

(prd-work/pm/request-2026-11-12-lb-590-one-v1.md, Vinay Khatri; the PM on LB-590: only an upload makes a version.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.edit-in-place.r.typed-text-stays-on-its-version.one-row | rule-differs | legal-document.edit-in-place.r.typed-text-stays-on-its-version | the version menu listed the typed words as their own row, v<n> with edits, beside v<n> |

Seeds given to find_touched.py: legal-document.edit-in-place.r.typed-text-stays-on-its-version.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.typed-text-stays-on-its-version | legal-document/edit-in-place.md | changes | seed and gap row; changed by this PR's book change, the code follows it | t.01, t.02, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | the version menu, the header's version label, and which words the pane shows for a version |
| fe:clavia/intake/SnapshotView.tsx | n/a | n/a | yes | draws a version's kept typed words, read only |
| fe:clavia/intake/intakeUrl.ts | n/a | n/a | yes | reads v=<n>e in the address; old links still open |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The version menu has one row per version; a version with typed words still notes Edited in place by <name>. | legal-document.edit-in-place.r.typed-text-stays-on-its-version | fe:clavia/intake/RequestPage.tsx "// one row per version: its typed words are that version, not a second v<n> (LB-590)" | yes |
| t.02 | A version with kept typed words opens with them, read only, whatever the address says. | legal-document.edit-in-place.r.typed-text-stays-on-its-version | fe:clavia/intake/RequestPage.tsx "const snapEdits = ver?.edits && doc?.artifactId ? ver.edits : undefined" | yes |
| t.04 | The version's line says Download, Open in Word and Compare use it as uploaded, and offers Show as uploaded and Show with edits; the uploaded reading takes comments as before. | legal-document.edit-in-place.r.typed-text-stays-on-its-version | fe:clavia/intake/RequestPage.tsx "{snapEdits ? 'Show as uploaded' : 'Show with edits'}" | yes |
| t.03 | The header reads v<n> · edited in place · read only on such a version. | legal-document.edit-in-place.r.typed-text-stays-on-its-version | fe:clavia/intake/RequestPage.tsx "`v${at + 1} · edited in place · read only`" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the version's stored `edits` (docVersion, revision, by, at), read in versionEdits; nothing new is stored | 0 |
| used-by | grep for snapEdits, "with edits" and edits: true in app/src: RequestPage.tsx, SnapshotView.tsx, intakeUrl.ts | 1 |
| history | no history row is written | 0 |
| timer | none | 0 |
| shared-code | anchorable: no new comment is started on a version shown with its typed words, as the with-edits view already did | 1 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | shared-code | the comments | the version shown with its typed words | RequestPage.tsx | an older version with typed words takes no new anchored comment, as its with-edits view did before | legal-document.edit-in-place.r.typed-text-stays-on-its-version | fe:clavia/intake/RequestPage.tsx "const anchorable = !snapEdits &&" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main the menu showed two rows for such a version. That is the gap row. The PR branch follows the changed rule (t.01 to t.03).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open.
