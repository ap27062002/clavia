---
finder: scale
slice: slice.legal-repository-details-switcher
status: done
---

# Hard parts found by reading: scale

`limits.md` (`find_limits.py`) found no limit in the two files it scanned on the touched pages (`fe:data/repository.ts`, `fe:clavia/repository/RepositoryDocumentPage.tsx`) — neither has a literal number. The List automation that answers the switcher is not one of those files, so I read it directly, following the card's "look past the list".

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | Every switcher call costs the whole Repository's document count, not the 25 rows shown. | The List automation has no row cap when it builds the switcher's candidate set: it counts every `legal_repository_document` row (`n_dcnt`), then loops a page of up to 5000 at a time (`n_dpage`/`n_dget`) until every page is read, before the switcher branch filters, sorts and slices in memory. So a Repository of any realistic size is read in full on every switcher call — correct (matches `legal-repository-document.x.switcher-past-25`'s "reads more as you scroll, until all 300 are listed"), but the cost of one switcher keystroke scales with the whole Repository's document count. | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "int n = (int) (num(v('count')) ?: 0), size = 5000" and "for (int o = 0; o < n; o += size) offsets << o" |
| scale.2 | The backend only clamps the switcher's page size to 1-100; it does not enforce exactly 25. | The same automation clamps the switcher's `limit` param to 1-100 (default 25 only when missing or out of range), not to exactly 25. A page size of 25 is a convention the new frontend hook must choose and keep, not a number the backend holds for it. | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "int lim = (int) (num(p.limit) ?: 25); if (lim < 1 \|\| lim > 100) lim = 25" |
