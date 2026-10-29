# Notes: screens-writer (2026-10-28)

Owns `prd/screens/part-4-requests.md` and nothing else. Created `prd/screens/`.

## What the page holds

| what | count |
|---|---|
| screens | 5 (intake-list, request-form, request-page, requester-portal, request-artifact) |
| control rows the code has today | 84, the whole of `prd-work/notes/screen-controls.md`, ids unchanged |
| target control rows (`target, no code yet`) | 10 |
| rows in total | 94 |
| rows naming an action id | 18 |
| rows whose action reaches an automation today | 11 |
| rows that are stubs (`no action:` with the exact toast) | 4 |

By screen, including targets: intake-list 33 (28 + 5), request-page 43 (39 + 4),
request-form 12 (12 + 0), requester-portal 4 (3 + 1), request-artifact 2 (2 + 0).

The 11 that reach an automation: change_status x3 (row Mark as Completed, row Reopen, the shared
status menu option), route_request x2 (the list's assignee menu, the request page's More menu),
check_details x2 (More menu, Check again), post_activity x3 (composer Enter, the composer's send
button, the requester view's Send Answer), create_request x1 (the form's Submit Request). No other
row names an automation. The target rows name four target actions (follow, delete, assign,
add-stakeholder) and one live one (change_status, for Cancelled); the remaining three targets say
`no action:` because a view, a filter and a tracker step change only what is on screen.

## Writing choices worth knowing

* **Sources.** Every row cites `fe:` (rooted at `../app/src`, so the `app/src/` prefix of
  `screen-controls.md` is dropped) or, for a target, `pm:request-2026-10-28.md`. The source format
  forbids a double quote inside the quote and splits cells on ` · `, so where the verified quote held
  either, a quote-free and dot-free substring of the **same line** was used instead. The line numbers
  are the verified ones, untouched. A script re-opened every file and matched every quote on its line.
* **`screen.request-page.status-button` calls nothing.** The verified list says it opens the status
  menu; the menu's options are `screen.intake-list.status-option` (`common.tsx:221`), which is the row
  that calls change_status. Plan §4a lists `screen.request-page.status-button` as a `started_from` of
  `obj-lb-request.lb-intake-change-status`. **request-writer should name the option row, not the
  button row**, or the book will claim a button calls an automation it only opens a menu for. K44 is
  satisfied either way, because both ids are defined here.
* **`screen.request-page.assignee-option` and `screen.intake-list.assignee-option`** are two target
  rows for one target action (`obj-lb-request.assign`), as plan §4b asks, because the two assignee
  buttons are two controls in the verified list.
* **Cancelled** is hosted inside `screen.intake-list.status-option`, the menu the list and the request
  page share, and its id is `screen.request-page.status-option-cancelled` as the plan names it.
* **Dead code** is recorded as prose: `compare.ts` and `CompareDialog.tsx` are imported nowhere, so the
  page defines **no compare control**.
* **No row from `clavia/screens/RequestsScreen.tsx`.** It is Contracts on the old `/requests/*` route.
  The page says so in its opening lines.

## Ids the plan's rename map wanted that the verified list does not have

Three of the 15 renames in plan §8 point at a target the plan itself wants, so the name exists here
only as a target row; the rest land on verified ids. None of the 15 **old** names is defined here.

* `screen.requester-portal.open` -> the plan renames it to `screen.request-page.more-requester-view`,
  which the verified list has. Nothing on the portal opens the portal. Correct as planned.
* `screen.request-artifact.answer` -> dropped, as the plan says. The one-tap answer chips are chat
  turns, not Intake controls. **No row for it here.**
* `screen.request-page.say` -> becomes two ids, `screen.request-page.say-send` (:602) and
  `screen.request-page.say-box` (:588). Both are here.
* `screen.request-page.say-kind` -> becomes three ids, `say-reply` (:86), `say-comment` (:92),
  `say-note` (:98). All three are here.

Nothing else was asked for and missing: every other rename target is one of the 84.

## Still open after this page (not mine to fix)

* K03 lists 24 ids this page or a front page names that no page defines yet: the five live action ids
  and the four target action ids (request-writer and activity-writer, same wave), and the 15 stale
  `screen.*` ids still on the six feature pages plus `screen.request-artifact.answer` (front-pages,
  wave 2). All 94 control ids on this page are defined here.
* K27 wants `actor.link-guesser` in a who-may example. That lives on an action page.
* R12 will list four inventory browser-only controls with no row here:
  `screen.bot-turn.copy`, `screen.bot-turn.more`, `screen.user-turn.copy` and
  `screen.template-page.open-in-word`. They belong to part-1-chat and part-3-templates, which this run
  does not write. The two Intake ones, `screen.request-page.download` and
  `screen.request-page.open-in-word`, keep the inventory's ids and are rows 84-of-84 material.

## What I believe is wrong in screen-controls.md

Nothing in its 84 rows: every id, label, file, line and quote held when re-checked. Four smaller
points, none of them a changed row.

1. **Its `calls` column for the four stubs says `stub:`**, which is not one of the four shapes
   `CONTRACT.md` allows in an action cell. On the page each became `no action: a stub. ...` with the
   exact toast. A note for whoever reads the file next, not an error in it.
2. **`screen.request-page.open-in-word` cites :818** (the label span) while its `onClick` is at :816.
   Both are true of the same button; the page cites :818 for the words and :816 in the stub note for
   the call. The stub table in `screen-controls.md` says :816 already.
3. **`screen.request-page.upload-document` cites :698** (the words) and its stub table :694 (the
   toast). Same button, both correct; the page cites both.
4. **The line numbers in the "Controls the PM described" section are not all re-checked.** Spot checks
   held (`common.tsx:45` the four statuses, `IntakeListScreen.tsx:49` the four filter keys,
   `RequesterPortal.tsx:132` the one-item step list, `RequestPage.tsx:694` the `rqp-addsh` class), so
   the eight absences the 10 targets rest on are sound. The page rests them on the PM walkthrough and
   `dec.2026-10-28.prototype-is-the-target`, not on those line numbers.

## Round-2 fixes (2026-10-28, same day)

**r1.27 — resolved as a target row, on the code.** The request page's "⋯" menu holds exactly four
items today: `fe:clavia/intake/RequestPage.tsx:871-874` (Run the routing rules again, Check what is
missing, Open requester view, Copy link), and the array closes at `:875`. `grep -n "Mark as Completed"`
over `RequestPage.tsx`, `common.tsx` and `RequesterPortal.tsx` returns nothing; the words exist only on
the list's row kebab (`IntakeListScreen.tsx:372`). So it is not a verified control. It is also not
`out`: `dec.2026-10-28.prototype-is-the-target` chose "all of them are targets", the PM lists it
(`pm:request-2026-10-28.md:91`) and the prototype has it on the request-page menu
(`proto:src/modules-work.js:4127`, beside the list one at `:2773`). New row
`screen.request-page.more-mark-completed`, `target, no code yet`, hosted inside
`screen.request-page.more`, calling `obj-lb-request.lb-intake-change-status` — a shortcut to a move the
app already makes through the status menu, not a new behaviour. It needs no new rule beyond
change_status's own.

**r1.30 — the exclusion now carries its evidence.** The opening prose quotes
`fe:clavia/Shell.tsx:21` ("Contracts is the module once called Requests;") and the rail entry
`fe:clavia/Shell.tsx:30` for `/requests`. Both verified on their lines.

**New counts: 95 rows = 84 verified + 11 targets.** request-page 44, intake-list 33, request-form 12,
requester-portal 4, request-artifact 2. Rows naming an action: 19. Rows reaching an automation today:
**still 11** — the new row is a target, and the automation it names is already counted.

**Not mine, still open:** INV1 fails for 3 actions because the inventory's rows carry no
`started_from` at all (`f.reader-missed-controls`); the control ids the action pages cite are the
verified ones this page defines, so K44 passes and only INV1's inventory comparison fails. The r1-note
worry about `screen.request-page.status-button` is gone: request-writer cites
`screen.intake-list.status-option`, the option row, which is correct.

## PM answers carried in (2026-10-28)

**`screen.intake-list.row-reopen` — kept as a row, marked for removal.** The row still carries what the
control does today (`fe:clavia/intake/IntakeListScreen.tsx:373`) and still names
`obj-lb-request.lb-intake-change-status` in its action cell, because that is what it calls. Its `where`
cell now says it is **a control the PM has decided to take off the menu**, quoting
`pm:answers.md:12 "no: Done is the end, and Reopen is taken off the row menu"`, and says why it can
only fail: the status automation's own move table gives Done no onward move, which I read on the line
rather than taking on trust —
`be:entities/WORKFLOW_DEFINITION/6ae1a2dedd4a2e2af4580aec_1.json:919 "'waiting': ['progress', 'done'], 'done': []]"`.
The action cell is left as the bare action id on purpose: K14 splits an action cell on `, ` and ` or `,
so a caveat written into that cell fails the check. The caveat belongs in `where`.

**`screen.request-page.status-option-cancelled` — now a decided target.** Sources are
`pm:answers.md:14 "add it, and allow it from New, In progress and Waiting but not from Done"` first,
then the walkthrough line as before. The row no longer implies the option always appears: it says the
option is offered from New, In progress and Waiting only, so the shared menu shows four options on a
Done request and five on every other. Still a target, because the stored value does not exist.

**`q.obj-lb-request-routed-status` — prose, no row.** Clavia moving the status when it starts work has
no control behind it, so the Controls preamble says so in one sentence and points at the action page
(`pm:answers.md:13`). No control row was invented for it.

**Counts unchanged by these two edits: 95 rows = 84 verified + 11 targets**, 19 naming an action, 11
reaching an automation today, 4 stubs. The only row whose status changed is Reopen, which is still one
of the 84.
