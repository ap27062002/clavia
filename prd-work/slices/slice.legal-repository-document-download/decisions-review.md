---
slice: slice.legal-repository-document-download
kind: decision-review
round: 1
reviewer: decision-reviewer-1
judged: f160a81a995107f4dc80bc83fe4ace2b8f7ac5b513e47a5876026d7ace7ce4b6
skill_version: git:3c1df3f5 files:a85c1012
---

# Decision review, round 1: slice.legal-repository-document-download

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 3 |
| two-way doors re-tested | 0 |
| pre-mortems written | 0 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|

No rows: `blind_doors.py` wrote 0 blind copies in `blind-doors/` because this slice has 0 two-way
decisions (0 decision pages name this slice in `prd/decisions/`). There is nothing to blind-test.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|

No findings: there are 0 outcomes (0 decision pages, 0 open questions in `questions.md`) to find a
problem in. The check below is my own read of whether S2 was right to resolve both kept hard parts
without producing an outcome, not a finding against an outcome that does not exist.

## Pre-mortems

No outcomes exist, so no outcome pre-mortem lines apply (an empty slice has nothing that can fail
the way a decision or a question can). In its place, here is a pre-mortem on the skip itself: "It
is 3 months later and S2 was wrong to skip a decision here." The likely way that would show up, and
whether it holds:

- **hp.download-guard-fires-during-undo-hold** would be a missed one-way door if the Undo-hold
  behaviour it describes were still open, or if the quotes it leans on did not say what cases.md
  claims. Checked both quotes against the book, not from cases.md's own text:
  - `legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends`
    (`prd/part-6-vault/legal-repository-document/delete.md:205`): "**If** a save, a download or a
    second delete arrives for a document that is already gone (deleted for good or erased), **then
    the system shall** refuse it..." — "gone" is defined there as "deleted for good or erased"
    only, matching the claim exactly. `status: decided` at line ~213 (not open).
  - `legal-repository-document.delete.r.when-the-delete-is-made` (`delete.md:181`): "...keep the
    document stored and shown to other Legal users" until the Undo message's time is up — also
    `status: decided`, matching the claim that a document inside another user's Undo hold is not
    gone yet.
  - Checked the code quote against the actual file, not just cases.md's rendering:
    `backend/entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json` line 602 contains
    `if (!d.id || num(d.deleteHeldAt) != null) return [ok: false, deleted: true, error: 'This
    document was deleted.'...` verbatim — the guard does fire on `deleteHeldAt` alone, stricter
    than the decided "gone" definition. This is a real gap between decided book rules and today's
    code, correctly a code-and-proof matter, not a new PM question: nothing about the fix needs a
    person's judgment, since the book has already decided what "gone" means and what the server
    keeps doing until the hold ends.
  - Guarded: yes — the hard part becomes a proof row naming the exact behaviour (a download inside
    another user's hold must not be refused as deleted) that a tester can check once built.
- **hp.row-deleted-link-case-has-no-worked-example** would be a missed one-way door if the
  "deleted-link reads as deleted" behaviour for a *list row* (as opposed to an open details page)
  were actually undecided, or if the convention it leans on were still a question. Checked:
  `conv.deleted-link.r.a-deleted-link-reads-as-deleted` (`prd/conventions/deleted-link.md:31`):
  "**While** a screen shows a link whose thing has been deleted, or can no longer be read, **the
  system shall** show a plain deleted state in its place, in words... it shall never show a blank, a
  raw id, or an error that stops the screen." — written generically over "a screen [that] shows a
  link", not only a details page; its own `status: decided`, `decision:
  dec.2026-11-02.playbook-versions-and-history` (line ~39-40), and it is already used by other list
  rows elsewhere in the book (e.g. playbook version lists, `prd/part-2-playbooks/...`). So there is
  no real one-way door being skipped here — this convention already settled, for every screen
  including list rows, before this slice existed; cases.md's reasoning does not stretch a details
  page's own worked example to cover the row case, it correctly points at the convention that
  already covers both.
  - Guarded: yes — the hard part becomes a proof row naming the row-specific behaviour (shown in
    place as deleted, never removed with no trace, never blank) so it can be tested once the two
    `disabled: true, why: NEXT` Download controls are wired.
- A third way the skip could be wrong: if the group/.zip download control
  (`screen.repository-list.group-download-zip`) were actually in scope of this slice and its
  different handling of `deleteHeldAt` (the "group" op in the same automation file silently drops
  held documents from the .zip instead of refusing, per `6af6f0e72b51f02afcc90e53_7.json`'s second
  `code` block) needed its own hard part or decision. Checked `today.md:65`: that control is
  explicitly `not touched` here, `why: "the group .zip's own control; built by
  slice.legal-repository-document-download-group"` — S1 already split it into a sibling slice, so
  it is correctly out of scope for S2's hard-parts and decisions work in *this* slice, not a missed
  door here.

Conclusion: both kept hard parts resolve to already-`decided` book rules whose quotes say exactly
what cases.md and hard-parts.md claim they say, neither is a one-way door (no stored-data shape
change, no message to a real person, no part-way-people change beyond what the existing delete and
convention rules already settle, no deleted data, no money, no law/privacy change, no permission
change — see the per-quote checks above in place of a blind-door table, since there is no two-way
decision page to blind-test), and the one candidate scope question (the group/.zip control) was
already correctly carved out by S1. S2's choice to resolve them straight to proof rows instead of
writing a new decision or question was reasonable. No blocking finding.
