# Fix round after review round 3 (Repository), the last round

Findings: `prd-work/review/round-repository-3.md` (r3.01-r3.17). Answers: the last three lines of `prd-work/pm/request-2026-11-12-repository.md`. There is no fourth review. Any blocking finding left after this round goes to the person with its evidence. So fix exactly what is listed, and run `check.py prd --changed <page>` on every page you touch. Never edit `.claude/`.

## Lead's dispositions

- **r3.01:** the counterparty list takes Intake names only from submitted requests ("Only once the request is submitted"). Fix the first-fill rule, `r.names-only-never-removed` and `r.which-records-feed-the-counterparty-list`.
- **r3.02:** fix `word.counterparty-list` in the glossary:
  - names are stored, never removed;
  - an arriving or Intake name that approximately matches takes the stored name;
  - a typed name adds nothing only on an exact match, ignoring case and spaces, and is otherwise stored new;
  - Intake names join only from submitted requests.
- **r3.03: "From the new expiry".** Any End date change re-works the clock. The day Renewal left Auto (`f.auto-renewal-ended-on`) counts only while the End date it was set against stands. A later End date edit clears it, and the 7 years count from the new expiry, the day after the new End date.
  - A termination still counts from the termination date until it is undone. If its End date changes while it is terminated, the termination date still governs.
  - Decided under a new one-way decision `dec.2026-11-13.an-end-date-change-reworks-the-clock`, decided_by Hitansh Chandra, quoting the last-three-lines answer.
  - Thing writer: `c.past-seven-years` and the fields. Repository-writer: set-end-date writes and clears the field. Front-pages: the decision page.
- **r3.04:** pick one home for a Clavia document's Signed date. The request's §2.1 table says "Read from the document, or from DocuSign". That is a table row, so K47 cannot quote it; quote the bullet or answer that says the same, or else make the rule unknown with an engineering question, recommended DocuSign's completion date. Make `r.a-value-not-found-stays-blank` `see` it, with no second answer.
- **r3.05: "Dev Team" on the document's own address.** Open a two-way engineering question, `q.legal-repository-document-its-own-address`, recommended: yes, as Intake's requests have one, and a deleted document's address shows it as deleted. Every rule, example, screens row and journey step that says a document has, or has not, an address becomes `unknown` under it, or names it.
- **r3.06: "Dev Team" on when the delete is done.** Make `q.legal-repository-document-delete-when-the-browser-is-cut-off` (or a renamed, broader question) one-way, `who: [engineering]`, default wait, covering when the delete is actually done. Keep what the person decided: Undo while the message shows; leaving, opening a document or closing the browser deletes; gone for good once the message goes. The decided delete rules must not say "nothing is sent" or "the browser sends it"; that part becomes `unknown` under the question. Fix `feat.repository-download-and-delete.step.undo` to match.
- **r3.07:** each rule quotes the words it fixes: "D Mon YYYY"; all six step names; and the line texts under the custom-range calendar. If a line sits only in a request table, say so and make that part `ours: yes` or a question.
- **r3.08:** `q.legal-repository-document-when-the-24-hours-start` becomes one-way, `who: [engineering]`, default wait.
- **Non-blocking:** fix r3.09 (the replaced "only scrolls" quote on the range-calendar row and anywhere else), r3.10 and r3.12 where they fall on your pages. The rest (r3.11, r3.13-r3.17) go to the final report as open items unless they are a one-line fix on your page.

## By owner

- **repository-thing-writer:** r3.01, r3.03 (condition and fields), r3.04, r3.07 (`r.dates-read-d-mon-yyyy` and `r.a-custom-range-includes-both-ends`), r3.08, and r3.12 and r3.05 where they fall on your pages.
- **repository-writer:** r3.03 (set-end-date), r3.05 (delete examples), r3.06 (delete rules), and r3.10 where it falls on your pages.
- **repository-import-writer:** r3.05 (the screens row), r3.07 (`check.r.the-six-steps-in-order`), and r3.09 (`screen.repository-end-date-calendar`).
- **repository-front-pages:** r3.02, r3.03 (the decision page), and r3.06 (`step.undo`).
- **repository-journey-writer (after the others):** r3.05 (Kestrel step 21), and any step the fixes change.
- **repository-integrator (last):** the change note, build, full check, `--done`, and the Step 9 reader re-run.
