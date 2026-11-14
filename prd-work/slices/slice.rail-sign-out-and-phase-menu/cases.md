---
id: cases.rail-sign-out-and-phase-menu
kind: cases
slice: slice.rail-sign-out-and-phase-menu
change: chg.2026-11-11.lb-573-slice
status: draft
---

# Cases: slice.rail-sign-out-and-phase-menu

## 1. What changes
Atlas LB-573 asks for logout and for five sections to leave the menu for this phase

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| screen.rail.sign-out.k.session-already-over | other | screen.rail.sign-out | a session already ended counts as signed out | keep | a 401 from the logout call lands on the sign-in page | none | two-way | fe:clavia/signOut.ts "=== 401" |
| screen.rail.sign-out.k.call-fails | other | screen.rail.sign-out | stays on the page, signed in, with a toast | keep | only a 401 means the session is over | none | two-way | fe:clavia/RailUser.tsx "Could not sign out. Try again." |
| screen.rail.sign-out.k.pressed-twice | other | screen.rail.account | the row is off while a sign-out runs | keep | one call at a time | none | two-way | fe:clavia/RailUser.tsx "disabled={signingOut}" |
| screen.rail.sign-out.k.unsaved-work | other | screen.rail.sign-out | asked | cascade | the browser's own leave prompt fires after the session ended, and typing can be lost. Decided: dec.2026-11-14.sign-out-saves-then-always-asks-are-you-sure. | q.rail-sign-out-landing-and-unsaved-work | one-way | fe:clavia/intake/LiveDocEditor.tsx "window.addEventListener('beforeunload', warn)" |
| screen.rail.sign-out.k.browser-data | other | screen.rail.sign-out | asked | keep | stays as today until the PM answers; o.02. Decided: dec.2026-11-14.sign-out-keeps-every-browser-value. | q.rail-sign-out-browser-data | one-way | fe:data/mimicLegalAdmin.ts "const STORAGE_KEY = 'clavia.mimic-legal-admin'" |
| screen.rail.k.hidden-section-links | other | screen.rail | routes stay | keep | other screens link in and a typed address still opens them | none | two-way | fe:clavia/railNav.ts "export const HIDDEN_THIS_PHASE" |

## 8. Questions
Both are on screens/part-1-chat.md: q.rail-sign-out-landing-and-unsaved-work and q.rail-sign-out-browser-data, both one-way.
