---
slice: slice.legal-repository-details-viewer
kind: decision-review
round: 1
reviewer: fresh reviewer, no decision and no question of this slice
judged: ce6da5120f89f1bbba05e7e1ca77bab356459a118ec011a4893894ee3267bee4
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 1: slice.legal-repository-details-viewer

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 0 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

## Pre-mortems

There are no decisions and no questions in this slice to pre-mortem — `list_open.py` found 0 open
questions, so S3 made no outcome. This section instead reports my own, independent check of that
"0 open questions" claim, done without reading any S2 agent's reasoning first:

- **`cases.md`.** Section 2 ("Actions the change touches") is an empty table — no row names an
  action. Sections 3 to 7 each read `None: ...`, and section 8 ("Questions") reads `None: no
  questions yet.` No row anywhere names a `q.` id. There is nothing in this file that should have
  produced a question for S3 to answer, because S2 found no touched action to begin with: the
  change is "target text kept; the code must follow it" against the gap row
  `missing-screen-control:screen.repository-details.document` — a build-time gap (no `FileViewer`
  mounted yet), not a rule or link S2 needs to re-decide.

- **`hard-parts.md`.** Section 2 ("Hard parts") is an empty table, and every row of section 1
  ("Finders") reads `0` rows. Section 3 ("Prompt list") still shows `todo` in every cell. I read
  this against `today.md`'s own section 7 ("Already true? Answer: part"): both code pieces the
  screen needs — the signed-file URL on the Get answer, and the prebuilt `FileViewer` component
  already used elsewhere (`clavia/chat/MediaViewer.tsx`) — already exist and need no change; the
  only gap is that `RepositoryDocumentPage.tsx` does not yet mount `FileViewer`. A hard-part judge
  finding nothing hard here (no new storage shape, no scale question beyond what `FileViewer`
  already handles, no abuse surface, no who-may change, no link, no history, no part-way people,
  no per-kind behaviour beyond what the prebuilt viewer already branches on, no concurrency, no
  trigger, no data migration) matches what I read directly in `today.md` and in `chg.md` (the
  rule id it adds, `legal-repository-document.r.the-viewer-shows-every-page-read-only`, already
  has `status: decided` wording and quotes the book's own existing 00-about.md page, not a new
  product choice).

- **`chg.md`.** `decisions: []` — the change names no decision for S3 to make. The one id it adds
  (the rule the `screen.repository-details.document` control carries out) is a pre-existing,
  already-decided book rule being connected to its control, not a new fork that needs a door test.

- **`blind_doors.py`** confirms there are 0 two-way decisions and 0 blind copies to re-test, which
  matches 0 decisions and 0 questions. `list_open.py` independently reports `open questions: 0 (S2
  one-way: 0)`.

- **Conclusion:** "0 open questions" is correct, independently re-derived. This slice is a pure
  build gap (mount the existing `FileViewer` with the existing signed-file URL) against an already
  decided book rule, with no new stored-data shape, no permission, no send, no lost history and no
  part-way people in play. There is no one-way door hiding here, and nothing needs to go to the
  person from S3. `questions.md` correctly reads `None: no one-way doors`.
