---
slice: slice.legal-document-comparison-editable
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb480
made_at: 2026-11-06T13:30:00Z
status: draft
slice_kind: bug
---

# Today: the request page still treats a comparison as read only, after the backend stopped

The code below is `main` before PR #373 (origin/main at the merge, 2026-11-06).

## 1. The ask
> Remove "A comparison is not edited. Edit one of the documents it compares." Let the Compare dialog list comparisons.

(Naman Kumar on LB-480, 2026-11-05, after the backend half shipped in #372; the PM ruling it serves:
pm:request-2026-11-04-comparisons-stay-editable.md "keep comparisons editable, make it my ruling".)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.add.r.a-comparison-takes-new-versions | rule-differs | legal-document.add.r.a-comparison-takes-new-versions | the request page shows a comparison read only, offers no Upload a New Version on a comparison document, and Compare leaves every comparison version out |

Seeds given to find_touched.py: legal-document.add.r.a-comparison-takes-new-versions, legal-document.edit-in-place.r.a-read-only-document-says-why.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.add.r.a-comparison-takes-new-versions | part-4-requests/legal-document/add.md | changes | seed; its "built" note says only the backend half is done | t.03, t.04 |
| legal-document.edit-in-place.r.a-read-only-document-says-why | part-4-requests/legal-document/edit-in-place.md | changes | seed; its note says the page still shows the comparison line | t.01, t.02 |
| legal-document.f.kind | part-4-requests/legal-document/00-about.md | not touched | added by reader: its note still says the add automation refuses a comparison, stale since #372 (backend). That is the backend half's write-back, left to a book-only change; the stored field does not change | n/a: no code claim, the field is only read |
| screen.request-page.live-doc | screens/part-4-requests.md | changes | added by reader: says the live doc is shown when the document is "not a comparison and not open in Word" | t.01, t.07 |
| feat.intake-documents.scope.compare | part-4-requests/feature-intake-documents.md | reads | added by reader: the Compare dialog this slice widens | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/liveDoc.ts | n/a | n/a | yes | the edit gate `editBlockedBy` and its reasons |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | builds the gate's input, the version menu and the ⋯ menu, Download |
| fe:clavia/intake/CompareDialog.tsx | n/a | n/a | yes | which versions the Compare pickers offer |
| fe:data/intakeRecords.ts | n/a | n/a | yes | added by reader: a version has text when it names a doc version (`has_text: typeof v.docVersion === 'number'`), the test Compare's backend uses too |
| be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json | 10 | 10 | yes | added by reader: Compare v10, what a new comparison gets (its own doc, plain words) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | A document whose every version is a comparison is never typed into: the gate answers the comparison line first after the role. | legal-document.edit-in-place.r.a-read-only-document-says-why | fe:data/liveDoc.ts "A comparison is not edited. Edit one of the documents it compares." | no |
| t.02 | An ordinary document whose newest version is a comparison is read only too, with its own line. | legal-document.edit-in-place.r.a-read-only-document-says-why | fe:data/liveDoc.ts "The newest version is a comparison. Upload a new version to edit the document again." | no |
| t.03 | The version menu and the ⋯ menu leave Upload a New Version out on a comparison document. | legal-document.add.r.a-comparison-takes-new-versions | fe:clavia/intake/RequestPage.tsx "a comparison document takes no new version: Add refuses one" | no |
| t.04 | The Compare pickers leave every comparison version out, along with versions of a document with no editable doc and versions with no text. | legal-document.add.r.a-comparison-takes-new-versions | fe:clavia/intake/CompareDialog.tsx "isRedlineVersion(v) \|\| !d.artifactId \|\| v.hasText === false" | no |
| t.06 | Compare (v10) gives a comparison saved as a new document its own doc with the newer side's words, and names the document's own doc for one saved as a version; the redline and its tracked-changes Word file stay on the version. | legal-document.add.r.a-comparison-takes-new-versions | be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json "a comparison is compared like any version once it has text" | yes |
| t.07 | Readers outside legal see a comparison drawn from its stored redline, never through the live doc. | screen.request-page.live-doc | fe:clavia/intake/RequestPage.tsx "!isComparisonDoc(doc) &&" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grep for `cmp`, `is_redline`, `redline` in app/src/data: a version's comparison mark is a flag on the version row, no id | 0 |
| used-by | grep for isComparisonDoc and isRedlineVersion in app/src | 1 |
| history | the version list is append-only; nothing rewrites an older comparison version | 0 |
| timer | inventory automations on a timer that read a comparison: none | 0 |
| shared-code | isRedlineVersion is shared by the edit gate, Compare, Download, Open in Word and Send for signature | 1 |
| copy | a comparison's words are copied into its own doc by Compare v8+ (t.06) | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | Send for signature | comparison version | `cmp` on the version | lifting the comparison test everywhere would let a redline go out to sign; the ruling did not touch signing, so only the edit gate, the upload menus and Compare change | legal-document.add.r.a-comparison-takes-new-versions | fe:clavia/intake/RequestPage.tsx "cmp: v.is_redline \|\| undefined," |
| h.02 | shared-code | Download, Open in Word | comparison version | the stored file | Download keeps the stored tracked-changes file, so words legal types into a comparison are not in it (o.01) | none | fe:clavia/intake/RequestPage.tsx "if (isRedlineVersion(v)) return await storedCopy(d, v)" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01, t.02 | legal-document.edit-in-place.r.a-read-only-document-says-why | four reasons only, none for a comparison (decided, after the 2026-11-04 ruling) | adds two comparison reasons | wrong-fact |
| d.02 | t.03, t.04 | legal-document.add.r.a-comparison-takes-new-versions | a comparison takes new versions and is compared again (decided) | the page offers neither | wrong-fact |
| d.03 | t.01 | screen.request-page.live-doc | the live doc shows when the document is "not a comparison and not open in Word" | the "open in Word" part went with LB-507; the comparison part goes with this slice | source-stale |

## 7. Already true?
Answer: no
- The backend half is true (t.06); the page still refuses (t.01, t.02, t.03, t.04).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | (from h.02) A comparison's live doc holds the newer side's plain words, not the differences: legal's editor shows no marks, and Download and readers outside legal keep the stored redline, without words typed later. Should Compare put the differences into the live doc as open tracked changes? For the PM and backend; this slice does not change it (finding f.2026-11-04-comparison-still-refused-a-new-version). | no | t.06, t.07 |
| o.02 | Item 5 of LB-480: show versions Compare cannot use greyed out with the reason. No PM answer; not built. | no | t.04 |
