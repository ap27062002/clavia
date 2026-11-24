---
id: hard-parts.slice.deployments-release-gate
kind: hard-parts
slice: slice.deployments-release-gate
change: chg.2026-11-24.deployments-release-gate
status: done
---

# Hard parts: slice.deployments-release-gate

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 1 |
| code | the code of the touched actions, at the newest version | finders/code.md | 2 |
| reference | the reference product docs (none; the PM team is the reference) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.switch-read-strictly | the switch may be an object or JSON text, and the read may be loading or failed | a loose read would show Deployments where it must not, or flash it while the row loads | code.1 | fe:data/access.ts "export function parseLegalAccess(stored: unknown): LegalAccess {" | proof: the menu shows Deployments only for features.deployments true, as an object or as JSON text, and hides it for missing, false, other values, bad text, loading and error | kept |
| hp.gate-is-not-a-permission | the switch hides the menu row only; nothing on the server reads it | someone could take the switch for a permission; it is a release gate, and who may deploy stays the server's DEPLOY check and the open question | code.2 | fe:clavia/RailUser.tsx "// who_may): nobody else sees the row. The server refuses anyone without DEPLOY on Clavia." | dropped: dec.2026-11-24.deployments-shows-only-where-the-tenant-turns-it-on makes it a release gate only; who may connect stays q.legal-intake-settings-where-channels-are-connected | dropped |
| hp.open-question-stays-open | where channels are connected and who sees it is still open | the gate adds to the legal admin test and must not answer that question | book.1 | q.legal-intake-settings-where-channels-are-connected | dropped: the decision says it does not answer the question, and the legal admin test is kept as it is | dropped |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.switch-read-strictly (one optional object column, added by the lead on QA and orbit) |
| Scale and read limits | does not apply: the settings read is one row, limit 1, already shared |
| Abuse | hp.gate-is-not-a-permission |
| Who may do it | hp.open-question-stays-open; the legal admin test is kept |
| How it reaches people | does not apply: nothing is sent to anyone |
| Links to other things | does not apply: the switch points at nothing |
| History that must survive a delete | does not apply: showing a menu row writes no history |
| People part way through | does not apply: only the menu row is gated; the Deployments modal stays mounted for a legal admin as before, so a later settings read that fails or turns the switch off does not close a modal already open (review-cases r1.02); nothing is in a run |
| Different behaviour per kind | hp.switch-read-strictly (object or JSON text) |
| Two things at the same time | does not apply: one row read, no write |
| A trigger or timer that runs twice | does not apply: no trigger or timer |
| Old data and the move to the new rule | does not apply: a tenant whose row has no features reads as off, which is the intended default |
