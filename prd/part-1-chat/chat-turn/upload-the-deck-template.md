---
id: chat-turn.upload-the-deck-template
kind: action
thing: chat-turn
verb: domain
title: Upload the firm's PowerPoint template that every deck is built on
feature: feat.chat-flows.scope.foundation-deck-template
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.settings.deck-template]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [chat-turn.build-a-deck.r.a-deck-is-built-on-a-powerpoint-template -> chat-turn.upload-the-deck-template.r.a-deck-is-built-on-a-powerpoint-template]
---

# Upload the firm's PowerPoint template that every deck is built on

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/chat-turn-upload-the-deck-template.md](../../answers/chat-turn-upload-the-deck-template.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A person gives Clavia the firm's PowerPoint file, and every deck is
built on it. The platform builds a deck only on a template set on the agent, and does not offer its deck
tool at all without one, so chat-turn.switch-on-the-deck-tool and chat-turn.build-a-deck both wait on it.

Who may do it is open. `who_may` lists both people who could, and the
recommended option is a legal admin only, in Settings: the same people who may change the company name there
(legal-intake-settings.save-company). Who may upload it, and where the file is kept, are one-way doors for
the PM: q.chat-turn-upload-the-deck-template-who-and-where. Which template is used until one is uploaded is
q.chat-turn-build-a-deck-which-template.

## 2. Rules

#### chat-turn.upload-the-deck-template.r.a-deck-is-built-on-a-powerpoint-template · A deck is built on a PowerPoint template, so it looks the same every time
**When** a deck is built, **the system shall** build it on one PowerPoint template set on the agent, so every deck has the same look.

```rule
id: chat-turn.upload-the-deck-template.r.a-deck-is-built-on-a-powerpoint-template
ears: event
uses: []
cases: []
states: []
status: decided
decision: dec.2026-12-04.a-deck-is-built-on-the-firms-own-template
questions: []
examples: [chat-turn.build-a-deck.x.a-pack-gets-its-deck, chat-turn.upload-the-deck-template.x.the-firms-template-is-uploaded]
proofs: []
sources:
  - pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands: issues table, 5-slide deck, summary memo, email to the counterparty contact."
  - pm:answers.md "the firm's own PowerPoint deck, with a plain default template until the firm gives one"
```

**No deck can be built until a template is set.** The platform does not offer its deck tool to an
agent that has no template. Which template is q.chat-turn-build-a-deck-which-template.

#### chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template · A legal admin uploads the firm's PowerPoint file in Settings, and it becomes the deck template
**When** a legal admin uploads a PowerPoint file in Settings, **the system shall** set it as the template of the Clavia agent's deck tool, so the next deck is built on it; a deck already built keeps the template it was built on.

```rule
id: chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template
ears: event
uses: []
cases: [who-may]
states: []
status: decided
decision: dec.2026-12-03.a-legal-admin-uploads-the-deck-template-in-settings
questions: []
examples: [chat-turn.upload-the-deck-template.x.the-firms-template-is-uploaded]
proofs: []
sources:
  - pm:answers.md "a legal admin, in Settings › General under Workspace"
  - pm:request-2026-11-18-chat-prd.md "R-2.1 Build four artifacts from the redline as it stands: issues table, 5-slide deck, summary memo, email to the counterparty contact."
  - pm:answers.md "the firm's own PowerPoint deck, with a plain default template until the firm gives one"
```

**The PRD does not say who gives the template.** That a person uploads it, and that the person is a legal
admin in Settings, is this book's recommended option, not a PM answer yet.

## 3. Examples

```example
id: chat-turn.upload-the-deck-template.x.the-firms-template-is-uploaded
rules: [chat-turn.upload-the-deck-template.r.a-deck-is-built-on-a-powerpoint-template, chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template]
case: who-may
states: []
given:
  - Lena is a legal admin; Ana is a lawyer
  - no template has been uploaded yet
when: Lena uploads the firm's PowerPoint file in Settings
then:
  - the file becomes the template of the agent's deck tool
  - Ana, a lawyer, may not upload one: dec.2026-12-03.a-legal-admin-uploads-the-deck-template-in-settings gives it to a legal admin
  - read back: Ana's next deal review pack builds a deck on the firm's template, and the deck downloaded from its card has the firm's look
proof: none
```

## 4. Ripple
None: this action changes no link of this book. The template is part of the agent's setup on the platform.

## 5. People part way through
None: a deck is built in one reply. A reply already running keeps the template it started with, and a deck
already built keeps its template.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| chat-turn.upload-the-deck-template.k.same-time | same-time | q.chat-turn-upload-the-deck-template-who-and-where |
| chat-turn.upload-the-deck-template.k.copy | copy | n/a: the template is one file on the agent; nothing copies it |
| chat-turn.upload-the-deck-template.k.outside | outside | chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template |
| chat-turn.upload-the-deck-template.k.who-may | who-may | q.chat-turn-upload-the-deck-template-who-and-where |
| chat-turn.upload-the-deck-template.k.time | time | n/a: nothing turns on a date or a timer |
| chat-turn.upload-the-deck-template.k.empty-input | empty-input | n/a: settled by dec.2026-12-04.a-deck-is-built-on-the-firms-own-template, which answered q.chat-turn-build-a-deck-which-template: a deck is built on the firm's own PowerPoint template, with a plain default shipped until the firm gives one, so the platform's deck tool is never offered with no template set |
| chat-turn.upload-the-deck-template.k.deleted-link | deleted-link | n/a: settled by dec.2026-12-04.a-deck-is-built-on-the-firms-own-template, which answered q.chat-turn-build-a-deck-which-template: a deck is built on the firm's own PowerPoint template, with a plain default shipped until the firm gives one, so the platform's deck tool is never offered with no template set |
| chat-turn.upload-the-deck-template.k.server-check | server-check | q.chat-turn-upload-the-deck-template-who-and-where |
| chat-turn.upload-the-deck-template.k.outside-value | outside-value | chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template |
| chat-turn.upload-the-deck-template.k.outside-must-not-hold | outside-must-not-hold | q.chat-turn-upload-the-deck-template-who-and-where |
| chat-turn.upload-the-deck-template.k.input-while-busy | input-while-busy | q.chat-turn-upload-the-deck-template-who-and-where |
| chat-turn.upload-the-deck-template.k.wrong-file | wrong-file | q.chat-turn-upload-the-deck-template-who-and-where |
| chat-turn.upload-the-deck-template.k.changed-while-open | changed-while-open | q.chat-turn-upload-the-deck-template-who-and-where |

## 7. Screen text that must match
None: the control's words are the screens page's, under dec.2026-12-03.a-legal-admin-uploads-the-deck-template-in-settings.

## 8. Open questions

```question
id: q.chat-turn-build-a-deck-which-template
blocks: [chat-turn.upload-the-deck-template.r.a-deck-is-built-on-a-powerpoint-template, chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template]
ask: The platform builds a deck only on a PowerPoint template set on the agent, and it does not offer its deck tool at all without one. So no deck can be built until a template is set. Which template does Clavia's deck use?
options: [the firm's own PowerPoint deck, with a plain default template until the firm gives one | a plain default template, always]
recommended: the firm's own PowerPoint deck, with a plain default template until the firm gives one
default_if_no_answer: the firm's own PowerPoint deck, with a plain default template until the firm gives one
door: two-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: the first option, the recommended one and this two-way door's own default, Apoorva Ankit on 2026-12-04 - pm:answers.md "the firm's own PowerPoint deck, with a plain default template until the firm gives one". Carried by dec.2026-12-04.a-deck-is-built-on-the-firms-own-template
```

```question
id: q.chat-turn-upload-the-deck-template-who-and-where
blocks: [chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template, chat-turn.upload-the-deck-template.k.wrong-file, chat-turn.upload-the-deck-template.k.same-time, chat-turn.upload-the-deck-template.k.who-may, chat-turn.upload-the-deck-template.k.server-check, chat-turn.upload-the-deck-template.k.outside-must-not-hold, chat-turn.upload-the-deck-template.k.input-while-busy, chat-turn.upload-the-deck-template.k.changed-while-open]
ask: Every deck is built on one PowerPoint template, and the PRD does not say who gives it. Who may upload the firm's template, where, and where is the file kept? A second upload replaces the first for every deck after it. And what happens to a file that is not a PowerPoint, is broken or is very large, and to two uploads at once?
options: [a legal admin, in Settings › General under Workspace; the file is kept on the agent's own setup on the platform, and an upload replaces the one before; a file that is not a .pptx, or that the platform cannot read, is refused with the reason, and the last one to finish wins | any lawyer, in Settings; kept the same way | nobody in the app: a developer sets it on the agent]
recommended: a legal admin, in Settings › General under Workspace; the file is kept on the agent's own setup on the platform, and an upload replaces the one before; a file that is not a .pptx, or that the platform cannot read, is refused with the reason, and the last one to finish wins
default_if_no_answer: wait
door: one-way
level: main
who: the PM, Apoorva Ankit
status: answered
answer: pm:answers.md "a legal admin, in Settings › General under Workspace": Apoorva Ankit, 2026-12-03, the recommended option. Carried by dec.2026-12-03.a-legal-admin-uploads-the-deck-template-in-settings
```
