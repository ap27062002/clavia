---
id: proof-review.feature-chat-composer.attach-context.round-3
kind: proof-review
slice: feat.chat-composer
reviewed_by: proof-reviewer-attach-context-round-3 (fresh Claude agent, wrote no row, builds nothing)
round: 3
status: done
---

# Proof review: feat.chat-composer (slice.chat-thread-attach-context), round 3

Rows judged against the rule text in prd-work/slices/slice.chat-thread-attach-context/chg.md section 3
(chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, r.every-attachment-is-the-same-chip,
r.every-menu-opens-downward-and-every-list-takes-the-keyboard, and their examples). The 10 rows are every row the
slice-scoped `feature_proofs.py check --slice prd-work/slices/slice.chat-thread-attach-context` covers: 8 it names stale (P24),
plus proof.composer-a-group-heading-takes-its-whole-group-and-shows-a-dash and proof.composer-a-running-reply-keeps-drawing-while-the-box-is-used, not stale.
Round 1 is in feat.chat-composer-attach-context-review-round-1.md, round 2 in feat.chat-composer-attach-context-review-round-2.md.
This is the last round: the one blocking finding still open is handed to the person under Open findings.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 10 |
| proofs with a wrong build tried | 10 |
| rules and journey steps checked against their row | 5 |
| findings, blocking | 1 |
| findings, not blocking | 2 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing | (a) the Build with AI box grows downward and pushes its bar as Q wraps; (b) the docked conversation box drops Send or pushes the docked line as Q wraps; (c) the docked line's or Build with AI's Tag, Improve Prompt or Send has no hover tint, or loses it while its menu is open | New Chat at 1280x900, undocked; the same 303-character Q is now typed in all three boxes (New Chat, the 'Describe the playbook' box after Build with AI, and the docked box after 'Dock typing <tag>: hello' docks the bar), each read every 25 ms from the first key to 2 s after the last against its first reading; tints are read before and during hover for all four controls in New Chat, and with Add and Tag menus held open there; in Build with AI only Add's kept tint; on the docked line none | (a) no: the Build with AI 1 px reading catches it (pa2.01 fixed); (b) no: Send and the four docked-line controls each held to 1 px, Send rightmost (pa2.02 fixed); (c) yes: no tint is read on the docked line, and in Build with AI only Add's (pa3.01) | fix |
| proof.composer-the-bar-docks-once-the-conversation-starts | Tag left in the box's row while Add and Improve Prompt dock; a mic drawn beside Send before dictation is decided; the layout re-flows when the reply ends | positions read before any text, then every 500 ms from the send to 5 s after the reply ends, so the dock and any later change are both caught; Tag and Prompts are named on the docked line, which must be one line below the box | no: the fail-if names any of the four left in the box's row, a drawn Dictate or mic, and a second layout change | pass |
| proof.composer-every-origin-lands-as-one-chip-and-backspace-takes-the-last | Backspace takes pills before files; Backspace takes the last drawn chip; Backspace takes files before pills; a chip names its origin in its aria-label | 8 files from 6 origins, then Tag pill T1, then file L1 added after the pill; Backspace with words after the cursor at Home, then with the box empty, then twice more: added-last order is L1, T1, D1, O1; aria-label, tooltip and alt are read for origin words | no: a pills-first build takes T1 first; a files-first build takes D1 second; a last-drawn build differs from L1, T1 whichever side pills are drawn on; each is named in the fail-if | pass |
| proof.composer-a-group-heading-takes-its-whole-group-and-shows-a-dash | a heading click on a part-ticked group unticks it instead of ticking all; the search matches only names; the search keeps group headings; the confirm names no count; the no-match line reuses the empty-repository words | blocked unless a Counterparty heading C has N of 3 or more, so N-1 is 2 or more and the confirm must name it after the untick; D's name holds neither C's name nor its type's words, and another of C's documents lacks C's name, so the counterparty and type searches can only find them by those fields; the clicks run tick all, untick D, click (part to whole), click (whole to none) | no: each click state, the tick, dash and empty heading, the confirm number, the flat list, the field searches and the no-match words are each in the expected and fail-if | pass |
| proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window | the undocked short-window menu flips upward; the docked Tag menu pinned to the window top with a capped height; a docked menu that covers its control | tall 1400 px New Chat forces the downward open (blocked unless the room below Add exceeds the menu); the same New Chat at a height where the space below Add is smaller than the menu (480 px or less) forces the undocked pin; the conversation at that height forces the docked pin for Add and Tag | no: the undocked short reading needs the top at or below Add's bottom and a scroll; the docked Add and Tag readings need the 16 px, not-covered and inside-the-window parts | pass |
| proof.composer-every-list-takes-the-arrows-enter-and-escape-with-no-hints | Escape in a picker closes the picker and its menu together; focus moves but the list does not scroll it into view; a key hint drawn in the docked Tag menu | the 480 px docked window makes every list longer than its room, so Down to the last row forces a scroll; two Escapes read in each nested picker force the step back | no: each press is read for focus and view, and the first-Escape fail-if names both nested pickers | pass |
| proof.composer-lists-narrow-by-tabs-all-first-and-counts-sit-right-with-no-badges | All lists the whole repository; a count drawn as a tinted pill; a filter dropdown beside the tabs | the Repository picker's All count is set against the sum of the Counterparty group counts, so a full-inventory All fails at any list size; computed backgrounds are read for every count | no | pass |
| proof.composer-reduced-motion-turns-off-every-animation | the docking bar or the docked Tag menu still slides; the crossfade or gold flash still runs | emulated reduce on both profiles; Una is new, so her first send forces both the dock and the save offer; Tag and View all are opened from the docked line; readings every 25 ms with getAnimations() | no: every element and the docking bar are read for animation and transition time | pass |
| proof.composer-a-running-reply-keeps-drawing-while-the-box-is-used | Add, Tag and Improve Prompt disabled while a reply runs; the chip, the Tom tag or the rewrite sent into the running turn; the reply restarted or cut when Improve Prompt runs; the stream paused while a picker or the rewrite is open and resumed after | Grace sends a 600-word ask so the reply runs long, and does Add, the @Tom tag and Improve Prompt while it draws; the row reruns unless the rewrite lands before the reply ends, so all three overlap the running turn; Tom is shared into the conversation so the tag has a person; readings every 100 ms to 3 s after the end | first three no: disabled controls, leaked chips or tags, and lost or restarted text each fail; the last yes: a reply that stalls and then resumes still only grows (pa3.02, not blocking) | pass |
| proof.composer-long-names-and-many-chips-and-prompts-stay-inside-at-two-widths | at 390 px the docked line pushes Prompts out of the window; the docked line wraps to two lines with every control still inside | 12 files with 200-character names and 13 prompts, read at 1280 px and 390 px in the docked composer | first no: Prompts is named among the whole controls; second yes at 390 px, a wrapped docked line passes, against "a line underneath" (pa1.05 still open, wording; the docks row holds the one line at 1280 px only) | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pa3.01 | proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing | wrong-build-passes | the rule's tint sentence covers every box, but the row reads hover and kept tints for all four controls only in New Chat; in Build with AI only Add's kept tint, and on the docked line no tint at all, so a docked line or Build with AI bar whose Tag, Improve Prompt or Send has no hover tint, or drops it while its menu is open, passes | in Build with AI and on the docked line read each control's background before and during hover, and Add's and Tag's background with their menu open and the mouse on the box | yes |
| pa3.02 | proof.composer-a-running-reply-keeps-drawing-while-the-box-is-used | weak-expected | the expected says the reply only grows, so a reply that stops drawing while the Repository picker or the rewrite is open and resumes after still passes, against "the reply goes on drawing" | add: while the picker is open and while the rewrite runs, the reply's text grows between at least two readings | no |
| pa1.05 | proof.composer-long-names-and-many-chips-and-prompts-stay-inside-at-two-widths | weak-expected | "the docked line does not wrap" is still not checked at 390 px; a docked line wrapped to two lines there passes | add: at both widths Add, Tag, Improve Prompt and Prompts share one top edge to within 1 px | no |

## 4. Earlier findings re-checked
| finding | proof | earlier weight | status | how |
|---|---|---|---|---|
| pa2.01 | proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing | was blocking | fixed | Q is typed in the 'Describe the playbook' box and Add, Tag, Improve Prompt and Send are read every 25 ms to 2 s after the last key, each within 1 px of its first reading; Add's kept tint is read with its menu open |
| pa2.02 | proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing | was blocking | fixed | after 'Dock typing <tag>: hello' docks the bar, Q is typed in the docked box and Send plus the docked line's Add, Tag, Improve Prompt and Prompts are read every 25 ms, each within 1 px, Send rightmost; the tint on that line is the new pa3.01 |
| pa1.05 | proof.composer-long-names-and-many-chips-and-prompts-stay-inside-at-two-widths | was not blocking | still open | the row's expected is unchanged; no one-top-edge check of the docked line at 390 px (carried in section 3, not blocking) |

## Open findings
| finding | what | why left open |
|---|---|---|
| pa3.01 | F-2026-11-29-446824: the bar row reads no hover or kept tint on the docked line and only Add's kept tint in Build with AI, so a bar there with no tint passes | found in round 3, the last; the writer has no round left to fix it, so the person either asks for the extra readings or rules New Chat's readings enough |
