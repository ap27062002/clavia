# integrator notes (Templates run of 2026-11-26)

## Wave 0: the change note (2026-11-27)

Wrote `prd/changes/open/chg.2026-11-26.templates-feature.md`. No book page was written. build.py and a
whole-book check were not run (wave 4).

- added: 1,114 ids, every one fixed by name in `prd-work/plan-templates.md` (§A, §1.1, §1.2, §2, §2.2,
  §4.1, §4.4, §5.1, §5.3, §6, §7.2, §7.3, §10, §16.1). None is defined in the book today, so K65 reads
  the note as not started.
- changed: 105 ids, all defined today: the rows the plan rewrites, the rows kept with `status: removed`,
  the old ids of the six renames, and the part-1, 4, 6 and 9 rows of plan §10 rows 1 to 18.
- removed: [] (plan §12.2 wave 0, K65).
- `check.py prd --changed prd/changes/open/chg.2026-11-26.templates-feature.md`: exit 0, every block 0.

## What every writer must know (K65)

From the moment the first added id lands (wave 1's thing pages), K65 blocks until **every** added id
is defined. A writer who drops, renames or merges a plan id writes it here or in its own notes file;
the integrator then changes the note. Ids a writer adds beyond the plan do not break K65.

## For wave 4 (my own list)

1. **Renames.** The old ids of the six renames are under `changed` now (K65: `changed` may name only a
   defined row), and the new ids under `added`. Once `rename_ids.py` has run, take the old ids out of
   `changed`: `legal-template.reclaim-as-version`, `legal-template.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version`
   (its new id, `legal-template.reclaim-into-the-draft.r.a-closed-or-idle-session-becomes-a-version`, goes
   under `changed`), `screen.templates-list.publish`, `screen.templates-list.open-in-word`,
   `screen.template-page.create-draft`, `canvas.r.it-takes-two-of-the-five-kinds-a-turn-can-card`,
   `chat-turn.r.three-card-kinds-leave-the-chat`.
2. **Rows a draft page may delete instead of marking removed.** Every row under `changed` must still be
   defined at the end. If a writer deletes one (for example a `legal-template.update` row or a conflict
   row) rather than giving it `status: removed`, take it out of `changed`.
3. **Ids the plan did not fix, so not listed:** the decision that answers
   `q.legal-template-request-type-picks-nothing` again (§A Q4c); the history rows
   (`legal-template.history.*`); the "Draft from <template>" row on `screens/part-4-requests.md`; the
   glossary words; screen cases beyond `screen.templates-list.k.empty-states` and `.k.filter-cleared`.
   Add each to `added` when it lands, if it is new.
4. **Ids I inferred from the book's pattern:** `kind.legal-template-placeholder-style` (the kinds page id),
   the ten `q.feat-<feature>-load-and-cost` ids (`q.feat-templates-list-load-and-cost` and so on, as
   `q.feat-repository-list-load-and-cost`), and `screen.question-card` (the screen of plan §10 row 10).
5. **27 controls are in plan §5.1 and not in §16.1** (for example `screen.template-comments.*`,
   `screen.templates-range-calendar.*`, `screen.template-share-dialog.*`, `screen.template-page.wording`).
   They are in `added`; the screens writer must define them, or say so.
6. The five journeys the journey writer rewrites are not ids K65 reads; they are named in the note's
   prose only.
7. The narrow check printed `R34 report 1 check-crashed`. It is a report, not from this note; look at it
   in the full run.

## Wave 4, round 1 (2026-11-27)

`test_checks.py`: ok. Then build, full check (`prd-work/check/round-templates-1.txt`), fixes, again
(`round-templates-2.txt`, `round-templates-3.txt`). The writers were done, so I fixed the blocks myself.
`prd/journeys.md` was not touched (J1, J3, J4, J9 are the journey writer's).

| check | was | now | fix |
|---|---|---|---|
| K65 | 7 | 0 | change note: the 7 renamed or deleted ids out of `changed` (and `legal-template.reclaim-into-the-draft`, which is under `added`); the 1604 ids the writers added beyond the plan, plus 14 of mine, under `added` (every id defined now and not on main); the 50 rows defined on main whose words the writers changed, under `changed`; the 16 rows writers deleted under `removed`; five cut ids in the table filled in (`feat.template-page.scope.wording` and four more); three rows' page moved to reclaim-into-the-draft.md; §2 prose redone (counts, renames listed old -> new, the "not listed" paragraph gone) |
| K24 | 26 (16 known) | 16 | kinds-legal-template-placeholder-style.md: each row now quotes one cell at a time (two sources split by " · ") |
| K85 | 2 | 0 | open-in-editor.md and reclaim-into-the-draft.md prose name the 31 Oct decision in words, not by id |
| K42 | 1 (+1 from my K85 fix) | 0 | kinds-chat-artifact.md sentence reworded; open-in-editor.md reworded so it does not copy reclaim-into-the-draft.md |
| K12 | 1 | 0 | chat-thread/00-about.md actions table: `template` row for chat-thread.template-thread |
| K26 | 10 | 0 | update.md and restore-a-version.md: new unknown rules `.r.a-save-and-its-suggestion-marks-land-together` and `.r.a-restore-lands-whole-or-not-at-all`, one open two-way question `q.legal-template-a-draft-write-that-stops-part-way` (on update.md), one example each, and their part-done / call-fails rows; field add and rename: n/a rows as field delete has (one template row, one save); accept and reject: the outside case is n/a (nothing leaves the app; the Editor learns only in Activity), so input-while-busy is not asked |
| K96 | 26 (25 known) | 25 | canvas/open-template.md: numeric-range row -> canvas.open-template.r.it-opens-on-the-latest-draft-or-the-published-version (vi is left empty) |

Left: INV1 48 (main 52), INV2 124, INV3 18, INV4 7, INV5 67 (all as on main), and J1 4, J3 8, J4 26, J9 33 (journey writer).
