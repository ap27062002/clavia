---
id: book.answer-legal-template-rework-change-what-it-says
kind: generated
title: What happens when someone does this: Rework what a kept template says: its clauses, its law, its side or its form
status: generated
---

# What happens when: Rework what a kept template says: its clauses, its law, its side or its form

Action `legal-template.rework-change-what-it-says`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/rework-change-what-it-says.md](../part-3-templates/legal-template/rework-change-what-it-says.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** the action Start a change of scope in a template's conversation.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Since chg.2026-11-29.split-rework-with-chat, the cases that change what a kept template says (a precedent plus changes, clauses or positions, a health check, a change in the law, our side flipped, a short or long form) are an action of their own, run by legal-template.start-reworking-with-chat.

(from [part-3-templates/legal-template/rework-change-what-it-says.md](../part-3-templates/legal-template/rework-change-what-it-says.md))

## 2. Rules it follows

#### legal-template.rework-change-what-it-says.r.case-precedent-plus-changes · Case 7: a template or precedent plus changes, asked in a template's conversation
**When** an ask in a template's conversation takes the template beside the chat, or a precedent attached to the message, and asks for a changed version of it ("Take our UK services agreement and make a consultancy version with milestone payments and no service levels"), **the system shall** settle before drafting which parts stay and which change, what each change is exactly, whether the result is a new template or replaces this one, and whatever in the ask conflicts with the precedent; and it shall read only the precedent and the ask. A new template picked here is legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation; the same case in Describe, with a file, is legal-template.describe-run-the-steps.r.case-precedent-plus-changes.
- Status: decided.
- Example legal-template.rework-change-what-it-says.x.a-consultancy-version-in-the-services-agreements-conversation: Given Roger owns the published "UK Services Agreement" v3, with a Service levels section and monthly fees; he is in its conversation. When Roger types "make a consultancy version with milestone payments and no service levels". Then before drafting, Clavia asks whether this is a new template or replaces this one, and names what it reads as staying (every section but Fees and Service levels) and changing (fees paid at milestones; Service levels taken out); Roger answers that it replaces this one; Clavia names one point of the ask that conflicts with the precedent (the termination clause refers to the service levels) and asks how it should read; the working steps name only the UK Services Agreement and Roger's ask as read; read back: the UK Services Agreement's draft after a reload has milestone payments and no Service levels section, and its Details show "v4 · v3 published".

#### legal-template.rework-change-what-it-says.r.case-change-clauses · Case 9: change clauses or positions
**When** the case is a change to clauses or positions ("Raise the liability cap to 2× annual fees and add an AI-use clause"), **the system shall** find out first the exact change, whether it holds for every deal or only some (then it is a variant), and its knock-on changes (defined terms, cross-references, schedules); and it shall read the template and the company's related templates that share the clause.
- Status: decided.
- Example legal-template.rework-change-what-it-says.x.raise-the-cap-and-add-ai-use: Given "Customer MSA" caps liability at 12 months of fees; "Customer MSA (US)" shares that clause. When Grace types "Raise the liability cap to 2× annual fees and add an AI-use clause". Then Clavia asks whether this is for every deal or only some, and names the knock-on change to the defined term "Annual Fees" and to Schedule 2; it reads Customer MSA (US) and says it holds the same clause; read back: the template after a reload caps liability at twice the annual fees and has an AI-use clause.

#### legal-template.rework-change-what-it-says.r.case-health-check · Case 10: a health check of an old template
**When** the case is a health check of an old template ("Our consulting agreement is from 2019. What needs updating?"), **the system shall** find out first what to check (the law, market practice, the company's positions, style), for which jurisdiction, and whether to change the template or only report; and it shall read the template, market samples and the law, and never say "the law changed" without a source.
- Status: decided.
- Example legal-template.rework-change-what-it-says.x.a-2019-consulting-agreement: Given "Consulting Agreement" was written in 2019, under English law. When Grace types "Our consulting agreement is from 2019. What needs updating?". Then Clavia asks what to check and whether to change it or only report; Grace picks only report; the reply lists each point with a source read in this run, and says nothing changed in the law without one; read back: the template's Last updated after a reload has not moved.

#### legal-template.rework-change-what-it-says.r.case-change-in-the-law · Case 11: a change in the law
**When** the case is a change in the law ("Update our DPA for the new EU transfer clauses"), **the system shall** find out first which law, and from when, the source the person relies on, and which of the company's other templates are affected; and it shall read the official text or the person's note, and the affected templates.
- Status: decided.
- Example legal-template.rework-change-what-it-says.x.new-eu-transfer-clauses: Given "DPA (EU)" cites the 2010 transfer clauses; "Customer MSA" refers to it. When Grace types "Update our DPA for the new EU transfer clauses". Then Clavia asks which law and from when, reads the official text, and names Customer MSA as affected; read back: DPA (EU) after a reload cites the 2021 clauses, under its draft.

#### legal-template.rework-change-what-it-says.r.case-side-flipped · Case 12: our side flipped
**When** the case is a template for the other side ("We have a supplier-side SaaS agreement; build a customer-side one for when we buy"), **the system shall** find out first every clause that must flip (warranties, liability, indemnities, IP, termination, audit, service levels, payment), how far to push, and the company's buying policies; it shall read the source template and market customer-side samples; and it shall never flip the template by a find-and-replace of the party names.
- Status: decided.
- Example legal-template.rework-change-what-it-says.x.a-customer-side-saas-agreement: Given "SaaS Agreement" is written for the company as supplier. When Grace types "We have a supplier-side SaaS agreement; build a customer-side one for when we buy". Then Clavia lists every clause to flip (warranties, liability, indemnities, IP, termination, audit, service levels, payment) and asks how far to push; each clause is rewritten for the buyer, never by swapping the party names; read back: the resulting draft after a reload gives the service levels to the supplier to meet.

#### legal-template.rework-change-what-it-says.r.case-short-or-long-form · Case 13: a short form from a long form, or the reverse
**When** the case is a short form from a long one, or a long form from a short one ("A 3-page MSA for deals under $25k"), **the system shall** find out first when the short form is used, which clauses must stay (liability, IP, data, law), and what can go; and it shall read the long (or short) template.
- Status: decided.
- Example legal-template.rework-change-what-it-says.x.a-3-page-msa: Given "Customer MSA" runs to 22 pages. When Grace types "A 3-page MSA for deals under $25k". Then Clavia asks when the short form is used, keeps liability, IP, data and law, and asks what else may go; read back: the short form after a reload still holds the liability, IP, data and governing law clauses.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: [legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation](../part-3-templates/legal-template/start-reworking-with-chat.md) · "A new template" picked in a template's conversation is described in a new chat (decided).
- **deleted-link**: [legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change](../part-3-templates/legal-template/start-editing-with-chat.md) · A deleted template's conversation takes no change (decided; answered: q.legal-template-edit-with-chat-after-delete, q.legal-template-who-reads-a-deleted-templates-conversation).
- **empty-input**: n/a, a rework starts only from an ask that legal-template.start-editing-with-chat read as a change of scope.
- **outside**: [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- **outside-must-not-hold**: [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- **outside-value**: [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- **same-time**: [conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph](../conventions/template-drafting.md) · A person's words win in a paragraph Clavia is changing (decided).
- **server-check**: [legal-template.start-editing-with-chat.r.who-may-send](../part-3-templates/legal-template/start-editing-with-chat.md) · Only the owner, Legal Admins and Editors may send (decided).
- **time**: [legal-template.rework-change-what-it-says.r.case-change-in-the-law](../part-3-templates/legal-template/rework-change-what-it-says.md) · Case 11: a change in the law (decided).
- **who-may**: [legal-template.start-editing-with-chat.r.who-may-send](../part-3-templates/legal-template/start-editing-with-chat.md) · Only the owner, Legal Admins and Editors may send (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [legal-template.start-reworking-with-chat.r.a-new-template-from-the-conversation](../part-3-templates/legal-template/start-reworking-with-chat.md) · "A new template" picked in a template's conversation is described in a new chat (decided).
- [legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change](../part-3-templates/legal-template/start-editing-with-chat.md) · A deleted template's conversation takes no change (decided; answered: q.legal-template-edit-with-chat-after-delete, q.legal-template-who-reads-a-deleted-templates-conversation).
- [conv.template-drafting.r.which-research-service-is-used](../conventions/template-drafting.md) · One named service for web and legal search, sent only the allowed search words (decided).
- [conv.template-drafting.r.search-words-hold-no-client-data](../conventions/template-drafting.md) · Search words hold no client data (decided).
- [conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph](../conventions/template-drafting.md) · A person's words win in a paragraph Clavia is changing (decided).
- [legal-template.start-editing-with-chat.r.who-may-send](../part-3-templates/legal-template/start-editing-with-chat.md) · Only the owner, Legal Admins and Editors may send (decided).

## 10. Open questions on the way

- [q.legal-template-who-reads-a-deleted-templates-conversation](../part-3-templates/legal-template/start-editing-with-chat.md) (one-way door, answered): A delete erases the template with its share list and keeps its conversation in History. While the template lived, its conversation was read by its owner, every Legal Admin and its share list (chat-thread.r.a-templates-conversation-is-read-by-its-templates-people); every other conversation is read only by the person who started it. After the delete, who still reads that conversation, and who may send in it? It may hold the template's wording and what people typed about deals. If no answer: wait.
- [q.legal-template-edit-with-chat-after-delete](../part-3-templates/legal-template/start-editing-with-chat.md) (two-way door, answered): A template is deleted while its conversation stays in History. What does that conversation show, and what happens to a message typed there? If no answer: the conversation reads as before; the box says "This template was deleted." and has no send.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
