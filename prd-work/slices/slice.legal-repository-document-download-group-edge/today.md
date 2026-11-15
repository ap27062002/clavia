---
slice: slice.legal-repository-document-download-group-edge
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: check-today-subagent
made_at: 2026-11-14T23:25:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.repository-part
skill_version: git:3c1df3f5 files:a85c1012
---

# Today: Files in a downloaded .zip never share a name

## 1. The ask
> gaps.json's rows are confirmed on the base slice `slice.legal-repository-document-download-group`, and `levels.slice_rows` (write-prd) hands the two `level: edge` rows below to this `-edge` slice (as `find_touched.py --gaps` does for its seeds). check.py's T2 compares a gap row's `slice` field by exact string equality and has no `levels.slice_rows` step (see the skill-todo line filed for this at slice.legal-repository-document-delete-edge, todo.167037), so `from: request` is used here too, quoting the same two confirmed gap rows' target text word for word:
> "[decided] Files in a .zip never share a name: When a .zip is built, the system shall name it after the group, "<group>.zip", name each file after its document with its format's extension, and give a second file of the same name " (1)" before the extension, as a computer does."
> "[decided] A group with nothing left to put in the .zip says so: If none of the group's documents is left to put in the .zip by the time it is built (each one was deleted or erased since the list was drawn), then the system shall save no file and show "Nothing to download yet.""

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-action:legal-repository-document.download-group.r.files-in-the-zip-are-named-apart | missing-action | legal-repository-document.download-group.r.files-in-the-zip-are-named-apart | nothing follows this rule: no automation, no object and no screen |
| missing-action:legal-repository-document.download-group.r.nothing-ready-says-so | missing-action | legal-repository-document.download-group.r.nothing-ready-says-so | nothing follows this rule: no automation, no object and no screen |

Seeds given to find_touched.py: legal-repository-document.download-group.r.files-in-the-zip-are-named-apart, legal-repository-document.download-group.r.nothing-ready-says-so.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-10-27.pm-is-the-reference | decisions/dec.2026-10-27.pm-is-the-reference.md | not touched | n/a: the decision backing both edge rules; no code of its own | n/a: not code |
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | not touched | the thing itself; built by slice.legal-repository-document-delete | n/a: context only |
| legal-repository-document.download-group | part-6-vault/legal-repository-document/download-group.md | not touched | the overall action; built by slice.legal-repository-document-download-group | t.01, t.02 |
| legal-repository-document.download-group.k.deleted-link | part-6-vault/legal-repository-document/download-group.md | not touched | n/a: answered by r.nothing-ready-says-so above | n/a: no separate build |
| legal-repository-document.download-group.k.empty-input | part-6-vault/legal-repository-document/download-group.md | not touched | n/a: answered by r.nothing-ready-says-so above | n/a: no separate build |
| legal-repository-document.download-group.r.files-in-the-zip-are-named-apart | part-6-vault/legal-repository-document/download-group.md | changes | confirmed gap missing-action:legal-repository-document.download-group.r.files-in-the-zip-are-named-apart | t.01 |
| legal-repository-document.download-group.r.nothing-ready-says-so | part-6-vault/legal-repository-document/download-group.md | changes | confirmed gap missing-action:legal-repository-document.download-group.r.nothing-ready-says-so | t.02 |
| legal-repository-document.download-group.t.nothing-to-download | part-6-vault/legal-repository-document/download-group.md | changes | the message text for r.nothing-ready-says-so | t.02 |
| legal-repository-document.download-group.x.the-only-birch-document-is-deleted | part-6-vault/legal-repository-document/download-group.md | not touched | n/a: worked example of r.nothing-ready-says-so, not built separately | n/a: example only |
| legal-repository-document.download-group.x.two-acme-ndas-in-the-nda-group | part-6-vault/legal-repository-document/download-group.md | not touched | n/a: worked example of r.files-in-the-zip-are-named-apart, not built separately | n/a: example only |
| legal-repository-document.f.file-format | part-6-vault/legal-repository-document/00-about.md | changes | the file extension each name in the .zip is given; target text kept, unchanged by this slice | n/a: unchanged field, see t.01 |
| legal-repository-document.f.name | part-6-vault/legal-repository-document/00-about.md | changes | the document name each file in the .zip is given before numbering; target text kept, unchanged by this slice | n/a: unchanged field, see t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json | 7 | 7 | yes | added by reader: the Legal Repository Download automation; `n_grp`'s groovy answers both edge rules for op "group" |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the group header's ⋯ menu; Download ZIP is a disabled stub, with no code path that could ever reach either edge case |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The automation's `n_grp` groovy names the .zip after the group (`zipName: gname.replaceAll(...)`) and each file after its document with its format's extension, giving a second file of the same name " (1)" before the extension by looping `for (int k = 1; taken.contains(fn.toLowerCase()); k++) fn = base + ' (' + k + ').' + ext`, matching the rule exactly; but no screen can reach it, since the group menu's Download ZIP is a disabled stub. | legal-repository-document.download-group.r.files-in-the-zip-are-named-apart | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "fn = base + ' (' + k + ')." | no |
| t.02 | The automation's `n_grp` groovy returns `[ok: false, error: 'Nothing to download yet.', files: [], zipName: '', count: 0, message: '']` whenever `order` resolves to no live document (`if (!files) return ...`), matching the rule exactly; but no screen can reach it, for the same reason as t.01. | legal-repository-document.download-group.r.nothing-ready-says-so | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "'Nothing to download yet.'" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | grepped `n_grp`'s groovy for any id kept inside a JSON blob with no table link; found none | 0 |
| used-by | checked whether the naming loop reads any used-by list; it reads only `taken`, a set built within the one call, not a stored link | 0 |
| history | a .zip writes nothing, so no history row applies | 0 |
| timer | no scheduled job reads or changes a group .zip | 0 |
| shared-code | the naming loop and the "nothing ready" check sit inside the same `n_grp` groovy the main download-group slice already read in full; no second hidden-link row, since it is the same call, not a link to another thing | 0 |
| copy | a .zip's copy goes to the person's own computer, kept nowhere in the app | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

None found; both searches above answered 0.

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-document.download-group.r.files-in-the-zip-are-named-apart | a Legal user picks Download ZIP and gets a .zip with files named apart | the group header's ⋯ menu shows Download ZIP as a permanently disabled stub; the naming logic that already exists cannot be reached | wrong-fact |
| d.02 | t.02 | legal-repository-document.download-group.r.nothing-ready-says-so | the screen shows "Nothing to download yet." when a group's documents are all gone by the time the .zip is built | the same disabled stub means nobody can ever trigger the call that would show this message | wrong-fact |

## 7. Already true?
Answer: part
- The automation's naming loop and "nothing ready" check already match both edge rules exactly (t.01, t.02 agree no only because nothing can reach them, not because the logic itself is wrong; see the quotes above). What is not true yet is the screen path: the group header's ⋯ menu offers only a disabled Download ZIP, built by slice.legal-repository-document-download-group, so neither edge case can ever be observed by a Legal user until that slice's own screen work lands.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|

None: both edge rules are already `decided` in the book (dec.2026-10-27.pm-is-the-reference), with no open question of their own.
