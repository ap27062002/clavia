---
id: book.answer-chat-thread-compose-an-ask
kind: generated
title: What happens when someone does this: Write an ask with its context, improve it, and keep it as a prompt
status: generated
---

# What happens when: Write an ask with its context, improve it, and keep it as a prompt

Action `chat-thread.compose-an-ask`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/compose-an-ask.md](../part-1-chat/chat-thread/compose-an-ask.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Add (the tooltip; the control is a + with no label)" on The ask box (first in the box's control row); "Improve Prompt (the tooltip; the control is a pencil with no label), never disabled, and Cmd+J does the same" on The ask box (third in the control row, and on the docked line once a conversation has started); "Prompts" on The ask box (under the box, on the docked line once a conversation has started); "Tag (the tooltip; the control is an @ with no label)" on The ask box (second in the control row; typing @ in the box opens the same menu at the cursor).
- **Where the code starts it:** `screen.composer.add`, `screen.composer.tag`, `screen.composer.improve`, `screen.composer.prompts`.
- **Its own rules:** 14 (14 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Everything a person does in the ask box before they send: attaching files and sources from any origin, tagging people and resources at the cursor, having a half-written question rewritten into the five-part shape, and reaching the prompt library to reuse, keep, share or delete a prompt. It comes whole from the PM's PRD of 2026-11-28 (pm:request-2026-11-28-chat-composer-and-prompts.md), carried under dec.2026-10-27.pm-is-the-reference.

**Nothing here is stored, and nothing here calls a model.** The PRD says so in its own words: the rewrites are rule-based and all the data is mock. So no rule on this page names a stored field, a shape or a record, and every list a picker shows is written out rather than read. What a saved prompt would actually hold is q.chat-composer-what-a-saved-prompt-is-stored-as, and until it is answered no slice of this can be built past its screens.

**The PM handed it over unsigned-off.** Her last line of the overview is that the final product decisions are still the PM team's to make. The rules below are `decided` because the PRD is the reference for what is wanted, not because the team has agreed the product — ten questions on feat.chat-composer carry what it leaves open, four of them one-way.

(from [part-1-chat/chat-thread/compose-an-ask.md](../part-1-chat/chat-thread/compose-an-ask.md))

## 2. Rules it follows

#### chat-thread.compose-an-ask.r.the-bar-keeps-its-order-and-send-never-moves · The bar is Add, Tag, Improve Prompt, a gap, Dictate and Send, and nothing moves as the person types
**Where** the composer is drawn, **the system shall** put its controls in one order — Add, Tag, Improve Prompt, a flexible gap, Dictate, Send — with no labels and a tooltip on each, **shall** keep Send at the far right, and **shall not** move any control while the person types or while the box grows. Hovering a control tints its background, and the tint **shall** stay while that control's menu is open. **When** a conversation has started, **the system shall** dock the bar: Add, Improve Prompt and the prompt library move to a line underneath, and the box keeps the text, the mic and Send.
- Status: decided; answered: q.chat-composer-replaces-the-model-picker-and-apps.
- Example chat-thread.compose-an-ask.x.the-bar-docks-once-a-conversation-starts: Given Grace is on the home screen with an empty box. When she types a long question that wraps to three lines, then sends it and looks at the box again. Then while she types, Add, Tag and Improve Prompt stay where they were and Send stays at the far right; hovering Improve Prompt tints it, and the tint stays while its menu is open; after the send, the box keeps the text area, the mic and Send, and Add, Improve Prompt and Prompts have moved to a line underneath.

#### chat-thread.compose-an-ask.r.every-attachment-is-the-same-chip · A file or source becomes the same chip whatever it came from, and Backspace at the start takes the last one off
**When** a person attaches anything from the Add menu — a file or folder from their disk, a document from the Repository, or a file from SharePoint, Google Drive, OneDrive or Dropbox — **the system shall** put it in the box as the same chip, with nothing on it naming which origin it came from, **and shall** show a toast with the count when several arrive at once. **When** the person presses Backspace with the cursor at the start of the box, **the system shall** remove the last chip.
- Status: decided.
- Example chat-thread.compose-an-ask.x.a-drive-file-and-a-repository-paper-look-alike: Given Grace has the box open and nothing attached. When she adds the Acme MSA from the Repository, then three files from Google Drive, then presses Backspace with the cursor at the start. Then the MSA and the three Drive files are four chips of one shape, and none of them says where it came from; a toast names the count when the three arrive together; the Backspace takes off the last chip and leaves the other three.

#### chat-thread.compose-an-ask.r.a-group-heading-takes-the-whole-group · In the Repository picker a group heading selects or deselects its whole group, and a part-selected group shows a dash
**When** a person clicks a group heading in the Repository picker, **the system shall** select every document in that group, or deselect every one when the group is already whole, **and shall** show a dash rather than a tick while only some of the group is selected. The confirm button **shall** stay dead until something is selected and **shall** name the count once more than one is. A search **shall** match a document's name, its counterparty and its type, and **shall** show a flat list of what it found; **if** nothing matches, **then the system shall** say so in different words from an empty repository.
- Status: decided.
- Example chat-thread.compose-an-ask.x.a-counterpartys-whole-file-in-one-click: Given the Repository picker is open on the Counterparty tab, and Acme has nine documents. When Grace clicks the Acme heading, then unticks one row, then searches for a word that matches nothing. Then the first click selects all nine and the confirm names nine; after the untick the Acme heading shows a dash rather than a tick, and the confirm names eight; the search that matches nothing says so in words of its own, not the words an empty repository would get.

#### chat-thread.compose-an-ask.r.a-tag-is-made-at-the-cursor-and-leaves-agents-out · Typing @ opens a menu at the cursor whose first rows are the people in this thread, and Agents and Skills are not in it
**When** a person types @ in the box, **the system shall** open a menu at the cursor, downward, kept on screen, listing the people in the current thread first and then two items per resource kind under a heading each, with the text typed after the @ mirrored as a search line at the top and a sticky View all at the bottom that opens the source picker. **The system shall not** list Agents, Skills or Projects, each of which has its own way in. **When** the person chooses an item, **the system shall** replace the @ text with a tag.
- Status: decided; answered: q.chat-composer-skills-left-out-against-the-skill-chip.
- Example chat-thread.compose-an-ask.x.a-tag-replaces-what-was-typed: Given Grace is typing in a thread that Priya and Tom are on. When she types @pri and picks Priya from the menu. Then the menu opened at the cursor, downward, with Priya and Tom above the resource headings; pri was mirrored as the search line at the top while she typed; no Agent, Skill or Project was listed anywhere in it; choosing Priya replaced the @pri she typed with a tag, leaving the rest of the line alone.

#### chat-thread.compose-an-ask.r.improve-prompt-is-never-dead-and-says-why · Improve Prompt is never disabled, and when it can do nothing it shakes and says so
**Where** Improve Prompt is drawn, **the system shall** leave it pressable at all times. **If** the box is empty, **then the system shall** shake the icon and say to write the question first. **If** the prompt has already been improved, **then the system shall** shake the icon and say the prompt is already as clear as Clavia can make it; **if** a rewrite would change nothing at all, **then the system shall** shake the icon and say nothing. **While** it runs, **the system shall** show a working state on the icon, run a progress line under the box, and keep the box read-only. **When** it lands, **the system shall** cross-fade the result over about 600ms with a soft gold highlight and put the cursor back at the start. Cmd+J **shall** run it, and Cmd+Z straight afterwards **shall** restore what the person wrote.
- Status: decided.
- Example chat-thread.compose-an-ask.x.an-empty-box-is-told-to-write-first: Given the box is empty, and Improve Prompt is drawn the same as always. When Grace presses Improve Prompt, then types a rough question and presses Cmd+J, then presses Cmd+J again, then Cmd+Z. Then the first press shakes the icon and says to write the question first; the control was never greyed; the Cmd+J shows the working state, runs a line under the box and leaves the box read-only until the result cross-fades in with the cursor back at the start; the second Cmd+J shakes and says the prompt is already as clear as Clavia can make it; the Cmd+Z puts back exactly what she had typed.

#### chat-thread.compose-an-ask.r.a-rewrite-is-five-parts-as-prose · A rewrite is context, legal task, audience, instructions and output format, written as prose with no headers
**When** Improve Prompt rewrites a prompt, or Write with AI builds one from a description, **the system shall** produce the same five parts in the same order — context, the legal task, the audience, the instructions, the output format — as prose, with none of the five named on screen as a header.
- Status: decided.
- Example chat-thread.compose-an-ask.x.a-rough-line-becomes-five-parts: Given Grace has typed: check the acme msa for anything bad about termination. When she runs Improve Prompt. Then the result reads as prose and carries all five parts in order: what the matter is, the legal task, who it is for, how to do it, and what to hand back; none of the five is named on screen as a header.

#### chat-thread.compose-an-ask.r.using-a-prompt-selects-its-first-placeholder · Using a prompt fills the box, closes the library and selects the first placeholder
**When** a person clicks a row in the prompt library, **the system shall** put that prompt in the box, close the library, and select the first placeholder in it, so the next thing they type replaces it. Pinned prompts **shall** sit above a divider and the rest below, each row one line, with edit, delete and pin appearing on hover; a pin or an unpin **shall** be remembered and confirmed with a toast.
- Status: decided.
- Example chat-thread.compose-an-ask.x.a-prompt-opens-with-its-first-blank-selected: Given Grace has a pinned prompt whose first line names a placeholder for the counterparty. When she opens Prompts and clicks that row. Then the pinned prompt sat above the divider, the rest below it; the box fills with the prompt, the library closes, and the first placeholder is selected so her next keystroke replaces it; had she hovered the row instead, edit, delete and pin would have appeared on it.

#### chat-thread.compose-an-ask.r.editing-a-house-prompt-makes-the-persons-own-copy · Editing one of the firm's prompts saves the person's own copy in its place
**When** a person edits a house prompt — one the firm ships rather than one they wrote — **the system shall** save their edit as their own copy and show it in that prompt's place for them, leaving the firm's prompt as it is for everybody else. A prompt saved with a blank name **shall** be named after its first sentence.
- Status: decided.
- Example chat-thread.compose-an-ask.x.a-house-prompt-is-edited-into-a-copy: Given the firm ships a house prompt for an NDA review, and Tom has never edited it. When Tom edits it, clears its name, and saves. Then his edit is saved as his own copy and shows in that prompt's place for him; the firm's prompt is unchanged for everybody else; his copy is named after its first sentence, because he left the name blank.

#### chat-thread.compose-an-ask.r.a-shared-prompt-is-shared-to-use-and-never-to-edit · A prompt is Only me, Restricted or Everyone, and nobody it reaches may edit it or reach it by a link
**The system shall** give every prompt one of three scopes — Only me, which is the default; Restricted to named people; or Everyone at the workspace — set from a row inside the prompt's own window rather than a window stacked on it. **The system shall** show, for Restricted, a Who has access list naming the Owner and each person as Can use, with a remove beside each, **and shall** keep that list when the scope goes back to Only me. **The system shall not** let anybody a prompt is shared with edit it, and **shall not** offer a link to anybody outside the firm.
- Status: decided; answered: q.chat-composer-what-a-shared-prompt-says-about-what-it-links-to, q.chat-composer-what-a-saved-prompt-is-stored-as.
- Example chat-thread.compose-an-ask.x.a-reader-may-use-a-shared-prompt-and-not-change-it: Given Grace owns a prompt, and it starts at Only me. When she opens its sharing row, picks Restricted, adds Tom, then switches back to Only me, then opens it again. Then the sharing screens change the same window rather than stacking new ones, and the draft is never lost; the Who has access list named Grace as Owner and Tom as Can use, each with a remove; switching to Only me kept Tom on the Restricted list, so picking Restricted again still has him; Tom may use the prompt and may not edit it, and no link to it exists for anyone outside the firm.

#### chat-thread.compose-an-ask.r.no-key-confirms-a-prompt-delete · The delete card names the prompt, focuses Cancel, and no key confirms it
**When** a person asks to delete a prompt, **the system shall** show a card of its own naming that prompt, with focus on Cancel, **and shall** word it differently for the person's own prompt, which goes for good, and for a house prompt, which goes for that person only. **The system shall not** let any key confirm the delete: Escape **shall** cancel, Return **shall** do nothing, and a click on the backdrop **shall** cancel. **When** the delete is taken, **the system shall** confirm it with a toast.
- Status: decided.
- Example chat-thread.compose-an-ask.x.return-does-not-delete-a-prompt: Given Grace owns a prompt called Acme renewal check, and Tom is looking at a house prompt. When Grace asks to delete hers and presses Return, then Escape; and Tom asks to delete the house one and reads the card. Then the card names Acme renewal check, focus is on Cancel, the Return does nothing, and the Escape cancels; clicking the backdrop would have cancelled too; Tom's card says the house prompt is removed for him only, in different words from Grace's, whose own prompt would go for good; a toast confirms it once a delete is really taken.

#### chat-thread.compose-an-ask.r.the-save-offer-comes-after-sending-and-once · Nothing offers to save a prompt until a message is sent, and then once per session, on a message long enough and new
**While** the person is writing, **the system shall not** show any way to save a prompt beside Send, and **shall not** signal anything. **When** a message is sent, **the system shall** fade in a small grey offer to keep it as a prompt under that message, with a dismiss beside it, **only** for the first message in the session of at least 22 characters and at least 4 words that is not already in the library. **When** the person accepts, **the system shall** open the create window with that message filled in. **When** the person accepts the offer, **the system shall** retire it for good. **When** the person dismisses it, **the system shall** offer it again after three weeks, on the next message that passes the same two tests, and **shall** go on doing so until it is accepted.
- Status: decided.
- Example chat-thread.compose-an-ask.x.a-short-message-gets-no-offer: Given Grace has just opened Clavia, and nothing in her library matches what she is about to write. When she sends thanks, then sends a four-line question about the Acme renewal, then sends another long question. Then nothing offered to save a prompt while she typed, and there was no save button beside Send; thanks got no offer: it is under 22 characters and under 4 words; the Acme question got the grey offer under her own message, with a dismiss beside it, and it was drawn while Clavia was still writing its reply — the offer waits for the send, not for the reply to land, and the running reply goes on drawing into its own position untouched; she dismissed it, and the second long question got no offer; the offer comes back three weeks later, on the next message that passes the same two tests, and goes on coming back until she accepts it.

#### chat-thread.compose-an-ask.r.every-menu-opens-downward-and-every-list-takes-the-keyboard · Menus open downward and pin when space is short, Escape steps back before it closes, and every list takes the arrows, Enter and Escape
**When** a menu or a picker in this feature opens, **the system shall** open it downward, **and shall**, where the window is too short, pin it to a place that fits and scroll inside itself rather than flipping upward. **The system shall** narrow a list with tabs rather than filters, **shall** put All first showing a sample rather than a full inventory, and **shall** right-align a count beside what it counts, with no coloured badges anywhere. In every list **the system shall** move the focus with the arrow keys, keep the focused row scrolled into view, select on Enter, and step back on Escape before it closes anything, showing no key hints on screen. **Where** the person's system asks for reduced motion, **the system shall** turn off every animation in this feature, the crossfade and the gold flash included.
- Status: decided.
- Example chat-thread.compose-an-ask.x.a-short-window-pins-the-menu-and-scrolls-it: Given Grace has a short browser window, and her system asks for reduced motion. When she opens the Add menu near the bottom of the screen, then opens the Repository picker and walks it with the arrow keys. Then the menu opened downward, pinned to a place that fits, and scrolled inside itself rather than flipping upward; the arrows moved the focus, the focused row stayed scrolled into view, Enter selected and Escape stepped back before anything closed; no key hints were drawn on screen, and counts sat right-aligned beside what they counted with no coloured badges; nothing animated: the rewrite she ran afterwards landed with its result plainly in the box rather than cross-fading.

#### chat-thread.compose-an-ask.r.a-shared-copy-replaces-the-house-prompt-for-its-readers · A shared copy of a house prompt replaces the firm's prompt for everybody it reaches, and nobody is gated from doing it
**When** a person shares their edited copy of a house prompt beyond Only me, **the system shall** show that copy in the firm's prompt's place in the library of every person it reaches, so no library ever holds two rows of one name, **and shall not** test who the sharer is: any person on the legal side may do it, whatever their level, and the last share to go out is the one everybody sees.
- Status: decided; answered: q.chat-composer-a-shared-name-clashes-with-the-house-prompt, q.chat-composer-who-may-replace-a-house-prompt-for-everyone.
- Example chat-thread.compose-an-ask.x.a-juniors-copy-becomes-the-firms-prompt: Given the firm ships a house prompt called NDA first pass, and Priya holds the Legal access and Junior level roles. When Priya edits it, keeps its name, sets its scope to Everyone at the workspace, and saves. Then her copy shows in the firm's prompt's place for everybody in the workspace, and no library holds two rows called NDA first pass; nothing refused her: being a Junior is not tested, and no admin was asked; had Tom then shared his own edit of the same house prompt, his would be the one everybody saw instead; the firm cannot put its own back except by sharing over it again.

#### chat-thread.compose-an-ask.r.a-shared-prompt-says-what-the-reader-could-not-reach · A reply to a shared prompt names what the reader could not open, and why
**When** a reply is given to a prompt somebody else shared, and the prompt named a playbook, a matter or a document the reader may not open, **the system shall** name in the reply what it could not reach and why, so the reader can tell an answer that ran thin from one that was blocked, **and shall not** widen what they may read: their own permissions still decide, as they do everywhere.
- Status: decided.
- Example chat-thread.compose-an-ask.x.a-reader-is-told-what-the-prompt-could-not-reach: Given Grace shared a prompt with Tom that names the Acme playbook and the Acme matter, and Tom may open the matter but not the playbook. When Tom uses the prompt and sends it. Then the reply answers from the matter, and names the Acme playbook as something it could not open for him; nothing from the playbook reaches him: his own permissions still decide; he can tell that the answer is thin because he lacks access, not because there was nothing to find.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. A reply still running is untouched. Everything this action does happens in the box below it — attaching a chip, tagging at the cursor, a rewrite, opening the library, keeping a prompt — and none of it reaches a turn, so the reply goes on drawing into its own position while the person writes the next ask over it. Two things follow and are deliberate: Improve Prompt runs while a reply is still landing, because it rewrites what is in the box and not anything the reply touches; and the save-prompt offer under the message that started that reply is drawn as soon as the message is sent, not when the reply ends.
  - Rule [chat-thread.compose-an-ask.r.the-save-offer-comes-after-sending-and-once](../part-1-chat/chat-thread/compose-an-ask.md) · Nothing offers to save a prompt until a message is sent, and then once per session, on a message long enough and new (its words are above).

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: n/a, nothing is called — the rewrites are rule-based and every list is mock, so there is no call to fail; it becomes a real case with q.chat-composer-cost-in-numbers.
- **changed-while-open**: n/a, nothing is stored, so nothing can change under an open window, and the sharing screens keep the draft while they step back and forth.
- **confirm-first**: [chat-thread.compose-an-ask.r.no-key-confirms-a-prompt-delete](../part-1-chat/chat-thread/compose-an-ask.md) · The delete card names the prompt, focuses Cancel, and no key confirms it (decided).
- **copy**: [chat-thread.compose-an-ask.r.editing-a-house-prompt-makes-the-persons-own-copy](../part-1-chat/chat-thread/compose-an-ask.md) · Editing one of the firm's prompts saves the person's own copy in its place (decided).
- **deleted-link**: n/a, a chip holds no id this action reads again, so a document deleted after it was attached is the send's problem, not the composer's.
- **empty-input**: [chat-thread.compose-an-ask.r.improve-prompt-is-never-dead-and-says-why](../part-1-chat/chat-thread/compose-an-ask.md) · Improve Prompt is never disabled, and when it can do nothing it shakes and says so (decided).
- **input-while-busy**: [chat-thread.compose-an-ask.r.improve-prompt-is-never-dead-and-says-why](../part-1-chat/chat-thread/compose-an-ask.md) · Improve Prompt is never disabled, and when it can do nothing it shakes and says so (decided).
- **outside**: n/a, no cloud picker really reads an account; each is styled as its service and shows a written-out list, and feat.chat-composer.scope.cloud-pickers-in-detail puts the real reads out of scope.
- **outside-must-not-hold**: n/a, nothing is sent out of the workspace by this action, and no link to a prompt exists for anybody outside the firm.
- **outside-value**: n/a, nothing leaves the box; an attachment is a chip in the person's own message until they send it.
- **part-done**: n/a, nothing writes, so nothing can stop half written.
- **read-cap**: n/a, every list a picker shows is written out and short; a real cap arrives with q.chat-composer-load-in-numbers.
- **same-time**: n/a, nothing is stored, so two people cannot write over each other; dec.2026-11-28.a-prompt-is-one-record-with-an-audience answered q.chat-composer-what-a-saved-prompt-is-stored-as, so one record with an audience is what two writers will contend over, and this becomes a real case once that record exists.
- **server-check**: n/a, there is no server in this feature, dec.2026-11-28.a-prompt-is-one-record-with-an-audience settled that there is a record for a scope to be written on and a server to check, and nothing checks it yet.
- **time**: n/a, nothing here is timed; the crossfade and the working states are drawing, not deadlines.
- **who-may**: [chat-thread.compose-an-ask.r.a-shared-prompt-is-shared-to-use-and-never-to-edit](../part-1-chat/chat-thread/compose-an-ask.md) · A prompt is Only me, Restricted or Everyone, and nobody it reaches may edit it or reach it by a link (decided; answered: q.chat-composer-what-a-shared-prompt-says-about-what-it-links-to, q.chat-composer-what-a-saved-prompt-is-stored-as).
- **wrong-file**: n/a, the upload accepts any file type with no filter, which the PRD names as its own gap; dec.2026-11-28.an-upload-takes-any-type-under-a-size-ceiling answered q.chat-composer-which-file-types-upload-accepts: any type, with only a size ceiling, and no figure for the ceiling yet.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-composer-cost-in-numbers](../part-1-chat/feature-chat-composer.md) (one-way door, open): What may one Improve Prompt rewrite cost, what may one Write with AI cost, and is there a ceiling per person or per workspace a day? The prototype's rewrites are rule-based and cost nothing, so there is no figure to carry, and the real ones call a model on text the person can make arbitrarily long. If no answer: wait.
- [q.chat-composer-load-in-numbers](../part-1-chat/feature-chat-composer.md) (one-way door, open): How many people compose an ask at once, how many prompts does one person's library hold, how many does the firm's shared set hold, and how big may one attachment set be? Nothing can be read off the prototype, whose lists are all mock. The PM named prompts saved per active user as a metric she wants, which needs a number to size against. If no answer: wait.
- [q.chat-composer-replaces-the-model-picker-and-apps](../part-1-chat/feature-chat-composer.md) (one-way door, answered): Does this composer replace the one the book already describes? feat.chat-ask.scope.composer covers today's box, whose pills are flattened into the text, and beside it sit a model picker that is never read when a message is sent (q.chat-model-picker-does-nothing) and an Apps menu whose ticks no record backs. This PRD names none of the three: its bar is Add, Tag, Improve Prompt, Dictate and Send. Either the new bar is what the old one becomes, and those two controls go, or both bars exist and the book must say which screen has which. If no answer: wait.
- [q.chat-composer-what-a-saved-prompt-is-stored-as](../part-1-chat/feature-chat-composer.md) (one-way door, answered): Is a saved prompt a stored thing of its own, and what does it hold? The prototype keeps nothing: the library, the pins, the sharing scopes and the Who has access list are all mock, so this book has no thing page for a prompt and no rule here names a stored field. A real library needs at least a name, a body, an owner, a scope, a people list for Restricted, a pinned mark per person, and a way to tell the firm's house prompts from a person's own. Until that is settled no slice can be built past the screens. If no answer: wait.
- [q.chat-composer-which-file-types-upload-accepts](../part-1-chat/feature-chat-composer.md) (one-way door, answered): Which file types may be attached? Uploads accept anything today, with no filter, which the PRD names as a known gap. A legal ask that carries a .exe or a 2 GB video is a cost and a safety question as much as a product one. If no answer: wait.
- [q.chat-composer-who-may-replace-a-house-prompt-for-everyone](../part-1-chat/feature-chat-composer.md) (one-way door, answered): Who may replace a house prompt for everybody? Taken with what is already settled — any Legal role may create and edit a prompt (obj-lb-playbook.c.may-create is the same ruling for playbooks), Everyone at the workspace is a scope, and a shared copy now replaces the house prompt in the library of anyone it reaches — a Legal Junior can tweak the firm's NDA prompt, share it to Everyone, and the firm's standard becomes theirs for everybody, with nobody's approval and no way for the firm to take it back except by sharing over it. If no answer: only a Legal Admin's copy replaces the firm's prompt for readers, and anybody else's shows as their own alongside it.
- [q.chat-composer-a-shared-name-clashes-with-the-house-prompt](../part-1-chat/feature-chat-composer.md) (two-way door, answered): A person edits a house prompt, which saves their own copy in its place, and then shares that copy with everyone at the workspace. It can carry the same name as the house prompt it came from, so two rows in one library read alike and one of them is somebody else's edit. The PRD names this as a known gap in its own words. What should happen? If no answer: the library shows whose a shared prompt is on the row, and a clash is allowed.
- [q.chat-composer-skills-left-out-against-the-skill-chip](../part-1-chat/feature-chat-composer.md) (two-way door, answered): The PRD leaves Agents and Skills out of the @ menu and the source window, because each has its own way in. But the ask already carries a picked skill as its own chip whose id is sent with the message, and the agent really reads it (chat-thread.ask.r.a-picked-skill-is-loaded, feat.chat-ask.scope.pills-are-only-words). So one page says a skill is not offered here and another says a skill is the one chip that is not decoration. Which stands? If no answer: the skill library keeps its own entry point and stays out of the @ menu, as this PRD has it, and the skill chip keeps working from where it is.
- [q.chat-composer-what-a-shared-prompt-says-about-what-it-links-to](../part-1-chat/feature-chat-composer.md) (two-way door, answered): Sharing a prompt does not share the playbooks, matters or documents it names. A reader who runs it gets their own permissions applied, so parts of it quietly do nothing for them, and the PRD says the UI does not tell them so. Should it? If no answer: say it when they run it: the reply names what was skipped and why.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
