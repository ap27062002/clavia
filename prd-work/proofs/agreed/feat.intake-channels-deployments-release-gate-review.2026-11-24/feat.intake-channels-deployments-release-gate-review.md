---
id: proof-review.intake-channels-deployments-release-gate.round-2
kind: proof-review
slice: feat.intake-channels
reviewed_by: proof-reviewer-fresh-deployments-release-gate-r2
round: 2
status: done
---

# Proof review: feat.intake-channels, round 2 (slice.deployments-release-gate)

Scope: the 2 draft rows of `--slice prd-work/slices/slice.deployments-release-gate`, the slice's only rule
legal-intake-settings.r.deployments-shows-only-where-switched-on and its example
legal-intake-settings.x.deployments-switch-on-and-off. Read from the book alone: `feature_proofs.py check --slice`
(every P check 0), prd/part-9-settings/legal-intake-settings/00-about.md (the rule, the example and the field
legal-intake-settings.f.features), the decision dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on,
prd/screens/part-1-chat.md (screen.rail.account, screen.rail.account-settings, screen.rail.account-deployments,
screen.rail.sign-out), prd/screens/part-9-settings.md (screen.deployments and its k rows), part-0-front/actors.md
(actor.legal-admin), the screen.rail states rows of prd/proofs.md, the slice's review-cases.md, and round 1
(feat.intake-channels-deployments-release-gate-review-round-1.md). No code was read. I wrote neither row, wrote
no earlier round, and will build nothing.

This file keeps round 1's own name stem for the same reason round 1 gave: `feat.intake-channels-review.md` holds
an older, unagreed review of 16 other rows of the feature.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 0 |
| findings, not blocking | 9 |

Findings: 9 rows in section 3, none blocking. 3 from round 1 are now fixed (pr1.01, pr1.02, pr1.03, kept with
their status), 4 from round 1 are still open and not blocking (pr1.04, pr1.05, pr1.06, pr1.07), and 2 are new and
not blocking (pr2.01, pr2.02).

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.deployments-shows-only-where-the-tenant-switch-is-on | (a) "true" text taken as on (truthy, or String(v) === 'true'); (b) loose `== true`, so the number 1 is on; (c) a build or env flag instead of the row; (d) the switch kept in browser or session storage from an earlier load; (e) Deployments hidden for the legal admin where it is on; (f) Deployments after Log Out, or drawn greyed out or as a blank row; (g) any features string taken as on, or JSON text searched for the words deployments and true; (h) JSON text parsed, then its deployments read truthy, so the quoted text "true" is on; (i) JSON.parse in a try whose catch falls back to on; (j) the switch read from the person's own settings, not the tenant row; (k) a missing key read as on for old tenants; (l) the menu row right but the press opens another screen | the test writes each features value straight to the one row keyed default and reads it back, then a full page load re-reads it, all on one tenant with one actor.legal-admin in one session: step 1 object true and step 2 its JSON text (on), then steps 3 to 10 off: missing, {}, false, the text true, the number 1, JSON text with false, JSON text with the quoted text true, and text that is not JSON but holds both words. Walking the rule: only steps 1 and 2 hold features.deployments as true, so only they show Deployments, as the expected says. (a) fails at step 6, (b) at 7, (c), (d) and (k) at step 3 right after on at step 2, (e) at 1, (f) by the exact order and the "even greyed out" fail if, (g) at 8 to 10, (h) at 9, (i) at 10, (j) at 1, (l) at step 1's press | no: every one is caught. The one thing a lawyer would see is the open who-sees-it question (pr1.04), not blocking | pass |
| proof.deployments-stays-hidden-while-the-settings-read-runs-or-fails | (a) the first load's answer kept in local, session or a persisted query cache and shown while the next read fails or runs; (b) unknown taken as on while the read is held; (c) Settings and Log Out held back until the read answers; (d) the switch read once before the data comes, so it never turns on after release; (e) an error toast or banner on a failed settings read; (f) after the retries give up, a fallback to a stored or default on; (g) the last good answer kept when a later in-page re-read fails; (h) a spinner or blank row drawn where Deployments would sit while unknown | stage 1 lets every read through with features object true, so a right build shows Deployments and any cache is filled; stage 2, same browser and session with storage kept, answers every read of the row keyed default with HTTP 500 and reads the open menu every 25 ms until 5 s after the last 500 and at least 15 s, so a cached or retried true has its chance to show; stage 3 holds every such read for 5 s after the menu opens (about 200 readings at 25 ms, at least 3 required), then lets them through and needs Deployments within 3 s. Walking the rule: while the row is read or the read failed, the row does not hold deployments true, so Deployments is out, and once the read answers with true it is in | (a) to (f) and (h) no: caught by the fail if parts of stages 2 and 3 and the 3 s after release. (g) yes, but the book names no in-page re-read a test could force (pr1.05, not blocking). A build whose admin test reads the same settings row (actors.md: role ids from `legalAccess`) hides Deployments at stages 2 and 3 whatever it does with the switch; that is still what the rule asks, and row 1 catches a build that ignores the switch | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.deployments-shows-only-where-the-tenant-switch-is-on | wrong-build-passes | Round 1: no off step in JSON text form, so any string taken as on passed. Status now: fixed. Re-read: steps 8 (JSON text, deployments false), 9 (JSON text, deployments the quoted text true) and 10 (not valid JSON, holds deployments and true) each expect Settings and Log Out only, and the fail if names "any JSON text taken as on, text searched for the word deployments, or text that is not valid JSON taken as on". | nothing more | no |
| pr1.02 | proof.deployments-shows-only-where-the-tenant-switch-is-on | wrong-answer | Round 1: the setup's legal admin was the old Legal team plus Admin role way. Status now: fixed. Re-read: the setup names actor.legal-admin as "a person who holds the Legal access side role and the Admin level role, both given by the Legal Admins team (prd/part-0-front/actors.md)", as the actor page defines it. See pr2.01 for a run note. | nothing more | no |
| pr1.03 | proof.deployments-stays-hidden-while-the-settings-read-runs-or-fails | wrong-answer | Round 1: brother of pr1.02. Status now: fixed, the same actor.legal-admin words as row 1. | nothing more | no |
| pr1.04 | proof.deployments-shows-only-where-the-tenant-switch-is-on | missing-person | Status now: still open. Only a legal admin signs in, so a build that shows Deployments to a lawyer where the switch is on passes. Not blocking: who sees Deployments is the open one-way question q.legal-intake-settings-where-channels-are-connected (the decision says it does not answer it), and such a row needs a second test user. | When that question is answered, add a row with actor.lawyer (needs a second test user) on a tenant with the switch on, expecting Settings and Log Out only. | no |
| pr1.05 | proof.deployments-stays-hidden-while-the-settings-read-runs-or-fails | weak-expected | Status now: still open. Every failing read is the first read of a fresh page load, so a build that keeps the last good answer when a later in-page re-read fails passes, though the field says "a read that failed hides it". Not blocking: the book names no in-page re-read a test could force (review-cases r1.02 notes the same state). | If the book later says when the settings row is read again in a page, add a stage that fails that re-read with Deployments showing and expects it gone. | no |
| pr1.06 | proof.deployments-shows-only-where-the-tenant-switch-is-on | not-runnable | Status now: partly fixed. The setup now records the form the store gives back and judges the step by it, which covers a store that turns JSON text into an object. It still does not say what the test does when the store refuses the write or the read back differs from what was written (likely at step 10, text that is not valid JSON in a json column): the setup only says the test "sees the value it wrote before the next step". Not blocking: a prover sees it at the read back. | Add: if a step's write is refused or its read back is not the value written, the test reports that step as not reachable, not as a pass or a fail, and goes on to the next step. | no |
| pr1.07 | proof.deployments-stays-hidden-while-the-settings-read-runs-or-fails | not-runnable | Status now: partly fixed. Stage 3 now "lets every held read through", but the expected and action still say "the held read" in the singular, and neither says how the test knows a request reads the row keyed default. Not blocking: a prover can find it by its reply holding that row. Also a wording slip: "however many there are,," has a doubled comma. | Say the test knows a read by its reply holding the settings row keyed default; write "the held reads" where it means all of them; drop the extra comma. | no |
| pr2.01 | proof.deployments-shows-only-where-the-tenant-switch-is-on; proof.deployments-stays-hidden-while-the-settings-read-runs-or-fails | not-runnable | actors.md says of the legal admin test "Today they check the old way, the app's Legal team ... plus the Teams by Roles Admin role", with the ids in the code. A test user who holds only the new side and level roles may be no legal admin to today's screens, so the row can fail at step 1 (or stage 1) for that known gap (legal-request.r.a-person-is-one-team-and-one-role), not for this rule. Not blocking: the setup follows the actor page, which is the book's definition, and a right build passes it. | Add to both setups: while the screens still check the old way, the test user also holds the Legal team and its Admin role, so a step 1 failure points at this rule. | no |
| pr2.02 | proof.deployments-shows-only-where-the-tenant-switch-is-on | weak-expected | The 10 steps run at one width only (1280 px). Not blocking: the menu's long-content state is held by screen.rail's long-content row (proof.long-chat-names-stay-in-their-rows-at-two-widths), and this rule is about which rows show, not how they fit. | none needed now; if the menu's rows ever wrap, read step 1 at 390 px too. | no |
