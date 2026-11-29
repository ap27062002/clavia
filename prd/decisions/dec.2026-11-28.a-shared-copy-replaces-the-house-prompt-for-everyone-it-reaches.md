---
id: dec.2026-11-28.a-shared-copy-replaces-the-house-prompt-for-everyone-it-reaches
kind: decision
title: A shared copy of a house prompt replaces the firm's prompt for everybody it reaches, and any legal person may do it
status: agreed
---

# A shared copy of a house prompt replaces the firm's prompt for everybody it reaches, and any legal person may do it

## 1. Question
What happens when a person shares their edited copy of a house prompt, and who may do it?

## 2. Choice

```decision
id: dec.2026-11-28.a-shared-copy-replaces-the-house-prompt-for-everyone-it-reaches
question: What happens when a person shares their edited copy of a house prompt, and who may do it?
options: [the library shows whose a shared prompt is and allows two rows of one name | the copy must be renamed before it can be shared beyond Only me | the copy replaces the house prompt for everybody it reaches, gated to a Legal Admin | the copy replaces the house prompt for everybody it reaches, with no gate at all]
chosen: the copy replaces the house prompt for everybody it reaches, with no gate at all
reason: pm:answers.md "a shared copy replaces the house prompt in the library of anyone it reaches, so there are never two rows with one name"
door: one-way
decided_by: Apoorva Ankit
date: 2026-11-28
answers: [q.chat-composer-a-shared-name-clashes-with-the-house-prompt, q.chat-composer-who-may-replace-a-house-prompt-for-everyone]
changes: [chat-thread.use-the-prompt-library.r.a-shared-copy-replaces-the-house-prompt-for-its-readers]
may_change_if: the PM wants the firm's own prompts protected from being replaced by somebody else's edit
```

## 3. Why
Apoorva Ankit chose this on 2026-11-28, in two answers, each against the recommendation, and each after being shown what it means.

**The first answer settled the clash her PRD had named.** A person edits a house prompt, which saves their own copy in its place, and shares it; it can carry the firm's name. The recommendation was to allow the two rows and show whose each shared prompt is. She chose instead that the copy takes the firm's prompt's place for every reader, so no library holds two rows of one name.

**The second answer declined to gate it.** Asked who may replace the firm's prompt for everybody — and told in those words that any Legal Junior could then tweak the firm's NDA prompt, share it to Everyone at the workspace, and have it become the firm's prompt for the whole workspace with nobody's approval — she answered that any role can create and edit prompts. So there is no admin gate, and the last share to go out is the one everybody sees. The recommendation had been to let only a Legal Admin's copy replace the firm's, and to let anybody else's sit alongside.

**Taken together this is the widest option on the table, and the book says so plainly.** The firm's standard prompt is whatever the most recent sharer made it; the row does not say whose edit it is; and the firm cannot take it back except by sharing over it again. It is recorded here in those terms so that the devs build it knowing it was chosen, and so that a later reader can see exactly what was traded for never showing two rows with one name.
