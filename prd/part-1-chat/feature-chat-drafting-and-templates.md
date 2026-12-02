---
id: feat.chat-drafting-and-templates
kind: feature
title: Draft from a template, make one, translate one
part: part-1-chat
depth: full
old_ids: [feat.chat-drafting-and-templates.step.take-a-follow-on -> feat.chat-drafting-and-templates.scope.the-four-pills-under-a-draft]
status: draft
actors: [actor.lawyer, actor.legal-admin, actor.requester, actor.clavia]
load: q.chat-drafting-and-templates-load-in-numbers
cost: q.chat-drafting-and-templates-cost-in-numbers
---

# Draft from a template, make one, translate one

## 1. Job
When a deal needs a paper of ours rather than an opinion about theirs, I want the template filled from what we already hold and asked about only where nothing holds the answer, with every value showing where it came from and every gap left obviously empty — so what I am handed is a draft I can read for its substance instead of one I have to audit value by value.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.chat-drafting-and-templates.scope.draft-from-a-template | in | drafting from a template: the three kinds of field, one card per field about this deal with its recommendation and its way out, the order a recommendation is drawn from, the hand-over a junior would give, the read against our own ladder, and the line that ends every drafting turn. The home of chat-thread.draft-from-a-template. It carries kind.chat-flow.flow-22-draft-from-one-of-our-templates, kind.chat-flow.flow-23-draft-when-the-template-is-not-named, kind.chat-flow.flow-24-draft-from-a-template-somebody-uploaded, kind.chat-flow.flow-25-draft-from-a-template-on-sharepoint, kind.chat-flow.flow-26-draft-from-a-template-attached-to-an-email and kind.chat-flow.flow-30-draft-from-a-template-posted-in-teams, which differ only in where the template came from | a wrong document looks exactly like a right one, which is the whole reason this job asks more than redlining does | pm:request-2026-12-02-chat-flows.md "Drafting produces a document, and a wrong document looks exactly like a right one." |
| feat.chat-drafting-and-templates.scope.draft-from-a-file-of-values | in | drafting from values somebody else wrote: the pairing shown and agreed first as a list card, what the file holds that we have no field for, what the template needs that the file does not answer, and a sentence carried with its hedge so a proposal is not read as a number. The home of chat-thread.draft-from-a-file-of-values. It carries kind.chat-flow.flow-27-draft-with-the-values-in-a-spreadsheet, kind.chat-flow.flow-28-draft-with-values-that-came-by-email and kind.chat-flow.flow-29-draft-from-the-details-a-sales-person-emailed | the values exist and the certainty that their word for a thing is our word for it does not, so the pairing is the thing to settle before a document is built on it | pm:request-2026-12-02-chat-flows.md "A sentence is not a cell." |
| feat.chat-drafting-and-templates.scope.make-a-template | in | making a template: what it is built from in order of strength, nothing attached being a refusal rather than a guess, one list card where each passage is read as one of four things, and a result that stays a draft until somebody publishes it. The home of chat-thread.make-a-template. It carries kind.chat-flow.flow-32-make-a-template-from-our-signed-agreements and kind.chat-flow.flow-33-make-a-template-from-a-playbook | a template is a multiplier, so one clause read wrongly here is wrong in every agreement afterwards drafted from it | pm:request-2026-12-02-chat-flows.md "Nothing attached is a refusal: it asks what to build from" |
| feat.chat-drafting-and-templates.scope.translate-a-template | in | translating a template: nothing asked when the template and the language are named, what a translation must leave alone, what it left as written said back, and that it is for reading and not for signing. The home of chat-thread.translate-a-template. It carries kind.chat-flow.flow-34-translate-one-of-our-templates, kind.chat-flow.flow-35-translate-a-template-somebody-sent and kind.chat-flow.flow-36-translate-without-saying-which-or-into-what | a translated agreement that reads as finished is the one output of this feature a person might sign, so saying what it is not is part of the work | pm:request-2026-12-02-chat-flows.md "A translation is not a legal equivalent." |
| feat.chat-drafting-and-templates.scope.a-covering-note-for-a-draft | out | the covering note offered under a finished draft: what is still open, none of our playbook in it, no recipient, and not sent. It has no action of its own here: the note is chat-turn.draft-an-email's work, offered as a pill, and it carries kind.chat-flow.flow-31-an-email-to-send-the-drafted-document-with | later: once An email to send it with exists again, which dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase puts past this phase: the note was offered only as a pill under a finished draft, so there is nothing to press and nothing writes it. That the note belongs to this feature rather than to the page that writes it is unchanged | pm:request-2026-12-02-chat-flows.md "A draft with none of our playbook in it; no recipient; not sent" |
| feat.chat-drafting-and-templates.scope.every-value-says-where-it-came-from | in | that every filled value in a draft of this feature carries its source: the ink under the value and the chip beside the claim. It has no action of its own here either: the ink is chat-turn.show-a-draft-and-its-fields' and the chip is chat-turn.cite-a-source's, both homed on feat.chat-how-it-asks | a draft from a thin source must not read like one from a strong source, and in this feature the source is the difference between a precedent and a guess | pm:request-2026-12-02-chat-flows.md "Say where every value and every claim came from, and what it costs if that is wrong." |
| feat.chat-drafting-and-templates.scope.the-four-pills-under-a-draft | out | the step that took a pill under a finished draft: Keep this as a template, An email to send it with, Add this to a request or Publish for everyone, on screen.bot-turn.follow-up | later: a phase in which those four pills are drawn, which dec.2026-12-02.the-follow-on-pills-are-the-prototypes-and-not-this-phase says is not this one. Every other step of this feature is a typed message or an answer on a card, and those are untouched | pm:request-2026-12-02-chat-flows.md "Offered once, after the work. A button, never automatic." |
| feat.chat-drafting-and-templates.scope.publishing-a-template | out | publishing a draft template for everybody, and everything that happens to a template afterwards: its name, type, language, jurisdiction, placeholder style, versions, clones and sharing | out: publishing is the person's own act and the rest is part-3-templates' work, so this feature stops at the draft and at the pill that offers it | pm:request-2026-12-02-chat-flows.md "Never publish a template or make one live for other people." |
| feat.chat-drafting-and-templates.scope.a-translation-as-one-of-our-templates | out | a translated template becoming one of ours, listed for other people to draft from | out: her own rule says the translation is for reading rather than signing, so it stays a document beside the conversation; whether it ever becomes one of ours is q.chat-thread-translate-a-template-what-the-translation-becomes, a one-way door on that page, and nothing here may answer it first | pm:request-2026-12-02-chat-flows.md "This one is for reading, not for signing" |
| feat.chat-drafting-and-templates.scope.long-field-runs-as-one-card | out | asking a long run of deal fields as one list card instead of one card each | later: after q.chat-thread-draft-from-a-template-long-field-runs is answered, which is her own open decision 10 and names a list card past about six fields, or only the fields the template marks required, as the two ways out | pm:request-2026-12-02-chat-flows.md "Past about six fields, ask them as one list card (as the values card does), or ask only those the template marks required." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.chat-drafting-and-templates.step.ask-for-a-draft | write what to draft and for whom, and send | screen.composer.send | chat-thread.draft-from-a-template |
| feat.chat-drafting-and-templates.step.attach-a-precedent | press Upload files and attach the firm's own precedent, which the drafting then reads as the template (kind.chat-flow.flow-24-draft-from-a-template-somebody-uploaded) | screen.composer.upload-file | chat-thread.attach-context |
| feat.chat-drafting-and-templates.step.name-a-file-of-values | put the deal sheet in the box, say to draft with the values in it, and send | screen.composer.send | chat-thread.draft-from-a-file-of-values |
| feat.chat-drafting-and-templates.step.ask-for-a-template | say what kind of template to make, with the signed agreements or the playbook in the box | screen.composer.send | chat-thread.make-a-template |
| feat.chat-drafting-and-templates.step.ask-for-a-translation | say which template to translate and into what | screen.composer.send | chat-thread.translate-a-template |
| feat.chat-drafting-and-templates.step.answer-a-field-card | answer one deal field on its card, or take the way out and leave it blank | screen.chat-question-card.option | chat-thread.ask |
| feat.chat-drafting-and-templates.step.agree-the-pairing | change what any row is read as, or take it out, then apply the list card that pairs what is in the file with what the template asks for, or that says what becomes a field | screen.list-card.apply | chat-thread.ask |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.chat-drafting-and-templates.work.none | n/a: nothing here runs without a person sending a message or pressing a pill. No timer drafts, no program makes a template, and nothing a journey of this feature produces is saved, filed or published on its own | n/a: no actor | n/a: no action |

## 5. Targets
None: no row of [goals-duties-cost.md](../part-0-front/goals-duties-cost.md) measures a drafting turn, and this feature opens no target of its own, because every figure her PRD gives here belongs to one recorded run on made-up data: 7 fields in a template, 5 of 7 filled, 9 values in a sheet, 13 passages, 21 passages, 30 cards. She says herself that names, counts and clauses are never rules, so none of them can become a number a run has to meet. What a drafting turn may cost and how many run at once are the two questions in section 7.

## 6. Slices
None: the slices come from scan-gaps, one per action, and this feature has four action pages, one per job: chat-thread.draft-from-a-template, chat-thread.draft-from-a-file-of-values, chat-thread.make-a-template and chat-thread.translate-a-template. The two rows with no action of their own, the covering note and the source under every value, have no slice here either: the note is proved where outward notes are written and the source where the chip and the ink are.

## 7. Questions about scope
Four of this feature's rules collide with part-3-templates and with the decisions of 2026-11-30, and each collision is written as a conflict rule or an open question on the page it belongs to rather than settled here.

```question
id: q.chat-drafting-and-templates-load-in-numbers
blocks: [feat.chat-drafting-and-templates]
ask: How many drafts and templates are made in a working day, how many people are drafting at once, and how many fields may one template hold? The last one decides the asking: her open decision 10 turns on whether a run of fields is long, and the prototype's longest run was thirty cards on made-up data. Nothing else can be read off the prototype, whose templates and repository are fixtures.
options: [engineering gives the numbers; the PM names a ceiling first and engineering builds to it]
recommended: engineering gives the numbers
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
```

```question
id: q.chat-drafting-and-templates-cost-in-numbers
blocks: [feat.chat-drafting-and-templates]
ask: What may one draft, one made template and one translation cost? A template made from three or four signed agreements reads all of them whole, a translation reads the template clause by clause and translates each, and a draft is then read again against our own ladder before it goes out, so this is the group of journeys that reads the most text per press. Is there a ceiling per run, per person a day, or per workspace?
options: [engineering gives the numbers; the PM names a ceiling first and engineering builds to it]
recommended: engineering gives the numbers
default_if_no_answer: wait
door: one-way
level: main
who: engineering
status: open
```
