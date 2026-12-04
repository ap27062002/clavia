---
id: legal-template.start-extracting
kind: action
thing: legal-template
verb: domain
title: Start extracting a template from signed contracts
feature: feat.template-extract.scope.dialog
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.extract-contracts-dialog.continue-in-chat]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-repository-document, legal-template-version, chat-thread]
ours: no-code-yet
status: draft
old_ids: [legal-template.extract.r.who-may -> legal-template.start-extracting.r.who-may, legal-template.extract.r.only-pdf-doc-docx-scans-included -> legal-template.start-extracting.r.only-pdf-doc-docx-scans-included, legal-template.extract.r.renaming-a-file-changes-nothing -> legal-template.start-extracting.r.renaming-a-file-changes-nothing, legal-template.extract.r.continue-in-chat-opens-a-chat -> legal-template.start-extracting.r.continue-in-chat-opens-a-chat, legal-template.extract.r.runs-all-six-steps-with-contract-counts -> legal-template.start-extracting.r.runs-all-six-steps-with-contract-counts, legal-template.extract.r.case-one-signed-contract -> legal-template.start-extracting.r.case-one-signed-contract, legal-template.extract.r.case-many-signed-contracts -> legal-template.start-extracting.r.case-many-signed-contracts, legal-template.extract.x.a-non-legal-call-is-refused -> legal-template.start-extracting.x.a-non-legal-call-is-refused, legal-template.extract.x.a-spreadsheet-and-a-scan -> legal-template.start-extracting.x.a-spreadsheet-and-a-scan, legal-template.extract.x.a-renamed-contract -> legal-template.start-extracting.x.a-renamed-contract, legal-template.extract.x.the-acme-supply-agreement -> legal-template.start-extracting.x.the-acme-supply-agreement, legal-template.extract.k.copy -> legal-template.start-extracting.k.copy, legal-template.extract.k.who-may -> legal-template.start-extracting.k.who-may, legal-template.extract.k.server-check -> legal-template.start-extracting.k.server-check, legal-template.extract.k.part-done -> legal-template.start-extracting.k.part-done, legal-template.extract.k.input-while-busy -> legal-template.start-extracting.k.input-while-busy, legal-template.extract.k.empty-input -> legal-template.start-extracting.k.empty-input, legal-template.extract.k.read-cap -> legal-template.start-extracting.k.read-cap, legal-template.extract.k.outside-value -> legal-template.start-extracting.k.outside-value, legal-template.extract.k.outside-must-not-hold -> legal-template.start-extracting.k.outside-must-not-hold, legal-template.extract.k.file-sources -> legal-template.start-extracting.k.file-sources, legal-template.extract.t.first-message -> legal-template.start-extracting.t.first-message, legal-template.extract.t.taken-name -> legal-template.start-extracting.t.taken-name]
---

# Start extracting a template from signed contracts

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-start-extracting.md](../../answers/legal-template-start-extracting.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Extract's own start, since chg.2026-11-29.split-extract: Continue in Chat on the Extract dialog, and this page holds who may, the files the dialog takes, and how Extract thinks about one or many signed contracts. In that same chat the run goes on, each part started by the one before it, through legal-template.extract-check-the-contracts, legal-template.extract-group-and-ask and legal-template.extract-build-and-reply, where the rest of Extract sits: the contract checks, the grouping and wording cards, and building.

Extract's page said, before it was split:

A Legal user opens New Template → Extract from signed contracts, adds one or more signed contracts
(from the computer, the Repository, DocuSign or another connected source), may add a note, and
presses Continue in Chat. Clavia reads the contracts, checks each is signed by every party and on the
company's own paper, places amendments with their contracts, and always shows the grouping card
first, even for one template. For each template it researches, makes its plan (not posted) with how many
contracts have each section, and asks what is open: above all, where the signed versions differ,
which wording to keep ("What most of them agreed" is recommended), and whether to make a new
template or a new version of one the company keeps. After the blanks card it builds each template as
a Draft at v1, wording clause by clause by the chosen rule, with signatures, certificate pages and
envelope ids removed, and replies with what it kept where the contracts differed. Nothing of this is
built (`ours: no-code-yet`).

Shared rules live on `conv.template-drafting`: the steps, the grouping card, the plan (made but not posted), the
question card's template words, the blanks card and its field groups, the details, the check and the
reply's ending. Under plan §A Q4(b), "What most of them agreed" here wins over the older chat rule
that a template from precedents follows the newest one; that rule's page changes in part-1.

## 2. Rules

### Who starts it, and the dialog

#### legal-template.start-extracting.r.who-may · Only a Legal role may extract a template
**If** someone outside the Legal roles asks to extract a template from signed contracts, **then the system shall** refuse it: they see no New Template button, and the server refuses a call sent without the screen (legal-template.r.the-server-checks-every-action).

```rule
id: legal-template.start-extracting.r.who-may
ears: unwanted
uses: [legal-template.c.may-create]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-extracting.x.a-non-legal-call-is-refused, legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Any Legal role (Legal Admin, Senior, Junior). Non-legal people are not offered New Template."
```

#### legal-template.start-extracting.r.only-pdf-doc-docx-scans-included · The dialog takes PDF, DOC and DOCX, scans included
**If** a file added to the Extract from Signed Contracts dialog is not a PDF, DOC or DOCX, **then the system shall** refuse it as it is added, with the words of legal-template.start-uploading.t.wrong-file-type, and keep the others; a PDF of scanned pages is taken, and read with text recognition (legal-template.extract-check-the-contracts.r.file-a-scan).

```rule
id: legal-template.start-extracting.r.only-pdf-doc-docx-scans-included
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-extracting.x.a-spreadsheet-and-a-scan, legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Accepted: **PDF, DOC, DOCX**, scans included (text recognition)."
  - pm:request-2026-11-26-templates.md "Only PDF, DOC or DOCX files can be added"
```

#### legal-template.start-extracting.r.renaming-a-file-changes-nothing · Renaming a file in the dialog changes nothing
**When** the person renames a file in the Extract dialog, **the system shall** keep that name only in the dialog's list: the templates are named from the contracts (legal-template.extract-build-and-reply.r.how-extract-names-a-template).

```rule
id: legal-template.start-extracting.r.renaming-a-file-changes-nothing
ears: event
uses: [legal-template.f.title]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-extracting.x.a-renamed-contract]
sources:
  - pm:request-2026-11-26-templates.md "Renaming a file here changes nothing (names come from the contracts)."
```

#### legal-template.start-extracting.r.continue-in-chat-opens-a-chat · Continue in Chat closes the dialog and opens a chat
**When** **Continue in Chat** is pressed (it stays off until a contract is in the list), **the system shall** close the Extract dialog and start a new chat whose first message is the Context note when one was typed ("e.g. Keep the most recent wording where they differ"), or else the words of legal-template.start-extracting.t.first-message, with the contracts as chips; Cancel or × closes the dialog and keeps nothing.

```rule
id: legal-template.start-extracting.r.continue-in-chat-opens-a-chat
ears: event
uses: [legal-template.f.conversation]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "(off with no files)."
  - pm:request-2026-11-26-templates.md "e.g. Keep the most recent wording where they differ"
```

### How Extract thinks

#### legal-template.start-extracting.r.runs-all-six-steps-with-contract-counts · Extract runs all six steps, and its plan counts contracts
**When** Extract runs, **the system shall** run all six steps of conv.template-drafting.r.every-flow-runs-its-steps, understand, research, plan, decide, draft and check, and its plan also counts how many of the contracts have each section, shown in the reply after drafting (legal-template.extract-group-and-ask.r.the-plan-counts-contracts-per-section).

```rule
id: legal-template.start-extracting.r.runs-all-six-steps-with-contract-counts
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-12-03.the-plan-is-made-but-not-shown
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-12-03-templates-chat-flow-no-plan.md "The reply after drafting is the one place the plan's lists appear"
  - pm:request-2026-11-26-templates.md "how many contracts have each section"
  - pm:request-2026-11-26-templates.md "Confirmed, write as decided"
```

#### legal-template.start-extracting.r.case-one-signed-contract · Case 5: one signed contract
**When** the case is one signed contract ("Use the Acme supply agreement as our template"), **the system shall** find out first whether it was on the company's paper and whether it was a good deal for the company, which negotiated concessions stay and which go back to the company's usual position, and every deal detail to remove; and it shall read the contract, the company's templates to restore its usual positions, and keep a list of every deal detail it removed.

```rule
id: legal-template.start-extracting.r.case-one-signed-contract
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.start-extracting.x.the-acme-supply-agreement]
sources:
  - pm:request-2026-11-26-templates.md "Was it on our paper, and was it a good deal for us · which negotiated concessions stay and which go back to our usual position · every deal detail to remove"
  - pm:request-2026-11-26-templates.md "The contract; our templates to restore our usual positions; a list of every deal detail removed"
```

#### legal-template.start-extracting.r.case-many-signed-contracts · Case 6: many signed contracts
**When** the case is many signed contracts ("Build a reseller template from our last 20 reseller agreements"), **the system shall** find out first which contracts count (by dates, region, the company's paper only), what "best" means where they differ (what most agreed, the most recent, market standard), and what to do with outliers; and it shall read the chosen contracts and count, point by point, how many had which position.

```rule
id: legal-template.start-extracting.r.case-many-signed-contracts
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Which contracts count (dates, region, our paper only) · what"
  - pm:request-2026-11-26-templates.md "means where they differ (most agreed, most recent, market standard) · what to do with outliers"
  - pm:request-2026-11-26-templates.md "The chosen contracts; per point, how many had which position"
```

## 3. Examples

```example
id: legal-template.start-extracting.x.a-non-legal-call-is-refused
rules: [legal-template.start-extracting.r.who-may]
case: who-may
states: []
given:
  - Nora, Non-legal, has the Templates list open, with no New Template button
when: her browser sends an Extract call by hand with two signed contracts
then:
  - the call is refused; no chat and no template are made
proof: none
```

```example
id: legal-template.start-extracting.x.a-spreadsheet-and-a-scan
rules: [legal-template.start-extracting.r.only-pdf-doc-docx-scans-included, legal-template.extract-check-the-contracts.r.file-a-scan]
case: bad-input
states: []
given:
  - the dialog lists "Orion MSA – signed.pdf", a scan
when: Grace adds "Deal list.xlsx"
then:
  - "Only PDF, DOC or DOCX files can be added" shows and the spreadsheet is not added
  - after Continue in Chat, the scan is read with text recognition and then checked for signatures
  - read back: the chat reopened from History shows one contract chip, "Orion MSA – signed.pdf"
proof: none
```

```example
id: legal-template.start-extracting.x.a-renamed-contract
rules: [legal-template.start-extracting.r.renaming-a-file-changes-nothing]
case: happy
states: [legal-template.s.draft]
given:
  - the dialog lists "scan_0042.pdf", a signed supplier MSA
when: Grace renames it "Best supplier deal" and continues
then:
  - the template is named by its type, "MSA Template" (conv.template-drafting.r.how-the-name-is-set), not "Best supplier deal"
  - read back: the Templates list after a reload shows "MSA Template"
proof: none
```

```example
id: legal-template.start-extracting.x.the-acme-supply-agreement
rules: [legal-template.start-extracting.r.case-one-signed-contract, legal-template.extract-group-and-ask.r.the-grouping-card-is-always-shown, legal-template.extract-build-and-reply.r.one-contract-has-no-differed-part]
case: happy
states: [legal-template.s.draft]
given:
  - Grace adds only the signed Acme supply agreement, on the company's paper; the company keeps a published "Supply Agreement" v2 whose liability cap is 12 months of fees, where Acme won 36 months
when: she sends "Use the Acme supply agreement as our template"
then:
  - the grouping card still shows, with one template and nothing left out
  - Clavia asks whether the 36-month cap stays or goes back to 12 months, as Supply Agreement v2 has it, and lists every deal detail it removed (Acme's name, address, prices, dates)
  - the reply reads "Built Supply Agreement (2) as a draft." with no "Where the signed versions differed" part
  - read back: the new template's wording after a reload holds no "Acme"
proof: none
```

## 4. Ripple
None: it writes no record itself. What the run writes, and its ripple rows, are on legal-template.extract-build-and-reply.

## 5. People part way through
None: it writes nothing a person part way through could meet. What the run writes, and what happens to people part way through it, is on legal-template.extract-build-and-reply.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.start-extracting.k.copy | copy | n/a: Extract makes templates from contracts; copying a template is legal-template.clone |
| legal-template.start-extracting.k.who-may | who-may | legal-template.start-extracting.r.who-may |
| legal-template.start-extracting.k.server-check | server-check | legal-template.start-extracting.r.who-may |
| legal-template.start-extracting.k.part-done | part-done | legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template |
| legal-template.start-extracting.k.input-while-busy | input-while-busy | chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box |
| legal-template.start-extracting.k.empty-input | empty-input | legal-template.start-extracting.r.continue-in-chat-opens-a-chat |
| legal-template.start-extracting.k.read-cap | read-cap | n/a: Extract reads exactly the contracts the person added, each in full; it reads no list in pages |
| legal-template.start-extracting.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.start-extracting.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |
| legal-template.start-extracting.k.file-sources | file-sources | legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection |
| legal-template.start-extracting.k.same-time | same-time | legal-template.extract-build-and-reply.x.two-msas-two-laws |
| legal-template.start-extracting.k.outside | outside | legal-template.extract-check-the-contracts.r.file-signed-by-every-party |
| legal-template.start-extracting.k.time | time | legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest |
| legal-template.start-extracting.k.deleted-link | deleted-link | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.start-extracting.t.first-message | screen.extract-contracts-dialog.continue-in-chat | Build a template from this signed contract. / Build templates from these N signed contracts. | the first message of the chat when no note was typed; the request gives no words for it, so these are the prototype's (proto:src/template-new.js "Build a template from this signed contract.") | legal-template.start-extracting.r.continue-in-chat-opens-a-chat | yes |
| legal-template.start-extracting.t.taken-name | screen.template-grouping-card | <name> (2) | a template built from signed contracts whose name is already another template's name, of any status (conv.template-drafting.r.what-counts-as-a-taken-name), is made with the next free number | conv.template-drafting.r.a-taken-name-gets-a-number | yes |

## 8. Open questions

```question
id: q.legal-template-extract-nothing-usable-words
blocks: [legal-template.extract-check-the-contracts.t.none-could-be-used]
ask: When every file is left out, Extract's table (B9.2) says "None of these could be used:" and the exact messages (B11.2) say "None of the files could be used:", for Upload and Extract alike. Which words does Extract show?
options: [None of the files could be used: (recommended); None of these could be used:]
default_if_no_answer: None of the files could be used:
door: two-way
level: edge
who: [product]
status: answered
answer: None of the files could be used: — pm:answers.md "None of the files could be used:". Decided by Hitansh Chandra, 2026-11-27
```
