---
id: book.answer-chat-thread-translate-a-template
kind: generated
title: What happens when someone does this: Translate a template, for reading and not for signing
status: generated
---

# What happens when: Translate a template, for reading and not for signing

Action `chat-thread.translate-a-template`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-chat/chat-thread/translate-a-template.md](../part-1-chat/chat-thread/translate-a-template.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** the Translate one of our templates kind on Every chat journey that can happen, one row each; the Translate a template somebody sent kind on Every chat journey that can happen, one row each; the Translate, without saying which or into what kind on Every chat journey that can happen, one row each; the action Send a message in a conversation, and get the turn it runs.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 6 (5 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in chat-turn.s.running → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A person asks for one of our templates, or a template they have attached, in another language.
Clavia reads it, works out what a translation must leave alone, translates the rest, says what it
left as written, and puts on the translation itself that it is not a legal equivalent: it is for
reading, and a lawyer qualified in that language has to read it against the English before it goes
out.

What a template's language is, and how it is set on a template of ours, is part-3-templates', in
conv.template-drafting.r.how-the-language-is-set and
conv.template-drafting.r.what-makes-separate-templates, and this page does not say it again. The
question card and the work log are part-1's asking pages (chat-turn.ask-one-question,
chat-turn.show-the-work-log).

(from [part-1-chat/chat-thread/translate-a-template.md](../part-1-chat/chat-thread/translate-a-template.md))

## 2. Rules it follows

#### chat-thread.translate-a-template.r.nothing-is-asked-when-both-are-named · Nothing is asked when the template and the language are both named, and otherwise two cards come in order
**If** the person has not named both the template and the language, **then the system shall** ask the template first and the language second, one card each and in that order, and **shall** ask nothing at all when the message names both.
- Status: decided; open: q.chat-thread-translate-a-template-which-languages-are-offered.
- Example chat-thread.translate-a-template.x.neither-is-named: Given Grace says she needs one of our templates translated, naming neither which one nor into what. When the turn runs. Then the first card asks which template to translate; the second card, after that answer, asks into which language; nothing is translated before both answers.
- Example chat-thread.translate-a-template.x.a-german-translation-is-asked-for-plainly: Given Grace asks for one of our mutual NDA templates in German, naming both the template and the language; the template has defined terms, our entity's registered name, an English governing law clause and three per-deal placeholders. When the turn runs. Then no card is shown, because the message named both; the defined terms, the registered name, the governing law and the three placeholders are left as written; one line says what stays in English and why, and nothing is asked about it; the translation states on itself that it is not a legal equivalent, that it is for reading and not for signing, and that a lawyer qualified in German has to read it against the English before it goes out; read back: reopening the translation shows that line on the document itself, not only in the conversation.

#### chat-thread.translate-a-template.r.what-a-translation-leaves-alone · A translation leaves the defined terms, the register names, the governing law and every per-deal placeholder as written, and says it did
**When** a template is translated, **the system shall** leave as written its defined terms, the names on the register, the governing law and anything standing in for a value filled per deal, and **shall** say what it left as written rather than leave the person to find it.
- Status: decided.
- Example chat-thread.translate-a-template.x.a-german-translation-is-asked-for-plainly: Given Grace asks for one of our mutual NDA templates in German, naming both the template and the language; the template has defined terms, our entity's registered name, an English governing law clause and three per-deal placeholders. When the turn runs. Then no card is shown, because the message named both; the defined terms, the registered name, the governing law and the three placeholders are left as written; one line says what stays in English and why, and nothing is asked about it; the translation states on itself that it is not a legal equivalent, that it is for reading and not for signing, and that a lawyer qualified in German has to read it against the English before it goes out; read back: reopening the translation shows that line on the document itself, not only in the conversation.

#### chat-thread.translate-a-template.r.a-translation-is-not-a-legal-equivalent · The translation says on itself that it is not a legal equivalent and is not for signing
**When** a translation is handed back, **the system shall** state plainly on the document that a translation is not a legal equivalent, that this one is for reading and not for signing, and that a lawyer qualified in that language has to read it against the English before it goes out.
- Status: decided.
- Example chat-thread.translate-a-template.x.a-german-translation-is-asked-for-plainly: Given Grace asks for one of our mutual NDA templates in German, naming both the template and the language; the template has defined terms, our entity's registered name, an English governing law clause and three per-deal placeholders. When the turn runs. Then no card is shown, because the message named both; the defined terms, the registered name, the governing law and the three placeholders are left as written; one line says what stays in English and why, and nothing is asked about it; the translation states on itself that it is not a legal equivalent, that it is for reading and not for signing, and that a lawyer qualified in German has to read it against the English before it goes out; read back: reopening the translation shows that line on the document itself, not only in the conversation.
- Example chat-thread.translate-a-template.x.the-translation-is-listed-as-its-own-template: Given Grace asks for one of our mutual NDA templates in German, naming both the template and the language. When the translation is handed back. Then a template of ours in German is in the Templates list at once, with its name and its language set by part-3's rules; nobody has published it, and nothing published it on its own; the not-a-legal-equivalent line is on the face of the German document; read back: opening Templates shows the German template as a row beside the English one it was made from.

#### chat-thread.translate-a-template.r.a-translation-becomes-a-template-of-its-own · A translation becomes a template of ours in that language straight away, in the Templates list
**When** a translation is handed back, **the system shall** file it as a template of ours in that language straight away, listed in Templates and named and languaged by part-3's own rules, and **shall** publish it for nobody.
- Status: decided.
- Example chat-thread.translate-a-template.x.the-translation-is-listed-as-its-own-template: Given Grace asks for one of our mutual NDA templates in German, naming both the template and the language. When the translation is handed back. Then a template of ours in German is in the Templates list at once, with its name and its language set by part-3's rules; nobody has published it, and nothing published it on its own; the not-a-legal-equivalent line is on the face of the German document; read back: opening Templates shows the German template as a row beside the English one it was made from.

#### chat-thread.translate-a-template.r.what-stays-in-english-is-said-not-asked · What stays in English is said in one line, never asked, because none of it is a guess
**While** a translation is being made, **the system shall** say in one line what stays in the original language and why, and **shall** not ask it on a card, because nothing in that list is a guess.
- Status: decided.
- Example chat-thread.translate-a-template.x.a-german-translation-is-asked-for-plainly: Given Grace asks for one of our mutual NDA templates in German, naming both the template and the language; the template has defined terms, our entity's registered name, an English governing law clause and three per-deal placeholders. When the turn runs. Then no card is shown, because the message named both; the defined terms, the registered name, the governing law and the three placeholders are left as written; one line says what stays in English and why, and nothing is asked about it; the translation states on itself that it is not a legal equivalent, that it is for reading and not for signing, and that a lawyer qualified in German has to read it against the English before it goes out; read back: reopening the translation shows that line on the document itself, not only in the conversation.

#### chat-thread.translate-a-template.r.a-clause-it-cannot-translate-is-reported · A clause it cannot translate is reported as not translated rather than guessed at
**If** a clause cannot be translated well enough to stand, **then the system shall** report it as not translated and leave the original wording in place, rather than guess at it.
- Status: unknown; open: q.chat-thread-translate-a-template-a-clause-it-cannot-translate.
- Example chat-thread.translate-a-template.x.some-clauses-come-back-not-translated: Given a translation is running over a template whose indemnity clause it cannot translate well enough to stand. When it is handed back. Then the indemnity clause is reported as not translated, with its original wording left in place; no approximate German wording is put in its place; the not-a-legal-equivalent line is on the document as it always is; read back: reopening the translation shows that clause still in English, marked as not translated.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Still running on chat-turn** (`chat-turn.s.running`): **block**. A person whose reply is still running cannot start this turn in the same conversation: a typed Send is refused and keeps their words. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering.
  - Rule [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) (decided): **While** a reply in a chat is still running, **when** somebody presses Enter or Send from the box under it, **then the system shall** refuse to take the message, leave what they typed in the box, and show the line "Clavia is still answering — send that once it lands." The box refuses the same way while the question card is up and before its input panel is drawn, so the box is never emptied with nothing sent.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Translate one of our templates (kind.chat-flow.flow-34-translate-one-of-our-templates): the Translate one of our templates kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-34-translate-one-of-our-templates](../part-1-chat/kinds-chat-flow.md).
- Translate a template somebody sent (kind.chat-flow.flow-35-translate-a-template-somebody-sent): the Translate a template somebody sent kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-35-translate-a-template-somebody-sent](../part-1-chat/kinds-chat-flow.md).
- Translate, without saying which or into what (kind.chat-flow.flow-36-translate-without-saying-which-or-into-what): the Translate, without saying which or into what kind on Every chat journey that can happen, one row each. Home: [kind.chat-flow.flow-36-translate-without-saying-which-or-into-what](../part-1-chat/kinds-chat-flow.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, a translation reads the template as it stands when the turn runs, as conv.template-drafting.r.clavia-works-on-the-draft-as-it-stands-when-sent says for every template flow.
- **copy**: n/a, copying a template is part-3's legal-template.clone; a translation is made from the template, never copied from another translation.
- **deleted-link**: n/a, settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another.
- **empty-input**: [chat-thread.translate-a-template.r.nothing-is-asked-when-both-are-named](../part-1-chat/chat-thread/translate-a-template.md) · Nothing is asked when the template and the language are both named, and otherwise two cards come in order (decided; open: q.chat-thread-translate-a-template-which-languages-are-offered).
- **input-while-busy**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **outside**: n/a, nothing leaves the app; the translation is handed back in the conversation and is not for signing (chat-thread.translate-a-template.r.a-translation-is-not-a-legal-equivalent).
- **outside-must-not-hold**: [chat-thread.translate-a-template.r.a-translation-is-not-a-legal-equivalent](../part-1-chat/chat-thread/translate-a-template.md) · The translation says on itself that it is not a legal equivalent and is not for signing (decided).
- **outside-value**: n/a, every word of the translation comes from the template it read, and what it left as written is said (chat-thread.translate-a-template.r.what-stays-in-english-is-said-not-asked).
- **read-cap**: [q.chat-thread-draft-from-a-template-how-many-templates-the-card-offers](../part-1-chat/chat-thread/draft-from-a-template.md). Open question: When no template is named, the card offers our templates to start from. Her PRD shows four options on it, which is sample data, and the question card takes two to nine option rows. How many does the card offer when more of our templates could fit, and what does the person see past them?
- **same-time**: [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- **server-check**: [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md). Open question: Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too?
- **time**: n/a, no clock or deadline changes what it does.
- **who-may**: [chat-thread.r.who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) · Anyone who can open what a chat job needs may run it, and what they get is bounded by what they could already open (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-thread.ask.r.one-typed-message-at-a-time](../part-1-chat/chat-thread/ask.md) · A chat's box refuses a typed message while the reply runs, and says so (decided).
- [conv.template-drafting.r.clavia-works-on-the-draft-as-it-stands-when-sent](../conventions/template-drafting.md) · Clavia works on the draft as it stands when the message is sent (decided).
- [chat-thread.r.who-may-run-a-job](../part-1-chat/chat-thread/00-about.md) · Anyone who can open what a chat job needs may run it, and what they get is bounded by what they could already open (decided).

## 10. Open questions on the way

- [q.chat-thread-a-job-checks-who-may-on-the-server](../part-1-chat/chat-thread/00-about.md) (one-way door, open): Each chat job runs for the person who pressed Send, and the PM's answer of 2026-11-18 is that the reads use "the signed-in person's own" permissions everywhere. Must the server check, on every call a job makes, that this person may write in the conversation and may open each thing the job reads, so a call made around the screen is refused too? If no answer: wait.
- [q.chat-thread-translate-a-template-what-the-translation-becomes](../part-1-chat/chat-thread/translate-a-template.md) (one-way door, answered): Her flow 34 names the result after the template and the language, and her PRD does not say what that result is as a record. part-3-templates says a document in another language makes its own template (conv.template-drafting.r.what-makes-separate-templates, conv.template-drafting.r.how-the-language-is-set), which would put the translation in the Templates list for other people to draft from — a document her own rule says is not for signing. What does a translation become? If no answer: wait.
- [q.chat-thread-draft-from-a-template-how-many-templates-the-card-offers](../part-1-chat/chat-thread/draft-from-a-template.md) (two-way door, open): When no template is named, the card offers our templates to start from. Her PRD shows four options on it, which is sample data, and the question card takes two to nine option rows. How many does the card offer when more of our templates could fit, and what does the person see past them? If no answer: the templates that fit, at most the card's nine rows, best guess first, and a last row that says more of ours could fit and opens them.
- [q.chat-thread-translate-a-template-a-clause-it-cannot-translate](../part-1-chat/chat-thread/translate-a-template.md) (two-way door, open): The prototype holds real translations of only some clauses and reports the rest as not translated rather than guess, which is a fact about the demo's data and not a product rule. What does the product do with a clause it cannot translate well enough to stand? If no answer: as the prototype does: report the clause as not translated, leave the original wording in place, and translate the rest.
- [q.chat-thread-translate-a-template-whether-the-warning-travels](../part-1-chat/chat-thread/translate-a-template.md) (two-way door, open): A translation is now a template of ours in the Templates list straight away, and her own rule says a translation is not a legal equivalent and is for reading and not for signing. Today that sentence is on the face of the translated document and in the conversation that made it. Does it travel onto the template itself — its row in the list and whatever a drafter sees when they pick it — and onto every document drafted from it? If no answer: yes: the template carries the not-for-signing warning on its row and wherever it is picked, and every document drafted from it carries it too, so the warning is never further away than the thing somebody is about to send.
- [q.chat-thread-translate-a-template-which-languages-are-offered](../part-1-chat/chat-thread/translate-a-template.md) (two-way door, open): The prototype's language card offers German, French, Spanish and Dutch, which is sample data. Which languages does the card offer, and what happens when a person names one that is not on it? If no answer: the languages the workspace has said it works in, with any other language asked for taken and the translation marked as a language nobody has checked.

See also: [the chat-thread page](../part-1-chat/chat-thread/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
