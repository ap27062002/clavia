---
finder: scale
slice: slice.legal-repository-document-set-type
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: `limits.md` (from `find_limits.py`, run against the 3 code files cited on legal-repository-document.set-type's page) found no read limit in those files. Confirmed by reading the `'type'` branch of `n_plan` and the surrounding switch directly: it reads and writes one document row by id (`Map d = row(v('doc'))`), with no list, no page and no loop; `TYPES` is an 8-entry fixed literal checked with `containsKey`, not read in pages. `RepositoryDocumentPage.tsx`'s Type row is a `FieldPicker` over the hard-coded 8-item `TYPE_OPTIONS` array, also with no server read or loop of its own. There is no number in this change that can decide something wrong.
