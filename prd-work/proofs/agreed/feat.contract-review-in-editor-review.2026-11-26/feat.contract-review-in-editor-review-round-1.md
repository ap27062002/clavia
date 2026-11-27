---
id: proof-review.feature-contract-review-in-editor.round-1
kind: proof-review
slice: feat.contract-review-in-editor
reviewed_by: proof-reviewer-lb1077-r1
round: 1
status: done
---

# Proof review: feat.contract-review-in-editor, round 1

## 1. Counts
| measure | count |
|---|---|
| proofs read | 35 |
| proofs with a wrong build tried | 35 |
| rules and journey steps checked against their row | 39 |
| findings, blocking | 9 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.gdocs-opens-on-any-doc-and-signs-in | a sidebar that only opens on Clavia-made docs, or two presses make two sign-ins, or a token with its own lifetime | the doc is made with File, New outside Clavia; Sign in is pressed twice within 1 s; the token's expiry is compared with the app sign-in from the same login, read at run time | no: the doc, pop-up count and expiry parts catch each | pass |
| proof.gdocs-a-failed-sign-in-shows-the-login-pages-reason | the sidebar shows its own generic error, not the login page's | R is read from the real login page with the same empty password, so only the login page's own words match | no: the reason must equal R word for word | pass |
| proof.gdocs-a-run-lists-the-clauses-and-is-kept-once | a run that reads the raw text without suggestions, follows the cursor, or adds a second contract on re-run | Ana's 'two years' is an open suggestion before Run, so the Term row must hold it; she clicks into Governing law before Go to clause; Re-run makes the second run | no: the Term row, scroll readings and count of 1 catch each | pass |
| proof.gdocs-a-run-by-keys-only | focus lost to Google Docs when the list loads | the list loads after a 10-minute run while focus was on Run | no: the focus part catches it | pass |
| proof.gdocs-a-long-run-shows-clause-by-clause-and-closing-drops-the-list | all cards at the end from one Apps Script call; reopened sidebar reloads the kept run | cards are counted every 5 s; the sidebar is closed after 2 cards and before the end | no: the 2-readings and reopen parts catch it | pass |
| proof.gdocs-no-playbook-to-run | a picker that ignores the audience and lists every published playbook | only Raj is kept out of every audience, but no published playbook outside his audience is made by the row, so a tenant with none lets the wrong build pass | yes | fix |
| proof.gdocs-google-refuses-the-read | an empty list shown as if the run ended | Olu takes Ana's access away after the pick and before Run | no: the failed state and 0 contracts catch it | pass |
| proof.gdocs-a-failed-analysis-then-re-run-and-run-another | Re-run that runs another playbook, Run another that reruns the same, a contract keyed by document only | the analysis is off at the first Run, then on; two playbooks are run on one document | no: the cards and the 1 + 1 contract counts catch each | pass |
| proof.gdocs-one-run-at-a-time-and-each-persons-own | a contract keyed by document and playbook, so Raj's run replaces Ana's | Raj presses Run once Ana's first card shows, so both runs go at once; Ana presses Run 3 more times while hers goes | no: 1 contract per reader and the 500 ms readings catch it | pass |
| proof.gdocs-search-filter-dismiss-and-bring-back-write-nothing | a risk filter that does nothing | nothing forces some cards to be high risk and some not; if all N or none are high risk, a filter that does nothing shows the same cards | yes | fix |
| proof.gdocs-the-document-text-is-not-kept | the whole text kept on the contract or in the automation's run history | markers at the first and last section; no stored value may hold both | no: the both-markers part catches it | pass |
| proof.gdocs-apply-as-tracked-change-under-the-google-name | a suggestion written by a service account or under the Clavia name | C and G differ or the row is blocked | no: the name G part catches it | pass |
| proof.gdocs-apply-with-comment-types-the-comment-fast | a comment box that drops keys typed fast, or a comment anchored to the document | 64 characters typed with no pause; the anchor is checked on Governing law | no: the 64-character and anchor parts catch it | pass |
| proof.gdocs-apply-without-tracking-is-a-plain-edit-with-no-undo | an untracked apply that still writes a suggestion, or still offers Undo | Fallback 1 on Term with Apply without tracking | no: plain-text and no-Undo parts catch it | pass |
| proof.gdocs-a-clause-in-a-table-column-offers-only-without-tracking | all three choices on, or all three off | Governing law sits in a table's second column | no: on and off parts for each choice catch it | pass |
| proof.gdocs-a-changed-clause-refuses-apply-and-undo | a build that refuses every apply once anything in the document changed since the run | Ana changes Liability and Term only; no step applies on an unchanged clause after the change, so the refuse-all build passes | yes | fix |
| proof.gdocs-a-commenter-is-refused-with-the-reason | an apply that ignores Google's refusal and shows Undo | Ana is a commenter only on Olu's doc | no: nothing of Ana's may be written and the reasons must show | pass |
| proof.gdocs-a-double-press-of-apply-writes-one-suggestion | the second press writes a second suggestion | two presses within 200 ms, buttons read every 25 ms | no: exactly 1 suggestion and the readings catch it | pass |
| proof.gdocs-add-writes-a-missing-clause-in | Add without tracking writes a suggestion, or Add with comment writes no comment | only Add as tracked change is pressed; the other two Add choices are never pressed by any row | yes | fix |
| proof.gdocs-add-comment-on-an-applied-clause-types-fast | a comment that drops keys or lands on another clause | 64 characters typed with no pause after a Liability apply | no | pass |
| proof.gdocs-undo-takes-the-suggestion-and-its-comment-out | Undo that rejects every suggestion in the document, or restores the whole body from a copy | only one suggestion and nothing else changed after the apply, so both wrong builds leave the same document | yes | fix |
| proof.gdocs-undo-is-hidden-once-the-suggestion-was-accepted | Undo still shown and pressing it takes the accepted words out | Ana accepts the suggestion with Google's own Accept | no: the no-Undo and Fallback 1 parts catch it | pass |
| proof.gdocs-accept-changes-settles-their-suggestion | Accept changes that accepts every suggestion in the document, or offers Reject | Olu suggests on Liability (accepted by the analysis) and on Term (not) | no: the open Term suggestion catches it | pass |
| proof.gdocs-undo-an-accept-puts-their-suggestion-back | Undo that restores the whole document from a copy taken at the accept | nothing changes in the document between the accept and the Undo, so a whole-body restore leaves the same result | yes | fix |
| proof.gdocs-accept-on-a-suggestion-already-gone | an accept that settles the other open suggestion instead | Olu rejects his own Liability suggestion before the press; his Term suggestion stays open | no | pass |
| proof.gdocs-edit-with-ai-rewrites-only-the-card | Edit with AI that reads the draft, or keeps the new wording after the sidebar closes | a draft with 'DRAFT-<run>' is saved after the run; the sidebar is closed and run again | no | pass |
| proof.gdocs-edit-with-ai-that-gives-nothing-keeps-the-wording | a card that goes blank when the refine gives nothing | the refine automation is off before the send | no | pass |
| proof.gdocs-a-person-without-legal-access-is-refused-on-the-server | a server that trusts the role and reader in the body | each of 5 calls says Priya holds the role and names Ana as reader | no: each call must be refused and Ana's rows unchanged | pass |
| proof.gdocs-the-add-on-is-a-private-install | a public but unlisted add-on that any domain can install from its link | the fail if names an account outside the test domain, but no step has one try to install it | yes | fix |
| proof.gdocs-the-add-on-asks-only-for-three-scopes | a manifest with a wider documents or drive scope | the scopes are read from the manifest and from Google Account | no | pass |
| proof.gdocs-google-may-frame-the-apps-pages | frame-ancestors set only on the sidebar page, or a wildcard | the policy of the sidebar page and of Playbooks are both read | no | pass |
| proof.gdocs-the-pane-fits-300-px-with-long-names | a clause name cut to one line in the 300 px sidebar | the setup opens Northwind NDA-<run> and then signs in on Long NDA-<run>, so a prover cannot tell which document the LONG-<run> run is on | yes: the run may be on Northwind and show 5 cards, not 30 | fix |
| proof.gdocs-the-erase-timer-erases-runs-with-no-run-for-90-days | an erase by created time, by a page of 100, or of Word runs too | 91 and 89 days on Ana's two runs; 250 runs at 95 days, past a 100 or 200 page; a Word run at 120 days | no | pass |
| proof.gdocs-the-sidebar-carries-20-people-and-200-runs-a-day | a queue that holds runs past 10 at once | 20 users press Run within one minute; 200 runs in the day | no | pass |
| proof.gdocs-journey-accept-then-re-run-reads-the-cap | Accept changes that does nothing in the Google Doc | the run reads the text with suggestions shown as accepted, so the re-run reads the cap even when Olu's suggestion is still open; nothing checks the document | yes | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.gdocs-no-playbook-to-run | wrong-build-passes | no published playbook outside Raj's audience is made, so a picker that ignores the audience passes on a tenant with none | Mia publishes Other NDA-<run> with only Ana in its audience and keeps Draft NDA-<run> unpublished; expected: neither is listed for Raj | yes |
| pr1.02 | proof.gdocs-search-filter-dismiss-and-bring-back-write-nothing | seeded-wrong | nothing forces a mix of risk levels, so a filter that does nothing passes when every card or no card is high risk | the test notes the high-risk count H and the row is blocked unless 1 <= H < N; expected: exactly H cards show while the part is picked | yes |
| pr1.03 | proof.gdocs-a-changed-clause-refuses-apply-and-undo | wrong-build-passes | a build that refuses every apply once anything in the document changed passes | after the changes, Ana also applies Fallback 1 as a tracked change on the unchanged Governing law card; expected: that suggestion is written under G | yes |
| pr1.04 | proof.gdocs-add-writes-a-missing-clause-in | missing-proof | Add without tracking and Add with comment are never pressed, so a build where they write a suggestion, or no comment, passes | add a row that presses Add with comment on one document and Add without tracking on a second, each missing Non-solicitation | yes |
| pr1.05 | proof.gdocs-undo-takes-the-suggestion-and-its-comment-out | seeded-wrong | only one suggestion exists and nothing changes after the apply, so an Undo that rejects every suggestion or restores the whole body passes | before the Undo, Ana applies Fallback 1 on Term as a tracked change and types ' (signed)' at the end of Notices in Editing mode; expected: both are still there after the Undo | yes |
| pr1.06 | proof.gdocs-undo-an-accept-puts-their-suggestion-back | wrong-build-passes | brother of pr1.05: nothing changes between the accept and the Undo, so a whole-body restore from the copy passes | between the accept and the Undo, Olu types ' (signed)' at the end of Notices in Editing mode; expected: Notices still holds it and Olu's Term suggestion is still open after the Undo | yes |
| pr1.07 | proof.gdocs-the-add-on-is-a-private-install | wrong-build-passes | the fail if names an account outside the test domain, but no step has one try to install, so a public unlisted add-on passes | a Google account outside the test domain opens the add-on's install link from the Admin console's app details and tries to install it; expected: Google refuses it | yes |
| pr1.08 | proof.gdocs-the-pane-fits-300-px-with-long-names | not-runnable | the setup opens Northwind NDA-<run> and then signs in on Long NDA-<run>, so the prover cannot tell where the LONG-<run> run is | the setup opens Long NDA-<run> only | yes |
| pr1.09 | proof.gdocs-journey-accept-then-re-run-reads-the-cap | wrong-build-passes | the run reads suggestions as accepted, so an Accept changes that does nothing still gives a re-run that reads the cap | add: the Liability section in the Google Doc, as Ana sees it, holds the cap as its text with no open suggestion; fail if Olu's suggestion is still open | yes |
