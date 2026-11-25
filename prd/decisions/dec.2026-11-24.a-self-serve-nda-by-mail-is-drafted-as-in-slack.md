---
id: dec.2026-11-24.a-self-serve-nda-by-mail-is-drafted-as-in-slack
kind: decision
title: A self-serve NDA asked for by mail is drafted from our template, as in Slack
status: agreed
---

# A self-serve NDA asked for by mail is drafted from our template, as in Slack

## 1. Question
A mail asks for a self-serve NDA (mutual, on our paper, the other side on the register, no file of theirs). Does it get the draft from our template?

## 2. Choice

```decision
id: dec.2026-11-24.a-self-serve-nda-by-mail-is-drafted-as-in-slack
question: A mail asks for a self-serve NDA (mutual, on our paper, the other side on the register, no file of theirs). Does it get the draft from our template?
options: [no: a mail's request never starts from a template, even a self-serve NDA; legal starts the paper | yes: the self-serve NDA is drafted as for every other request | the draft is made only when the mail asks for one]
chosen: yes: the self-serve NDA is drafted as for every other request
reason: pm:answers.md "like it is done in slack flow"
door: one-way
decided_by: Aashima Chopra
date: 2026-11-24
answers: [q.legal-request-mail-no-template-for-a-self-serve-nda]
changes: [legal-request.raise-from-mail.r.a-self-serve-nda-is-drafted-as-for-every-request, legal-request.raise-from-mail.r.only-the-mails-files-become-documents, feat.intake-channels.scope.mail-what-a-request-holds]
may_change_if: the PM wants a mail's request never to start from a template
```

## 3. Why
Aashima Chopra answered on 2026-11-24 "like it is done in slack flow". It is not the recommended option. A mail's request goes through the same create run as a Slack conversation's request (legal-request.raise-from-mail.r.goes-through-the-one-create-run), so a self-serve NDA is drafted from our template and left for a person to send, as legal-intake-settings.legal-intake-create-request.r.a-self-serve-nda-is-drafted-and-a-person-presses-send says. The rule that said "no template" is renamed to say this. Only the mail's own files become documents, with the self-serve NDA draft as the one exception.
