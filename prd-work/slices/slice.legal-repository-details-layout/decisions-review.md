---
slice: slice.legal-repository-details-layout
kind: decision-review
round: 1
reviewer: fresh-reviewer
judged: 1175c38e423d0ca466f6ef7c84ee1bd0935c5fa6699eab718bdd80b8828a7d16
skill_version: git:a264ba28 files:829bc25f
---

# Decision review, round 1: slice.legal-repository-details-layout

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 0 |

There are no outcomes to review: `cases.md` section 8 has no open questions ("None: no questions yet"),
and `questions.md` already says "None: no one-way doors". `blind_doors.py` wrote 0 blind copies,
confirming 0 two-way decisions exist for this slice. So there is nothing for a maker to have decided,
and nothing for this review to try to break.

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

(no two-way decisions in this slice — table intentionally empty)

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

(no findings — no outcomes exist to find fault with)

## Pre-mortems

No outcomes exist, so no outcome-level pre-mortem applies. Independently re-checking the one place
a one-way door could have been missed — the 3 kept hard parts in `hard-parts.md` section 2 — against
the door words (stored data shape, a data move, personal or private data, a right/role/who-may change,
a new limit or cap, lost history, a send that leaves the app, money, law, deleting data, people part
way through a run):

- `hp.escape-close-nearest-first-is-only-a-flag` — becomes `out of slice: slice.legal-repository-field-edit`.
  It is about which Escape handler calls `preventDefault()` first; it touches no stored data, sends
  nothing, deletes nothing, changes no permission, and is not decided by this slice at all (it is
  carried to a later slice as a contract note). Pre-mortem: a later ticket (LB-745/749/750/752/753/756)
  forgets to call `preventDefault()` and Escape falls through to the list-close handler. That is a risk
  for the *later* slice to guard, not this one — and the hard part already names it as a contract for
  those tickets to pick up. Not a one-way door of this slice.
- `hp.scroll-not-restored-on-return` — becomes a `proof`, not a decision. The behaviour it fixes
  (scroll position is not required to be restored) is already the plain reading of
  `legal-repository-document.r.the-details-page-opens-in-place`, which names filters, search, grouping
  and sort and nothing else. No stored data is reshaped, nothing is sent, nothing is deleted, no
  permission changes, and no one is mid-run through anything. Pre-mortem: a reviewer three months from
  now reads "as they were" broadly and files a bug that scroll should have been restored. The proof
  row heads this off by stating plainly that scroll position is not required. Not a one-way door.
- `hp.no-focus-return-after-close` — becomes a `proof`. Keyboard focus landing on a focusable list
  element instead of the document body is a pure UI/accessibility behaviour: no stored data, no send,
  no deletion, no permission or money/law dimension, and no part-way state. Pre-mortem: a keyboard-only
  user loses their place after Escape/Back/Close and files an accessibility complaint. The proof row
  requires focus to land on a focusable element, which guards against exactly that. Not a one-way door.

None of the 3 kept hard parts, and nothing else in `cases.md` or `hard-parts.md`, touches stored data
shape, a send to real people, a part-way state, deleted data, money, law or permissions. "0 open
questions" is confirmed independently: there is nothing in this slice that required a person's decision.
