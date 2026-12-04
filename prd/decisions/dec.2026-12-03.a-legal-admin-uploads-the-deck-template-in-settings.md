---
id: dec.2026-12-03.a-legal-admin-uploads-the-deck-template-in-settings
kind: decision
title: A legal admin uploads the firm's deck template in Settings, and an upload replaces the one before
status: agreed
---

# A legal admin uploads the firm's deck template in Settings, and an upload replaces the one before

## 1. Question
Every deck is built on one PowerPoint template, and the PRD does not say who gives it. Who may upload the firm's template, where, and where is the file kept?

## 2. Choice

```decision
id: dec.2026-12-03.a-legal-admin-uploads-the-deck-template-in-settings
question: Every deck is built on one PowerPoint template, and the PRD does not say who gives it. Who may upload the firm's template, where, and where is the file kept?
options: [a legal admin, in Settings › General under Workspace; the file is kept on the agent's own setup on the platform, and an upload replaces the one before; a file that is not a .pptx, or that the platform cannot read, is refused with the reason, and the last one to finish wins | any lawyer, in Settings; kept the same way | nobody in the app: a developer sets it on the agent]
chosen: a legal admin, in Settings › General under Workspace; the file is kept on the agent's own setup on the platform, and an upload replaces the one before; a file that is not a .pptx, or that the platform cannot read, is refused with the reason, and the last one to finish wins
reason: Apoorva Ankit, for the PM team, on a question card, 2026-12-03: pm:answers.md "a legal admin, in Settings › General under Workspace; the file is kept on the agent's own setup on the platform, and an upload replaces the one before; a file that is not a .pptx, or that the platform cannot read, is refused with the reason, and the last one to finish wins" (answering q.chat-turn-upload-the-deck-template-who-and-where).
door: one-way
decided_by: Apoorva Ankit
date: 2026-12-03
answers: [q.chat-turn-upload-the-deck-template-who-and-where]
changes: [chat-turn.upload-the-deck-template.r.a-legal-admin-uploads-the-template, chat-turn.upload-the-deck-template.k.wrong-file, chat-turn.upload-the-deck-template.k.same-time, chat-turn.upload-the-deck-template.k.who-may, chat-turn.upload-the-deck-template.k.server-check, chat-turn.upload-the-deck-template.k.outside-must-not-hold, chat-turn.upload-the-deck-template.k.input-while-busy, chat-turn.upload-the-deck-template.k.changed-while-open, screen.settings.deck-template]
may_change_if: a firm wants more than one deck look, or wants to keep old templates rather than replace them
```

## 3. Why
**Nothing builds a deck at all until this exists**, which is why a Settings upload is the first piece of
the deck work and not a tidy-up at the end. Without a template on the agent the platform withholds the
deck tool entirely, so every deck rule in the book waits behind this one upload.

**One answer settles eight rows at once**, which is why the question carried all of them. Who may upload:
a legal admin, not any lawyer. Where: Settings › General under Workspace, beside the company name that is
already the only thing there. Where the file is kept: on the agent's own setup on the platform, not in
Clavia's own store. What a second upload does: replaces the first for every deck after it. What a bad
file does: a file that is not a `.pptx`, or that the platform cannot read, is refused with the reason.
Two uploads at once: the last one to finish wins.

**Why a legal admin rather than any lawyer.** One upload silently changes every deck the whole firm
builds afterwards. Under the other reading a lawyer fixing their own deck's look restyles everybody's,
and nobody is told.

**What stays open, and is flagged rather than inferred.** "The last one to finish wins" is a race the
book now names; it does not say what the loser sees. A rule that says two uploads race and stops there
is the shape that lets a silent overwrite through, so the page says plainly that the loser is told their
upload was replaced, and a reviewer should check that is what gets built.
