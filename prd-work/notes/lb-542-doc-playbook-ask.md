# LB-542 notes: Playbook and Ask Clavia beside a request's document

Change note: prd/changes/open/chg.2026-11-10.doc-playbook-ask.md (stays open until the PM's answers are carried in).

## PM answers seen on Atlas, not yet carried in

Apoorva Ankit replied on Atlas LB-542 on 2026-11-10 (09:35-09:39 UTC), relayed by the main session. They are
not in prd-work/pm/answers.md: rows there come only through pm-loop's `save_answer.py`, so this run did not
type them in. Each reply is the recommended option of its question, so carry-in is a straight answer:

| question | her reply, as relayed | becomes |
|---|---|---|
| q.request-doc-playbook-ask-where | "no this is inside the right side panel of the document where the comments are displayed" | the recommended option (two-way) |
| q.legal-document-apply-suggestion-writes-the-document | "yes the same word behaviour" | the recommended option; one-way, needs a decision page |
| q.legal-document-playbook-who-may-run-and-apply | "legal" | the recommended option, legal only (Sujal's proposal also let the request's creator run and apply); one-way, decision page |
| q.legal-document-run-playbook-same-as-word | "the same features exactly as in word add - in with the same states etc and behavior , no change" | the recommended option (two-way): the Word add-in wins where it and the prototype differ |
| q.legal-document-playbook-others-see-results | "no" | the recommended option; one-way, decision page |

Still open on her side: q.legal-document-ask-in-pane-is-the-agent (request item 3) and
q.legal-document-ask-in-pane-in-history (request item 6). Every other question is new from this run.

Once saved: each blocked rule goes `decided` (dec.2026-10-27.pm-is-the-reference for two-way, its own
decision page with `decided_by: Apoorva Ankit` for the three one-way doors), the questions go `answered`,
and q.legal-document-run-playbook-a-new-version, which recommends the Word way, should be re-read against
the same-as-Word answer: it may be answered by it.

## The live prototype differs from the repo copy

The live Clavia (https://clavia-ten.vercel.app, one inlined index.html, read 2026-11-10) has `PANE_STATES`
(no-playbooks, not-run with "Run the suggested playbook", no-access, empty-playbook, unreadable "Couldn’t
read this document", offline, outdated "This playbook has changed", all-clear "Nothing to change", all-done
"Every clause is reviewed"), `failedState` "Couldn’t run the playbook", and a 3-step `renderProgress`. The
repo's prototype/src/review.js has the 3 steps (line ~1107) and the Apply menu, but none of `PANE_STATES`,
and says "contract" where live says "document" in places. So the book quotes the repo copy only for the
tabs, the steps, the Apply labels, Edit with AI and the filter, and quotes the Word add-in's code
(app/src/word/review) for the states, since the PM made the Word add-in the reference. The prototype's
"new version marks the run outdated" is the second option of q.legal-document-run-playbook-a-new-version;
nothing in the live prototype ties outdated to a document version (it means the playbook changed).

## What was left out, and why

- No decision pages: no PM answer is saved yet (see above).
- No proof rows: write-proofs writes them from decided rules; it runs after the answers are carried in.
- No thing page for OBJ_lb_contract: it is a not-written row; where a run is stored is
  q.legal-document-run-playbook-where-a-run-is-kept (one-way, engineering and product).
- Dismiss on an Ask clause card, the request page's "Run the suggested playbook" and the prototype's
  other pane states have no control rows: the request does not name Dismiss, and the Word add-in, now the
  reference, has no suggested playbook or those states.
- feature-web-review-redline.md is not changed: it is a separate screen (web Review), its grading and
  Apply rows are `out` for that screen, and this feature names it as out (feat.request-doc-playbook-ask.scope.other-places).
  The one shared fact, that the Word add-in writes OBJ_lb_contract and its review clause rows, has its home
  on obj-lb-contract-review-clause/00-about.md; the new pages point at the code, not at a second copy.
- legal-document.propose-edits-by-chat is not changed. Its rules (Clavia writes tracked changes in its own
  name from the Ask chat and New Chat) differ on purpose from the side pane's Ask Clavia, where Clavia
  writes nothing and the person applies a card; ask-in-pane.md says so.
