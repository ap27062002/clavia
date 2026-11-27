---
id: proof-review.feature-contract-review-in-editor.round-2
kind: proof-review
slice: feat.contract-review-in-editor
reviewed_by: proof-reviewer-lb1077-r2
round: 2
status: done
---

# Proof review: feat.contract-review-in-editor, round 2

## 1. Counts
| measure | count |
|---|---|
| proofs read | 36 |
| proofs with a wrong build tried | 36 |
| rules and journey steps checked against their row | 39 |
| findings, blocking | 2 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.gdocs-opens-on-any-doc-and-signs-in | a sidebar that only opens on Clavia-made docs, or two presses make two sign-ins, or a token with its own lifetime | the doc is made with File, New outside Clavia; Sign in is pressed twice within 1 s; the token's expiry is compared with the app sign-in from the same login, read at run time | no: the doc, pop-up count and expiry parts catch each | pass |
| proof.gdocs-a-failed-sign-in-shows-the-login-pages-reason | the sidebar shows its own generic error, not the login page's | R is read from the real login page with the same empty password, so only the login page's own words match | no: the reason must equal R word for word | pass |
| proof.gdocs-a-run-lists-the-clauses-and-is-kept-once | a run that reads the raw text without suggestions, follows the cursor, or adds a second contract on re-run | Ana's 'two years' is an open suggestion before Run, so the Term row must hold it; she clicks into Governing law before Go to clause; Re-run makes the second run | no: the Term row, scroll readings and count of 1 catch each | pass |
| proof.gdocs-a-run-by-keys-only | focus lost to Google Docs when the list loads | the list loads after a 10-minute run while focus was on Run | no: the focus part catches it | pass |
| proof.gdocs-a-long-run-shows-clause-by-clause-and-closing-drops-the-list | all cards at the end from one Apps Script call; reopened sidebar reloads the kept run | cards are counted every 5 s; the sidebar is closed after 2 cards and before the end | no: the 2-readings and reopen parts catch it | pass |
| proof.gdocs-no-playbook-to-run | a picker that ignores the audience, or lists drafts | Mia publishes Other NDA-<run> without Raj and keeps Draft NDA-<run> unpublished with Raj in its audience, so both wrong builds list one of them | no: neither may be listed (pr1.01 fixed) | pass |
| proof.gdocs-google-refuses-the-read | an empty list shown as if the run ended | Olu takes Ana's access away after the pick and before Run | no: the failed state and 0 contracts catch it | pass |
| proof.gdocs-a-failed-analysis-then-re-run-and-run-another | Re-run that runs another playbook, Run another that reruns the same, a contract keyed by document only | the analysis is off at the first Run, then on; two playbooks are run on one document | no: the cards and the 1 + 1 contract counts catch each | pass |
| proof.gdocs-one-run-at-a-time-and-each-persons-own | a contract keyed by document and playbook, so Raj's run replaces Ana's | Raj presses Run once Ana's first card shows, so both runs go at once; Ana presses Run 3 more times while hers goes | no: 1 contract per reader and the 500 ms readings catch it | pass |
| proof.gdocs-search-filter-dismiss-and-bring-back-write-nothing | a risk filter that does nothing | the row is blocked unless 1 <= H < N, so a do-nothing filter shows N cards, not H | no: exactly H cards must show (pr1.02 fixed) | pass |
| proof.gdocs-the-document-text-is-not-kept | the whole text kept on the contract or in the automation's run history | markers at the first and last section; no stored value may hold both | no: the both-markers part catches it | pass |
| proof.gdocs-apply-as-tracked-change-under-the-google-name | a suggestion written by a service account or under the Clavia name | C and G differ or the row is blocked | no: the name G part catches it | pass |
| proof.gdocs-apply-with-comment-types-the-comment-fast | a comment box that drops keys typed fast, or a comment anchored to the document | 64 characters typed with no pause; the anchor is checked on Governing law | no: the 64-character and anchor parts catch it | pass |
| proof.gdocs-apply-without-tracking-is-a-plain-edit-with-no-undo | an untracked apply that still writes a suggestion, or still offers Undo | Fallback 1 on Term with Apply without tracking | no: plain-text and no-Undo parts catch it | pass |
| proof.gdocs-a-clause-in-a-table-column-offers-only-without-tracking | all three choices on, or all three off | Governing law sits in a table's second column | no: on and off parts for each choice catch it | pass |
| proof.gdocs-a-changed-clause-refuses-apply-and-undo | a build that refuses every apply once anything in the document changed | after Liability and Term change, Ana applies on the unchanged Governing law card | no: that suggestion must be written under G (pr1.03 fixed) | pass |
| proof.gdocs-a-commenter-is-refused-with-the-reason | an apply that ignores Google's refusal and shows Undo | Ana is a commenter only on Olu's doc | no: nothing of Ana's may be written and the reasons must show | pass |
| proof.gdocs-a-double-press-of-apply-writes-one-suggestion | the second press writes a second suggestion | two presses within 200 ms, buttons read every 25 ms | no: exactly 1 suggestion and the readings catch it | pass |
| proof.gdocs-add-writes-a-missing-clause-in | Add as tracked change written as a plain edit or in the wrong place | S is read from the card before the press | no | pass |
| proof.gdocs-add-with-comment-and-without-tracking | Add without tracking writes a suggestion, or Add with comment writes no comment | each choice is pressed on its own document, both missing Non-solicitation, with S1 and S2 read before | no: the plain text and the 64-character comment parts catch it | pass |
| proof.gdocs-add-comment-on-an-applied-clause-types-fast | a comment that drops keys or lands on another clause | 64 characters typed with no pause after a Liability apply | no | pass |
| proof.gdocs-undo-takes-the-suggestion-and-its-comment-out | Undo that rejects every suggestion, or restores the whole body | Ana's Term suggestion and ' (signed)' in Notices are made after the Liability apply | no: both must stay (pr1.05 fixed) | pass |
| proof.gdocs-undo-is-hidden-once-the-suggestion-was-accepted | Undo still shown and pressing it takes the accepted words out | Ana accepts the suggestion with Google's own Accept | no: the no-Undo and Fallback 1 parts catch it | pass |
| proof.gdocs-accept-changes-settles-their-suggestion | Accept changes that accepts every suggestion in the document, or offers Reject | Olu suggests on Liability (accepted by the analysis) and on Term (not) | no: the open Term suggestion catches it | pass |
| proof.gdocs-undo-an-accept-puts-their-suggestion-back | Undo that restores the whole body from the copy | Olu types ' (signed)' in Notices between the accept and the Undo | no: it must stay, with Olu's Term suggestion (pr1.06 fixed) | pass |
| proof.gdocs-accept-on-a-suggestion-already-gone | an accept that settles the other open suggestion instead | Olu rejects his own Liability suggestion before the press; his Term suggestion stays open | no | pass |
| proof.gdocs-edit-with-ai-rewrites-only-the-card | an Apply after Edit with AI that writes the playbook's Fallback 1, not the card's reworded wording | no step applies after the send, so nothing reads what the next apply writes | yes | fix |
| proof.gdocs-edit-with-ai-that-gives-nothing-keeps-the-wording | a card that goes blank when the refine gives nothing | the refine automation is off before the send | no | pass |
| proof.gdocs-a-person-without-legal-access-is-refused-on-the-server | a server that trusts the role and reader in the body | each of 5 calls says Priya holds the role and names Ana as reader | no: each call must be refused and Ana's rows unchanged | pass |
| proof.gdocs-the-add-on-is-a-private-install | a public unlisted add-on any domain can install | Out-<run>, outside the test domain, tries the install link | no: Google must refuse it (pr1.07 fixed) | pass |
| proof.gdocs-the-add-on-asks-only-for-three-scopes | a manifest with a wider documents or drive scope | the scopes are read from the manifest and from Google Account | no | pass |
| proof.gdocs-google-may-frame-the-apps-pages | frame-ancestors set only on the sidebar page, or a wildcard | the policy of the sidebar page and of Playbooks are both read | no | pass |
| proof.gdocs-the-pane-fits-300-px-with-long-names | a clause name cut to one line, a menu outside the sidebar | the LONG-<run> run is on Long NDA-<run> only, 30 cards, one name of 120 characters, at 1280 and 1024 px | no (pr1.08 fixed) | pass |
| proof.gdocs-the-erase-timer-erases-runs-with-no-run-for-90-days | an erase that only marks rows deleted, so a normal read shows none | the expected reads the store with a normal read only, so a soft delete passes 'for good' | yes | fix |
| proof.gdocs-the-sidebar-carries-20-people-and-200-runs-a-day | a queue that holds runs past 10 at once | 20 users press Run within one minute; 200 runs in the day | no | pass |
| proof.gdocs-journey-accept-then-re-run-reads-the-cap | Accept changes that does nothing in the Google Doc | the document is read after Accept changes and before the re-run | no: Olu's suggestion must be settled (pr1.09 fixed) | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr2.01 | proof.gdocs-edit-with-ai-rewrites-only-the-card | wrong-build-passes | the rule leaves the document as it was until the person applies, so the apply writes the card's reworded wording; no row applies after Edit with AI, so an apply that writes Fallback 1 passes | after the document is read unchanged, the test notes the card's new wording (W) and Ana presses Apply as tracked change on Liability; expected: the suggestion's text is exactly W, under G | yes |
| pr2.02 | proof.gdocs-the-erase-timer-erases-runs-with-no-run-for-90-days | wrong-build-passes | the rule erases for good, but a normal read only is made, so a build that marks rows deleted passes | add: a read of the store that includes rows marked deleted or archived finds none of the erased rows | yes |

Round 1 findings pr1.01 to pr1.09: all fixed, re-read in the rows.
