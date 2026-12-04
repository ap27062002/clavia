---
slice: slice.lb-1781-non-legal-status-view
kind: decision-review
round: 1
reviewer: lb-build-review
judged: fdde06c549618ae764aa70a470cbd5b2aade9da924974feba9240c963f06ee3d
---

# Decision review, round 1: slice.lb-1781-non-legal-status-view

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 0 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

No outcome: this slice opens no question. The rule it builds is decided by a person already
(dec.2026-12-02.non-legal-status-view-hides-draft-and-archived, Hitansh Chandra, 2026-12-02, `door: two-way`,
agreed, with the PM's words pm:request-2026-12-02-templates-status-menus.md "Hide these details from them"), so
`list_open.py` found 0 open questions and no kept hard part that becomes a `q.` id. Nothing here decides a door:
the change hides two menu rows from a Non-legal person and stores nothing.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

None: no outcome to break. The reviewer re-read the rule, its example
(legal-template.x.nora-sees-no-draft-view: "first the menu reads All Status 7 and Published 7, with no Draft row and
no Archived row; after the share it reads All Status 8, Draft 1 and Published 7, with still no Archived row"), the
screen row screen.templates-list.status-option and the built code (`viewChoices` in listModel.ts, the view menu in
TemplatesListScreen.tsx): the rows follow the list read's own `me.legal` and its counts per status, the button
still reads the chosen view with All Status the default, and the Status cell's own change menu is untouched.

## Pre-mortems

None: no outcome of this slice to fail later. The one risk the slice carries — a stale `?view=draft` in the address
after a share is taken away — is proved by hp.a-stale-view-in-the-address: the person can still pick All Status or
Published, since those rows are always offered.
