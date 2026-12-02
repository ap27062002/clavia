---
id: proof-review.template-describe.round-3
kind: proof-review
slice: feat.template-describe
feature: feat.template-describe
for_slice: slice.legal-template-list
reviewed_by: proof-reviewer-tpl-batch-a2-describe-r3
round: 3
status: done
---

# Proof review: feat.template-describe, round 3

Scope: the rows `feature_proofs.py agree prd --feature feat.template-describe --slice prd-work/slices/slice.legal-template-list` asks a section 2 row for (`rows_of_feature` with the slice's ids): 3 rows, all `draft`. The slice asks rows for 2 rules: legal-template.describe.r.makes-one-draft-template and legal-template.describe.r.the-owner-is-the-person-and-clavia-shares-it-with-no-one. Rows 2 and 3 also prove legal-template.describe.r.new-chat-and-turn-it-into-a-template-run-the-same-flow, so it was walked too, with the 3 journey steps `list` names. `check --slice` exits 0 (P20 to P30 all 0). A v1 legal-template-version row of a Clavia-made template is made by `clavia`; all three rows expect that. The Try again half of makes-one-draft-template is the book gap F-2026-11-29-902274, accepted in round 2; it does not block here. States: screen.create-template-page holds (normal, empty and error by row 1; deleted-item n/a with a real reason; long-content by proof.tpl-make-dialogs-and-share-long-names-stay-inside-at-two-widths); screen.composer, screen.thread-screen and screen.templates-list are other features' screens.

Earlier findings, checked again:

| earlier finding | now |
|---|---|
| pr1.01 to pr1.04, pr1.06 | still fixed (round 2 found them fixed; the parts are still in the rows) |
| pr1.05 | still handed to write-prd as F-2026-11-29-902274; row 2 now stops as blocked, not failed, naming it |
| pr2.01 | fixed: row 1 reads exactly one 'created the template' line by actor.lawyer's name, exactly 1 stored history row of kind created, said described, and fail if names a missing, doubled, Clavia-made or nameless line |
| pr2.02 | fixed in the expected: row 2 has the same Activity screen part, stored history part and fail if (the action does not say how the Activity tab is opened: pr3.03, not blocking) |
| pr2.03 | fixed in the expected, the same way (pr3.04, not blocking) |
| pr2.04 | fixed: row 1 reads placeholder style square brackets, language English, type in T0 or Other and never blank, and jurisdiction blank or the governing-law answer; the Other reply words are a conv.template-drafting rule outside this slice's set |
| pr2.05 | fixed: row 2 reads type Mutual NDA, language, placeholder style, jurisdiction and a one-line description |
| pr2.06 | fixed: row 3 reads type (an NDA type of T0), language, placeholder style, jurisdiction and a one-line description |
| pr2.07 | fixed: row 2's name must be 'Mutual NDA' cut from the ask (or numbered when P0 found a Published one), and the type Mutual NDA; a build that drops the ask fails both (the cut itself reads two ways: pr3.02, not blocking) |
| pr2.08 | fixed: row 3's type must be an NDA type of T0 and its wording must hold Confidentiality, Term and Governing law sections, as the redlined northwind NDA does |
| pr2.09 | fixed: the run stops as blocked, not failed, naming F-2026-11-29-902274 |

## 1. Counts
| measure | count |
|---|---|
| proofs read | 3 |
| proofs with a wrong build tried | 3 |
| rules and journey steps checked against their row | 6 |
| findings, blocking | 1 |
| findings, not blocking | 5 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.tpl-describe-a-fast-typed-ask-makes-one-draft-the-person-owns-shared-with-no-one | (a) the save writes the created history row twice (create and v1 save); (b) the owner is set to a Legal Admin or to Clavia's service user while the list shows the person; (c) Clavia adds the Legal Admins to the share list; (d) the v1 version row is made by the person, not clavia, or two version rows are written; (e) language or placeholder style left blank, type always Other; (f) the dates set at the first Send of the page, not at the save; (g) the history line by Clavia or showing a raw id; also tried: a second template, the name falling back to the type, an existing chat reused for the ask | the 85-character ask cut at 'for' leaves five words, so the Name is the 67 characters with no country; the tag makes "0 before, exactly 1 after" count only this run; the share list and the Share dialog must hold only actor.lawyer; stored owner actor.lawyer; exactly 1 v1 row made by clavia equal to the draft; exactly 1 history row by actor.lawyer and one screen line; placeholder square brackets, English, type in T0 or Other; Created on and Last updated between Send and the reply's end. (a) to (g) each fail a named part. Type always Other passes this row alone but fails rows 2 and 3 (Mutual NDA, an NDA type). The "at the top" list read can fail a right build when the same test user makes another template at the same time (pr3.06, not blocking) | no | pass |
| proof.tpl-describe-asked-in-new-chat-through-a-lost-connection-makes-one-template | (a) on reconnect the chat sends the turn again, and the run goes on from the kept answers and saves a second template a few minutes later; (b) no read-again on reconnect, the card only after a reload; (c) Try again shown though a template was made; (d) the ask dropped, the Kind card asked; (e) no created line on this path; also tried: description blank, type One-way NDA, the share list filled | the browser goes offline at the first 'Drafted' step, before the check that saves, and stays offline until the test's own store read holds 1 template with this conversation, so the save lands while the chat is offline and only a read-again can show the card within 1 minute of going online, before the reload; (b) to (e) fail the card-within-a-minute, Try again, name/type and Activity parts. But every read is made within about a minute after going online, and no part waits past the time a second run takes, nor fails a second ask or a second set of working steps in the chat, so (a) passes (pr3.01). The name 'Mutual NDA' rests on a reading of the cut rule (pr3.02); the Activity tab is read though the action never opens it (pr3.03) | yes: a reconnect that sends the turn again and saves a second template after the reads passes | fix |
| proof.tpl-turn-a-redline-into-a-template-from-its-suggestion-makes-one-draft-in-that-chat | (a) the suggestion opens a new chat or a hidden one as the template's conversation; (b) the path ignores the redlined NDA and asks the Kind card; (c) no created line, or two; (d) the template stored with a blank name ("Untitled") or the name of the redline file; (e) language, placeholder style or description blank; also tried: Clavia shares it, no v1 row, the dates set at the redline | the redline is made by actor.lawyer in C1, a new chat shared with no one (Restricted), so the share list must stay the owner alone; 0 templates have C1 before, and the press is in C1, so "no new chat" and "exactly 1 with C1 as its conversation" are forced; the redlined northwind NDA has §3 Confidentiality, §5 Term and §8 Governing law, so the wording must hold those sections and the type must be an NDA type of T0. (a), (b), (c), (e) each fail a named part. (d) passes: no part reads the name, and the card is only '<name> · Template · Draft' (pr3.05, not blocking: the name rule is shown by rows 1 and 2, and the book does not say what this path's name is). The Activity tab is read though the action never opens it (pr3.04) | no blocking wrong build found | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr3.01 | proof.tpl-describe-asked-in-new-chat-through-a-lost-connection-makes-one-template | wrong-build-passes | the rule says the template is stored once and the chat, on reconnecting, reads the conversation again and shows the card of the template that was made. A build that, on reconnect, sends the turn again and goes on from the kept answers saves a second template minutes later. Every read (the card within 1 minute, the reload, the stored count) is made within about a minute of going online, so the second save comes after them and the row passes. The row checks the first run only | after the reload, wait 5 minutes (the build's own cap) and read again: stored: still exactly 1 legal-template row has that chat as its conversation; screen: the chat holds the ask once, one reply starting 'Drafted' and one card; fail if: the ask shows twice, a second plan, a second set of working steps or a second card shows after going online | yes |
| pr3.02 | proof.tpl-describe-asked-in-new-chat-through-a-lost-connection-makes-one-template | wrong-answer | the ask 'Make a mutual NDA template for <tag> …' reads two ways under legal-template.describe.r.the-name-from-the-description: "a trailing 'template'" is dropped before the cut, and the ask does not end with 'template', so a literal build cuts at 'for' to 'Mutual NDA template'; the book's own example (legal-template.describe.x.made-in-a-chat-shared-with-ravi) gives 'Mutual NDA'. The row accepts only 'Mutual NDA'. The type part (Mutual NDA) already ties the template to the ask | accept 'Mutual NDA' or 'Mutual NDA template' (each numbered when P0 holds that Published name), or ask without the word 'template' before 'for' | no |
| pr3.03 | proof.tpl-describe-asked-in-new-chat-through-a-lost-connection-makes-one-template | not-runnable | the expected reads the template's Activity tab, but the action ends with reloading the chat and never opens the template page or its Activity tab, nor names screen.template-page. A prover can open it, and the stored history part checks the same rule | end the action with: she opens the template beside the chat (or from screen.templates-list, searched by name) and opens its Activity tab on screen.template-page | no |
| pr3.04 | proof.tpl-turn-a-redline-into-a-template-from-its-suggestion-makes-one-draft-in-that-chat | not-runnable | brother of pr3.03: the action ends with reloading C1 and never opens the Activity tab it reads | the same step as pr3.03, after the reload of C1 | no |
| pr3.05 | proof.tpl-turn-a-redline-into-a-template-from-its-suggestion-makes-one-draft-in-that-chat | weak-expected | the rule stores the template "with its name"; this path's name is never read, so a template saved as "Untitled" or with a blank name passes. The book does not say which words this path names it from, so only a floor can be checked | stored: its name is not blank and is not the file's name 'northwind-nda-<run id>'; screen: the card and the list read that name; fail if: a blank name | no |
| pr3.06 | proof.tpl-describe-a-fast-typed-ask-makes-one-draft-the-person-owns-shared-with-no-one | wrong-answer | "the list with no reload holds the new template at the top" fails a right build when another row run by the same test user (actor.lawyer) makes a template at the same moment, for example in a nightly run of all rows | say: the list with no reload holds the new template, searched '<tag>' if needed, or at the top among the templates made in this run | no |

## Open findings
| finding | what | why left open |
|---|---|---|
| pr3.01 | F-2026-11-29-536685: proof.tpl-describe-asked-in-new-chat-through-a-lost-connection-makes-one-template reads the store and the chat only within about a minute of going online, so a reconnect that sends the turn again and saves a second template a few minutes later passes | found in the last review round; a row changed now would be unreviewed, so the person decides whether to take the fix and run a new review |
