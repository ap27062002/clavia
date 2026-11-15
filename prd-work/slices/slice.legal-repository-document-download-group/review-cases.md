---
slice: slice.legal-repository-document-download-group
round: 1
status: done
checked: []
skill_version: git:3c1df3f5 files:a85c1012
---

# Review: slice.legal-repository-document-download-group

0 rows checked, 0 one-way rows checked. `cases.md` sections 3 through 7 (ripple, part-way,
step-kind, history, other) are all `None`: I read `cases.md` myself and confirmed each section's
reason — no touched action has a link to answer, is reached by anyone part way through, edits a
list of kinds with an outside effect, has a history rule naming it or a trigger on what it writes,
and the hard-part judge added no "other" rows. `legal-repository-document.download-group` is the
only action in section 2, and nothing in section 1 names a `one-way` door or a "no one is part way
through" line, so `checked:` is correctly empty — there is no grid row of the kind this method
samples.

With no cases.md rows to review, I instead re-checked `hard-parts.md`'s six `hp.*` rows against
the book pages and code they cite, per method steps 2-4 (does the evidence say what the row
claims, after the change, and is there a Given/When/Then the row's "becomes" column misses):

- `hp.fe-must-carry-full-list-state`: confirmed. `app/src/clavia/repository/RepositoryListScreen.tsx`
  line 888 has the quoted `TODO(feat.repository-download-and-delete): Download ZIP (Legal Repository`
  comment, with the Download ZIP menu item `disabled: true, run: () => {}` — not wired. The
  `GroupSection` component that holds it (lines 835-896) already receives `state: RepositoryUrlState`
  and `today` as props, so the hard part's claim — that wiring it to the bare group value instead of
  the screen's current filters/search/groupBy/today would silently over-broaden the .zip — is live
  and correctly scoped to the FE call this slice builds.
- `hp.book-page-stays-marked-unbuilt`: confirmed. `prd/part-6-vault/legal-repository-document/download-group.md`
  front matter still has `ours: no-code-yet` and `status: draft`, and its body (line 31) still reads
  "Nothing of this is built yet." Matches the row's claim exactly.
- `hp.zip-reads-whole-group-is-edge`: confirmed. The same book page's
  `r.the-zip-reads-the-whole-group` rule is `level: edge`, `status: unknown`, `decision: none`, with
  open question `q.legal-repository-document-zip-reads-the-whole-group` still `status: open`. Correctly
  kept out of this slice.
- `hp.group-over-5000-truncated`: confirmed. `backend/entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json`
  node `n_gdocs` has `"limit": 5000` with no offset loop, unlike the List workflow's own paging
  (`n_doffs`, which builds an `offsets` list at `size = 5000`). The row's "single unlooped fetch
  capped at 5000, no paging" claim holds.
- `hp.held-document-dropped-from-zip`: confirmed. The same workflow's "group" op code has the exact
  quoted line `num(it.deleteHeldAt) == null` filtering `byId`, and `slice.legal-repository-document-download/today.md`
  does carry `o.01`/`d.02` describing the same stricter-than-the-book held-document gap for the
  single-document download. Correctly marked out of slice.
- `hp.full-table-read-per-zip`: confirmed. Node `n_listed` in the group-op workflow calls
  `"automationId": "6af6f0d52b51f02afcc9084b"` (the List workflow) with `"mode": "all"`, and that
  workflow's own `n_doffs`/pagination nodes use `size = 5000`, `"limit": 5000` — matches the cited
  quotes.

Given/When/Then check on the "becomes" columns: for `hp.fe-must-carry-full-list-state`, I tried the
case of a Legal user who has typed a search term but not yet pressed Enter (search still in the
input, not yet in `state`) and picks Download ZIP on a group — the "becomes" (proof) column already
covers this by naming "the screen's current filters, search, groupBy and today" as what the FE call
must carry, so whatever `state` actually holds at click time is what should be sent; no gap found. I
found no Given/When/Then any of the six rows' "becomes" columns fails to cover, and no evidence quote
that does not say what its row claims.

No findings.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
