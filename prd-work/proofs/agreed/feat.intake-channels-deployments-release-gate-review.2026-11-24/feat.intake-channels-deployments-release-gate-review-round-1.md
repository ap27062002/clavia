---
id: proof-review.intake-channels-deployments-release-gate.round-1
kind: proof-review
slice: feat.intake-channels
reviewed_by: proof-reviewer-fresh-deployments-release-gate-r1
round: 1
status: done
---

# Proof review: feat.intake-channels, round 1 (slice.deployments-release-gate)

Scope: the 2 draft rows of `--slice prd-work/slices/slice.deployments-release-gate`, the slice's only rule
legal-intake-settings.r.deployments-shows-only-where-switched-on and its example
legal-intake-settings.x.deployments-switch-on-and-off. Read from the book alone: `feature_proofs.py list` and
`check` with `--slice` (all P checks 0), prd/part-9-settings/legal-intake-settings/00-about.md (the rule, the
example and the field legal-intake-settings.f.features), the decision
dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on, prd/screens/part-1-chat.md (screen.rail.account,
screen.rail.account-settings, screen.rail.account-deployments, screen.rail.sign-out), the chg.md section 3 row of
screen.deployments, part-0-front/actors.md (actor.legal-admin), the screen.rail states rows of prd/proofs.md, and
the slice's chg.md, cases.md, hard-parts.md and review-cases.md. No code was read. I wrote neither row and will
build nothing.

This file has its own name, not `feat.intake-channels-review.md`: that path already holds an older, unagreed
round 3 review of 16 other rows of the feature (from #818), with its round 1 and round 2 files beside it. Writing a
round 1 over it would clobber that file and collide with its round files at the next rename.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 2 |
| proofs with a wrong build tried | 2 |
| rules and journey steps checked against their row | 1 |
| findings, blocking | 3 |
| findings, not blocking | 4 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.deployments-shows-only-where-the-tenant-switch-is-on | (a) "true" text taken as on (truthy or String(v) === 'true'); (b) loose `== true`, so the number 1 is on; (c) a build-time or env flag instead of the row; (d) the switch cached in browser storage from an earlier load; (e) Deployments hidden for the legal admin where it is on; (f) Deployments put after Log Out or drawn greyed out; (g) any features value that is a string read as on (`typeof f === 'string' ? true : f?.deployments === true`), or JSON text matched by a substring search for "deployments"; (h) the admin test dropped, so a lawyer sees it where it is on | the test writes each features value straight to the one settings row keyed default and reads it back before the step, then a full page load re-reads it: step 1 object true and step 2 JSON text of it (on), steps 3 to 7 missing, {}, false, the text "true", the number 1 (off), all on the same tenant and the same user, so (a) fails at step 6, (b) at step 7, (c) and (d) at step 3 after true at steps 1 and 2, (e) at step 1, (f) by the exact order and the "even greyed out" fail if | (a) to (f) no: caught. (g) yes: no step holds JSON text whose deployments is not the value true, nor text that is not JSON, so any string is on and passes all 7 steps (pr1.01). (h) yes, but the who-sees-it half is the open question (pr1.04). Also a right build may fail: the setup's legal admin is the old team-and-role way, not the actor page's (pr1.02) | fix |
| proof.deployments-stays-hidden-while-the-settings-read-runs-or-fails | (a) the answer from the first load kept in localStorage, sessionStorage or a persisted query cache and shown while the next read fails or runs; (b) unknown taken as on while the read is held; (c) Settings and Log Out held back until the read answers; (d) the switch read once before the data comes, so it never turns on after the held read is let through; (e) an error toast or banner on a failed settings read; (f) a build that gives up after its retries and falls back to the stored answer; (g) a build that keeps the last good answer when a later re-read in the same page fails (data kept, error ignored) | stage 1 lets every read through with features object true, so a right build shows Deployments and any cache is filled; stage 2, same browser and session with storage kept, answers every read of the settings row with HTTP 500 and reads the open menu every 25 ms until 5 s after the last 500 and at least 15 s, so a cached or retried true has its chance to show; stage 3 holds the read unanswered for 5 s after the menu opens (at least 3 readings, ~200 at 25 ms), then lets it through and needs Deployments within 3 s | (a) to (f) no: caught by the fail if parts of stages 2 and 3 and the 3 s after release. (g) yes: every failing read here is the first read of a fresh page, so a build that keeps a stale true on a later in-page re-read error passes; the book names no in-page re-read the test could force, so it is not blocking (pr1.05). The same old-way legal admin as row 1 (pr1.03) | fix |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.deployments-shows-only-where-the-tenant-switch-is-on | wrong-build-passes | The only JSON text step (step 2) is the on case. Steps 3 to 7 are all objects or nothing. So a build that takes any features string as on (`typeof f === 'string' ? true : ...`), or matches "deployments" or "true" inside the text, passes all 7 steps, though the field says the app reads JSON text "of one" object and "missing, false, anything else ... hides it", and hp.switch-read-strictly names "bad text" as hidden. | Add off steps in text form: features holds the JSON text of an object whose deployments is false; the JSON text of an object whose deployments is the text "true"; and text that is not JSON at all (for example `{"deployments": true` with its closing brace cut off). Each expects exactly Settings and Log Out, and the fail if names them. | yes |
| pr1.02 | proof.deployments-shows-only-where-the-tenant-switch-is-on | wrong-answer | The setup makes the test user "on the Legal team and holding its Admin role". actors.md defines actor.legal-admin as holding both the Legal access side role and the Admin level role, given by the Legal Admins team (dec.2026-11-19.side-and-level-roles-given-by-six-teams), and names the Legal team plus Admin role only as the old check the screens still use. A build that follows the actor page treats the setup's user as not a legal admin and hides Deployments at step 1, so a right build fails. | Name the user as actor.legal-admin as actors.md defines it, and make the test user hold what that definition needs (both the Legal access side role and the Admin level role from the Legal Admins team; and, while the screens still check the old way, the Legal team and its Admin role too). Drop the old-way-only wording. | yes |
| pr1.03 | proof.deployments-stays-hidden-while-the-settings-read-runs-or-fails | wrong-answer | Brother of pr1.02: the same old-way legal admin in the setup, so stage 1 (and the release at stage 3) can fail a right build that follows the actor page. | The same change as pr1.02. | yes |
| pr1.04 | proof.deployments-shows-only-where-the-tenant-switch-is-on | missing-person | Only a legal admin signs in, so a build that drops the legal admin test and shows Deployments to a lawyer where the switch is on passes both rows. Not blocking: the rule only says the switch hides it "even for a legal admin", the decision keeps the legal admin test without changing it, and who sees Deployments is the open one-way question q.legal-intake-settings-where-channels-are-connected, which gets no row until answered; such a row would also need a second test user. | When that question is answered, add a row with actor.lawyer (needs a second test user) on a tenant with the switch on, expecting Settings and Log Out only. | no |
| pr1.05 | proof.deployments-stays-hidden-while-the-settings-read-runs-or-fails | weak-expected | Every failing read in the row is the first read of a fresh page load. The field says "a read that failed hides it", and a build that keeps the last good answer when a later re-read in the same page fails would pass. Not blocking: the book names no in-page re-read of the settings row that the test could force, so no honest step can reach that state; review-cases r1.02 already notes that hiding on such a re-read closes an open Deployments screen. | If the book later says when the settings row is read again in a page (on focus, on a timer), add a stage that fails that re-read with Deployments showing and expects it gone. Worth a line in findings for write-prd. | no |
| pr1.06 | proof.deployments-shows-only-where-the-tenant-switch-is-on | not-runnable | Step 2 and step 6 need the json column to keep a string as a string. If the store turns JSON text into an object on write, the read back shows an object and step 2 tests nothing new, and the row does not say what the test does then. Not blocking: the setup's read back makes the test see it, and the book says the app reads both shapes. | Add one clause: if the read back after a step's write does not show the value as written (a string kept as a string), the test stops and reports the step as not reachable, not as a pass or a fail of the build. | no |
| pr1.07 | proof.deployments-stays-hidden-while-the-settings-read-runs-or-fails | not-runnable | "answers every read of the legal_intake_settings row" does not say how the test knows a request is such a read, and "the held read" is singular though stage 2 expects retries. Not blocking: a prover can find it by the reply that holds the row keyed default. | Say the test knows a read by its reply holding the settings row keyed default, and at stage 3 lets every held read through at the 5 s mark. | no |
