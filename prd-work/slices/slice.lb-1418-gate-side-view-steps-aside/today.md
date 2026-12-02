---
slice: slice.lb-1418-gate-side-view-steps-aside
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb1418
made_at: 2026-11-30T15:00:00Z
status: draft
slice_kind: bug
---

# Today: at 768 and 1024 px the chat gate is squeezed by the docked side view

The code was read on this branch's copy of origin/main (010d8f8d2), 30 Nov 2026.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:canvas.r.on-a-narrow-window-it-covers-the-conversation.lb-1418 | rule-differs | canvas.r.on-a-narrow-window-it-covers-the-conversation | while the playbook chat gate shows, the max-width 1000px rule gives the side view the whole main area, so the gate's column is 0 wide and Clone sits under the side view |

(Atlas LB-1418, from the automated QA run of 2026-11-28, case qa.ui.playbooks-archive-and-delete.gate-narrow.)

Engineering decided it on 30 Nov 2026 (Harshal Kotti, Atlas LB-1418): "Below 1000 px, while the chat
shows the gate, the conversation takes the whole main area and the side view steps aside", with the
gate carrying a control that closes the side view. The book row
canvas.r.on-a-narrow-window-it-covers-the-conversation says the canvas takes the whole main area below
1000 px and says nothing about the gate, so the gate's case is not in the book.

Seeds given to find_touched.py: canvas.r.on-a-narrow-window-it-covers-the-conversation.

## 2. Rows it touches

| id | page | role | why | claims |
|---|---|---|---|---|
| canvas | part-1-chat/canvas/00-about.md | reads | the thing of the seed rule: the frame whose columns the media rule sets | t.01 |
| canvas.r.on-a-narrow-window-it-covers-the-conversation | part-1-chat/canvas/00-about.md | changes | the rule the gate's case is added to, decided by engineering | t.01, t.03 |

## 3. Code read

| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/clavia.css | main | main | yes | .main is a three-column grid; the @media (max-width: 1000px) rule keeps three tracks and zeroes the conversation's |
| fe:clavia/Shell.tsx | main | main | yes | the one .main element, carrying data-artifact and data-expanded; a gate flag has to go here |
| fe:clavia/playbooks/PlaybookChatGate.tsx | main | main | yes | the gate: the loader, the no-access page, the "This chat is the owner's" page with Clone, and the dock it closes |
| fe:clavia/playbooks/PlaybookAgentThread.tsx | main | main | yes | the chat in the gate's place, and the "This chat could not be checked." page with Retry |
| fe:clavia/playbooks/ArtifactBlocked.tsx | main | main | yes | the no-access page, drawn in the conversation's column |
| fe:clavia/chat/ThreadScreen.tsx | main | main | yes | the playbook chat's route: the gate wraps the agent thread here |

## 4. What the code does now

| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Below 1000 px the media rule still lays the main area out in three tracks with the conversation's column set to zero, so whatever is drawn in the conversation's place — the gate, the no-access page, the loader — is 0 px wide and the docked side view holds the main area. | canvas.r.on-a-narrow-window-it-covers-the-conversation | fe:clavia/clavia.css "grid-template-columns: 0 0 minmax(0, 1fr);" | yes |
| t.02 | The dock the gate closes itself is the artifact store's, and the gate already closes it when it refuses (nextPlaybookDockAction), so the gate can carry a control that closes it too. | canvas.r.on-a-narrow-window-it-covers-the-conversation | fe:clavia/playbooks/PlaybookChatGate.tsx "if (action === 'close') store.close()" | yes |
| t.03 | The gate draws the loader, the no-access page or its own page in the conversation's column, and nothing on the gate's page offers a way to the docked side view. | canvas.r.on-a-narrow-window-it-covers-the-conversation | fe:clavia/playbooks/PlaybookChatGate.tsx "<div className=\"pb-blocked\" role=\"alert\">" | no |

## 5. Hidden links

### Searched

| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths naming canvas; grep for the artifact store's open state in app/src | 0 |
| used-by | grep -rn "data-artifact" app/src | 0 |
| history | canvas.history.none on the canvas page: nothing writes a history row | 0 |
| timer | grep -rn "setTimeout\|setInterval" in the gate, Shell and the artifact store | 0 |
| shared-code | grep -rn "grid-template-columns: 0 0" app/src: the media rule and the full-screen rule alone | 0 |
| copy | the gate stores nothing; a playbook's own copy is obj-lb-playbook.lb-playbook-duplicate's and is untouched | 0 |

### Found

| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree

| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.03 | canvas.r.on-a-narrow-window-it-covers-the-conversation | below 1000 px the canvas takes the whole main area and the conversation gets no width; nothing is said about a page drawn in the conversation's place, or about a way to the docked canvas from it | the gate, the no-access page and the loader are all drawn 0 px wide with no control of their own, and only widening the window brings them back | missing-in-book |

## 7. Already true?

Answer: part

- t.01: the rule's own case (a canvas opened beside a conversation, nobody asking for full screen) is
  what the code does today, so that half already holds.
- t.03: the gate's case is not in the book at all (d.01), so it cannot be true or false; engineering
  decided it on LB-1418 and the rule gains it (chg.2026-11-30.lb-1418-narrow-gate-keeps-the-main-area).

## 8. Open points for decide-cases

| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | On a narrow window, what do the other pages drawn in the conversation's place — "This chat could not be checked." and the no-access page — do about the docked canvas? | no | t.03 |
