---
id: proof-review.chat-composer-tag-in-an-ask.round-1
kind: proof-review
slice: feat.chat-composer
reviewed_by: proof-reviewer-tag
round: 1
status: done
---

# Proof review: feat.chat-composer (slice.chat-thread-tag-in-an-ask), round 1

Scope: the rows proving chat-thread.tag-in-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out
and chat-thread.attach-context.r.every-menu-opens-downward-and-every-list-takes-the-keyboard.
The tag row is judged against the rule's new sentence in
prd-work/slices/slice.chat-thread-tag-in-an-ask/chg.md section 3 (two of each kind, the most lately
changed that match what was typed and that the person may see; a heading left out while its kind
has nothing; only live reads fill a heading, so today only Playbooks).

## 1. Counts
| measure | count |
|---|---|
| proofs read | 5 |
| proofs with a wrong build tried | 5 |
| rules and journey steps checked against their row | 4 |
| findings, blocking | 4 |
| findings, not blocking | 3 |

## 2. Every proof
| proof | wrong build tried | how the setup forces it | does it still pass? | verdict |
|---|---|---|---|---|
| proof.tag-at-the-cursor-lists-thread-people-first-and-leaves-agents-out | (a) a menu that drops every resource heading as soon as any text follows the @, or takes the two newest playbooks first and filters them after; (b) a menu that always pins itself to the window's foot (or above the caret, short) and never opens downward from the caret; (c) View all drawn as the last ordinary row, not sticky; (d) a menu ordered by creation or by name, or that ignores who may see | recency: Alpha, Bravo, Charlie made in that order, then Alpha changed, so the two newest Grace may see are Alpha then Charlie; Delta by Tom is newer still, a draft, unshared, Grace not an Admin, so obj-lb-playbook.r.who-may-see-a-playbook hides it; Dev is on the tenant but not shared on the conversation; the two spaces and the mid-line cursor force a pick that leaves the rest of the line alone. Not forced: the docked box at the window's foot leaves no room below the caret, so the "fits below" branch never runs; nothing makes the menu scroll, so "stays at the foot when it scrolls" may be empty; the "pri" step matches no resource of this run, so matching is never shown for a resource, and a visible tenant playbook named with pri is not ruled out | (d) no: order and Delta are caught; (a), (b), (c) yes: they pass | fix |
| proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window | Add menu opens downward in the tall window, but the Tag menu (and the @ menu) always flips upward when it fits | the tall window is blocked unless the room below Add is larger than the Add menu; the short window is set so the room above the docked Add is smaller than the menu (480 px or less), forcing pin and scroll; the Tag menu is read only in the short window | yes, for the Tag menu only; the Add menu is caught | pass (brother note pr1.05) |
| proof.composer-every-list-takes-the-arrows-enter-and-escape-with-no-hints | an Escape that closes the picker and its Add menu together; a list whose focus leaves the visible part on a long walk; a hint "Esc" drawn in the foot | the 480 px tall window makes each list scroll, so "focused row in view" is tested; two Escapes are read separately at each level; the @ menu, Tag menu, source picker and library are walked the same way | no: each press is read | pass |
| proof.composer-lists-narrow-by-tabs-all-first-and-counts-sit-right-with-no-badges | All shows every document; a filter dropdown beside the tabs; a coloured count pill | the row compares All's length against the Counterparty tab's summed counts, so a full inventory fails; computed background and right-edge alignment are read per count | no | pass |
| proof.composer-reduced-motion-turns-off-every-animation | a crossfade kept on the rewrite only; the gold flash kept on the create window; an @ menu that fades in | prefers-reduced-motion emulated for both Grace and Una; every 25 ms reading of animation, transition, opacity and getAnimations() from each press until 2 s after it lands, over the @ menu, Tag menu and source picker too | no | pass |

## 3. Findings
| id | proof | kind | what is wrong | what to change | blocking |
|---|---|---|---|---|---|
| pr1.01 | proof.tag-at-the-cursor-lists-thread-people-first-and-leaves-agents-out | wrong-build-passes | the new sentence says the two of each kind are the most lately changed "that match what was typed"; the only typed text (pri) matches no playbook of the run, so a build that drops every resource heading once text follows the @, or that takes the two newest and filters after, passes | give Bravo a second run code in its title (for example 'Bravo <tag> <tag2>') and Delta a third ('Delta <tag> <tag3>'); after the pick, Escape, type @<tag2> and read: the Playbooks heading holds exactly Bravo, even though Bravo is not among the two newest; then type @<tag3> and read: no Playbooks heading shows and Delta does not show; fail if Bravo is missing after @<tag2> or Delta shows after @<tag3> | yes |
| pr1.02 | proof.tag-at-the-cursor-lists-thread-people-first-and-leaves-agents-out | wrong-answer | after pri the expected says no Playbooks heading shows, but the setup does not stop another playbook Grace may see on the tenant (a published, shared "Privacy" or "DPA pricing" playbook, likely on a legal tenant) from matching pri, so a right build shows a Playbooks heading and fails the row | either word it as "no playbook of this run shows after pri, and every playbook item still shown has pri in its title", dropping "no Playbooks heading shows" from the expected and the fail if; or add to the setup that the test reads Grace's playbook list first and the row is blocked while any title she may see holds pri | yes |
| pr1.03 | proof.tag-at-the-cursor-lists-thread-people-first-and-leaves-agents-out | wrong-build-passes | the rule says the menu opens at the cursor "downward"; the row only reads it in the docked box at the window's foot, where there is no room below the caret, so the conditional "where it fits, its top is at or below the caret's bottom" never runs; a build that never opens downward from the caret (always pinned at the foot or set above the caret short) passes | add a step where the room below the caret is forced larger than the menu: for example open a new chat from the rail in a window 1280 px wide and 1400 px tall, type @ in its centred box, block the row unless the room below the caret exceeds the menu's height, and expect the menu's top at or below the caret's bottom with its left edge within 24 px of the caret (per dec.2026-11-29.tag-is-in-every-box-and-a-box-with-no-conversation-lists-only-resources that menu lists no people, only Playbooks) | yes |
| pr1.04 | proof.tag-at-the-cursor-lists-thread-people-first-and-leaves-agents-out | wrong-build-passes | "a View all row stays at the foot when the menu scrolls" is checked only if the menu scrolls, and nothing forces it to (2 people, 1 heading, 2 items, View all may fit); a build with View all as a plain last row passes | force a scroll: read the @ menu in a window short enough that its scroll height is larger than its client height (block the row otherwise, for example 480 px tall as in proof.composer-every-list-takes-the-arrows-enter-and-escape-with-no-hints), scroll it to its top and to its end, and expect View all wholly visible at the menu's foot at both | yes |
| pr1.05 | proof.composer-menus-open-downward-and-pin-and-scroll-in-a-short-window | wrong-build-passes | brother of pr1.03: the Tag menu is read only in the short window, so a Tag menu that flips upward when it fits passes this row | covered once pr1.03 adds the downward step with Tag pressed in the same tall box (add "presses Tag there and the test reads that menu the same way"); no change needed in this agreed row if pr1.03 lands | no |
| pr1.06 | proof.tag-at-the-cursor-lists-thread-people-first-and-leaves-agents-out | wrong-build-passes | a build that lists a Projects or Agents kind and leaves its heading out while empty passes, since Grace has no project or agent; the book has no part-5-agents or part-8-projects pages to seed one from, so it cannot be forced from the book today (Skills are always offered, so a Skills heading is caught) | when those parts have pages, seed one project and one agent Grace may see with <tag> in their names, and expect neither in the menu | no |
| pr1.07 | proof.tag-at-the-cursor-lists-thread-people-first-and-leaves-agents-out | weak-expected | the row does not say whether Grace, the starter, is listed among the conversation's people; the rule does not say either | leave as is; if the PM decides, add Grace's line to the expected | no |
