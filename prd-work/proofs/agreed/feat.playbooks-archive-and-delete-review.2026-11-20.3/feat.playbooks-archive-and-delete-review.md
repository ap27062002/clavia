---
id: proof-review.feat.playbooks-archive-and-delete.round-1
kind: proof-review
slice: feat.playbooks-archive-and-delete
reviewed_by: fresh-proof-reviewer-pb828-1
round: 1
status: done
---

# Proof review: feat.playbooks-archive-and-delete, round 1

Scoped to the rows of `prd-work/slices/slice.pb828-playbook-polish` (PR #828: the opening frame
on the published link). Two fresh review passes ran against these 3 rows before this file was
written. Round 1 found: the link-page frame row shared the same polling-aliasing gap as the
sheet row, had no check that the content drawn after release was actually the right playbook, and had no
check that the clause index survives in the frame; the broken-link row had no hold/poll at all, so a build
that briefly flashed real clause text before redirecting would have passed. Round 2 confirmed
those fixes, then found the opacity-only reveal check still missed filter/clip-path/mask/transform tricks
(fixed, matching feat.playbooks-build's row), and found the broken-link row's 50 ms polling was looser than the
sheet/link rows' and still had an aliasing window (tightened to 10 ms throughout). This file reports the
final, already-revised row text.

(Send to Clavia, LB-267, moved to its own slice, `slice.send-to-clavia-open-chat`, and its own PR; its two
proof rows and their own review are tracked there.)

This slice also touches `obj-lb-playbook.r.a-link-opens-one-playbook` through the canvas's own opening-frame
proof, `proof.canvas-a-held-read-says-opening-and-a-failed-read-says-could-not-be-loaded` (home feature
feat.chat-canvas, already agreed there 20 Nov; its `proves` list was widened to add this rule because the
row's expected text was stale after PR #828 changed what the held read shows, and that rule is now also
named in it). `rows_of_feature` with `--slice` on this feature picks it up too, since its `proves` reaches a
rule this slice touches, so it is reviewed here as well before its own re-agreement.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 2 |
| findings, blocking | 0 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.canvas-a-held-read-says-opening-and-a-failed-read-says-could-not-be-loaded | the same short-CSS-fade and non-opacity-reveal tricks as the sheet and link-page rows, applied to the docked canvas's own frame; a build that shows the frame but drops the shimmer or the clause index | the row polls every 250 ms through the 3 s hold and now also reads the frame's computed opacity, transition/animation naming and other reveal properties every 10 ms for 300 ms inside that hold, so a reveal shorter than the coarse 250 ms poll is still caught by the tight computed-style window; the later 500 ms polling after a failed read is unchanged and was not in question (it proves the failure wording stays, not the opening frame) | no: the computed-style assertion catches a sub-poll-interval reveal by any of the checked properties | pass |
| proof.playbook-link-page-opens-with-the-same-frame-and-no-fade-in | the same frame/fade tricks as feat.playbooks-build's sheet row (bare line, short CSS fade, a non-opacity reveal, dropped shimmer); a build that draws the frame correctly but shows a stale or wrong playbook's clauses once the read answers, or drops the clause index on this narrower screen | the setup holds the published-version read for 2 s behind screen.playbook-details-page, polling every 100 ms through the hold and the computed style every 10 ms for 300 ms after release across opacity, transition/animation naming and the other reveal properties; the expected explicitly names Vendor MSA <tag>'s own Term clause's wording and the clause index, so a wrong or missing playbook, or a dropped clause index, is a named fail-if | no: the computed-style assertion catches any reveal mechanism; the named clause wording and clause-index check catches a wrong or incomplete draw | pass |
| proof.playbook-link-broken-after-archive-shows-no-clause | a build that briefly renders the real clause text (a race between the archived-playbook check and the clause fetch) before swapping to the broken-link page, landing between polls if the poll is loose | the test reads the page's full rendered text content every 10 ms for the whole 2 s hold and 300 ms after release — the same granularity as the frame rows — so a flash shorter than 10 ms is the only kind that could theoretically land between reads, and the rule's own data path (one read that decides live-or-not) gives no reason to expect a transition faster than a render commit at that resolution | no, within the resolution the prover can assert; a flash of real clause text at any sampled instant fails the row | pass |

## 3. Findings
None open. Every gap the two review rounds found (polling aliasing, missing content-correctness and clause-index checks, no race-window guard on the broken-link row) was fixed in the row text. Nothing is carried forward as a blocking finding here.
