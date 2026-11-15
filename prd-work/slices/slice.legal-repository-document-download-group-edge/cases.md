---
id: cases.legal-repository-document-download-group-edge
kind: cases
slice: slice.legal-repository-document-download-group-edge
change: chg.2026-11-14.repository-download-group-edge-cases
status: draft
skill_version: git:3c1df3f5 files:a85c1012
---

# Cases: slice.legal-repository-document-download-group-edge

## 1. What changes
LB-743; the gap scan's two confirmed rows for this slice

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-repository-document.download-group | legal-repository-document | domain | chg names legal-repository-document.download-group.r.files-in-the-zip-are-named-apart | yes |
| legal-repository-document.add | legal-repository-document | create | writes legal-repository-document.f.name | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.add~legal-repository-document.l.envelope | ripple | legal-repository-document.l.envelope | keep | keep | add is touched only because it writes legal-repository-document.f.name, which the naming rule reads; the envelope link is untouched by this change; see legal-repository-document.l.envelope | none | two-way | see legal-repository-document.l.envelope |

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.add~legal-repository-document.history.none | history | legal-repository-document.history.none | copies nothing; personal none | keep | unchanged by this slice; add writes no history row today and this change does not add one; see legal-repository-document.history.none | none | two-way | see legal-repository-document.history.none |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.download-group.k.zip-name-sanitization | other | legal-repository-document.download-group.r.files-in-the-zip-are-named-apart | name each file after its document with its format's extension, and give a second file of the same name " (1)" before the extension, as a computer does | keep | the code does not settle whether "as a computer does" also means stripping a trailing dot or space and capping the base name's length: `n_grp`'s sanitizer only replaces the Windows-reserved characters, so a trailing-dot or very long document name can still produce a .zip entry Windows cannot create or open on extract; see q.legal-repository-document-download-group-zip-file-name-sanitization. Decided: dec.2026-11-15.repository-download-group-zip-name-sanitization. | q.legal-repository-document-download-group-zip-file-name-sanitization | two-way | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "base = str(d.name).replaceAll(/[\\\\\\/:*?\"<>\|]/, '-')" |

## 8. Questions
```question
id: q.legal-repository-document-download-group-zip-file-name-sanitization
blocks: [legal-repository-document.download-group.k.zip-name-sanitization]
ask: The .zip's own file-name sanitizer (n_grp) only replaces the Windows-reserved characters (\ / : * ? " < > |); it leaves a trailing dot or trailing space on a document's name untouched, and caps the base name at no length. A document named by a lawyer with a trailing full stop or a very long title produces a .zip entry Windows cannot create or open on extract, which the rule's own words ("as a computer does") do not cover. Should the sanitizer also strip a trailing dot or space and cap the base name at a fixed length before the extension, or is the current Windows-reserved-character replacement the whole of "as a computer does" for this version?
options: [also strip a trailing dot or space from the base name, and cap it at a fixed length (for example 150 characters) before the extension, truncating a longer name (recommended); leave the sanitizer as built: only the Windows-reserved characters are replaced, with no length cap and no trailing-dot-or-space strip]
recommended: also strip a trailing dot or space from the base name, and cap it at a fixed length (for example 150 characters) before the extension, truncating a longer name
default_if_no_answer: leave the sanitizer as built: only the Windows-reserved characters are replaced, with no length cap and no trailing-dot-or-space strip
level: edge
door: two-way
who: [engineering]
status: answered
answer: also strip every trailing dot or space from the base name (repeating the strip until none remain, and falling back to the placeholder base name "Document" if stripping leaves it empty), cap the result at a fixed length (for example 150 characters) before the extension, truncating a longer name, and strip any trailing dot or space the cut itself leaves (falling back to "Document" if that leaves it empty too) (dec.2026-11-15.repository-download-group-zip-name-sanitization)
```
