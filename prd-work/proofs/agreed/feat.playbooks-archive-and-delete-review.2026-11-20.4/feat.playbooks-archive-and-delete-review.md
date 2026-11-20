---
id: proof-review.feat.playbooks-archive-and-delete.round-1
kind: proof-review
slice: feat.playbooks-archive-and-delete
reviewed_by: fresh-proof-reviewer-pb828-1
round: 1
status: done
---

# Proof review: feat.playbooks-archive-and-delete, round 1

Scoped to the rows of `prd-work/slices/slice.send-to-clavia-open-chat` (Send to Clavia, LB-267,
split out of PR #828 into its own PR). Two fresh review passes ran against these 2 rows before
this file was written. Round 1 found: the row never re-checked the sender's earlier chat turn,
seeded only the denied role (a Commenter) and not an allowed non-owner role (an Admin/Contributor),
and checked the Commenter's refusal in the UI only. Round 2 confirmed those fixes, then found that
a "send a thread a second click, no reload" assertion the writer had added was not actually
supported by the rule's own words (which only promise no resend on a reload of the same
navigation, not on a deliberate second press) — that assertion was removed rather than kept on an
invented claim, and a server-side refusal check for the Commenter was dropped for the same reason
(the book names no such server path; a book gap for it is written to
`prd-work/findings/part-2-playbooks.md`, finding F-2026-11-20-204417, rather than asserted in the
row). This file reports the final, already-revised row text.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 0 |
| findings, not blocking | 0 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.send-to-clavia-sends-into-the-chat-already-open | a build that drops or reorders Ana's earlier chat turn while still landing the new message on the same route (nothing previously re-checked history after the send); a build that is over-restrictive and hides Send to Clavia from every non-owner share role, not just a Commenter (nothing previously seeded an allowed non-owner role) | the setup seeds Ana's own earlier turn and asserts, in order, all 3 turns after both sends, so a build that drops or reorders history fails; Mia is seeded as a Contributor (not the owner) and must successfully send Dee's thread into the same open chat, so a build that is correctly restrictive only for a Commenter but wrongly hides the control from every non-owner would fail Mia's check | no: the 3-turns-in-order check catches dropped/reordered history; Mia's successful send catches an over-restrictive build | pass |
| proof.send-to-clavia-reload-does-not-resend | a build whose "already sent" flag lives in component memory rather than surviving a reload, resending on the reload; a build that masks a real duplicate by collapsing consecutive identical messages client-side while the stored chat record holds an extra turn | the action is a genuine full-page reload on the same route, which clears in-memory-only state, so only a reload-durable mechanism (e.g. the book's own sessionStorage) keeps the count at N0; the oracle's `stored:` part reads the chat's own backend turn count, not the rendered panel, so a client-side display collapse of a real duplicate does not hide it | no: a reload-only in-memory flag loses the dedup and the turn count exceeds the pinned N0 (3); a client-side collapse does not change the stored count the row actually checks | pass |

## 3. Findings
None open. Every gap the two review rounds found (dropped-history and single-role-tested checks, an unsupported double-click assertion, and an uncallable server-side refusal check) was either fixed in the row text or, where the book itself has no answer (the Commenter's refusal has no named server-side path), written to `prd-work/findings/part-2-playbooks.md` as finding F-2026-11-20-204417 instead of asserted. Nothing is carried forward as a blocking finding here.
