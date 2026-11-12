---
slice: slice.legal-document-version-line-typed-words
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-version-line-typed-words
made_at: 2026-11-12T08:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: the version's line says Download, Open in Word and Compare use it as uploaded

Read on origin/main (98aad0aa). On a version shown with its typed words, the line says "Download, Open in Word and
Compare use v1 as uploaded." The backend follow-up on QA (12 Nov) makes all three use the typed words: `Legal Document
| Compare` v18 and `Legal Document | Export` v18 read an older version's `edits.docVersion`, and `Legal Document | Word
Comments` v8 builds its file from those words. Checked on qa.unifyapps.com: the three deployed automations read
`edits.docVersion` and carry LB-590. The sentence is no longer true.

## 1. The ask
> do 1 and make a separate PR for it

(Vinay Khatri, 12 Nov 2026: drop the sentence, separately from the backend patch draft #501.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-document.edit-in-place.r.typed-text-stays-on-its-version.line-says-typed-words | rule-differs | legal-document.edit-in-place.r.typed-text-stays-on-its-version | the line says the three use the version as uploaded |

Seeds given to find_touched.py: legal-document.edit-in-place.r.typed-text-stays-on-its-version.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-document.edit-in-place.r.typed-text-stays-on-its-version | legal-document/edit-in-place.md | changes | seed and gap row; the rule says the three use the typed words | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | the version's line on a version shown with its typed words |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The line reads as on any older version, "You are looking at <document> v<n>.", and offers Show as uploaded and Back; it no longer says the three use it as uploaded (the header's pill says edited in place, read only). | legal-document.edit-in-place.r.typed-text-stays-on-its-version | fe:clavia/intake/RequestPage.tsx "Download, Open in Word and Compare use these typed words too" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | nothing stored | 0 |
| used-by | grep for "as uploaded" in app/src: the line and Show as uploaded only | 1 |
| history | none | 0 |
| timer | none | 0 |
| shared-code | none | 0 |
| copy | none | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: no
- On origin/main the line says the three use the version as uploaded. The app serves orbit too: orbit's three
  automations need the same backend version before this is true there.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None open.
