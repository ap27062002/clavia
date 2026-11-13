# Fix round after review round 2 (Repository)

Findings: `prd-work/review/round-repository-2.md` (r2.01-r2.17). Answers: the foot of `prd-work/pm/request-2026-11-12-repository.md`, newest last. Each owner fixes only its own pages and runs `check.py prd --changed <page>` on each. Never edit `.claude/`.

## Lead's dispositions

- **r2.01: the 7 years count from the day after the End date.** The person said documents are kept "7 years long after expiry", and a document is "Expired from the day after" its End date. So expiry is the day after the End date, and `c.past-seven-years` holds from the 7th anniversary of that day. The same applies when the clock starts from a termination date or from the day Renewal left Auto: the 7 years count from that day, as written. Quote both lines. Make every example agree: set-terminated, the erase example and the condition.
- **r2.02 and r2.03: a typed name that exactly matches a stored name, ignoring case and spaces, takes the stored spelling.** The last line of the request says so: "The stored 'Acme Corp'". The rule lives in one place, `legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored`, which owns the exact test. The document page's typed-name rule says only what the document stores (the stored spelling), and uses `see` for the test. Fix `x.typed-acme-corporation`. Ana's step 14 follows.
- **r2.04:** delete.md drops "5 to 7 seconds" and cites `conv.messages.r.repository-messages-copy-intakes`. The screens row `screen.repository-toast.k.speed` gets the same fix.
- **r2.05: quote the answer itself.** Inner double quotes are fine; K47 passes them, as other rules show. Every rule r2.05 lists quotes the answer words, not only the question.
- **r2.06:** `q.legal-repository-import-clavia-after-delete` becomes one-way, default wait, `who: [engineering]`. A recommended option must not keep ids after an erase that dec.2026-11-12.an-erase-leaves-no-trace forbids. If remembering the envelope needs any kept value, the question says so plainly for the dev team.
- **r2.07:** quote "Yes, for now" on `legal-counterparty-name.r.starts-with-every-name-in-use`. The integrator drops item 4's request to confirm from the change note.
- **Non-blocking:**
  - Fix r2.10 (stale ids in prose), r2.11 (give the hover claim a source in Intake's code, or mark it `ours: yes`) and r2.13 (list the Intake picker's month and year view, with `see`).
  - Fix r2.12 by naming the open fuzzy-score question in Kestrel's steps 8 and 17.
  - r2.08 is the lead's to tell the person.
  - r2.16 is in part 7 and outside this run.
  - r2.17: follow the reviewer's door call.

## By owner

- **repository-thing-writer:** r2.01 (condition and examples on 00-about), r2.02, r2.03, r2.05 (your rules), r2.07, and r2.10/r2.11 where they fall on your pages.
- **repository-writer:** r2.01 (set-terminated and erase examples), r2.04 (delete.md), and r2.05 (set-end-date's Today rule, delete's gone-for-good and takes-its-fields).
- **repository-import-writer:** r2.04 (screens row), r2.06, r2.11/r2.13 (screens and conventions), and r2.17 if it is on your pages.
- **repository-front-pages:** r2.05 on dec.2026-11-13.renewal-none-starts-the-clock-that-day's reason.
- **repository-journey-writer:** r2.12 and Ana's step 14 (after the others).
- **repository-integrator (last):** r2.07's change-note item, then build and the full check.
