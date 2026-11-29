---
id: book.answer-chat-thread-use-the-prompt-library
kind: generated
title: What happens when someone does this: Use, keep, share or delete a prompt in the prompt library
status: generated
---

# What happens when: Use, keep, share or delete a prompt in the prompt library

Action `chat-thread.use-the-prompt-library`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/use-the-prompt-library.md](../part-1-chat/chat-thread/use-the-prompt-library.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Prompts" on The ask box (under the box, on the docked line once a conversation has started).
- **Where the code starts it:** `screen.composer.prompts`.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Opening Prompts to reuse a prompt, and keeping, editing, sharing or deleting one, including the offer to keep a sent message as a prompt.

The biggest part of chat-thread.compose-an-ask, split from it on 2026-11-29 (chg.2026-11-29.split-compose-an-ask): seven rules, their examples, eight case rows, the part-way row and the three screen text rows moved whole under new ids. The source is the PM's PRD of 2026-11-28 and her answers of the same day; a prompt is one record with an audience, and nothing builds it yet.

(from [part-1-chat/chat-thread/use-the-prompt-library.md](../part-1-chat/chat-thread/use-the-prompt-library.md))

## 2. Rules it follows

#### chat-thread.use-the-prompt-library.r.using-a-prompt-selects-its-first-placeholder · Using a prompt fills the box, closes the library and selects the first placeholder
**When** a person clicks a row in the prompt library, **the system shall** put that prompt in the box, close the library, and select the first placeholder in it, so the next thing they type replaces it. Pinned prompts **shall** sit above a divider and the rest below, each row one line, with edit, delete and pin appearing on hover; a pin or an unpin **shall** be remembered and confirmed with a toast.
- Status: decided.
- Example chat-thread.use-the-prompt-library.x.a-prompt-opens-with-its-first-blank-selected: Given Grace has a pinned prompt whose first line names a placeholder for the counterparty. When she opens Prompts and clicks that row. Then the pinned prompt sat above the divider, the rest below it; the box fills with the prompt, the library closes, and the first placeholder is selected so her next keystroke replaces it; had she hovered the row instead, edit, delete and pin would have appeared on it.

#### chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy · Editing one of the firm's prompts saves the person's own copy in its place
**When** a person edits a house prompt — one the firm ships rather than one they wrote — **the system shall** save their edit as their own copy and show it in that prompt's place for them, leaving the firm's prompt as it is for everybody else. A prompt saved with a blank name **shall** be named after its first sentence.
- Status: decided.
- Example chat-thread.use-the-prompt-library.x.a-house-prompt-is-edited-into-a-copy: Given the firm ships a house prompt for an NDA review, and Tom has never edited it. When Tom edits it, clears its name, and saves. Then his edit is saved as his own copy and shows in that prompt's place for him; the firm's prompt is unchanged for everybody else; his copy is named after its first sentence, because he left the name blank.

#### chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit · A prompt is Only me, Restricted or Everyone, and nobody it reaches may edit it or reach it by a link
**The system shall** give every prompt one of three scopes — Only me, which is the default; Restricted to named people; or Everyone at the workspace — set from a row inside the prompt's own window rather than a window stacked on it. **The system shall** show, for Restricted, a Who has access list naming the Owner and each person as Can use, with a remove beside each, **and shall** keep that list when the scope goes back to Only me. **The system shall not** let anybody a prompt is shared with edit it, and **shall not** offer a link to anybody outside the firm.
- Status: decided; answered: q.chat-composer-what-a-shared-prompt-says-about-what-it-links-to, q.chat-composer-what-a-saved-prompt-is-stored-as.
- Example chat-thread.use-the-prompt-library.x.a-reader-may-use-a-shared-prompt-and-not-change-it: Given Grace owns a prompt, and it starts at Only me. When she opens its sharing row, picks Restricted, adds Tom, then switches back to Only me, then opens it again. Then the sharing screens change the same window rather than stacking new ones, and the draft is never lost; the Who has access list named Grace as Owner and Tom as Can use, each with a remove; switching to Only me kept Tom on the Restricted list, so picking Restricted again still has him; Tom may use the prompt and may not edit it, and no link to it exists for anyone outside the firm.

#### chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete · The delete card names the prompt, focuses Cancel, and no key confirms it
**When** a person asks to delete a prompt, **the system shall** show a card of its own naming that prompt, with focus on Cancel, **and shall** word it differently for the person's own prompt, which goes for good, and for a house prompt, which goes for that person only. **The system shall not** let any key confirm the delete: Escape **shall** cancel, Return **shall** do nothing, and a click on the backdrop **shall** cancel. **When** the delete is taken, **the system shall** confirm it with a toast.
- Status: decided.
- Example chat-thread.use-the-prompt-library.x.return-does-not-delete-a-prompt: Given Grace owns a prompt called Acme renewal check, and Tom is looking at a house prompt. When Grace asks to delete hers and presses Return, then Escape; and Tom asks to delete the house one and reads the card. Then the card names Acme renewal check, focus is on Cancel, the Return does nothing, and the Escape cancels; clicking the backdrop would have cancelled too; Tom's card says the house prompt is removed for him only, in different words from Grace's, whose own prompt would go for good; a toast confirms it once a delete is really taken.

#### chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once · Nothing offers to save a prompt until a message is sent, and then once per session, on a message long enough and new
**While** the person is writing, **the system shall not** show any way to save a prompt beside Send, and **shall not** signal anything. **When** a message is sent, **the system shall** fade in a small grey offer to keep it as a prompt under that message, with a dismiss beside it, **only** for the first message in the session of at least 22 characters and at least 4 words that is not already in the library. **When** the person accepts, **the system shall** open the create window with that message filled in. **When** the person accepts the offer, **the system shall** retire it for good. **When** the person dismisses it, **the system shall** offer it again after three weeks, on the next message that passes the same two tests, and **shall** go on doing so until it is accepted.
- Status: decided.
- Example chat-thread.use-the-prompt-library.x.a-short-message-gets-no-offer: Given Grace has just opened Clavia, and nothing in her library matches what she is about to write. When she sends thanks, then sends a four-line question about the Acme renewal, then sends another long question. Then nothing offered to save a prompt while she typed, and there was no save button beside Send; thanks got no offer: it is under 22 characters and under 4 words; the Acme question got the grey offer under her own message, with a dismiss beside it, and it was drawn while Clavia was still writing its reply — the offer waits for the send, not for the reply to land, and the running reply goes on drawing into its own position untouched; she dismissed it, and the second long question got no offer; the offer comes back three weeks later, on the next message that passes the same two tests, and goes on coming back until she accepts it.

#### chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers · A shared copy of a house prompt replaces the firm's prompt for everybody it reaches, and nobody is gated from doing it
**When** a person shares their edited copy of a house prompt beyond Only me, **the system shall** show that copy in the firm's prompt's place in the library of every person it reaches, so no library ever holds two rows of one name, **and shall not** test who the sharer is: any person on the legal side may do it, whatever their level, and the last share to go out is the one everybody sees.
- Status: decided; answered: q.chat-composer-a-shared-name-clashes-with-the-house-prompt, q.chat-composer-who-may-replace-a-house-prompt-for-everyone.
- Example chat-thread.use-the-prompt-library.x.a-juniors-copy-becomes-the-firms-prompt: Given the firm ships a house prompt called NDA first pass, and Priya holds the Legal access and Junior level roles. When Priya edits it, keeps its name, sets its scope to Everyone at the workspace, and saves. Then her copy shows in the firm's prompt's place for everybody in the workspace, and no library holds two rows called NDA first pass; nothing refused her: being a Junior is not tested, and no admin was asked; had Tom then shared his own edit of the same house prompt, his would be the one everybody saw instead; the firm cannot put its own back except by sharing over it again.

#### chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach · A reply to a shared prompt names what the reader could not open, and why
**When** a reply is given to a prompt somebody else shared, and the prompt named a playbook, a matter or a document the reader may not open, **the system shall** name in the reply what it could not reach and why, so the reader can tell an answer that ran thin from one that was blocked, **and shall not** widen what they may read: their own permissions still decide, as they do everywhere.
- Status: decided.
- Example chat-thread.use-the-prompt-library.x.a-reader-is-told-what-the-prompt-could-not-reach: Given Grace shared a prompt with Tom that names the Acme playbook and the Acme matter, and Tom may open the matter but not the playbook. When Tom uses the prompt and sends it. Then the reply answers from the matter, and names the Acme playbook as something it could not open for him; nothing from the playbook reaches him: his own permissions still decide; he can tell that the answer is thin because he lacks access, not because there was nothing to find.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **keep**. A reply still running is untouched. Everything this action does happens in the box below it — attaching a chip, tagging at the cursor, a rewrite, opening the library, keeping a prompt — and none of it reaches a turn, so the reply goes on drawing into its own position while the person writes the next ask over it. Two things follow and are deliberate: Improve Prompt runs while a reply is still landing, because it rewrites what is in the box and not anything the reply touches; and the save-prompt offer under the message that started that reply is drawn as soon as the message is sent, not when the reply ends.
  - Rule [chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once](../part-1-chat/chat-thread/use-the-prompt-library.md) · Nothing offers to save a prompt until a message is sent, and then once per session, on a message long enough and new (its words are above).

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, nothing is stored, so nothing can change under an open window, and the sharing screens keep the draft while they step back and forth.
- **confirm-first**: [chat-thread.use-the-prompt-library.r.no-key-confirms-a-prompt-delete](../part-1-chat/chat-thread/use-the-prompt-library.md) · The delete card names the prompt, focuses Cancel, and no key confirms it (decided).
- **copy**: [chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy](../part-1-chat/chat-thread/use-the-prompt-library.md) · Editing one of the firm's prompts saves the person's own copy in its place (decided).
- **deleted-link**: [chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach](../part-1-chat/chat-thread/use-the-prompt-library.md) · A reply to a shared prompt names what the reader could not open, and why (decided).
- **empty-input**: [chat-thread.use-the-prompt-library.r.editing-a-house-prompt-makes-the-persons-own-copy](../part-1-chat/chat-thread/use-the-prompt-library.md) · Editing one of the firm's prompts saves the person's own copy in its place (decided).
- **outside**: n/a, nothing leaves the workspace; a prompt is shared only inside the firm, with no link for anybody outside it.
- **outside-must-not-hold**: n/a, nothing is sent out of the workspace by this action, and no link to a prompt exists for anybody outside the firm.
- **part-done**: n/a, nothing writes, so nothing can stop half written.
- **same-time**: n/a, nothing is stored, so two people cannot write over each other; dec.2026-11-28.a-prompt-is-one-record-with-an-audience answered q.chat-composer-what-a-saved-prompt-is-stored-as, so one record with an audience is what two writers will contend over, and this becomes a real case once that record exists.
- **server-check**: n/a, there is no server in this feature, dec.2026-11-28.a-prompt-is-one-record-with-an-audience settled that there is a record for a scope to be written on and a server to check, and nothing checks it yet.
- **time**: [chat-thread.use-the-prompt-library.r.the-save-offer-comes-after-sending-and-once](../part-1-chat/chat-thread/use-the-prompt-library.md) · Nothing offers to save a prompt until a message is sent, and then once per session, on a message long enough and new (decided).
- **who-may**: [chat-thread.use-the-prompt-library.r.a-shared-prompt-is-shared-to-use-and-never-to-edit](../part-1-chat/chat-thread/use-the-prompt-library.md) · A prompt is Only me, Restricted or Everyone, and nobody it reaches may edit it or reach it by a link (decided; answered: q.chat-composer-what-a-shared-prompt-says-about-what-it-links-to, q.chat-composer-what-a-saved-prompt-is-stored-as).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.chat-composer-what-a-saved-prompt-is-stored-as](../part-1-chat/feature-chat-composer.md) (one-way door, answered): Is a saved prompt a stored thing of its own, and what does it hold? The prototype keeps nothing: the library, the pins, the sharing scopes and the Who has access list are all mock, so this book has no thing page for a prompt and no rule here names a stored field. A real library needs at least a name, a body, an owner, a scope, a people list for Restricted, a pinned mark per person, and a way to tell the firm's house prompts from a person's own. Until that is settled no slice can be built past the screens. If no answer: wait.
- [q.chat-composer-who-may-replace-a-house-prompt-for-everyone](../part-1-chat/feature-chat-composer.md) (one-way door, answered): Who may replace a house prompt for everybody? Taken with what is already settled — any Legal role may create and edit a prompt (obj-lb-playbook.c.may-create is the same ruling for playbooks), Everyone at the workspace is a scope, and a shared copy now replaces the house prompt in the library of anyone it reaches — a Legal Junior can tweak the firm's NDA prompt, share it to Everyone, and the firm's standard becomes theirs for everybody, with nobody's approval and no way for the firm to take it back except by sharing over it. If no answer: only a Legal Admin's copy replaces the firm's prompt for readers, and anybody else's shows as their own alongside it.
- [q.chat-composer-a-shared-name-clashes-with-the-house-prompt](../part-1-chat/feature-chat-composer.md) (two-way door, answered): A person edits a house prompt, which saves their own copy in its place, and then shares that copy with everyone at the workspace. It can carry the same name as the house prompt it came from, so two rows in one library read alike and one of them is somebody else's edit. The PRD names this as a known gap in its own words. What should happen? If no answer: the library shows whose a shared prompt is on the row, and a clash is allowed.
- [q.chat-composer-what-a-shared-prompt-says-about-what-it-links-to](../part-1-chat/feature-chat-composer.md) (two-way door, answered): Sharing a prompt does not share the playbooks, matters or documents it names. A reader who runs it gets their own permissions applied, so parts of it quietly do nothing for them, and the PRD says the UI does not tell them so. Should it? If no answer: say it when they run it: the reply names what was skipped and why.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
