---
id: proof-review.feature-chat-composer.attach-context.round-1
kind: proof-review
slice: feat.chat-composer
reviewed_by: proof-reviewer-attach-context (fresh Claude agent, wrote no row, builds nothing)
round: 1
status: done
---

# Proof review: feat.chat-composer (slice.chat-thread-attach-context), round 1

Rows judged against the new rule text in prd-work/slices/slice.chat-thread-attach-context/chg.md section 3
(dec.2026-11-29.the-decided-bar-reaches-every-box, dec.2026-11-29.tag-moves-to-the-docked-line-with-add,
dec.2026-11-29.backspace-takes-off-the-chip-added-last, dec.2026-11-29.a-docked-menu-sits-just-above-its-line).
The 8 rows are the ones `feature_proofs.py check --slice prd-work/slices/slice.chat-thread-attach-context` names stale (P24).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 8 |
| proofs with a wrong build tried | 8 |
| rules and journey steps checked against their row | 3 |
| findings, blocking | 4 |
| findings, not blocking | 2 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing | the New Chat box follows the decided bar, but the Build with AI box keeps its old bar with Dictate (and the old order) | New Chat at 1280x900 gives an undocked box; the 303-character Q grows the box to 3+ lines while positions are read every 25 ms; menus held open with the mouse on the box force the kept tint | yes: only New Chat is read; the new sentence names New Chat, a conversation and Build with AI, and no composer row opens Build with AI (pa1.01) | fix |
| proof.composer-the-bar-docks-once-the-conversation-starts | Tag left in the box's row while Add and Improve Prompt dock; or the layout re-flows again when the reply ends | positions read before any text, then every 500 ms from the send to 5 s after the reply ends, so the dock and any later change are both caught | no: the fail-if names Tag in the box's row, a drawn Dictate or mic, and a second layout change | pass |
| proof.composer-every-origin-lands-as-one-chip-and-backspace-takes-the-last | Backspace takes pills before files (a pill tier), or takes the last chip in display order, not the one added last | 8 file chips from 6 origins, then a Tag pill added last; Backspace once with words after the cursor at Home, then twice with an empty box | yes: the pill is both the last added and the last drawn, and after it only files remain, so a "pills first, then the last file" build and a "last drawn" build both pass; no step adds a file after a pill (pa1.02) | fix |
| proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window | in a short undocked window the menu flips upward; and a docked Tag menu pinned to the window top, its height capped, foot far above the docked line | tall 1400 px New Chat forces the downward open; the short (480 px or less) window with the docked box forces the pin for Add, whose foot must sit within 16 px above Add | yes, twice: the short window is read only on the docked line, so no reading can catch a flip in an undocked short box (pa1.03); the Tag menu has no 16 px check, so a Tag menu at the window top passes (pa1.04) | fix |
| proof.composer-every-list-takes-the-arrows-enter-and-escape-with-no-hints | Escape in a picker closes the picker and its menu together; focus moves but the list does not scroll it into view | the 480 px docked window makes every list longer than its room, so Down to the last row forces a scroll; two Escapes read in each nested picker force the step back | no: each press is read for focus and view, and the first-Escape fail-if names both nested pickers | pass |
| proof.composer-lists-narrow-by-tabs-all-first-and-counts-sit-right-with-no-badges | All tab lists the whole repository; a count drawn as a tinted pill | the Repository picker's All count is set against the sum of the Counterparty group counts, so a full-inventory All fails at any list size; computed backgrounds are read for every count | no | pass |
| proof.composer-reduced-motion-turns-off-every-animation | the docking bar or the docked Tag menu still slides; the crossfade or gold flash still runs | emulated reduce on both profiles; Una is new, so her first send forces both the dock and the save offer; Tag and View all are opened from the docked line; readings every 25 ms with getAnimations() | no: every element and the docking bar are read for animation and transition time | pass |
| proof.composer-long-names-and-many-chips-and-prompts-stay-inside-at-two-widths | at 390 px the docked line pushes Prompts out of the window or wraps it, while Add, Tag and Improve Prompt stay whole | 12 files with 200-character names and 13 prompts, read at 1280 px and 390 px in the docked composer | partly: Add, Tag, Improve Prompt and Send are checked, but Prompts, on the same docked line, is not named among the controls that must stay whole (pa1.05) | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pa1.01 | proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing | missing-proof | the new sentence (dec.2026-11-29.the-decided-bar-reaches-every-box) puts the same bar, with no Dictate, in Build with AI too; no row opens Build with AI, so a Build with AI box that keeps Dictate or the old order passes | add a Build with AI pass to this row (or a new row): open Build with AI, read the order Add, Tag, Improve Prompt, gap, Send, no Dictate or mic, Send rightmost | yes |
| pa1.02 | proof.composer-every-origin-lands-as-one-chip-and-backspace-takes-the-last | wrong-build-passes | the pill is added last and drawn last, and only files follow, so a build that always takes pills before files, or the last drawn chip, passes; dec.2026-11-29.backspace-takes-off-the-chip-added-last says "whatever its kind" | add a step: after the Tag pill, attach one more file (e.g. a second Repository document R2), then Backspace takes R2 first and the pill T1 next; fail if the pill goes before R2 | yes |
| pa1.03 | proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window | wrong-build-passes | the short window is now read only on the docked line, where the menu must sit above; nothing reads a short undocked box, so a build that flips upward "rather than" pinning passes | add a short-window reading on New Chat (undocked): the Add menu's top is at or below Add's bottom edge or pinned inside the window, never above Add, and it scrolls inside itself | yes |
| pa1.04 | proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window | wrong-build-passes | the Tag menu, now on the docked line (dec.2026-11-29.tag-moves-to-the-docked-line-with-add), is only checked to end at or above Tag's top; a Tag menu pinned at the window top with a capped height passes, against "its foot just above that line" | give the Tag menu the same "within 16 px of Tag's top edge, Tag not covered" part as Add | yes |
| pa1.05 | proof.composer-long-names-and-many-chips-and-prompts-stay-inside-at-two-widths | weak-expected | Prompts sits on the docked line with Add, Tag and Improve Prompt, but is not named among the controls that stay whole at 390 px; pressing it later only shows it is reachable, not that it is not cut | name Prompts in the "whole and inside the window" part, and add "the docked line does not wrap" | no |
| pa1.06 | proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window | missing-proof | the new sentence says the @ menu in a docked box opens at the cursor, pinned to fit and scrolling inside itself; no row of this slice reads where the @ menu opens in a short docked window (it may be covered by the tag-in-an-ask slice) | if no other row covers it, add a reading: type @ in the docked box at 480 px, the menu sits at the cursor, inside the window, scrolling inside itself | no |
