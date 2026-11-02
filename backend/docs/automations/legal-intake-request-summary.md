---
nebula: 3
slug: "legal-intake-request-summary"
name: "The AI Summary box (Legal Intake | Request Summary)"
summary: "The server writes the whole AI Summary box of an opened request for the signed-in reader: intro, points, and the stored gist. The request page draws what comes and composes no sentence."
entities: [{"kind":"automation","name":"Legal Intake | Request Summary"},{"kind":"automation","name":"Legal Intake | Refresh Summary"}]
planIds: []
updatedAt: "2026-11-02T17:00:00.000Z"
---
## What it does
`Legal Intake | Request Summary` (6ae868b4fbdd550a9a51b0ff) takes `{ id }` (the record id or the number,
`RQ-1234`) and answers `{ ok, error, summary }`, written for the caller on every call and never stored. No model call.

| field | type | the page draws it as |
|---|---|---|
| `summary.intro` | string, always set | the first sentence of the box |
| `summary.points` | `{ lead, text }[]` | one bullet each, `lead` in bold; drawn in the order given, no lead hard-coded |
| `summary.gist` | string or null | the "Where it stands" line, attributed to Clavia; no line when null |
| `summary.gistAt` | epoch ms or null | the time after "Clavia," as `pbWhen` writes it |
| `summary.gistStale` | boolean | not drawn: whether to call Refresh Summary once on open |

`ok: false` with "Request not found" is a missing request and one the caller may not read alike.

## How the app calls it
- Data source "Legal Intake Request Summary" (`e_6ae87130f410ab7b2f20e9a9`, app-7d0745e1e831 global page),
  binding `LEGAL_INTAKE_REQUEST_SUMMARY` in `app/src/data/callables.ts`.
- `useRequestSummary(id)` in `app/src/data/intakeActions.ts`. It re-runs whenever the page re-reads the request,
  its thread or its documents (`readsFrom` in `app/src/lib/data.ts`), so a status, assignee, note, upload or new
  version redraws the facts. No box while the first answer is on its way or on `ok: false`.
- `Legal Intake | Refresh Summary` (`e_6ae566e6417713780ef52057`) is called at most once per open, and only when the
  first answer for that request says `gistStale: true`. Never after an edit in the same visit.
- The page's own `requestSummary()` and the `ai_summary_intro` / `ai_summary_points` branch are gone.

## Proven (2026-11-02, hk2 = 116396, local app on orbit)
| request | box on the page = the automation's answer |
|---|---|
| RQ-1737 | yes: Timing, Latest, Needed ("From you"), Last word ("You:") and the gist |
| RQ-1710 | yes |
| RQ-1418 | yes |
| RQ-1150 | yes: Question and Timing ("Was due 2 days ago. Waiting for legal to pick it up.") |

- An internal note posted on RQ-1737 from the page changed Last word with no reload; the gist kept its time (16:53).
- Opening RQ-1737 again (gist now stale) called Refresh Summary once: the gist time moved to 16:55, and the new line
  does not repeat the internal notes.

## Open on the server
- RQ-1554 is `removed: true`. Get Request (gated) answers "Request not found"; Request Summary still answers its box.
  The page never asks for it (it does not open), but the two gates differ.
- Stored gists written before Refresh Summary v4 still read "new and unassigned, waiting for legal team assignment"
  on requests Clavia handles (RQ-1554, RQ-1710), and `gistStale` is false, so they are not rewritten until new activity.
