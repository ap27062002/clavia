---
id: dec.2026-12-01.prompts-are-for-every-signed-in-person
kind: decision
title: Prompts, Save as prompt and the save offer are for every signed-in person, and the prompt calls stop refusing people off the legal side
status: agreed
---

# Prompts, Save as prompt and the save offer are for every signed-in person, and the prompt calls stop refusing people off the legal side

## 1. Question
Who may use the prompt library? chat-thread.use-the-prompt-library gave it to the legal side only (who_may lawyer and legal admin), and the build hides Prompts and the save offer from everyone else, while every prompt call on the server answers NOT_ALLOWED to them. No PM answer says the library is the legal side's. The PM's only words on who are pm:answers.md "any role can create and edit prompts".

## 2. Choice

```decision
id: dec.2026-12-01.prompts-are-for-every-signed-in-person
question: Who may use Prompts, Save as prompt and the save offer?
options: [every signed-in person, as the PM's words say, and the prompt calls on the server stop refusing a person who is not on the legal side | the legal side only, as the book had it]
chosen: every signed-in person, as the PM's words say, and the prompt calls on the server stop refusing a person who is not on the legal side
reason: Harshal Kotti, acting for the PM team, on 2026-12-01 (Atlas LB-1562), pm:answers.md "Prompts, Save as prompt and the save offer show for every signed-in user, and the server list stops refusing non-legal users", which follows the PM's pm:answers.md "any role can create and edit prompts"
door: one-way
decided_by: Harshal Kotti
date: 2026-12-01
answers: [q.chat-composer-prompts-for-every-signed-in-person]
changes: [chat-thread.use-the-prompt-library, chat-thread.use-the-prompt-library.r.every-signed-in-person-has-the-library, chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers, chat-thread.use-the-prompt-library.k.who-may, chat-thread.use-the-prompt-library.k.server-check, screen.composer.save-as-prompt, screen.composer.prompt-row, screen.composer.prompt-save, screen.composer.prompt-share, screen.composer.prompt-people, screen.composer.prompt-delete, feat.chat-composer]
may_change_if: Apoorva Ankit does not confirm it (prd-work/findings/part-1-chat.md), or the firm wants a non-legal person's shared copy kept from replacing a house prompt for the legal side
```

## 3. Why
**The old audience was a book error.** No line of the 2026-11-28 composer request, and no answer row, gives prompts to the legal side alone; the legal-only audience was the page writer's own. The PM's one answer about who says the opposite: "any role can create and edit prompts". The finding on it in prd-work/findings/part-1-chat.md names the step that let it in, and the other part-1 who_may lists with no PM source.

**What changes.** A Non-Legal Admin, Senior or Junior now sees Prompts under the box, Save as prompt on the first-turn bar and the save offer under a sent message, the same as a lawyer. Every prompt call on the server (list, save, pin, delete and the offer) takes them as it takes a lawyer: it still checks the person is signed in and that only a prompt's owner edits or deletes it.

**What does not change.** Sharing still reaches only the people and the scope the owner picks. A prompt someone else shares is still used and never edited. A reply to a shared prompt still reads as the reader, with the reader's own rights, and names what it could not reach (chat-thread.use-the-prompt-library.r.a-shared-prompt-says-what-the-reader-could-not-reach). So a requester who uses a lawyer's shared prompt that names a playbook they cannot open is told so; the prompt does not open it for them.

**It is a one-way door** (permissions), and a person decided it. Its sharp edge: with nothing gating who replaces a house prompt (dec.2026-11-28.a-shared-copy-replaces-the-house-prompt-for-everyone-it-reaches), a requester's shared copy of a house prompt now replaces it for everyone it reaches, the legal side included. Apoorva Ankit is asked to confirm both halves in prd-work/findings/part-1-chat.md.
