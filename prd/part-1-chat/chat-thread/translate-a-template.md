---
id: chat-thread.translate-a-template
kind: action
thing: chat-thread
verb: domain
title: Translate a template, for reading and not for signing
feature: feat.chat-drafting-and-templates.scope.translate-a-template
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: [chat-thread.ask]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-template]
ours: no-code-yet
status: draft
old_ids: []
---

# Translate a template, for reading and not for signing

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-thread-translate-a-template.md](../../answers/chat-thread-translate-a-template.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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

## 2. Rules

#### chat-thread.translate-a-template.r.nothing-is-asked-when-both-are-named · Nothing is asked when the template and the language are both named, and otherwise two cards come in order
**If** the person has not named both the template and the language, **then the system shall** ask the template first and the language second, one card each and in that order, and **shall** ask nothing at all when the message names both.

```rule
id: chat-thread.translate-a-template.r.nothing-is-asked-when-both-are-named
ears: unwanted
uses: [legal-template.f.title, legal-template.f.language]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.chat-thread-translate-a-template-which-languages-are-offered]
examples: [chat-thread.translate-a-template.x.neither-is-named, chat-thread.translate-a-template.x.a-german-translation-is-asked-for-plainly]
sources:
  - pm:request-2026-12-02-chat-flows.md "Nothing is asked when the template and the language are named. If not, two cards in order:"
  - pm:request-2026-12-02-chat-flows.md "(German, French, Spanish, Dutch)"
```

#### chat-thread.translate-a-template.r.what-a-translation-leaves-alone · A translation leaves the defined terms, the register names, the governing law and every per-deal placeholder as written, and says it did
**When** a template is translated, **the system shall** leave as written its defined terms, the names on the register, the governing law and anything standing in for a value filled per deal, and **shall** say what it left as written rather than leave the person to find it.

```rule
id: chat-thread.translate-a-template.r.what-a-translation-leaves-alone
ears: event
uses: [legal-template.f.field-list, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.translate-a-template.x.a-german-translation-is-asked-for-plainly]
sources:
  - pm:request-2026-12-02-chat-flows.md "The work log reads the template, works out what a translation must leave alone (defined terms, the names on the register, the governing law, anything standing in for a value filled per deal), translates, and says what it left as written."
```

A per-deal placeholder is left standing for the same reason a drafting turn never invents a value:
translated, it would read as wording rather than as a gap somebody still has to fill
(chat-thread.draft-from-a-template.r.never-invent-a-value).

#### chat-thread.translate-a-template.r.a-translation-is-not-a-legal-equivalent · The translation says on itself that it is not a legal equivalent and is not for signing
**When** a translation is handed back, **the system shall** state plainly on the document that a translation is not a legal equivalent, that this one is for reading and not for signing, and that a lawyer qualified in that language has to read it against the English before it goes out.

```rule
id: chat-thread.translate-a-template.r.a-translation-is-not-a-legal-equivalent
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.translate-a-template.x.a-german-translation-is-asked-for-plainly, chat-thread.translate-a-template.x.the-translation-is-listed-as-its-own-template]
sources:
  - pm:request-2026-12-02-chat-flows.md "A translation is not a legal equivalent. This one is for reading, not for signing: before it goes out, a lawyer qualified in that language has to read it against the English."
```

**Why it is on the document and not only in the reply.** A translated agreement read on its own,
away from the conversation that made it, looks exactly like an agreement. The line travels with the
document for the same reason her whole drafting sequence is written the way it is: a wrong document
looks exactly like a right one.

#### chat-thread.translate-a-template.r.a-translation-becomes-a-template-of-its-own · A translation becomes a template of ours in that language straight away, in the Templates list
**When** a translation is handed back, **the system shall** file it as a template of ours in that language straight away, listed in Templates and named and languaged by part-3's own rules, and **shall** publish it for nobody.

```rule
id: chat-thread.translate-a-template.r.a-translation-becomes-a-template-of-its-own
ears: event
uses: [legal-template.f.language, legal-template.f.status]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-12-02.a-translation-becomes-a-template-of-its-own
level: main
questions: []
examples: [chat-thread.translate-a-template.x.the-translation-is-listed-as-its-own-template]
sources:
  - pm:answers.md "its own template straight away, in the Templates list, as part-3-templates already says a document in another language does"
```

**This is not what the book recommended, and the cost was put to her before she chose.** The
recommendation was a document kept beside the conversation, which became one of our templates only
when a person pressed something. She chose the Templates list at once. What it costs is her own D4
turning against her: a translation is not a legal equivalent and is for reading and not for signing,
and a row in the Templates list is where people go to find something to send. Once it sits there it
looks exactly like a template that is for signing, while the sentence saying it is not lives on the
face of the translated document and in the conversation that made it, and not on the row somebody
picks it from. That is the price of the choice, not a fault in it.

**It agrees with part-3-templates, so nothing in part-3 changes.** A document in another language
already makes its own template there (conv.template-drafting.r.what-makes-separate-templates,
conv.template-drafting.r.how-the-language-is-set), which is what she pointed at when she answered.
What she did not say is whether the not-for-signing warning travels onto the template and onto the
documents drafted from it; that is
q.chat-thread-translate-a-template-whether-the-warning-travels, below.

#### chat-thread.translate-a-template.r.what-stays-in-english-is-said-not-asked · What stays in English is said in one line, never asked, because none of it is a guess
**While** a translation is being made, **the system shall** say in one line what stays in the original language and why, and **shall** not ask it on a card, because nothing in that list is a guess.

```rule
id: chat-thread.translate-a-template.r.what-stays-in-english-is-said-not-asked
ears: state
uses: []
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [chat-thread.translate-a-template.x.a-german-translation-is-asked-for-plainly]
sources:
  - pm:request-2026-12-02-chat-flows.md "In translation the same card exists for what stays in English, but nothing in it is a guess, so it is always said in one line instead."
  - pm:request-2026-12-02-chat-flows.md "Stated in the thread with where it came from, so a wrong inference can be caught. Never asked again."
  - pm:request-2026-12-02-chat-flows.md "what a translation leaves alone"
```

#### chat-thread.translate-a-template.r.a-clause-it-cannot-translate-is-reported · A clause it cannot translate is reported as not translated rather than guessed at
**If** a clause cannot be translated well enough to stand, **then the system shall** report it as not translated and leave the original wording in place, rather than guess at it.

```rule
id: chat-thread.translate-a-template.r.a-clause-it-cannot-translate-is-reported
ears: unwanted
uses: []
cases: [bad-input]
states: []
status: unknown
decision: none
questions: [q.chat-thread-translate-a-template-a-clause-it-cannot-translate]
examples: [chat-thread.translate-a-template.x.some-clauses-come-back-not-translated]
sources:
  - pm:request-2026-12-02-chat-flows.md "The prototype holds real translations of only some clauses and reports the rest as not translated rather than guess."
```

**Why it is unknown and not decided.** This is what the prototype does on made-up data, which her
own tags keep apart from what the product must do: a demo that holds a handful of real translations
reports the rest as not translated because it has nothing else to report. Whether the product does
the same thing, for the different reason that a clause is genuinely too hard to translate safely, is
the question below, with the prototype's way recommended.

## 3. Examples

```example
id: chat-thread.translate-a-template.x.a-german-translation-is-asked-for-plainly
rules: [chat-thread.translate-a-template.r.nothing-is-asked-when-both-are-named, chat-thread.translate-a-template.r.what-a-translation-leaves-alone, chat-thread.translate-a-template.r.a-translation-is-not-a-legal-equivalent, chat-thread.translate-a-template.r.what-stays-in-english-is-said-not-asked]
case: happy
states: []
given:
  - Grace asks for one of our mutual NDA templates in German, naming both the template and the language
  - the template has defined terms, our entity's registered name, an English governing law clause and three per-deal placeholders
when: the turn runs
then:
  - no card is shown, because the message named both
  - the defined terms, the registered name, the governing law and the three placeholders are left as written
  - one line says what stays in English and why, and nothing is asked about it
  - the translation states on itself that it is not a legal equivalent, that it is for reading and not for signing, and that a lawyer qualified in German has to read it against the English before it goes out
  - read back: reopening the translation shows that line on the document itself, not only in the conversation
proof: none
```

```example
id: chat-thread.translate-a-template.x.neither-is-named
rules: [chat-thread.translate-a-template.r.nothing-is-asked-when-both-are-named]
case: empty-input
states: []
given:
  - Grace says she needs one of our templates translated, naming neither which one nor into what
when: the turn runs
then:
  - the first card asks which template to translate
  - the second card, after that answer, asks into which language
  - nothing is translated before both answers
proof: none
```

```example
id: chat-thread.translate-a-template.x.some-clauses-come-back-not-translated
rules: [chat-thread.translate-a-template.r.a-clause-it-cannot-translate-is-reported]
case: bad-input
states: []
given:
  - a translation is running over a template whose indemnity clause it cannot translate well enough to stand
when: it is handed back
then:
  - the indemnity clause is reported as not translated, with its original wording left in place
  - no approximate German wording is put in its place
  - the not-a-legal-equivalent line is on the document as it always is
  - read back: reopening the translation shows that clause still in English, marked as not translated
proof: none
```

```example
id: chat-thread.translate-a-template.x.the-translation-is-listed-as-its-own-template
rules: [chat-thread.translate-a-template.r.a-translation-becomes-a-template-of-its-own, chat-thread.translate-a-template.r.a-translation-is-not-a-legal-equivalent]
case: happy
states: [legal-template.s.draft]
given:
  - Grace asks for one of our mutual NDA templates in German, naming both the template and the language
when: the translation is handed back
then:
  - a template of ours in German is in the Templates list at once, with its name and its language set by part-3's rules
  - nobody has published it, and nothing published it on its own
  - the not-a-legal-equivalent line is on the face of the German document
  - read back: opening Templates shows the German template as a row beside the English one it was made from
proof: none
```

## 4. Ripple
None: it sets no link row of this book. A translation becomes a template of ours
(chat-thread.translate-a-template.r.a-translation-becomes-a-template-of-its-own), and what a template
of ours holds, and which links it stores, is part-3's legal-template.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| chat-thread.translate-a-template~chat-turn.s.running | chat-turn.s.running | block | a person whose reply is still running cannot start this turn in the same conversation: a typed Send is refused and keeps their words. dec.2026-11-29.a-busy-box-keeps-the-words-and-says-why left chat-thread.ask.r.one-typed-message-at-a-time in place and settled what the box shows while it refuses: it keeps the words and says that Clavia is still answering | chat-thread.ask.r.one-typed-message-at-a-time | decided | see chat-thread.ask.r.one-typed-message-at-a-time |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-thread.translate-a-template.k.same-time | same-time | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.translate-a-template.k.copy | copy | n/a: copying a template is part-3's legal-template.clone; a translation is made from the template, never copied from another translation |
| chat-thread.translate-a-template.k.outside | outside | n/a: nothing leaves the app; the translation is handed back in the conversation and is not for signing (chat-thread.translate-a-template.r.a-translation-is-not-a-legal-equivalent) |
| chat-thread.translate-a-template.k.who-may | who-may | chat-thread.r.who-may-run-a-job |
| chat-thread.translate-a-template.k.time | time | n/a: no clock or deadline changes what it does |
| chat-thread.translate-a-template.k.changed-while-open | changed-while-open | n/a: a translation reads the template as it stands when the turn runs, as conv.template-drafting.r.clavia-works-on-the-draft-as-it-stands-when-sent says for every template flow |
| chat-thread.translate-a-template.k.input-while-busy | input-while-busy | chat-thread.ask.r.one-typed-message-at-a-time |
| chat-thread.translate-a-template.k.empty-input | empty-input | chat-thread.translate-a-template.r.nothing-is-asked-when-both-are-named |
| chat-thread.translate-a-template.k.deleted-link | deleted-link | n/a: settled by dec.2026-11-30.a-gone-job-input-is-named-and-nothing-runs: the reply says which input is gone or is not theirs to open, and runs nothing until the person picks another |
| chat-thread.translate-a-template.k.read-cap | read-cap | q.chat-thread-draft-from-a-template-how-many-templates-the-card-offers |
| chat-thread.translate-a-template.k.server-check | server-check | n/a: settled by dec.2026-12-04.every-call-a-chat-job-makes-is-checked-on-the-server, which answered q.chat-thread-a-job-checks-who-may-on-the-server: every call this job makes is checked on the server as the signed-in person, and a call they may not make is refused with a reason that names the input |
| chat-thread.translate-a-template.k.outside-value | outside-value | n/a: every word of the translation comes from the template it read, and what it left as written is said (chat-thread.translate-a-template.r.what-stays-in-english-is-said-not-asked) |
| chat-thread.translate-a-template.k.outside-must-not-hold | outside-must-not-hold | chat-thread.translate-a-template.r.a-translation-is-not-a-legal-equivalent |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| chat-thread.translate-a-template.t.not-a-legal-equivalent | screen.canvas | A translation is not a legal equivalent. This one is for reading, not for signing: before it goes out, a lawyer qualified in that language has to read it against the English. | the words sit on the translated document, so they travel with it when it is read away from the conversation; nothing stops the file leaving, so the line is the only thing that tells a reader it was never checked by a qualified lawyer | chat-thread.translate-a-template.r.a-translation-is-not-a-legal-equivalent | yes |
| chat-thread.translate-a-template.t.which-language | screen.question-card | Into which language? | the second of two cards, asked only when the message did not name the language; the languages offered are the question below, not the four the prototype happened to show | chat-thread.translate-a-template.r.nothing-is-asked-when-both-are-named | yes |

## 8. Open questions

```question
id: q.chat-thread-translate-a-template-a-clause-it-cannot-translate
blocks: [chat-thread.translate-a-template.r.a-clause-it-cannot-translate-is-reported]
ask: The prototype holds real translations of only some clauses and reports the rest as not translated rather than guess, which is a fact about the demo's data and not a product rule. What does the product do with a clause it cannot translate well enough to stand?
options: [as the prototype does: report the clause as not translated, leave the original wording in place, and translate the rest (recommended) | translate every clause, and mark the ones it is least sure of for the qualified lawyer to read first | refuse the whole translation when any clause cannot be translated safely]
recommended: as the prototype does: report the clause as not translated, leave the original wording in place, and translate the rest
default_if_no_answer: as the prototype does: report the clause as not translated, leave the original wording in place, and translate the rest
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-translate-a-template-what-the-translation-becomes
blocks: [chat-thread.translate-a-template.r.a-translation-becomes-a-template-of-its-own]
ask: Her flow 34 names the result after the template and the language, and her PRD does not say what that result is as a record. part-3-templates says a document in another language makes its own template (conv.template-drafting.r.what-makes-separate-templates, conv.template-drafting.r.how-the-language-is-set), which would put the translation in the Templates list for other people to draft from — a document her own rule says is not for signing. What does a translation become?
options: [a document beside the conversation, kept with it, which becomes one of our templates only when a person presses something, as a chat's draft does (recommended) | a draft template of ours in that language at once, named and languaged by part-3's rules, published by nobody | a document beside the conversation and never a template of ours, because a translation is not for signing]
recommended: a document beside the conversation, kept with it, which becomes one of our templates only when a person presses something, as a chat's draft does
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: a draft template of ours in that language at once, named and languaged by part-3's rules, published by nobody — pm:answers.md "its own template straight away, in the Templates list, as part-3-templates already says a document in another language does". Apoorva Ankit on 2026-12-02, carried by dec.2026-12-02.a-translation-becomes-a-template-of-its-own. **She chose against the recommendation, with its cost in front of her:** a translation she herself says is not for signing now sits in the list people pick something to send from. It agrees with part-3-templates, which already makes a document in another language its own template, so nothing in part-3 changes. What her answer leaves open is whether the not-for-signing warning travels onto the template and onto documents drafted from it, which is q.chat-thread-translate-a-template-whether-the-warning-travels
```

```question
id: q.chat-thread-translate-a-template-whether-the-warning-travels
blocks: [chat-thread.translate-a-template.r.a-translation-becomes-a-template-of-its-own]
ask: A translation is now a template of ours in the Templates list straight away, and her own rule says a translation is not a legal equivalent and is for reading and not for signing. Today that sentence is on the face of the translated document and in the conversation that made it. Does it travel onto the template itself — its row in the list and whatever a drafter sees when they pick it — and onto every document drafted from it?
options: [yes: the template carries the not-for-signing warning on its row and wherever it is picked, and every document drafted from it carries it too, so the warning is never further away than the thing somebody is about to send (recommended); the template carries it and documents drafted from it do not, because a drafted document is a new document and not the translation; neither does, and the warning stays on the translated document and in the conversation where it was made]
recommended: yes: the template carries the not-for-signing warning on its row and wherever it is picked, and every document drafted from it carries it too, so the warning is never further away than the thing somebody is about to send
default_if_no_answer: yes: the template carries the not-for-signing warning on its row and wherever it is picked, and every document drafted from it carries it too, so the warning is never further away than the thing somebody is about to send
door: two-way
level: main
who: [product]
status: open
answer: none
```

```question
id: q.chat-thread-translate-a-template-which-languages-are-offered
blocks: [chat-thread.translate-a-template.r.nothing-is-asked-when-both-are-named]
ask: The prototype's language card offers German, French, Spanish and Dutch, which is sample data. Which languages does the card offer, and what happens when a person names one that is not on it?
options: [the languages the workspace has said it works in, with any other language asked for taken and the translation marked as a language nobody has checked (recommended) | a fixed list, German, French, Spanish and Dutch, and anything else refused with a line saying which it can do | any language asked for, with no list on the card at all]
recommended: the languages the workspace has said it works in, with any other language asked for taken and the translation marked as a language nobody has checked
default_if_no_answer: the languages the workspace has said it works in, with any other language asked for taken and the translation marked as a language nobody has checked
door: two-way
level: edge
who: [product]
status: open
answer: none
```
