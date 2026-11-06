---
slice: slice.legal-request-submit-with-ai-greeting
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent; it wrote no decision and no question of this slice)
---

# Decision review, round 1: slice.legal-request-submit-with-ai-greeting

| measure | count |
|---|---|
| outcomes checked | 5 |
| reference quotes opened | 6 |
| two-way doors re-tested | 1 |
| pre-mortems written | 1 |

## Findings
| id | outcome | finding | severity (blocking/minor/none) | fix |
|---|---|---|---|---|
| dr.1 | quotes word for word | Every `pm:answers.md "..."` quote (decision reason, question answer, today.md, chg.md, questions.md, and the shorter "Remove the greeting after the first message too." in the screen row) is a substring of the last answers.md row, which holds her full reply "Remove the greeting after the first message too. This undoes LB-475. It is a one-line change." exactly once, with the Atlas comment id e_6aedce64fca19c09b499fd94. | none | none |
| dr.2 | chosen option, door, decided_by | `chosen` is option 2 of the question, which is what she wrote; the decision says plainly it is not the recommended option. `decided_by: person: Apoorva Ankit, 2026-11-06`. Two-way is right: the greeting was drawn by the app, never stored, sends nothing, names nobody, changes no permission. Re-tested each door_test against the code: RequestGreeting only drew DOM inside the copilot box from the `GREETING` constant; nothing was written. All seven door_tests hold. | none | none |
| dr.3 | no paraphrase as quote | No paraphrase is presented as her words. One small stretch: answers.md says "Her reply is option 2's own words", but her words ("Remove the greeting ... This undoes LB-475.") and the option text ("remove the greeting after the first message too, which undoes LB-475") are close, not the same. It is not inside quote marks, so it misleads nobody about what she wrote. | minor | optional: say "Her reply matches option 2" |
| dr.4 | code does what the decision says | The diff only removes the `RequestGreeting` import and mount in AssistantScreen.tsx, deletes RequestGreeting.tsx and the `.lb-greeting*` CSS, and edits one comment. No other file references `RequestGreeting` or `lb-greeting`. `GREETING` is still used by the Opening (line 101), so the greeting still shows before the first send. The #389 lines are untouched: `{!started && <Opening onStart={begin} />}`, `useState(!!chatId)` (History reopen starts as started, so no opening), the 8000 ms timeout, and the "Clavia is still starting. Try again in a moment." toast. | none | none |
| dr.5 | proof | tasks.md lists 0 proofs and relies on the PR's browser steps. Not a decision defect, but the project rule is that every rule has a proof; the greeting-goes rule on screen.intake-list.new-with-ai has none written. | minor | write-proofs for the screen row (typed send, suggestion send, History reopen, send not taken in 8 s) before calling the slice done |

## Pre-mortems
- **The prototype pulls it back.** The prototype's request chat still keeps the greeting first in the thread, and LB-475 was built from that alone. After merge, a later agent matching `/assistant` to the prototype (a design or figma-match pass) sees the "missing" greeting and puts it back, undoing the PM's answer again. Guard: the screen row now says the greeting goes and marks LB-475 superseded, with the decision id; any screen-matching work must read that row first. Worth adding a one-line note in the prototype README or a finding so the difference is known and expected.

## Verdict
pass: the decision matches the PM's exact answer, a person decided it, the door is two-way and the code removes only the kept greeting while #389's opening behaviour is unchanged.
