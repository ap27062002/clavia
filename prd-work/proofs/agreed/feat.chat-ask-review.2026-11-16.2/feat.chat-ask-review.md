---
id: proof-review.feat.chat-ask.round-2
kind: proof-review
slice: feat.chat-ask
reviewed_by: proof-reviewer-clever-feynman-5
round: 2
status: done
---

# Proof review: feat.chat-ask, round 2

Both round-1 blocking findings are checked against the current `prd/proofs.md` first, then every
row of the slice (`python3 .claude/skills/write-proofs/scripts/feature_proofs.py list prd --feature
feat.chat-ask --slice prd-work/slices/slice.chat-thread-ask-skill-library`, 11 rows, matching round
1's count) is reviewed fresh for brothers of the two fixed faults and for any other wrong build.
`feature_proofs.py check` is clean (P20 to P30 all block 0).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 11 |
| proofs with a wrong build tried | 11 |
| rules and journey steps checked against their row | 9 |
| findings, blocking | 0 |
| findings, not blocking | 0 |

**pr1.01, checked: fixed.** `proof.ana-opens-the-skill-library-in-new-chat` no longer names
`legal-contract-summary` anywhere. Its screen checks now read "the first row the menu lists",
"the second listed row" and "move back onto the first listed row" throughout — on "/", on each
arrow press, and on the Enter pick — so the row no longer claims a specific skill is first and can
be judged against whatever order `tokItems`'s un-sorted `agentSkills.data` happens to answer with
on the test tenant at run time. `proof.the-projects-ask-box-keeps-its-own-skill-list`, the sibling
row the round-1 finding named as the contradiction, was fixed the same way: its New Chat screen
check now reads "in whatever order the agent's own records answer them in," with no fixed order
claimed, so the two rows can no longer disagree with each other about which of
legal-nda-triage/legal-contract-summary/legal-dpa-review comes first.

**pr1.02, checked: fixed.** Both rows that open `screen.thread-screen` — the one named in the
round-1 finding, `proof.refuses-a-second-typed-message-while-a-reply-runs`, and its row
`proof.a-suggestion-is-taken-even-while-a-newer-reply-runs` — now set their setup to "a chat-store
conversation, not a playbook one (its id does not start with pb-ses-)". That is a real, checkable
distinction: `ThreadScreen.tsx`'s own render branch (`pbIdOfThread`, `ThreadScreen.tsx:392-406`)
sends a `pb-ses-` id to `PlaybookAgentThread` entirely, and only the other branch
(`ThreadScreen.tsx:430-431`) reaches `ThreadView`, whose `Composer` is built with no `agent` prop
and so no `onStop`/`generating` (`agent?.dock ?? <Composer ... onStop={agent?.onStop} ... />`,
`ThreadScreen.tsx:614-630`) — the plain Send button these rows press, and the `busy` check that
raises the "Clavia is still answering" toast (`ThreadScreen.tsx:632-633`), both exist only on this
branch. The journey usage that broke the old row (`journey.ben-edits-through-the-chat` steps 3 and
14, Ben's `pb-ses-` conversation) is excluded by name now, so it can no longer be read onto this row.

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.ana-opens-the-skill-library-in-new-chat | a build that never moves the highlight at all (always draws row 0's card, arrow keys no-op) | the setup presses down-arrow once then up-arrow once while all 3 rows are still listed, and the row's own expected reads the highlight at run time ("the first row the menu lists" / "the second listed row"), not a named skill, so whichever row the agent's own unsorted answer puts first is still a fixed, checkable row 0 for this run | no: "the highlight and its card move off the first listed row and onto the second listed row" is read against whichever row actually sits first and second at run time, which a no-op arrow build fails regardless of the backend's order | pass |
| proof.the-new-chat-skill-library-cannot-be-read | a build that silently drops the "/" into the box as plain text instead of opening a menu, with no error line | the test intercepts the browser's own skills-read call and makes it fail; the row's screen check requires the menu to say the skills could not be loaded, and the fail-if blocks the same wording the empty-list row uses, so a build with no distinct failure line, or with the two rows' wording collapsed to one generic line, is caught | no: both the "lists none" check and the two-different-wordings fail-if catch it | pass |
| proof.the-new-chat-skill-library-has-nothing-to-show | a build that shows the menu open with a permanent spinner when the list answers empty, instead of "no skill is offered" | the test makes the read answer an empty array with no change to clavia_agent's configuration; the row's screen check names the exact state (menu says no skill is offered, Send still works) and its fail-if blocks a spinner that never resolves | no: the row's own fail-if ("the menu stays open with a loading state and never resolves") catches it directly | pass |
| proof.new-chat-skill-library-lists-live-and-not-capped | a build that reads only the first 50-row page and never pages further; also a build that answers from a stale, pre-reload cache on the 3rd/4th opens | the setup attaches 55 skills (5 past the 50-row page `SKILL_PAGE`) and reloads the page before every open, which wipes the one app-lifetime `QueryClient` (`app/src/main.tsx`), so each open's `useAgentSkills` read is cold; the 3rd open is read straight after its own reload with the call intercepted to 2 names, and the 4th straight after a further reload with the call let through again | no: a one-page build is caught by the 1st/2nd/4th opens' "all 55... down to legal-skill-55" check; a never-re-reads build is caught by the 3rd open's "lists exactly those 2 names," which only a genuinely fresh read (forced by the reload) can produce | pass |
| proof.the-projects-ask-box-keeps-its-own-skill-list | a build that gates the New Chat skill library on something other than the `copilot`/`cp` prop (the project's own id, say), so the project's ask box also draws clavia_agent's 3 skills, or a build whose New Chat check now requires a specific order after Kestrel Onboarding was visited first | the setup opens the Kestrel Onboarding project page first (whose own box has no agent behind it, `cp` unset) and then New Chat in the same session; today's code gates purely on `const cp = !!copilot`, which the project's box never sets; the New Chat expected now reads "in whatever order the agent's own records answer them in," so visiting the project page first changes nothing about what order is required | no: the project page's "/" menu is checked against the same 3 names, which must not appear there, and New Chat's check no longer names an order a visit to the project page could disturb | pass |
| proof.ana-asks-new-chat-with-the-nda-skill | a build that sends the skill only as a word flattened into the plain text with no separate id field, or that leaves the skill chip (and its id) attached to the second message too | the setup sends after a "/legal-nda-triage" chip with no other pill, and the second turn's setup (no chip) must come back with no skill id; `Composer.tsx`'s `setPills([])` after send clears every pill, skill chips included, and `tokItems`'s skill branch is read from `agentSkills.data`, never joined into `sorted`'s flattened line | no: the two stored checks together (first turn carries legal-nda-triage, second carries none) catch both a missing id field and a chip that is not cleared | pass |
| proof.new-chat-pills-flatten-while-the-skill-rides-as-its-own-chip | a build whose join order follows click order, or that always reverses the book's own `ORDER` (`who: 1` before `src: 4`) | the setup sets the source tick before the agent pill on the first send and the reverse on the second, and both sends must read the same fixed order ("NDA Reviewer" before "Web search"); `Composer.tsx`'s `sorted` array is sorted by `ORDER[a.kind] - ORDER[b.kind]` (`Composer.tsx:341`), independent of click order, so neither send's click order can change the result | no: both sends must show the same named order regardless of click order, which a click-order or reversed-`ORDER` build fails on at least one of the two sends | pass |
| proof.refuses-a-second-typed-message-while-a-reply-runs | the already-shipped build for the playbook kind of `screen.thread-screen` (`PlaybookAgentThread`, Send swapped for Stop, no toast) | the setup now names "a chat-store conversation, not a playbook one (its id does not start with pb-ses-)" explicitly, which is exactly the branch `ThreadScreen.tsx` takes to `ThreadView` (`pbIdOfThread` null) rather than to `PlaybookAgentThread`; only that branch's `Composer` is built with no `agent` prop, so it draws a plain Send button and runs the `busy` toast check (`ThreadScreen.tsx:430-431, 614-633`) the row's action presses | no: on the named conversation kind, the plain Send button is pressable and the toast fires exactly as the row's screen checks require; the playbook kind this once could ambiguously mean is excluded by the setup's own words | pass |
| proof.new-chat-composer-stays-one-row-at-two-widths | a build that silently truncates the one long skill name with no ellipsis and no hover text, at either width | the setup adds the one deliberately long name (`legal-cross-border-data-transfer-impact-assessment-review`) past the row's own width at both 1280 px and 1024 px, and the row's own fail-if blocks a clip with no ellipsis and no full name on hover at either width; "in order" here checks the two reads against each other (within one session, with the agent-skills query cached between the two opens), not a named position, so it cannot fail a build that reads the list in a different order than any specific skill | no: a silent clip at either width fails the row's own fail-if | pass |
| proof.a-suggestion-is-taken-even-while-a-newer-reply-runs | a build that, on the chat-store kind of `screen.thread-screen`, routes a suggestion press through the same `busy` check the typed box uses, refusing it the same way | the setup now names "a chat-store conversation, not a playbook one (its id does not start with pb-ses-)" too, and the action presses `screen.bot-turn.suggestion`, a control only `ThreadScreen.tsx`'s own `BotTurn`/`onAsk` draws (`m.suggest?.length`), which calls `ask(thread.id, t)` directly with no `busy` guard — the guard lives only in `Composer`'s `onSend` wrapper, not in `onAsk` | no: "two replies are now running... drawing into two different positions" and the fail-if ("the suggestion is refused the way a typed message would be") together catch a build that wrongly gates the suggestion on `busy` | pass |
| proof.submit-the-request-sends-it-as-a-typed-message | a build that writes "Submit the request" with different capitalisation or punctuation, or one that writes a system note with no reply started under it | the setup has Nora's request draft open beside its own, non-busy conversation with Submit live; `RequestArtifact.tsx`'s Submit button calls `ask(threadId, 'Submit the request')`, the exact literal words the row's screen check requires, through the same append-and-run path a typed message takes | no: the row's fail-if blocks any wording other than the exact literal words, and "an empty reply is added after it, marked as running" is a separate, explicit check a note-only build fails | pass |

## 3. Findings
None found. Both round-1 findings (pr1.01, pr1.02) are closed, as shown above with the exact lines
of the current rows and the code paths they now name. Hunting for brothers of each fault across
every row of the slice found none: no other row names a specific skill's position with no
mechanism behind it (the only other order claims — the 55-skill consistency check, the "in order"
read of the two widths, and the fixed pill `ORDER` — are each backed by a real mechanism: offset
pagination requiring stable server-side order, a cached read within one session, and the code's own
`ORDER` constant, respectively), and no other row's action opens `screen.thread-screen` without
first naming which of its two render branches (chat-store or playbook) it means.

No `Open findings` section: there is nothing to hand to the person this round.
