---
slice: slice.legal-repository-document-grouped-list-one-call
round: 1
status: done
checked: []
skill_version: git:746d10f0 files:882d9a07
---

# Case review: slice.legal-repository-document-grouped-list-one-call, round 1

Rows checked: 0. One-way rows checked: 0. cases.md section 2 lists no touched action (the change's two
rows, `screen.repository-list.k.speed` and `legal-repository-document.r.the-list-loads-as-the-intake-list-does`,
are a screen case and a thing-level rule with no `feature:`-owning action between them — confirmed by
`grep -rl` across `prd/`: both ids appear only in `prd/screens/part-6-vault.md`, `prd/part-6-vault/legal-repository-document/00-about.md`,
`prd/proofs.md` and the change note itself, never on an action page). Sections 3 to 7 are each `None`
with a reason, and section 1 has no `is two-way: no one is part way through` line. So there is nothing
to list, number or sample, and `checked: []` is correct.

Read: chg.md, cases.md, hard-parts.md in full, plus `finders/code.md`, `finders/scale.md`, `limits.md`
and `decisions-review.md` for the hard-parts evidence trail. Confirmed `prd/screens/part-6-vault.md`
("Nothing of the Repository is built yet") and the two changed rows' pages directly.

Sanity-check of the judge's 4 kept `becomes` decisions (none added a cases.md row or a question):

- `hp.first-groups-picked-by-position-not-open-groups` -> `out of slice`. Its own text (position-vs-open
  group mismatch causing a silent fallback to a per-group call) hits none of `DOOR_WORDS` in
  `.claude/skills/make-decisions/scripts/common.py` (checked all four groups: stored data, deletes data,
  sends to real people, law or privacy, permissions) — it is a client/backend list-ordering mismatch
  that only costs an extra network call, never a wrong row, a send, a stored shape or a permission. The
  fallback path (a group not seeded makes its own call, exactly as every group always has) is unchanged
  and already covered by the rule text. So treating it as a deferrable two-way UI/scale concern, not a
  one-way door, holds.
- `hp.seeded-group-reseeds-on-every-background-refetch` -> `proof`. Matches the rule text added in
  this slice (a later page answer refreshes every seeded group) and the code evidence; the extra,
  content-identical reseed is safe (same rows, no stale flash), so a proof row rather than a question is
  right.
- `hp.groups-and-first-groups-truncated-at-5000-document-cap` -> `out of slice`. Pre-existing cap,
  newly load-bearing for the fast path only, not a new truncation; the book's own speed row already
  defers Repository load/cost targets. Holds.
- `hp.silent-clamp-when-frontend-constants-exceed-backend-caps` -> `out of slice`. Not triggered by
  anything true today (frontend constants 12/25 sit inside the backend's current caps); a future-edit
  coupling, not a today's-behaviour door. Holds.

## Finding: stale v51 evidence behind (not in) hard-parts.md

hard-parts.md's own evidence cells already cite the current `..._52.QA.json` export (confirmed: no `_51`
or `v51` string anywhere in hard-parts.md itself). But the finder files one level under it still quote
the superseded v51 export, which this worktree no longer has (`ls backend/docs/automations/exports/` shows
only `_39.QA.json` and `_52.QA.json`):
- `finders/code.md` code.1 (feeds `hp.first-groups-picked-by-position-not-open-groups`) and code.3 quote
  `..._51.QA.json` verbatim.
- `finders/scale.md` scale.1 and scale.2 quote `..._51.QA.json`, and scale.2 states the backend's caps as
  "`firstGroups` at most 50, `groupLimit` 1–100" — the v51 numbers; the current v52 export (per
  `backend/docs/automations/legal-repository-list-group-rows.md`, updated by commits 33a3eae0/971237ea)
  lowers these to `firstGroups<=20`, `groupLimit<=50`.
- `limits.md` row 16 cites `..._51.QA.json` for the 5000-row cap, and `decisions-review.md` line 50 also
  quotes v51's 50/100 bounds.
- `hard-parts.md` row `hp.silent-clamp-when-frontend-constants-exceed-backend-caps` already caught and
  corrected this itself in its own "why it is hard" prose ("v52's lowered caps; the finder's own quote of
  50/100 was v51's caps, already superseded by v52"), so the stale numbers do not reach the book or the
  `becomes` decision. This is a finder/limits-file staleness issue behind the judge's work, not a fault in
  hard-parts.md's own conclusions — not blocking, reported per instruction, not fixed here.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | hp.first-groups-picked-by-position-not-open-groups | unclear | slice:finders/code.md "List firstKeys = keys.take(fg)" (cites the deleted `..._51.QA.json`); slice:finders/scale.md "firstGroups at most 50, groupLimit 1-100" (v51 caps, superseded by v52's 20/50 per backend/docs/automations/legal-repository-list-group-rows.md) | no | open |
