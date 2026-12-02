---
id: proof-review.feature-chat-composer.attach-context.round-2
kind: proof-review
slice: feat.chat-composer
reviewed_by: proof-reviewer-attach-context-round-2 (fresh Claude agent, wrote no row, builds nothing)
round: 2
status: done
---

# Proof review: feat.chat-composer (slice.chat-thread-attach-context), round 2

Rows judged against the rule text in prd-work/slices/slice.chat-thread-attach-context/chg.md section 3
(chat-thread.attach-context.r.the-bar-keeps-its-order-and-send-never-moves, r.every-attachment-is-the-same-chip,
r.every-menu-opens-downward-and-every-list-takes-the-keyboard, and their examples). The 8 rows are the ones
`feature_proofs.py check --slice prd-work/slices/slice.chat-thread-attach-context` names stale (P24).
Round 1 is in feat.chat-composer-attach-context-review-round-1.md.

## 1. Counts
| measure | count |
|---|---|
| proofs read | 8 |
| proofs with a wrong build tried | 8 |
| rules and journey steps checked against their row | 3 |
| findings, blocking | 2 |
| findings, not blocking | 1 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing | (a) Build with AI keeps Dictate or the old order; (b) the Build with AI box grows downward and pushes its bar as the text wraps; (c) the docked conversation box moves Send down as its text grows | New Chat at 1280x900, undocked; the 303-character Q grows the box to 3+ lines with positions read every 25 ms; menus held open with the mouse on the box force the kept tint; Build with AI is now opened and its bar order, labels and tooltips read before typing | (a) no, the Build with AI order and no-Dictate parts catch it (pa1.01 fixed); (b) and (c) yes: no typing reading in Build with AI or in a conversation's docked box, while the sentence says "shall not move any control while the person types or while the box grows" in all three (pa2.01, pa2.02) | fix |
| proof.composer-the-bar-docks-once-the-conversation-starts | Tag left in the box's row while Add and Improve Prompt dock; a mic drawn beside Send before dictation is decided; the layout re-flows when the reply ends | positions read before any text, then every 500 ms from the send to 5 s after the reply ends, so the dock and any later change are both caught; Tag and Prompts are named on the docked line | no: the fail-if names any of the four left in the box's row, a drawn Dictate or mic, and a second layout change | pass |
| proof.composer-every-origin-lands-as-one-chip-and-backspace-takes-the-last | Backspace takes pills before files; Backspace takes the last drawn chip; Backspace takes files before pills | 8 files from 6 origins, then Tag pill T1, then file L1 added after the pill; Backspace with words after the cursor at Home, then with the box empty, then twice more: added-last order is L1, T1, D1, O1 | no: a pills-first build takes T1 first; a files-first build takes D1 second; a last-drawn build differs from L1, T1 whichever side pills are drawn on; each is named in the fail-if (pa1.02 fixed) | pass |
| proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window | the undocked short-window menu flips upward; the docked Tag menu pinned to the window top with a capped height; a docked menu that covers its control | tall 1400 px New Chat forces the downward open; the same New Chat at a height where the space below Add is smaller than the menu (480 px or less) forces the undocked pin; the conversation at that height forces the docked pin for Add and Tag | no: the undocked short reading needs the top at or below Add's bottom and a scroll (pa1.03 fixed); Tag now has the 16 px and not-covered parts (pa1.04 fixed) | pass |
| proof.composer-every-list-takes-the-arrows-enter-and-escape-with-no-hints | Escape in a picker closes the picker and its menu together; focus moves but the list does not scroll it into view; a key hint drawn in the docked Tag menu | the 480 px docked window makes every list longer than its room, so Down to the last row forces a scroll; two Escapes read in each nested picker force the step back | no: each press is read for focus and view, and the first-Escape fail-if names both nested pickers | pass |
| proof.composer-lists-narrow-by-tabs-all-first-and-counts-sit-right-with-no-badges | All lists the whole repository; a count drawn as a tinted pill; a filter dropdown beside the tabs | the Repository picker's All count is set against the sum of the Counterparty group counts, so a full-inventory All fails at any list size; computed backgrounds are read for every count | no | pass |
| proof.composer-reduced-motion-turns-off-every-animation | the docking bar or the docked Tag menu still slides; the crossfade or gold flash still runs | emulated reduce on both profiles; Una is new, so her first send forces both the dock and the save offer; Tag and View all are opened from the docked line; readings every 25 ms with getAnimations() | no: every element and the docking bar are read for animation and transition time | pass |
| proof.composer-long-names-and-many-chips-and-prompts-stay-inside-at-two-widths | at 390 px the docked line pushes Prompts out of the window; the docked line wraps to two lines with every control still inside | 12 files with 200-character names and 13 prompts, read at 1280 px and 390 px in the docked composer | first no: Prompts is now named among the whole controls; second yes, a wrapped docked line passes, against "a line underneath" (pa1.05 still open, wording) | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pa2.01 | proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing | wrong-build-passes | the sentence says no control moves while typing or while the box grows in Build with AI too; Build with AI is read only before typing, so a 'Describe the playbook' box that grows downward and pushes its bar, or drops the tint while a menu is open, passes | in Build with AI also type Q, read Add, Tag, Improve Prompt and Send every 25 ms to 2 s after the last key, each within 1 px of its first reading, and read the kept tint with a menu open | yes |
| pa2.02 | proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing | wrong-build-passes | brother of pa2.01: in a conversation the docked box holds the text and Send; no row types a wrapping text there, so a docked box whose Send drops as the box grows passes | in a started conversation type Q into the docked box and read Send and the docked line's Add, Tag, Improve Prompt and Prompts every 25 ms, each within 1 px of its first reading | yes |
| pa1.05 | proof.composer-long-names-and-many-chips-and-prompts-stay-inside-at-two-widths | weak-expected | Prompts is now named (fixed), but "the docked line does not wrap" is still not checked; a docked line wrapped to two lines at 390 px passes | add: at both widths Add, Tag, Improve Prompt and Prompts share one top edge to within 1 px | no |

## 4. Round-1 findings re-checked
| finding | proof | round-1 weight | status | how |
|---|---|---|---|---|
| pa1.01 | proof.composer-the-bar-keeps-its-order-and-nothing-moves-while-typing | was blocking | fixed | Build with AI is opened and its order, tooltips, no label, no Dictate, mic or model picker are read; its typing reading is pa2.01 |
| pa1.02 | proof.composer-every-origin-lands-as-one-chip-and-backspace-takes-the-last | was blocking | fixed | L1 is added after the pill; Backspaces must take L1, T1, D1, O1 in that order |
| pa1.03 | proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window | was blocking | fixed | a short undocked New Chat reading needs the Add menu's top at or below Add's bottom, inside the window, scrolling |
| pa1.04 | proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window | was blocking | fixed | the docked Tag menu has the within-16-px, not-covered and inside-the-window parts |
| pa1.05 | proof.composer-long-names-and-many-chips-and-prompts-stay-inside-at-two-widths | was not blocking | still open (part) | Prompts named; no one-line check of the docked line (carried in section 3) |
| pa1.06 | proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window | was not blocking | fixed elsewhere | proof.tag-at-the-cursor-lists-thread-people-first-and-leaves-agents-out reads the @ menu at the cursor in the docked box at 480 px, inside the window and scrolling inside itself |
