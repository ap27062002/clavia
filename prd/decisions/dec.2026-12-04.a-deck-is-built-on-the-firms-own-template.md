---
id: dec.2026-12-04.a-deck-is-built-on-the-firms-own-template
kind: decision
title: A chat deck is built on the firm's own template, with a plain default until the firm gives one
status: agreed
---

# A chat deck is built on the firm's own template, with a plain default until the firm gives one

## 1. Question
The platform will not offer its deck tool at all until a PowerPoint template is set on the agent. Should that template be the firm's own, or one we ship and never replace?

## 2. Choice

```decision
id: dec.2026-12-04.a-deck-is-built-on-the-firms-own-template
question: The platform will not offer its deck tool at all until a PowerPoint template is set on the agent. Should that template be the firm's own, or one we ship and never replace?
options: [the firm's own PowerPoint deck, with a plain default template until the firm gives one | a plain default template, always]
chosen: the firm's own PowerPoint deck, with a plain default template until the firm gives one
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-04: pm:answers.md "the firm's own PowerPoint deck, with a plain default template until the firm gives one" (answering q.chat-turn-build-a-deck-which-template).
door: two-way
decided_by: Apoorva Ankit
date: 2026-12-04
answers: [q.chat-turn-build-a-deck-which-template]
changes: [chat-turn.upload-the-deck-template.r.a-deck-is-built-on-a-powerpoint-template, chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template, chat-turn.upload-the-deck-template.k.deleted-link, chat-turn.upload-the-deck-template.k.empty-input]
may_change_if: a firm's own template is found to break the platform's deck tool often enough that the shipped default has to be the only one
```

## 3. Why
**It was already implied by a decision of the day before, and now it is said.**
dec.2026-12-03.a-legal-admin-uploads-the-deck-template-in-settings settles that a legal admin uploads the
deck template in Settings. An upload only makes sense if what is uploaded is what gets used, so the other
reading here would have left that upload with nowhere to go and reopened it.

**The shipped default is the part that earns its place.** The platform refuses its deck tool outright with no
template set, so without a default no deck could be built on a workspace until somebody in legal had found
the Settings page and uploaded a file. The default is what makes the deck jobs work on day one.

**What it costs.** Two paths rather than one — the shipped template and the uploaded one — and the shipped
default has to be good enough to put in front of a client, because it will be. A firm's own template can
also carry masters and layouts the platform's deck tool handles badly, so an uploaded template is a thing
that can break a working feature; that is the reading this may have to be revisited on.
