---
slice: slice.legal-repository-document-grouped-list-one-call
kind: decision-review
round: 1
status: done
reviewer: decision-reviewer
judged: 32b1567c9b481f88bf209990fae39353642f6a43a866495c5bf0769b91d22f82
skill_version: git:746d10f0 files:882d9a07
---

# Decision review, round 1: slice.legal-repository-document-grouped-list-one-call

This slice has 0 decision pages (`prd/decisions/` has no page naming this slice id; `grep` confirmed)
and 0 open questions (`questions.md` says "None: no one-way doors"; `chg.md`'s `decisions: []` agrees).
There is nothing a decision-maker picked for a fresh reviewer to re-test. This round instead
re-examines the 4 kept hard parts in `hard-parts.md` whose `becomes` disposition turns them into a
`proof:` target or an `out of slice:` note, since that reclassification is new since the last review.

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 3 |
| two-way doors re-tested | 0 |
| pre-mortems written | 2 |

## Blind door tests
none: no two-way decision pages exist for this slice

## Door-word re-check on the 4 kept `becomes` dispositions
Re-ran the same check the case-reviewer and judge already ran, independently, against
`DOOR_WORDS` (stored data reshaped, personal/private data, a right or role that changes, lost
history, a send that leaves the app):

| hard part | becomes | door words found | agree |
|---|---|---|---|
| hp.first-groups-picked-by-position-not-open-groups | out of slice: slice.legal-repository-document-grouped-list-first-groups-track-open-state | none (group ordering only) | yes |
| hp.seeded-group-reseeds-on-every-background-refetch | proof: a content-identical background re-read still re-seeds every seeded group's batch 0 | none (UI re-render only, confirmed no stored-data change) | yes |
| hp.groups-and-first-groups-truncated-at-5000-document-cap | out of slice: slice.legal-repository-document-grouped-list-scale-hardening | none (a read-limit/count-completeness issue, not privacy or law) | yes |
| hp.silent-clamp-when-frontend-constants-exceed-backend-caps | out of slice: slice.legal-repository-document-grouped-list-scale-hardening | none (a numeric clamp with no stored, personal or sent data) | yes |

## Reference quotes opened
- `app/src/data/repository.ts:952` — confirms `staleTime: 0` on the page's List read, backing hp.seeded-group-reseeds-on-every-background-refetch.
- `app/src/clavia/repository/RepositoryListScreen.tsx:1245-1249` — confirms the `seededWith.current` reference-identity guard, same hard part.
- `backend/docs/automations/exports/6af6f0d52b51f02afcc9084b_52.QA.json` — confirms `int fg = Math.min(20, fgIn)` and `List firstKeys = keys.take(fg)`, backing hp.first-groups-picked-by-position-not-open-groups and hp.silent-clamp-when-frontend-constants-exceed-backend-caps.

All three quotes say what the hard-parts rows say they say. No `quote-does-not-say-it` finding.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

(none)

## Pre-mortems
- It is 3 months later and hp.seeded-group-reseeds-on-every-background-refetch's "kept, proof" disposition
  failed: a background refetch with unchanged `groupRows` caused a visible flash or duplicate rows in
  production. Does the outcome already guard against it? Yes — it is written as a `proof:` target
  (not dropped), so `write-proofs` must turn it into a Given/When/Then row before this slice's build is
  called done; nothing closes it silently.
- It is 3 months later and one of the 3 "out of slice" hard parts (first-groups-vs-open-groups,
  the 5000-document cap, the silent frontend/backend clamp mismatch) turned out to be a real bug
  this slice shipped, not a separate slice's problem. Does the outcome guard against it? Partially —
  each is named as its own slice id to pick up later, but nothing in this slice's own proofs.md
  catches the symptom if that later slice never gets scheduled. This is a reasonable risk to accept
  given none of the 4 are a one-way door (no stored-data, privacy, permission, history or send
  door word applies), but it is not a zero risk.
