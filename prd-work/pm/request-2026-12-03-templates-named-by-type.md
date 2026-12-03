---
who: Vinay Khatri
date: 2026-12-03
kind: request
part: part-3-templates
feature: feat.templates-library
source: Atlas LB-2139 "Templates: name a new template by its type, with a number if taken" (parent LB-1587); his answer "2" (change the book) to the factory's question on the ticket; and the runner's decision on 2026-12-03 that the book changes to what the ticket asks
authority: Vinay Khatri decides for the PM team (as in request-2026-11-26-templates.md). His words decide what is new here. The PM team (Apoorva Ankit) confirms in the pull request's review
---

# Request: a new template is named by its type and the word Template, with a number if taken

## His words, word for word

The ticket (Atlas LB-2139):

A lawyer makes a template with Describe, Upload or Extract. Its name comes from the description or the file, so names
differ in shape, unlike playbooks.
What changes: A new template is named by its agreement type and the word Template, for example Mutual NDA Template. If
that name is taken, a number is added, for example Mutual NDA Template (2). The same in Describe, Upload and Extract.
Done when: Describe a mutual NDA: the template is named Mutual NDA Template. Make another the same way: it is named
Mutual NDA Template (2). Upload and Extract name it the same way.

His answer to the factory's question on the ticket (keep the book, or change the book): "2" (change the book).

The decision (Vinay Khatri, 3 Dec 2026):

Strict requirement, decided by Vinay Khatri 2026-12-03: change the book where it disagrees. Not a PM question.

## What he was shown (the book on main before this request)

- conv.template-drafting.r.how-the-name-is-set named a new template by its flow: in Describe from the description
  (legal-template.describe-name-and-use-files.r.the-name-from-the-description, "MSA (Germany)", "One-way NDA (they
  disclose)"), in Upload from the file's name, cleaned (legal-template.upload-group-and-name.r.how-upload-names-a-template),
  in Extract from the type or the other party's role, with the jurisdiction added when two would share a name
  (legal-template.extract-build-and-reply.r.how-extract-names-a-template).
- conv.template-drafting.r.a-taken-name-gets-a-number added the next free number in brackets, and
  conv.template-drafting.r.what-counts-as-a-taken-name counted only Published templates (Hitansh Chandra, 2026-11-27).
- The server (uacode `scripts/legal-intake/legal_templates.py`, Change `create` and `apply-placeholders`, `uniqueName`)
  numbers a new name against every template not being deleted, of any status.

## The plain reading (the coordinator's, from his words)

- The name is the type's short name, as the type list was first written (pm:request-2026-11-12-repository.md "Mutual
  NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal"), then the word "Template": "Mutual NDA Template",
  "MSA Template", "DPA Template". Nothing else is added: no country, language, jurisdiction, side or role.
- "Make another the same way: it is named Mutual NDA Template (2)": the first one is a Draft nobody published, so a
  Draft's name counts as taken. A name is taken when any template not being deleted has it, of any status, compared
  ignoring case and extra spaces, as the server does.
- Upload making several templates names each by its own type; two of one type in one chat are "MSA Template" and "MSA
  Template (2)".
- Not said by the ticket, so kept as the book had it and put to the PM team in the pull request's review: a template
  filed under Other (no type fits it) keeps the flow's own name, since "Other Template" names nothing.
