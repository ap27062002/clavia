---
id: book.answer-legal-template-start-editing-with-chat
kind: generated
title: What happens when someone does this: Send a change to a template in its conversation
status: generated
---

# What happens when: Send a change to a template in its conversation

Action `legal-template.start-editing-with-chat`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/start-editing-with-chat.md](../part-3-templates/legal-template/start-editing-with-chat.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "one follow-up, in its own words, in the Suggestions list" on One reply (ours: not built yet. Two to six of them at the foot of the reply, and up to three under a template reply (conv.template-drafting.r.up-to-three-suggestions). It is not today's screen.bot-turn.suggestion, which asks the written-out planner); "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); "Try again" on How it got there (ours: not built yet. On a step of a template flow that failed, beside the reason it gives; none on a step that did not fail (chat-turn.r.a-failed-step-offers-try-again)); the Is that what you mean? — "<one or two sentences on what Clavia thinks it is>. Is that what you mean?" kind on Every card a template flow asks with; the Replace a field — "What should stand where [<field>] was?" kind on Every card a template flow asks with; the Translate, or only the label — "The wording is in English. Translate it into German, make it bilingual, or only change the label?" kind on Every card a template flow asks with; the Which part — "Which section do you mean?" kind on Every card a template flow asks with; the Whose words stay — "<Name> changed <section> since. Which should stay?" kind on Every card a template flow asks with; the Edge: Something Clavia can't hold (a format, a language, a structure) kind on The cases Clavia works out before it drafts a template; the Edge: Confidential details in signed contracts kind on The cases Clavia works out before it drafts a template; the Edge: A request that assumes a law Clavia can't find kind on The cases Clavia works out before it drafts a template; the Edge: A clause likely to be unenforceable or unlawful in that jurisdiction kind on The cases Clavia works out before it drafts a template; the Edge: An official form that may not be edited (EU data transfer clauses) kind on The cases Clavia works out before it drafts a template; the Edge: Wording that may be someone else's (a customer's form, a licensed form) kind on The cases Clavia works out before it drafts a template; the Edge: The sources disagree kind on The cases Clavia works out before it drafts a template; the 3. Deal values kind on The seven checks Clavia runs before it shows a draft; the 2. Drafting kind on The seven checks Clavia runs before it shows a draft; the 4. Fields kind on The seven checks Clavia runs before it shows a draft; the 5. Jurisdiction kind on The seven checks Clavia runs before it shows a draft; the 6. Language kind on The seven checks Clavia runs before it shows a draft; the 1. Plan and decisions kind on The seven checks Clavia runs before it shows a draft; the 7. Sources kind on The seven checks Clavia runs before it shows a draft; the 6. Clavia's own drafting kind on Where Clavia's knowledge comes from, in order; the 2. The company's published templates, of this type and of others; a draft is never read (conv.template-drafting.r.only-published-templates-are-read) kind on Where Clavia's knowledge comes from, in order; the 5. Market-standard samples kind on Where Clavia's knowledge comes from, in order; the 1. The person's words and files in this chat kind on Where Clavia's knowledge comes from, in order; the 4. The law of the jurisdiction kind on Where Clavia's knowledge comes from, in order; the 6. Check kind on The six steps a template flow runs; the 5. Draft kind on The six steps a template flow runs; the 1. Understand kind on The six steps a template flow runs; the 2. Add a missing clause kind on The eight kinds of suggestion under a template reply; the 5. Add a missing field kind on The eight kinds of suggestion under a template reply; the 1. Fix a drafting mistake kind on The eight kinds of suggestion under a template reply; the 4. Improve a weak clause kind on The eight kinds of suggestion under a template reply; the 8. Simplify wording kind on The eight kinds of suggestion under a template reply; the 7. Tidy fields kind on The eight kinds of suggestion under a template reply; the 6. Turn written text into a field kind on The eight kinds of suggestion under a template reply; the 3. Update for a change in the law kind on The eight kinds of suggestion under a template reply; the A. The deal's own values — ticked kind on The three groups a value falls in, for what becomes a field; the C. Standard legal wording — never offered kind on The three groups a value falls in, for what becomes a field; the B. Positions that usually stay the same but sometimes change — unticked kind on The three groups a value falls in, for what becomes a field.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Edit with Chat's own start, since chg.2026-11-29.split-edit-with-chat: Send in a template's conversation, and this page holds who may send, what a Commenter may do, and a deleted template's conversation. In that same chat it runs legal-template.edit-with-chat-land-the-change, legal-template.edit-with-chat-change-wording-and-fields and legal-template.edit-with-chat-answer-other-asks, and legal-template.start-reworking-with-chat for a change of scope, where the rest of Edit with Chat sits: where a change lands, and what Clavia does with each kind of ask.

Edit with Chat's page said, before it was split:

Edit with Chat on the template page opens the template's conversation with the template beside it
(chat-thread.template-thread, the Playbook way). There the template's owner, a Legal Admin, or a
person shared on it as Editor types what to change, in plain words. Clavia works on the draft as it
stands when the message is sent, makes the change in the template beside the chat, and replies with
what it changed. Every change goes into the draft (legal-template.r.every-change-goes-into-the-draft),
and each reply that changes the draft also saves a new numbered version, marked as made by Clavia
(legal-template-version.r.each-clavia-change-saves-a-version); Intake keeps using the published
version until someone publishes. Whichever of the three asks, the change goes straight into the draft
and never waits for anyone to accept it (dec.2026-11-27.editors-edit-the-draft-directly). Edit with
Chat works in both of the company's edit modes. In Clavia mode it is one of two ways to change the
content, beside typing in Clavia's own .docx editor; in Word mode, where the content is read only in
Clavia, it is the only way to change the content from Clavia, fields included, and its changes sync live
into an open Word file (legal-template.edit-with-chat-land-the-change.r.works-in-both-edit-modes). A small change runs three steps; a change of scope (a new clause, another
jurisdiction, a translation) runs all six, as legal-template.start-reworking-with-chat. Commenters read the
conversation and cannot send. Nothing of this is built (`ours: no-code-yet`).

Field changes are made by legal-template-field.add, .rename and .delete, and detail changes by
legal-template.set-detail and legal-template.set-placeholder-style, each started from here, for an
Editor as for the owner. What every flow shares (never
publishing or managing a template, acting with the asker's rights, a person's words winning in the
paragraph both touched, the question card's template words, suggestions after a reply) is on
`conv.template-drafting`.

(from [part-3-templates/legal-template/start-editing-with-chat.md](../part-3-templates/legal-template/start-editing-with-chat.md))

## 2. Rules it follows

#### legal-template.start-editing-with-chat.r.who-may-send · Only the owner, Legal Admins and Editors may send
**If** a person who is not the template's owner, a Legal Admin, or shared on it as Editor (Admin or Contributor in chat share) tries to send a message in the template's conversation, **then the system shall** not send it, and change nothing; a call made without the screen is refused at the server (legal-template.r.the-server-checks-every-action).
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia and in Word, wherever the company's edit mode lets the change be made (legal-template.c.wording-is-edited-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template.start-editing-with-chat.x.nora-reads-as-a-commenter: Given Nora, Non-legal, is shared on "Mutual NDA" as Commenter. When Nora opens its conversation from History and tries to type, and her browser sends a message by hand. Then she reads every turn; the box says "You can comment on this template but not change it." and takes no typing; the call is refused, and the draft does not change.
- Example legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual: Given "Supplier NDA" is Published at v2, owned by Grace, and not archived; v1 is on show beside its conversation. When Grace types "make confidentiality mutual". Then the steps read "Read Supplier NDA", "Found Confidentiality", "Changed 3 paragraphs"; no plan and no question; the template beside the chat returns to the latest draft, with Confidentiality highlighted and in view; the reply reads "Changed Confidentiality: both sides now keep each other's information confidential." then "Saved in the draft, not yet published."; read back: Supplier NDA's Details after a reload read "v3 · v2 published", its Versions list still ends at v2, and Intake still offers v2.

#### legal-template.start-editing-with-chat.r.a-commenter-reads-and-cannot-send · A Commenter reads the conversation and cannot send
**While** the person is shared on the template as Commenter, **the system shall** show them the conversation to read, keep its box closed to typing, and show in the box "You can comment on this template but not change it." (legal-template.start-editing-with-chat.t.commenter-box).
- Status: decided.
- Uses the test [legal-template.c.may-comment](../part-3-templates/legal-template/00-about.md) (may comment): the person owns the template, is a Legal Admin, or is on its share list as Editor or Commenter. Comments are made in Clavia only. Whether anyone comments on an Archived template is legal-template-comment.r.an-archived-templates-threads-are-read-only
- Uses the test [legal-template.c.is-read-only-for-the-person](../part-3-templates/legal-template/00-about.md) (is read only for this person): legal-template.c.may-change does not hold for the person: a Commenter, and everyone else who may see the template. They read the wording in Clavia and change nothing; a Commenter is not offered Open in Word (dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only)
- Example legal-template.start-editing-with-chat.x.nora-reads-as-a-commenter: Given Nora, Non-legal, is shared on "Mutual NDA" as Commenter. When Nora opens its conversation from History and tries to type, and her browser sends a message by hand. Then she reads every turn; the box says "You can comment on this template but not change it." and takes no typing; the call is refused, and the draft does not change.

#### legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change · A deleted template's conversation takes no change
**If** the template beside the conversation is deleted, **then the system shall** change nothing from that conversation: it reads as before, and the box says "This template was deleted."; the person may still send, and Clavia answers with no context of the deleted template. The conversation itself stays in History (legal-template.delete.r.what-a-delete-takes): it stays in the History of every person who had it when the template was deleted (the people who read it while the template lived, chat-thread.r.a-templates-conversation-is-read-by-its-templates-people), and they read it and send in it as before, with no context of the deleted template (dec.2026-11-27.a-deleted-templates-chat-stays-with-its-people).
- Status: decided; answered: q.legal-template-edit-with-chat-after-delete, q.legal-template-who-reads-a-deleted-templates-conversation.
- Example legal-template.start-editing-with-chat.x.the-nda-is-deleted-while-matt-types: Given Matt Rivera, an Editor, has the Mutual NDA's conversation open. When Grace deletes Mutual NDA, and Matt then sends "add a non-solicitation clause". Then the box says "This template was deleted."; nothing is changed or made; Matt, an Editor who did not start the chat, had it when Mutual NDA was deleted, so he still reads it and may send: his message is sent, Clavia answers with no context of the deleted template, and the chat stays in his History; read back: the conversation in Matt's History after a reload shows his message, Clavia's answer and the same line in the box.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Is that what you mean? — "<one or two sentences on what Clavia thinks it is>. Is that what you mean?" (kind.template-card.is-that-what-you-mean): the Is that what you mean? — "<one or two sentences on what Clavia thinks it is>. Is that what you mean?" kind on Every card a template flow asks with. Home: [kind.template-card.is-that-what-you-mean](../part-3-templates/kinds-template-card.md).
- Replace a field — "What should stand where [<field>] was?" (kind.template-card.replace-a-field): the Replace a field — "What should stand where [<field>] was?" kind on Every card a template flow asks with. Home: [kind.template-card.replace-a-field](../part-3-templates/kinds-template-card.md).
- Translate, or only the label — "The wording is in English. Translate it into German, make it bilingual, or only change the label?" (kind.template-card.translate-or-only-the-label): the Translate, or only the label — "The wording is in English. Translate it into German, make it bilingual, or only change the label?" kind on Every card a template flow asks with. Home: [kind.template-card.translate-or-only-the-label](../part-3-templates/kinds-template-card.md).
- Which part — "Which section do you mean?" (kind.template-card.which-part): the Which part — "Which section do you mean?" kind on Every card a template flow asks with. Home: [kind.template-card.which-part](../part-3-templates/kinds-template-card.md).
- Whose words stay — "<Name> changed <section> since. Which should stay?" (kind.template-card.whose-words): the Whose words stay — "<Name> changed <section> since. Which should stay?" kind on Every card a template flow asks with. Home: [kind.template-card.whose-words](../part-3-templates/kinds-template-card.md).
- Edge: Something Clavia can't hold (a format, a language, a structure) (kind.template-case.cannot-hold): the Edge: Something Clavia can't hold (a format, a language, a structure) kind on The cases Clavia works out before it drafts a template. Home: [kind.template-case.cannot-hold](../part-3-templates/kinds-template-case.md).
- Edge: Confidential details in signed contracts (kind.template-case.confidential-details): the Edge: Confidential details in signed contracts kind on The cases Clavia works out before it drafts a template. Home: [kind.template-case.confidential-details](../part-3-templates/kinds-template-case.md).
- Edge: A request that assumes a law Clavia can't find (kind.template-case.law-not-found): the Edge: A request that assumes a law Clavia can't find kind on The cases Clavia works out before it drafts a template. Home: [kind.template-case.law-not-found](../part-3-templates/kinds-template-case.md).
- Edge: A clause likely to be unenforceable or unlawful in that jurisdiction (kind.template-case.likely-unenforceable): the Edge: A clause likely to be unenforceable or unlawful in that jurisdiction kind on The cases Clavia works out before it drafts a template. Home: [kind.template-case.likely-unenforceable](../part-3-templates/kinds-template-case.md).
- Edge: An official form that may not be edited (EU data transfer clauses) (kind.template-case.official-form): the Edge: An official form that may not be edited (EU data transfer clauses) kind on The cases Clavia works out before it drafts a template. Home: [kind.template-case.official-form](../part-3-templates/kinds-template-case.md).
- Edge: Wording that may be someone else's (a customer's form, a licensed form) (kind.template-case.someone-elses-wording): the Edge: Wording that may be someone else's (a customer's form, a licensed form) kind on The cases Clavia works out before it drafts a template. Home: [kind.template-case.someone-elses-wording](../part-3-templates/kinds-template-case.md).
- Edge: The sources disagree (kind.template-case.sources-disagree): the Edge: The sources disagree kind on The cases Clavia works out before it drafts a template. Home: [kind.template-case.sources-disagree](../part-3-templates/kinds-template-case.md).
- 3. Deal values (kind.template-check.deal-values): the 3. Deal values kind on The seven checks Clavia runs before it shows a draft. Home: [kind.template-check.deal-values](../part-3-templates/kinds-template-check.md).
- 2. Drafting (kind.template-check.drafting): the 2. Drafting kind on The seven checks Clavia runs before it shows a draft. Home: [kind.template-check.drafting](../part-3-templates/kinds-template-check.md).
- 4. Fields (kind.template-check.fields): the 4. Fields kind on The seven checks Clavia runs before it shows a draft. Home: [kind.template-check.fields](../part-3-templates/kinds-template-check.md).
- 5. Jurisdiction (kind.template-check.jurisdiction): the 5. Jurisdiction kind on The seven checks Clavia runs before it shows a draft. Home: [kind.template-check.jurisdiction](../part-3-templates/kinds-template-check.md).
- 6. Language (kind.template-check.language): the 6. Language kind on The seven checks Clavia runs before it shows a draft. Home: [kind.template-check.language](../part-3-templates/kinds-template-check.md).
- 1. Plan and decisions (kind.template-check.plan-and-decisions): the 1. Plan and decisions kind on The seven checks Clavia runs before it shows a draft. Home: [kind.template-check.plan-and-decisions](../part-3-templates/kinds-template-check.md).
- 7. Sources (kind.template-check.sources): the 7. Sources kind on The seven checks Clavia runs before it shows a draft. Home: [kind.template-check.sources](../part-3-templates/kinds-template-check.md).
- 6. Clavia's own drafting (kind.template-source.clavias-drafting): the 6. Clavia's own drafting kind on Where Clavia's knowledge comes from, in order. Home: [kind.template-source.clavias-drafting](../part-3-templates/kinds-template-source.md).
- 2. The company's published templates, of this type and of others; a draft is never read (conv.template-drafting.r.only-published-templates-are-read) (kind.template-source.company-templates): the 2. The company's published templates, of this type and of others; a draft is never read (conv.template-drafting.r.only-published-templates-are-read) kind on Where Clavia's knowledge comes from, in order. Home: [kind.template-source.company-templates](../part-3-templates/kinds-template-source.md).
- 5. Market-standard samples (kind.template-source.market-samples): the 5. Market-standard samples kind on Where Clavia's knowledge comes from, in order. Home: [kind.template-source.market-samples](../part-3-templates/kinds-template-source.md).
- 1. The person's words and files in this chat (kind.template-source.persons-words): the 1. The person's words and files in this chat kind on Where Clavia's knowledge comes from, in order. Home: [kind.template-source.persons-words](../part-3-templates/kinds-template-source.md).
- 4. The law of the jurisdiction (kind.template-source.the-law): the 4. The law of the jurisdiction kind on Where Clavia's knowledge comes from, in order. Home: [kind.template-source.the-law](../part-3-templates/kinds-template-source.md).
- 6. Check (kind.template-step.check): the 6. Check kind on The six steps a template flow runs. Home: [kind.template-step.check](../part-3-templates/kinds-template-step.md).
- 5. Draft (kind.template-step.draft): the 5. Draft kind on The six steps a template flow runs. Home: [kind.template-step.draft](../part-3-templates/kinds-template-step.md).
- 1. Understand (kind.template-step.understand): the 1. Understand kind on The six steps a template flow runs. Home: [kind.template-step.understand](../part-3-templates/kinds-template-step.md).
- 2. Add a missing clause (kind.template-suggestion.add-a-missing-clause): the 2. Add a missing clause kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.add-a-missing-clause](../part-3-templates/kinds-template-suggestion.md).
- 5. Add a missing field (kind.template-suggestion.add-a-missing-field): the 5. Add a missing field kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.add-a-missing-field](../part-3-templates/kinds-template-suggestion.md).
- 1. Fix a drafting mistake (kind.template-suggestion.fix-a-drafting-mistake): the 1. Fix a drafting mistake kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.fix-a-drafting-mistake](../part-3-templates/kinds-template-suggestion.md).
- 4. Improve a weak clause (kind.template-suggestion.improve-a-weak-clause): the 4. Improve a weak clause kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.improve-a-weak-clause](../part-3-templates/kinds-template-suggestion.md).
- 8. Simplify wording (kind.template-suggestion.simplify-wording): the 8. Simplify wording kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.simplify-wording](../part-3-templates/kinds-template-suggestion.md).
- 7. Tidy fields (kind.template-suggestion.tidy-fields): the 7. Tidy fields kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.tidy-fields](../part-3-templates/kinds-template-suggestion.md).
- 6. Turn written text into a field (kind.template-suggestion.turn-text-into-a-field): the 6. Turn written text into a field kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.turn-text-into-a-field](../part-3-templates/kinds-template-suggestion.md).
- 3. Update for a change in the law (kind.template-suggestion.update-for-the-law): the 3. Update for a change in the law kind on The eight kinds of suggestion under a template reply. Home: [kind.template-suggestion.update-for-the-law](../part-3-templates/kinds-template-suggestion.md).
- A. The deal's own values — ticked (kind.template-value-group.deal-values): the A. The deal's own values — ticked kind on The three groups a value falls in, for what becomes a field. Home: [kind.template-value-group.deal-values](../part-3-templates/kinds-template-value-group.md).
- C. Standard legal wording — never offered (kind.template-value-group.legal-wording): the C. Standard legal wording — never offered kind on The three groups a value falls in, for what becomes a field. Home: [kind.template-value-group.legal-wording](../part-3-templates/kinds-template-value-group.md).
- B. Positions that usually stay the same but sometimes change — unticked (kind.template-value-group.positions): the B. Positions that usually stay the same but sometimes change — unticked kind on The three groups a value falls in, for what becomes a field. Home: [kind.template-value-group.positions](../part-3-templates/kinds-template-value-group.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [chat-turn.r.a-failed-step-offers-try-again](../part-1-chat/chat-turn/00-about.md) · A step that fails says why and offers Try again from that step (decided).
- **changed-while-open**: [conv.template-drafting.r.clavia-works-on-the-draft-as-it-stands-when-sent](../conventions/template-drafting.md) · Clavia works on the draft as it stands when the message is sent (decided).
- **copy**: n/a, an edit changes one template; copying is legal-template.clone, and a new template for another country or language is legal-template.start-reworking-with-chat.
- **deleted-link**: [legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change](../part-3-templates/legal-template/start-editing-with-chat.md) · A deleted template's conversation takes no change (decided; answered: q.legal-template-edit-with-chat-after-delete, q.legal-template-who-reads-a-deleted-templates-conversation).
- **empty-input**: n/a, an empty box cannot be sent (chat-thread.ask), so no edit starts with no words; words Clavia cannot read as a change are legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood.
- **input-while-busy**: [chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box](../part-1-chat/chat-thread/ask.md) · In a template's chat, a typed message waits in the box with send off until the reply ends (decided).
- **numeric-range**: [legal-template-version.r.version-numbers-are-never-reused](../part-3-templates/legal-template-version/00-about.md) · Version numbers are never reused (decided).
- **outside**: [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- **outside-must-not-hold**: [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- **outside-value**: [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- **read-cap**: n/a, an edit reads the one template it changes, whole, and the one file attached to the message.
- **same-time**: [conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph](../conventions/template-drafting.md) · A person's words win in a paragraph Clavia is changing (decided).
- **server-check**: [legal-template.start-editing-with-chat.r.who-may-send](../part-3-templates/legal-template/start-editing-with-chat.md) · Only the owner, Legal Admins and Editors may send (decided).
- **time**: n/a, the change is made when Clavia's reply ends; nothing waits on a clock.
- **who-may**: [legal-template.start-editing-with-chat.r.who-may-send](../part-3-templates/legal-template/start-editing-with-chat.md) · Only the owner, Legal Admins and Editors may send (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-turn.r.a-failed-step-offers-try-again](../part-1-chat/chat-turn/00-about.md) · A step that fails says why and offers Try again from that step (decided).
- [conv.template-drafting.r.clavia-works-on-the-draft-as-it-stands-when-sent](../conventions/template-drafting.md) · Clavia works on the draft as it stands when the message is sent (decided).
- [legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood](../part-3-templates/legal-template/edit-with-chat-answer-other-asks.md) · Not understood at all: nothing changes (decided).
- [chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box](../part-1-chat/chat-thread/ask.md) · In a template's chat, a typed message waits in the box with send off until the reply ends (decided).
- [legal-template-version.r.version-numbers-are-never-reused](../part-3-templates/legal-template-version/00-about.md) · Version numbers are never reused (decided).
- [conv.template-drafting.r.what-the-model-is-given](../conventions/template-drafting.md) · What goes to the model (decided).
- [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- [conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph](../conventions/template-drafting.md) · A person's words win in a paragraph Clavia is changing (decided).

## 10. Open questions on the way

- [q.legal-template-who-reads-a-deleted-templates-conversation](../part-3-templates/legal-template/start-editing-with-chat.md) (one-way door, answered): A delete erases the template with its share list and keeps its conversation in History. While the template lived, its conversation was read by its owner, every Legal Admin and its share list (chat-thread.r.a-templates-conversation-is-read-by-its-templates-people); every other conversation is read only by the person who started it. After the delete, who still reads that conversation, and who may send in it? It may hold the template's wording and what people typed about deals. If no answer: wait.
- [q.legal-template-edit-with-chat-after-delete](../part-3-templates/legal-template/start-editing-with-chat.md) (two-way door, answered): A template is deleted while its conversation stays in History. What does that conversation show, and what happens to a message typed there? If no answer: the conversation reads as before; the box says "This template was deleted." and has no send.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
