---
slice: slice.legal-repository-document-delete
kind: decision-review
round: 2
reviewer: decision-reviewer (fresh, wrote no outcome of this slice)
judged: 40f8bd389d0b54adaad96fe54090107f7d5b3c90c45d79c6dd76b5fc1892a082
status: done
---

# Decision review, round 2: slice.legal-repository-document-delete

| measure | count |
|---|---|
| outcomes checked | 2 |
| reference quotes opened | 10 |
| two-way doors re-tested | 0 |
| pre-mortems written | 2 |

Both of this slice's current outcomes are a person's own book decision: each answers a
one-way-door question the maker put to the person (`q.legal-repository-document-delete-when-the-browser-is-cut-off`,
`q.legal-repository-document-delete-stops-part-way`), and each decision page's `decided_by:
Sujal Aggarwal` and `reason:` quote `pm:answers.md` directly. Neither is an agent's own two-way
pick made inside this slice, so there is nothing for `scripts/blind_doors.py` to blind-copy for a
fresh guess (its one file on disk, `blind-doors/dec.2026-11-15.repository-delete-retries-until-done.md`,
is the stale round-1 copy of the now-superseded agent decision; it is not re-used here) — the same
situation `slice.legal-repository-document-delete-edge`'s own round 1 recorded for its reused
decisions. **Two-way doors re-tested: 0, because this slice holds none.** I still re-ran the 7
door tests myself, fresh, against each outcome's own `door_tests:` block (see below), and re-ran
`check.py`'s R9 (book decisions this slice reuses whose text names a door): it reports 0, matching
my own read — neither `dec.2026-10-27.pm-is-the-reference` (cited only as standing authority) nor
`dec.2026-11-02.playbook-delete-and-archive` (cited only as a precedent, not reused as this
slice's own decision) is a book decision this slice is relying on without asking the person.

## My own 7 door tests (fresh, before reading the maker's)

| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer | yes — it fixes exactly when the document, its fields, its import and its file leave storage for good, and whether that moment needs a signal the browser itself must send | no — delete is a brand-new action, nobody is already inside a reminder, run or queue | yes — both options end the same document gone for good, but disagree on whether a crash can leave it stored past when the person believed it deleted | no — nothing leaves the app | no | yes — how long a document (and the personal/business data it holds) survives a crash with no reliable client signal is a retention question | no — who may delete is unchanged |
| dec.2026-11-15.a-delete-that-stops-part-way-retries-then-comes-back-for-a-person | yes — the chosen shape needs a stored signal telling "still retrying" apart from "stuck, needs a person", which today's drafted rule lacks | no — a partial failure is a system retry on one document, not a person mid-flow | no — no option deletes anything beyond what `dec.2026-11-12.a-deleted-document-is-gone-for-good` already decided one-way; the options disagree only on what happens on the way there | no — every option is a server-side state or an on-screen message | no | yes — the options genuinely disagree on whether a stored file or an import row (the counterparty's and the signers' data) can go permanently un-erased with nobody told versus always eventually surfaced; GDPR Art. 17 expects an erase, once decided, to actually happen | no — who may delete is unchanged |

Both rows match what each outcome's own `door_tests:` block in `questions.md` and the decision
page's "Why" say. Both are correctly one-way (`door: one-way`), and both were in fact decided by
the person, not an agent — so there is no `wrong-door` finding to raise here.

## Findings

| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-11-15.a-delete-that-stops-part-way-retries-then-comes-back-for-a-person | wrong-door | Round 1 found the superseded agent decision wrote `law or privacy: no` while the facts said `yes`. The current outcome's own `door_tests` now write `law or privacy: yes, ... the options genuinely disagree on whether a stored file or an import row ... can go permanently un-erased with nobody told ... versus always eventually surfaced ...; GDPR Art. 17 expects an erase, once decided, to actually happen` (questions.md, and repeated in the decision page's "Why"). My own fresh door test above independently reaches the same `yes`. There is no longer a decision to mark `wrong-door` against — the question was correctly escalated and a person decided it. | yes | fixed |
| rv1.02 | dec.2026-11-15.a-delete-that-stops-part-way-retries-then-comes-back-for-a-person | missed-reference-page | The Playbook precedent round 1 found missing (`pm:answers.md "a retry finishes it: the playbook row comes back, and pressing Delete again finishes the job"`, `dec.2026-11-02.playbook-delete-and-archive`, answering `q.obj-lb-playbook-delete-half-done` on `prd/part-2-playbooks/obj-lb-playbook/lb-playbook-archive-delete.md`) is now named by id and quoted word for word in `questions.md` step 3 and `differs_from_reference`, and again in the decision page's "Why". I opened `pm/answers.md:222`, the Playbook book page's question block, and `dec.2026-11-02.playbook-delete-and-archive.md` directly: the quotes match verbatim and the citation is accurate (it correctly notes the two cases are not identical — this slice's automation already auto-retries the file step, the Playbook's does not — before using it as a precedent for shape, not a literal rule to copy). | yes | fixed |
| rv1.03 | dec.2026-11-15.a-delete-that-stops-part-way-retries-then-comes-back-for-a-person | missing-option | Round 1 found no option bounded the retry before surfacing it. The current outcome's option 3, chosen, is exactly that: "retried automatically for a bounded number of attempts, reading as deleted meanwhile ... if it is still not finished after that, it comes back on the list with a message ...". This is what the round-1 pre-mortem asked for. | yes | fixed |
| rv1.04 | dec.2026-11-15.a-delete-that-stops-part-way-retries-then-comes-back-for-a-person | weak-proof | Round 1 found step 10's Given/When/Then never tested a download/open attempt during the stuck window, only search and the switcher. The current step 10 (questions.md) now reads: "Raj searches the list and the switcher for 'Acme MSA', and also opens its old link to try to view or download it, a minute later, still inside the retry window / Then no list, no switcher and no open or download attempt shows or returns 'Acme MSA'". This directly covers the gap; a tester can run it, and it fails if the pick (keeping the row off every list and refusing every read while retrying) is not built. | yes | fixed |
| rv2.01 | dec.2026-11-15.a-delete-that-stops-part-way-retries-then-comes-back-for-a-person | pick-lands-nowhere | The decided rule_text only committed to "retry the rest automatically, for a bounded number of attempts" with no number anywhere. The decision's own "Why" and the question's step 7 say the bound itself is the privacy-relevant guard against an indefinitely stuck, un-erased document ("a bounded number itself (how many attempts, how long) is a detail only a person can set, since it trades a longer silent-retry window against a faster, more visible 'stuck' message" — questions.md step 7; the pre-mortem's own guard is "the bound itself: it must be short enough that a genuinely stuck document surfaces within a shift, not a quarter, and that exact number is for the person to set, not a developer's own default" — questions.md step 9). This finding was handed to the person after round 2 (`## Open findings`). Closed as the person's own answer: Sujal Aggarwal answered in the lead's chat on 2026-11-15 that the bound is 3 attempts; the decision page's `chosen` and `rule_text` and `chg.md` section 3 now read "for 3 attempts" / "those 3 attempts" (`name_decisions.py`, re-run 2026-11-15). The gap the finding named — a shape with no number — no longer exists. | yes | fixed |

## Pre-mortems

- It is 3 months later and `dec.2026-11-15.a-cut-off-browser-still-deletes-on-the-servers-own-timer`
  failed. The likely reason: the server's own scheduling node (`n_sched`) that this decision relies
  on is itself the thing that fails to fire — not the browser — because the scheduled erase and a
  manual "now" erase from leaving/closing race with no lock between them (the cancel step runs with
  `fallbackMode: CONTINUE`, so a failed cancel does not stop the "now" erase that follows it), so
  the document is erased twice, or the schedule is lost entirely in the race and the document
  silently survives with nobody told. Does the outcome already guard against it? Not itself — but
  this exact risk is already named and kept open in this slice's own `hard-parts.md`
  (`hp.now-vs-scheduled-erase-race`, `hp.leaving-page-close-reliability`), both explicitly sent
  `out of slice: slice.legal-repository-document-delete-edge` rather than silently dropped, so the
  gap is tracked, just not by this decision. Not a new finding here.
- It is 3 months later and `dec.2026-11-15.a-delete-that-stops-part-way-retries-then-comes-back-for-a-person`
  failed. The likely reason: engineering picks an un-reviewed retry bound at build time (say, 2
  attempts over 10 seconds) because no number was ever agreed, and it is far too short for a real
  storage-provider outage; documents that would have cleared on their own now surface as "could not
  be fully deleted" during ordinary brief slowness, training Legal users to press Delete again
  reflexively, which doubles load on the erase chain during exactly the outages it is meant to
  survive. Does the outcome already guard against it? No at the time of round 2 — see rv2.01,
  which is why that finding was handed to the person; it is now closed as the person's own answer
  (3 attempts), set out above.
