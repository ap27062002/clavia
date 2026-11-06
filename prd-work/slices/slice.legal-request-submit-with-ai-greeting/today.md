---
slice: slice.legal-request-submit-with-ai-greeting
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-485 dev agent
made_at: 2026-11-06T14:30:00Z
status: draft
slice_kind: bug
bug_class: book error
book_change: dec.2026-11-06.submit-with-ai-greeting-goes-after-the-first-message
---

# Today: Submit with AI keeps Clavia's greeting as the thread's first message after the first send

## 1. The ask
> Remove the greeting after the first message too. This undoes LB-475. It is a one-line change.

Apoorva Ankit, LB-485, Atlas comment e_6aedce64fca19c09b499fd94 (a reply to e_6aedcdfb2a78505607afca7d), 2026-11-06. QA (Hitansh Chandra) had reported: "After the 1st message or the 1st suggestion is sent, the initial text still does not disappear".

## 2. What the code does today
- Before the first send, `/assistant` draws its own opening: the greeting, three suggestions and the box (`fe:clavia/assistant/AssistantScreen.tsx "{!started && <Opening onStart={begin} />}"`).
- Since #389 the opening goes as soon as the message shows in the thread, and a started chat never shows it again (`fe:clavia/assistant/AssistantScreen.tsx "the opening goes then, so the greeting's suggestions do not stay over it (LB-485)"`).
- Since LB-475 (#332) `RequestGreeting` puts the same greeting first in the copilot's thread once the chat starts and when History reopens it (`fe:clavia/assistant/AssistantScreen.tsx "<RequestGreeting root={chatBox} text={GREETING} />"`, on origin/main 2b290788). That is the "initial text" QA still sees.

## 3. What the book says
Nothing about the greeting staying. The only screen row for this way in is `screen.intake-list.new-with-ai` (prd/screens/part-4-requests.md), which said only that it navigates to `/assistant`. The book defines no control on `/assistant` (feat.chat-ask.scope.copilot; f.submit-with-ai-screen-has-no-page). The old `chat-thread.request-thread.r.it-opens-with-a-written-greeting-and-runs-nothing` is on a `status: removed` page and says nothing about after the first send.

## 4. Bug class
Book error: LB-475 built the kept greeting from the prototype alone and wrote no book row, so the book could not answer QA's report and the PM was asked on the ticket. The step that should have caught it: check-today for LB-475, which should have refused a screen behaviour with no book row (f.2026-11-06-the-kept-greeting-had-no-book-row). Brothers on the same screen: LB-475's greyed Share before the first message, and #389's opening rule, both without book rows (listed in the same finding).

## 5. What changes
- Book: `screen.intake-list.new-with-ai` says the greeting goes with the suggestions and their box at the first send and never comes back, quoting the PM; the LB-475 behaviour is marked superseded. Decision dec.2026-11-06.submit-with-ai-greeting-goes-after-the-first-message, answered question q.legal-request-the-submit-with-ai-greeting-goes.
- Code: `RequestGreeting` is no longer mounted; the component and its CSS are removed. Nothing stored, no automation, no field.
