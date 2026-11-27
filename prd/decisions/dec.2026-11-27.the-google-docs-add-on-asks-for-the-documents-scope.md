---
id: dec.2026-11-27.the-google-docs-add-on-asks-for-the-documents-scope
kind: decision
title: The Google Docs add-on asks for the documents scope and the sidebar
status: agreed
---

# The Google Docs add-on asks for the documents scope and the sidebar

## 1. Question
Which Google scopes the add-on asks for, settled in q.google-docs-add-on-which-google-scopes. It came back to the person on 2026-11-27, once a real Google Doc showed the first answer could not call the Docs API.

## 2. Choice

```decision
id: dec.2026-11-27.the-google-docs-add-on-asks-for-the-documents-scope
question: What may the add-on reach in a person's Google account?
options: [the `documents` scope (every Google Doc the person can open) with `script.container.ui`: the core features need it, since Apply as a suggestion, Apply with comment, anchored comments and the other side's suggestions go through the Docs API | only `documents.currentonly` and `script.container.ui`, with suggestions, comments and accept taken out, so Apply writes plain edits, as Anthropic's Claude for Google Workspace add-on does]
chosen: the `documents` scope (every Google Doc the person can open) with `script.container.ui`: the core features need it, since Apply as a suggestion, Apply with comment, anchored comments and the other side's suggestions go through the Docs API
reason: the person's answer of 2026-11-27, "okay go with it" to the recommended option, pm:answers.md "the `documents` scope (every Google Doc the person can open) with `script.container.ui`: the core features need it"
door: one-way
decided_by: Vinay Khatri
date: 2026-11-27
answers: [q.google-docs-add-on-which-google-scopes]
changes: [google-docs-add-on.r.what-it-may-reach-in-google, google-docs-add-on.f.scopes]
rule_text:
- google-docs-add-on.r.what-it-may-reach-in-google: The system shall ask Google for the `documents` scope (every Google Doc the person can open) and `script.container.ui` (the sidebar), and for no wider scope, because Apply as a suggestion, Apply with comment, anchored comments and the other side's suggestions go through the Docs API.
may_change_if: Google's OAuth verification for a customer listing refuses the `documents` scope, or the PM takes suggestions, comments and accept out
```

## 3. Why
Vinay Khatri answered on 2026-11-27 with "okay go with it" to the recommended option. A test in a real Google Doc showed the Docs API's `documents.get` on the open Doc answers 404 with only `documents.currentonly`, `script.container.ui` and `drive.file` (finding F-2026-11-27-923492). Apply as a suggestion, Apply with comment, anchored comments and accepting the other side's suggestions all go through the Docs API, so the add-on asks for `documents`. Google's consent screen words it "See, edit, create and delete all your Google Docs documents" and classes it as sensitive: a Private install in the publisher's own domain needs no verification, and a customer listing does (q.google-docs-add-on-install-for-customers).
