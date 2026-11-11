---
id: hard-parts.slice.rail-sign-out-and-phase-menu
kind: hard-parts
slice: slice.rail-sign-out-and-phase-menu
change: chg.2026-11-11.lb-573-slice
status: done
---

# Hard parts: slice.rail-sign-out-and-phase-menu

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 2 |
| code | the code of the touched actions, at the newest version | finders/code.md | 5 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 0 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.no-action-page | signing out has no action page | the row must carry it all | book.1 | screen.rail.sign-out | q.rail-sign-out-landing-and-unsaved-work | kept |
| hp.routes-stay | a link into a hidden section must still open it | links in must keep working | book.2 | screen.templates-list | screen.rail.k.hidden-section-links | kept |
| hp.settings-one-press-further | the person's row stops going straight to Settings | Settings gains a press, as the prototype's card has it | code.1 | fe:clavia/RailUser.tsx "onClick={menu.toggle}" | proof: the menu opens and Settings goes to /settings | kept |
| hp.failed-logout | a failure must not look like a sign-out | only a 401 means over | code.2 | fe:clavia/signOut.ts "=== 401" | screen.rail.sign-out.k.call-fails; screen.rail.sign-out.k.session-already-over | kept |
| hp.double-press | pressing Sign out again while one runs would send two calls | one call at a time | code.3 | fe:clavia/RailUser.tsx "disabled={signingOut}" | screen.rail.sign-out.k.pressed-twice | kept |
| hp.browser-data | what the browser keeps survives into the next person's session | the next person inherits it | code.4 | fe:data/mimicLegalAdmin.ts "const STORAGE_KEY = 'clavia.mimic-legal-admin'" | q.rail-sign-out-browser-data | kept |
| hp.unsaved-typing | the leave warning comes after the session ended | typing can be lost | code.5 | fe:clavia/intake/LiveDocEditor.tsx "window.addEventListener('beforeunload', warn)" | q.rail-sign-out-landing-and-unsaved-work | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | does not apply: nothing stored changes |
| Scale and read limits | does not apply: no list is read |
| Abuse | does not apply: a person can only end their own session |
| Who may do it | does not apply: everyone signed in may sign out, and hiding an entry grants or removes nothing |
| How it reaches people | does not apply: nobody is messaged |
| Links to other things | hp.routes-stay |
| History that must survive a delete | does not apply: no history row, nothing deleted on the server |
| People part way through | hp.unsaved-typing |
| Different behaviour per kind | does not apply: the menu and Sign out act the same for every person and request kind |
| Two things at the same time | hp.double-press |
| A trigger or timer that runs twice | does not apply: nothing here starts on a trigger or a clock |
| Old data and the move to the new rule | hp.browser-data |
