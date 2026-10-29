# repoint-note

Job: write `prd/changes/open/chg.2026-10-29.intake-moves-to-legal-objects.md`, the plan for
documenting both data layers and marking the `OBJ_lb_*` one superseded. Nothing else was written.

## What I wrote

- `prd/changes/open/chg.2026-10-29.intake-moves-to-legal-objects.md` (created `prd/changes/open/`)
- this notes file

No page, decision, answer row or inventory was touched. Verified: a full
`check.py prd --inventory prd-work/inventory.json` run after writing the note is identical to
`prd-work/check/round-7-after-merge.txt`, line for line, apart from the four D-check lines (round 7
was run with `--done`, mine without). The note adds 0 to K01, K02, K03, K05 and K65.

## The skill files really did change; what mattered

Read the current `SKILL.md` (Way 3), `STRUCTURE.md`, `CONTRACT.md`, `book/templates/change-note.md`,
and the relevant bodies of `check.py` rather than trusting the descriptions.

- **K68 is new** and does exactly what `CONTRACT.md` line 118 says. It reads 11 row stores including
  `screen_texts`, and skips case rows. It fires on 5 screen-text rows on the four target pages.
- **K65's `removed` test is `id not in defs`.** A page kept with `status: removed` keeps every id in
  `defs`. So the change block's `removed:` list has to be empty, or the note self-blocks as
  half-applied the moment an added row lands. Every superseded row is a `changed` row whose change is
  its status. This is the single most important shape decision in the note and is written out in §3.2.
- **INV1 has no status test.** Only `ours: no-code-yet` is skipped. `CONTRACT.md` says K13 skips a
  removed action page and says nothing of the kind for INV1. So `status: removed` cannot clear the 3
  INV1 rows. Written up in §3.3 with the three routes.
- **K22 blocks a rule that is not in its action's file.** So a decided rule cannot be moved to a
  `legal_*` page keeping its id — it must be rewritten under a new id and the decisions' `changes`
  lists rewritten with it. §3.7.
- **K24 reads removed pages like live ones**, so the 55 broken citations must be fixed even on pages
  being retired.
- Change notes live in `parse.SKIP_DIRS`, so K24 does not read the note's own quotes. I still quoted
  only lines I opened.

## Numbers I measured rather than guessed

`prd-work/check/round-7-after-merge.txt` was run against `prd-work/inventory.json`, which is
byte-identical to `inventory-start.json`. Re-run against `prd-work/repoint/inventory.json` the INV
block is much worse than round 7 shows:

| check | round 7 (old inventory) | against the new inventory |
|---|---|---|
| INV1 | 3 | 3 |
| INV2 | 0 | **15** |
| INV3 | 0 | **14** |
| INV4 | 0 | **9** |
| R11 | 4 | 27 |
| R12 | 4 | 24 |

Row counts, from `parse.py` over the book: 352 defs on the 7 superseded pages, 33 on the 4 superseded
kinds pages, 71 on the 4 target pages. 80 rules in the book: 67 on the superseded pages, 13 on the
target pages. 96 control ids on `screens/part-4-requests.md`; the new inventory gives 0 Intake
controls. 132 top-level fields across the 6 `legal_*` entities.

## Things a later agent should not have to rediscover

1. **`Legal Intake | Update Field` is the code for three of the four target pages** — `assignee`,
   `followers` and `removed` are all cases in one switch, and its input description lists all 20
   fields it accepts. `Legal Intake | Change Deal Team` is add-stakeholder's. So all four pages lose
   `ours: no-code-yet`.
2. **The new delete is soft, with an Undo.** That contradicts `dec.2026-10-28.delete-is-a-hard-delete`,
   a one-way door the PM closed expressly on 2026-10-28 with the retention tension written into the
   decision page. Raise it; do not re-decide it.
3. **Followers and the deal team are per person now, but stored as arrays on the request**, not the
   separate record the two 2026-10-28 one-way doors chose. Same shape of finding: half-satisfied,
   half-contradicted. One question covers both doors.
4. **`legal_request.status` already has `cancelled`**, so the decided target rule
   `obj-lb-request.lb-intake-change-status.r.cancelled-is-a-target` can become `today`.
5. **Every Legal automation file on disk is version 0 while `deployedVersion` is 1.** R34 only fires
   the other way (saved ahead of deployed), so nothing warns that these rules would be written from
   code older than what runs. Re-export before writing rules from them.
6. **`prd-work/notes/screen-controls.md` is a record of the old frontend.** I did not use a single
   line number from it.

## Skill problems found (for `notes/skills-todo.md` / `skills_todo.py`)

The script `../check-today/scripts/skills_todo.py` was not in this checkout, and I was told to write
only two files, so I did not add rows. Whoever runs the last step of `write-prd` should add these
three, status `open`:

| step | what went wrong | smallest fix |
|---|---|---|
| `INV1` | INV1 reads an action page with `status: removed` like a live one, so a superseded page can never pass it. K13 already skips such a page and `CONTRACT.md` says so | make INV1 skip a page whose `status` is `removed`, exactly as K13 does, and plant the fault in `test_checks.py` |
| `readers/unifyapps` | the reader found 26 screen controls and not one Intake control, though `data/callables.ts` holds four `LEGAL_*` callables with real `automationId` values. A control's handler is two hops away (`intakeActions.ts` wrapper → `callables.ts`), and the reader does not follow it | follow a control's handler through a wrapper module into `callables.ts` and out to `automationId`; add a fixture with that two-hop shape |
| `R34` | R34 reports only a definition saved *ahead* of the deployment. All 20 Legal automation files are version 0 with `deployedVersion` 1, which is the more dangerous direction and is silent | report the reverse gap too (saved behind deployed), as its own report line or as a second R34 message |

Also worth one line, lower priority: the reader produces kind rows for `type`, `source` and `kind`
pick lists but not for other `single-select` fields (`status`, `pipe`, `handling`, `waitingOn`,
`paper`), nor for a free-string discriminator like `legal_activity.ev` whose values are written by
automation code. 32 values had to be read by hand.
