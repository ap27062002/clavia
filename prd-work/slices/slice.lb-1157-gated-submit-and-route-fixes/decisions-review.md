---
slice: slice.lb-1157-gated-submit-and-route-fixes
kind: decision-review
round: 1
reviewer: decision-reviewer (fresh agent; wrote no decision and no question of this slice)
status: done
---

# Decision review, round 1: slice.lb-1157-gated-submit-and-route-fixes

## Measure

| measure | count | what |
|---|---|---|
| files opened | 17 | today.md, chg.md, cases.md, hard-parts.md, questions.md, bugs.md; the 5 dec.2026-11-30.* pages; part-9-settings/legal-intake-settings/legal-intake-create-request.md (rules, examples, questions); prd/proofs.md rows 560, 561, 566, 581, 582, 583; prd-work/pm/answers.md; exports 6ae307518ca2527ac1dab5bb_74.json, 6ae3110f56c6807dc1e6dbdf_31.json, 6adca356a9322f77ca4a336b_64.json |
| be: quotes checked | 82 | every `be:` quote naming the three exports in the book page, proofs, decisions and slice files, matched against the JSON string values: 82 found, 0 missing |
| pm: quotes checked | 7 | "developers' call", "gate it like the others, and refuse a caller who may not touch the request", "the person who raised it gets it if they are from legal team", "a request raised by somebody on the legal team is assigned to that person as it is stored", "a new request arrives unassigned with three working days to run", "leave it a plain string and let each writer choose its own word", "routing leaves a request legal raised entirely alone": all 7 found |
| code read | 6 nodes + 1 script | gated nodes 5 (who is calling), 42 (legal), 49 (outcome), 52/54 (Clavia line), 64-66 and 69 (count and answer), the edges and step-error setting of node 64; Route Request's due and `who` script |
| decisions judged | 5 | 2 hold, 1 holds with a gap in its rule, 1 change needed (door), 1 holds in code but needs book changes |
| findings | 10 | 4 hold, 6 change needed |

## F1. dec.2026-11-30.clavia-opens-every-thread: holds

- Matches LB-1157, LB-1158, LB-1325 and the code. Node 52 keeps the provisional `ev: clavia` lines and writes `what` and `rule` from the route outcome; node 54 is an update, not a delete. Route Request writes `Map who = [name: 'Clavia', agent: true, onBehalfOf: me]` with `ev: 'assign'`, so node 51 (it reads `ev = clavia` only) never touches Route's line.
- Door: two-way is right. No field changes shape, no message goes out, the asker is kept in `onBehalfOf`.
- The clash with the PM rule what-else-a-legal-raised-request-gets-from-routing is not overruled in silence. It is written on the page and asked as a one-way question. The code shows it: `what = 'gave this to ' + (an ?: 'the person who raised it') + ', who raised it'`.
- Small gap: this is the only decision of the five with no `door_tests` block. Add one so all five read the same way.

## F2. dec.2026-11-30.legal-on-create-is-the-legal-side-role: holds

- Matches LB-1154, LB-1155, LB-1248. Node 42: `boolean legal = signedIn && text(value('lifted')) != 'true' && !legalSide.isEmpty() && rolesNow != '' && legalSide.any { rolesNow.contains(it) }`. It fails closed, as the decision says.
- Door: two-way is right. The PM decided who holds it ("the person who raised it gets it if they are from legal team"), and dec.2026-11-19 decided what "legal" means.
- Code note, not a book change: `rolesNow.contains(it)` matches a role id as a substring of the roles text. The rule says "one of them is in". With 24-character ids the two are the same in practice. An exact id match would make the sentence strictly true.

## F3. dec.2026-11-30.a-browser-files-as-the-signed-in-person: change needed (door, and it overrules a PM rule)

- The code matches the decision: `fwd_submitter_name: (channelCall ? text(value('submitter_name')) : name).toString(),`. `channelCall` comes from the chat Channel Sender reads, not from the payload, so a browser cannot make itself a channel call.
- The decision overrules a PM-decided rule without saying so. The rule a-request-legal-raises-is-theirs-at-once says "This run accepts a submitter who is not the caller, so a legal admin can file a request on a business person's behalf ... The submitter is still recorded as given." The PM's answered question q.legal-intake-settings-create-request-a-legal-member-files-for-somebody-else starts from that same premise. Example x.a-legal-admin-files-for-a-business-person says "Tom is still recorded as the submitter".
- The agreed proof proof.legal-intake-a-legal-admin-filing-for-a-business-person-holds-it (row 560) has Priya send Tom's name "from her session" and fails "if ... the submitter is rewritten to Priya". On v74 that is exactly what happens, so row 560 now fails. questions.md names only proof 561 as failing on QA.
- The PM rule the-run-resolves-who-is-calling-and-refuses-a-stranger says "refuse a caller that files for somebody who is not themselves unless that caller is allowed to file for others". The build neither refuses nor checks whether the caller is allowed. It files as the caller with no word to them. The decision's reason says "The book already refuses a caller who files for somebody who is not themselves", which leaves out "unless ... allowed".
- Door: whether a legal admin may file in a business person's name is a permissions door (who may act for whom), so it is one-way. Its `door_tests` line "permissions: no" is wrong.
- Change: mark the door one-way. Write a PM question (may a legal admin file in another person's name from the browser; if yes, how is "allowed" read). Name proof row 560 as failing on QA in questions.md. Until she answers, mark the "submitter is still recorded as given" prose and example x.a-legal-admin-files-for-a-business-person as contradicted by the build.

## F4. Rule a-browser-call-files-as-the-signed-in-person claims more than the code: change needed

- The rule ends "so no browser can file a request in another person's name". The page's own prose says "Create Request, which the assistant's own submit tool calls directly, still keeps a sent name". Example x.a-stranger-files-for-somebody-else has a signed-in caller call that automation directly. Create Request still writes `name: str(p.submitterName) ?: userName`.
- Change: say "no call through the gated submit" instead of "no browser". Or link f.the-agent-path-to-create-goes-through-no-gate in the rule.
- The user key a browser sends is still forwarded (`submitterUserId`). Create Request uses it only when `channelAsk`, which a browser cannot set, so it is harmless in storage. hard-parts hp.user-key-still-passed is fair.

## F5. dec.2026-11-30.the-count-is-the-documents-the-request-holds: holds

- Matches LB-1308. Node 64 reads `legal_document` by `properties_requestId` with `stepError: CONTINUE`. Node 65 counts ids that are not removed and falls back to `n_xgkji.outputs.documentCount`. Node 66 writes `properties.documentCount`. Node 69 answers `"documentCount": "{{ n_dwmmg.outputs.result.count }}"`. The rule's three parts (read, store and answer, keep on a failed read) are all true.
- Door: two-way is right, inside the PM's "developers' call".
- The count runs after the papers step on both branches (papers or none). The rule's "When the gated submit has added the asker's papers" is a little narrow, but RQ-m in the proof covers the no-paper case.
- Proof row 582 can be run from screens only and tests the rule: 1 paper gives 1, no paper gives 0. The failed-read fallback has no proof. That is acceptable, because it cannot be forced from a screen.

## F6. dec.2026-11-30.no-rule-and-no-date-is-due-in-three-working-days: change needed (book, not code)

- The code matches the rule: `long floorMs = (!matched && neededBy <= 0) ? dueAfter(now, 3, st) : 0L`, then `dueSource = 'default'`. A date the person asked for keeps `dueSource = 'requester'`. `dueAfter` starts on the next working day after the cutoff or on a day off, and ends at 17:00 in the settings timezone. The example's dates (Monday 11:00 gives Thursday 17:00) are right.
- Door: two-way is fair. Abhishek Singh's answer gives the three working days.
- (a) Route Request reads `int defaultDueIn = intOf(st.defaultDueIn)` and never uses it. The 3 is hard-coded. The same PM answer says "It does not mean the decisions are hard-coded — each is still asked of Settings". legal-intake-settings.f.default-due-in says it is "how many working days a request is due in when the routing rule that fitted names no number of its own". The app shows `default` as "the workspace default". So a workspace that sets 5 still gets 3, under a label that says workspace. The book must say defaultDueIn is not read on this path. Better, ask whether the Settings number should win, with 3 as the fallback. The decision lists that as an option and turns it down with no reason against the PM's words.
- (b) Re-route reaches it. hard-parts hp.route-shared and today h.04 say Route Request is also called by Re-route. Re-routing a request made before 30 November with no due date and no rule that fits now writes a default due date, counted from the moment of the re-route. The rule says "a new request". The part-way row in cases.md says "requests made before 2026-11-30 keep the thread, count and due date they have; nothing is written back to them", which is not true on Re-route. Fix the part-way row, and add a line or a ripple row on the Re-route side.

## F7. Examples use Priya, who is the legal admin on this page: change needed

- On this page Priya is "a legal admin on the legal team" (x.a-legal-admin-files-for-a-business-person; proof 560 "actor.legal-admin Priya").
- x.rules-off-is-due-in-three-working-days: "Priya submits a question ... no rule fits, so nobody holds it ... due on Thursday 3 December". A legal admin's request is hers at once. Route Request is not called (node 49: "Route Request was not called"), so it gets no due date. As written, the example is false.
- x.a-browser-names-somebody-else: "Priya is signed in, and her browser sends a submit naming Dan". Read beside x.a-legal-admin-files-for-a-business-person (Priya names Tom, and Tom is kept), the two examples contradict each other. This is the F3 clash in example form.
- x.one-paper-counts-one uses Priya too. It still holds, but for clarity it should use the requester.
- Change: use Nora (actor.requester), as proofs 581, 582 and 583 already do.

## F8. Proof row 566 versus the Clavia line's words: change needed (check)

- writes-two-lines lists proof.legal-intake-no-rule-fits-so-everything-else-leaves-it-new-and-unassigned (agreed). That proof stores `ruleName 'Everything else'`, so the Everything else rule matched. It wants the Clavia line's "words say no routing rule fits".
- In code `fell: !matched`. With a matched rule and no owner, node 52 writes `'left this unassigned' + ' using the “' + rn + '” rule'`. Route's `say` for a match starts `Routed by the “...” rule`. Neither says "no routing rule fits".
- The decision's evidence (RQ-2750, "Clavia's line saying no routing rule fits") was a run where no rule matched, not the 566 setup.
- Change: run row 566 on v74, or reword its expected words. Until then, do not cite 566 as a proof of this decision.

## F9. today.md o.01 marks the open point as not a one-way door: change needed

- today.md section 8: o.01 "Does a request legal raises keep Clavia's line" has `one-way door: no`. cases.md, questions.md and the question itself all say `door: one-way`. Make o.01 say yes.

## F10. Proofs 581 and 583, and the quotes: hold

- Every quoted `be:` string exists in its export (82 of 82). Every quoted PM phrase exists in answers.md.
- Row 581 can be run (one call from Nora's session, then two screens). It tests the rule's name and email half and fails on any trace of Dan. It does not send a `submitterUserId`, which is right, because the rule does not cover the key.
- Row 583 can be run (rules switched off through the store, put back from R0). It works the due date out at run time from the settings row's timezone, working days, cutoff and holidays, and checks `dueSource default` and the hint "the workspace default". Its setup switches off every rule, the Everything else rule included, which the code needs (`matched` false). Say so plainly in the setup, because row 566 keeps Everything else on.

## Author's response (after round 1)

- **F3:** the decision is now one-way, its permissions door test says yes, and q.legal-intake-settings-create-request-a-legal-admin-files-in-another-name asks the PM (one-way, recommended: a legal admin may name another person). The page says the build stops a legal admin filing for a business person; questions.md names proof 560 as failing on QA.
- **F4:** the rule now says "no call through the gated submit".
- **F6:** the rule's prose says defaultDueIn is read and not used, and that Re-route gets the default too; finding F-2026-11-30-115703 asks whether the setting should win; the part-way row in cases.md now names Re-route.
- **F7:** the three new examples use Nora, a requester.
- **F8:** proof 566 is no longer listed on writes-two-lines; the page says it must be run on v74 first.
- **F9:** today.md o.01 says yes.
