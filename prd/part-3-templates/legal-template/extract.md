---
id: legal-template.extract
kind: action
thing: legal-template
verb: create
title: Extract a template from signed contracts
feature: feat.template-extract.scope.dialog
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.extract-contracts-dialog.continue-in-chat]
started_by: []
touches: [legal-template.l.owner, legal-template.l.conversation]
writes_fields: [legal-template.f.key, legal-template.f.title, legal-template.f.status, legal-template.f.owner, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.description, legal-template.f.conversation, legal-template.f.created-on, legal-template.f.last-updated, legal-template.f.drafts-made, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
writes_history: [kind.legal-template-activity.created, kind.legal-template-activity.clavia-saved-a-version]
edits_kinds: []
reads: [legal-repository-document, legal-template-version, chat-thread]
ours: no-code-yet
status: draft
old_ids: []
---

# Extract a template from signed contracts

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-extract.md](../../answers/legal-template-extract.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Legal user opens New Template → Extract from signed contracts, adds one or more signed contracts
(from the computer, the Repository, DocuSign or another connected source), may add a note, and
presses Continue in Chat. Clavia reads the contracts, checks each is signed by every party and on the
company's own paper, places amendments with their contracts, and always shows the grouping card
first, even for one template. For each template it researches, writes the plan message with how many
contracts have each section, and asks what is open: above all, where the signed versions differ,
which wording to keep ("What most of them agreed" is recommended), and whether to make a new
template or a new version of one the company keeps. After the blanks card it builds each template as
a Draft at v1, wording clause by clause by the chosen rule, with signatures, certificate pages and
envelope ids removed, and replies with what it kept where the contracts differed. Nothing of this is
built (`ours: no-code-yet`).

Shared rules live on `conv.template-drafting`: the steps, the grouping card, the plan message, the
question card's template words, the blanks card and its field groups, the details, the check and the
reply's ending. Under plan §A Q4(b), "What most of them agreed" here wins over the older chat rule
that a template from precedents follows the newest one; that rule's page changes in part-1.

## 2. Rules

### Who starts it, and the dialog

#### legal-template.extract.r.who-may · Only a Legal role may extract a template
**If** someone outside the Legal roles asks to extract a template from signed contracts, **then the system shall** refuse it: they see no New Template button, and the server refuses a call sent without the screen (legal-template.r.the-server-checks-every-action).

```rule
id: legal-template.extract.r.who-may
ears: unwanted
uses: [legal-template.c.may-create]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.a-non-legal-call-is-refused, legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Any Legal role (Legal Admin, Senior, Junior). Non-legal people are not offered New Template."
```

#### legal-template.extract.r.only-pdf-doc-docx-scans-included · The dialog takes PDF, DOC and DOCX, scans included
**If** a file added to the Extract from Signed Contracts dialog is not a PDF, DOC or DOCX, **then the system shall** refuse it as it is added, with the words of legal-template.upload.t.wrong-file-type, and keep the others; a PDF of scanned pages is taken, and read with text recognition (legal-template.extract.r.file-a-scan).

```rule
id: legal-template.extract.r.only-pdf-doc-docx-scans-included
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.a-spreadsheet-and-a-scan, legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Accepted: **PDF, DOC, DOCX**, scans included (text recognition)."
  - pm:request-2026-11-26-templates.md "Only PDF, DOC or DOCX files can be added"
```

#### legal-template.extract.r.renaming-a-file-changes-nothing · Renaming a file in the dialog changes nothing
**When** the person renames a file in the Extract dialog, **the system shall** keep that name only in the dialog's list: the templates are named from the contracts (legal-template.extract.r.how-extract-names-a-template).

```rule
id: legal-template.extract.r.renaming-a-file-changes-nothing
ears: event
uses: [legal-template.f.title]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.a-renamed-contract]
sources:
  - pm:request-2026-11-26-templates.md "Renaming a file here changes nothing (names come from the contracts)."
```

#### legal-template.extract.r.continue-in-chat-opens-a-chat · Continue in Chat closes the dialog and opens a chat
**When** **Continue in Chat** is pressed (it stays off until a contract is in the list), **the system shall** close the Extract dialog and start a new chat whose first message is the Context note when one was typed ("e.g. Keep the most recent wording where they differ"), or else the words of legal-template.extract.t.first-message, with the contracts as chips; Cancel or × closes the dialog and keeps nothing.

```rule
id: legal-template.extract.r.continue-in-chat-opens-a-chat
ears: event
uses: [legal-template.f.conversation]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "(off with no files)."
  - pm:request-2026-11-26-templates.md "e.g. Keep the most recent wording where they differ"
```

#### legal-template.extract.r.the-person-owns-what-extract-builds · The person who extracts owns each template built, shared with nobody
**When** Extract builds templates, **the system shall** make the person who pressed Continue in Chat the owner of each one, an owner that never changes, and put nobody on any of their share lists, since Clavia shares nothing.

```rule
id: legal-template.extract.r.the-person-owns-what-extract-builds
ears: event
uses: [legal-template.f.owner, legal-template.f.shared-with, legal-template.l.owner]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Owner: the person who started the flow."
  - pm:request-2026-11-26-templates.md "It never **publishes**, sends for approval, archives, restores, deletes, clones or shares a template"
```

### How Extract thinks

#### legal-template.extract.r.runs-all-six-steps-with-contract-counts · Extract runs all six steps, and its plan counts contracts
**When** Extract runs, **the system shall** run all six steps of conv.template-drafting.r.every-flow-runs-its-steps, understand, research, plan, decide, draft and check, and its plan also shows how many of the contracts have each section (legal-template.extract.r.the-plan-counts-contracts-per-section).

```rule
id: legal-template.extract.r.runs-all-six-steps-with-contract-counts
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "All six; the plan also shows how many contracts have each section"
  - pm:request-2026-11-26-templates.md "Confirmed, write as decided"
```

#### legal-template.extract.r.case-one-signed-contract · Case 5: one signed contract
**When** the case is one signed contract ("Use the Acme supply agreement as our template"), **the system shall** find out first whether it was on the company's paper and whether it was a good deal for the company, which negotiated concessions stay and which go back to the company's usual position, and every deal detail to remove; and it shall read the contract, the company's templates to restore its usual positions, and keep a list of every deal detail it removed.

```rule
id: legal-template.extract.r.case-one-signed-contract
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.extract.x.the-acme-supply-agreement]
sources:
  - pm:request-2026-11-26-templates.md "Was it on our paper, and was it a good deal for us · which negotiated concessions stay and which go back to our usual position · every deal detail to remove"
  - pm:request-2026-11-26-templates.md "The contract; our templates to restore our usual positions; a list of every deal detail removed"
```

#### legal-template.extract.r.case-many-signed-contracts · Case 6: many signed contracts
**When** the case is many signed contracts ("Build a reseller template from our last 20 reseller agreements"), **the system shall** find out first which contracts count (by dates, region, the company's paper only), what "best" means where they differ (what most agreed, the most recent, market standard), and what to do with outliers; and it shall read the chosen contracts and count, point by point, how many had which position.

```rule
id: legal-template.extract.r.case-many-signed-contracts
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-11-26.clavias-template-drafting-is-decided
questions: []
examples: [legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Which contracts count (dates, region, our paper only) · what"
  - pm:request-2026-11-26-templates.md "means where they differ (most agreed, most recent, market standard) · what to do with outliers"
  - pm:request-2026-11-26-templates.md "The chosen contracts; per point, how many had which position"
```

### Checks before anything is built

#### legal-template.extract.r.the-working-steps-of-extract · The working steps Extract shows while it checks
**While** Extract reads and checks the contracts, **the system shall** show these working steps: "Read your note", with "· wording settled" when the note answers the wording question; "Read N signed contracts", one row per file with its name and other party; "Checked signatures · N signed, M not signed by all parties"; "Grouped them into K templates"; and "Compared the wording · differences found" when a template has more than one contract.

```rule
id: legal-template.extract.r.the-working-steps-of-extract
ears: state
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas, legal-template.extract.x.most-recent-wording-by-note]
sources:
  - pm:request-2026-11-26-templates.md "wording settled"
  - pm:request-2026-11-26-templates.md "(one row per file: name, other party)"
  - pm:request-2026-11-26-templates.md "Checked signatures · N signed, M not signed by all parties"
  - pm:request-2026-11-26-templates.md "Compared the wording · differences found"
  - pm:request-2026-11-26-templates.md "(when a template has more than one contract)"
```

#### legal-template.extract.r.file-from-the-repository · A contract from the Repository is not checked again
**When** a contract comes from the Repository, **the system shall** take it as signed and not check its signatures again.

```rule
id: legal-template.extract.r.file-from-the-repository
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Already signed; not checked again"
```

#### legal-template.extract.r.file-signed-by-every-party · A contract from anywhere else is used when every party signed it
**When** a contract comes from anywhere but the Repository, **the system shall** check its signatures with the Repository's signature check (actor.signature-check), and use it when every party signed it.

```rule
id: legal-template.extract.r.file-signed-by-every-party
ears: event
uses: [legal-template.f.blocks]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "(the Repository's signature check)"
```

#### legal-template.extract.r.file-not-signed-by-every-party · A contract not signed by every party is left out, unless Use it anyway
**If** a contract is not signed by every party, **then the system shall** leave it out, list it under Left out on the grouping card with "not signed by all parties" and a **Use it anyway** button, and use it only when the person presses that button or says so.

```rule
id: legal-template.extract.r.file-not-signed-by-every-party
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Left out unless the person says *Use it anyway*"
  - pm:request-2026-11-26-templates.md "not signed by all parties"
```

#### legal-template.extract.r.file-on-the-other-sides-paper · A contract on the other side's paper is left out, unless Use it
**If** a contract is on the other side's paper (their name or logo in the header or footer, their form's name in the title, or the company in the counterparty's role throughout), **then the system shall** leave it out, list it under Left out on the grouping card with "on the other side's paper" and a **Use it** button, and use it only when the person presses that button or says so; when **all** of a template's contracts are the other side's, it shall build that template from their wording and the grouping card says so.

```rule
id: legal-template.extract.r.file-on-the-other-sides-paper
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas, legal-template.extract.x.all-on-their-paper]
sources:
  - pm:request-2026-11-26-templates.md "(their name or logo in the header or footer, their form name in the title, or our company in the counterparty's role throughout)"
  - pm:request-2026-11-26-templates.md "Left out unless the person says *Use it*; when **all** of a template's contracts are theirs, it is built from their wording and the card says so"
```

#### legal-template.extract.r.file-an-amendment · An amendment, side letter or renewal notice is read with its contract
**When** a file is an amendment, a side letter or a renewal notice, **the system shall** show it on the grouping card under its main contract ("Northwind MSA (with Amendment No. 1)") and read the two together; **if** its contract is not in the set, or it is not clear which one it changes, **then the system shall** list it under Left out with "I couldn't tell which contract it changes" (legal-template.extract.t.amendment-which-contract) and a **Choose contract** button, and say in the reply "<file> was not used: it changes another contract, so it isn't a template on its own." (legal-template.extract.t.amendment) when it stays out.

```rule
id: legal-template.extract.r.file-an-amendment
ears: complex
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas, legal-template.extract.x.an-amendment-alone]
sources:
  - pm:request-2026-11-26-templates.md "Shown on the grouping card under its main contract"
  - pm:request-2026-11-26-templates.md "and read with it. Its contract not in the set, or not clear which one: under Left out,"
  - pm:request-2026-11-26-templates.md "I couldn't tell which contract it changes"
  - pm:request-2026-11-26-templates.md "was not used: it changes another contract, so it isn't a template on its own."
```

#### legal-template.extract.r.file-cannot-be-read · A contract that cannot be read is left out
**If** a contract cannot be read, **then the system shall** leave it out and list it under Left out on the grouping card with "it could not be read", with no button to bring it back.

```rule
id: legal-template.extract.r.file-cannot-be-read
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.nothing-usable]
sources:
  - pm:request-2026-11-26-templates.md "**Cannot be read**"
```

#### legal-template.extract.r.a-repository-contract-deleted-after-it-was-picked · A Repository contract deleted after it was picked
**If** a contract picked from the Repository in the Extract dialog is deleted from the Repository before Clavia reads it, **then the system shall** leave it out on the grouping card with the reason "it is no longer in the Repository" and no button to bring it back, never read, count or quote its words, and go on with the rest; Clavia never reads what the person could not open (conv.template-drafting.r.never-reads-what-the-person-cannot-open), and a deleted document is one nobody can open.

```rule
id: legal-template.extract.r.a-repository-contract-deleted-after-it-was-picked
ears: unwanted
uses: [legal-template.f.blocks, conv.template-drafting.r.never-reads-what-the-person-cannot-open, conv.template-drafting.r.left-out-files-say-why]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-extract-picked-contract-deleted]
examples: [legal-template.extract.x.a-picked-contract-is-deleted]
sources:
  - pm:answers.md "it is no longer in the Repository"
  - pm:answers.md "and no button to bring it back; its words are never read, counted or quoted, and the rest go on"
  - pm:request-2026-11-26-templates.md "It never reads anything the person could not open themselves: only the files they give, Repository documents they can see, and published templates."
  - pm:request-2026-11-26-templates.md "**Left out** lists every file that will not be used, with the reason"
```

#### legal-template.extract.r.file-a-scan · A scanned contract is read with text recognition, then checked
**When** a contract is a scan, **the system shall** read it with text recognition (actor.ocr) first, and then run the checks above on it.

```rule
id: legal-template.extract.r.file-a-scan
ears: event
uses: [legal-template.f.blocks]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.a-spreadsheet-and-a-scan]
sources:
  - pm:request-2026-11-26-templates.md "Text recognition, then the checks"
```

#### legal-template.extract.r.nothing-usable-builds-nothing · Every contract left out: nothing is built
**If** every contract is left out, **then the system shall** build nothing; Clavia's message is B11.2's, the one Upload shows too (legal-template.extract.t.none-could-be-used), with each file and its reason under it.

```rule
id: legal-template.extract.r.nothing-usable-builds-nothing
ears: unwanted
uses: [legal-template.f.blocks]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-extract-nothing-usable-words]
examples: [legal-template.extract.x.nothing-usable, legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Nothing built"
  - pm:request-2026-11-26-templates.md "None of the files could be used:"
  - pm:answers.md "None of the files could be used:"
```

### The grouping card

#### legal-template.extract.r.the-grouping-card-is-always-shown · Extract always shows the grouping card first, even for one template
**When** Extract has checked the contracts, **the system shall** always show the grouping card (conv.template-drafting.x.the-grouping-card) before anything is built, even when there is one contract and one template, so the person can check the left-out list and the grouping.

```rule
id: legal-template.extract.r.the-grouping-card-is-always-shown
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.the-acme-supply-agreement, legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "The same card as §B8.3, always shown before anything is built (even for one template, so the left-out list and the grouping can be checked)."
```

#### legal-template.extract.r.same-four-make-one-template · Contracts that share type, language, jurisdiction and side make one template
**When** Extract groups the contracts, **the system shall** put contracts with the same contract type, language, jurisdiction and side into one template, since they are compared to make it; a difference in any of the four makes another template (conv.template-drafting.r.what-makes-separate-templates).

```rule
id: legal-template.extract.r.same-four-make-one-template
ears: event
uses: [legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Contracts with the same contract type, language, jurisdiction and side make one template."
  - pm:request-2026-11-26-templates.md "contracts with the same four are grouped, since they are compared to make one template."
```

### The plan and the questions

#### legal-template.extract.r.the-plan-counts-contracts-per-section · The plan says how many contracts have each section
**When** the grouping is confirmed, **the system shall**, for each template, research market samples and the law of its jurisdiction besides the contracts, write the plan message (conv.template-drafting.r.the-plan-is-a-chat-message), and say for each item how many contracts have it: "In all 3 contracts", "In 2 of 3", or "In none of them — standard for this type", the last offered as **+ Add**, a decision; then ask, each only when it applies and at most four at a time, the wording question, the new-or-version question (legal-template.take-a-new-version-from-a-file) and the shape cards (conv.template-drafting.r.shape-is-asked-only-when-clavia-cannot-tell: language, jurisdiction, clause numbering, schedules).

```rule
id: legal-template.extract.r.the-plan-counts-contracts-per-section
ears: event
uses: [legal-template.f.blocks, legal-template.f.jurisdiction]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Its items also say how many contracts have each section:"
  - pm:request-2026-11-26-templates.md "(offered as **+ Add**, a decision). Then, each only when it applies, at most four at a time (shape cards of §B3.4 group 6 included):"
```

#### legal-template.extract.r.the-wording-question · The wording question: which wording to keep where the signed versions differ
**When** a template has more than one contract, their wording differs, and the note did not settle it, **the system shall** ask "Where the signed versions differ, which wording should <template> keep?" (kind.template-card.which-wording), a question that may be skipped and that takes Something else.

```rule
id: legal-template.extract.r.the-wording-question
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas, legal-template.extract.x.most-recent-wording-by-note]
sources:
  - pm:request-2026-11-26-templates.md "when a template has more than one contract, their wording differs, and the note did not settle it. Can be skipped; Something else allowed."
  - pm:request-2026-11-26-templates.md "Where the signed versions differ, which wording should <template> keep?"
```

#### legal-template.extract.r.the-wording-options-show-wording-and-basis · The wording options, each with its wording and basis
**When** Extract asks the wording question, **the system shall** offer What most of them agreed (Recommended), The most recently signed, and Market standard, each showing its wording and its basis ("12 months of fees — 2 of 3 contracts"; "Market standard — 3 of 4 samples"); with one difference it asks one card, and with several in one template it asks one card for all of them, each row with its own choice.

```rule
id: legal-template.extract.r.the-wording-options-show-wording-and-basis
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "What most of them agreed (Recommended) · The most recently signed · Market standard. Each option shows its wording and basis"
  - pm:request-2026-11-26-templates.md "one card per difference, or one card for all differences in a template when there are several, each row with its own choice."
```

#### legal-template.extract.r.skipped-is-majority-and-a-tie-is-the-newest · Skipped means what most agreed; a tie goes to the most recently signed
**When** the wording question is skipped, **the system shall** keep what most of the contracts agreed; **when** the contracts tie, it shall keep the most recently signed of the tied ones and say so in the reply. This holds for every template built from precedents, the chat job included, over the older rule that such a template follows the newest contract (plan §A Q4(b)).

```rule
id: legal-template.extract.r.skipped-is-majority-and-a-tie-is-the-newest
ears: event
uses: [legal-template.f.blocks]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.a-tie-on-the-notice-period, legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Skipped → what most of them agreed. A tie → the most recently signed of the tied ones; the reply says so."
  - pm:request-2026-11-26-templates.md "part-1's canvas rule that a template from precedents follows the newest one:"
```

#### legal-template.extract.r.something-else-is-followed-or-asked-once · Something else is followed where Clavia can, or asked once more
**When** the person answers the wording question with Something else, **the system shall** follow their words where it can ("the Northwind one" → that contract's wording), and otherwise ask once more.

```rule
id: legal-template.extract.r.something-else-is-followed-or-asked-once
ears: event
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.the-northwind-one]
sources:
  - pm:request-2026-11-26-templates.md "the person's words are followed where Clavia can"
  - pm:request-2026-11-26-templates.md "otherwise it asks once more."
```

### The blanks card

#### legal-template.extract.r.a-blanks-row-shows-the-first-contracts-value · A blanks row shows the first contract's value, and +N for the others
**When** Extract shows the blanks card, **the system shall** show one group per template, each row with the value from the template's first contract and, when the other contracts differ, `+N` with "Also <other contracts' values>" on hover; values of group A ticked and of group B unticked (conv.template-drafting.r.what-becomes-a-field-is-decided-by-group).

```rule
id: legal-template.extract.r.a-blanks-row-shows-the-first-contracts-value
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Each row shows the value from the first contract;"
  - pm:request-2026-11-26-templates.md "As §B8.6, one group per template."
```

### Building, and the reply

#### legal-template.extract.r.the-building-step · One building step per template
**When** Extract builds, **the system shall** show one working step per template: "Built <name> from N contracts · M fields"; a lost answer while it builds is met as in Describe (legal-template.describe.r.makes-one-draft-template), so no second template is made.

```rule
id: legal-template.extract.r.the-building-step
ears: event
uses: [legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-flow-answer-lost, q.legal-template-flow-what-a-lost-connection-shows]
examples: [legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Built <name> from N contracts · M fields"
  - pm:answers.md "Try again goes on from the failed step and never makes a second template"
  - pm:answers.md "on reconnecting, the chat reads the conversation again for up to one minute and shows the card of any template that was made; only if none was made does the step show as failed with Try again"
```

#### legal-template.extract.r.how-extract-names-a-template · How Extract names a template
**When** Extract names a template, **the system shall** use the contract type ("Master Services Agreement"), or the other party's role when that is clearer ("Supplier Agreement"), and add the jurisdiction or the language when two templates would otherwise share a name ("MSA (Delaware)"); a name another Published template already has gets a number (conv.template-drafting.r.a-taken-name-gets-a-number).

```rule
id: legal-template.extract.r.how-extract-names-a-template
ears: event
uses: [legal-template.f.title]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas, legal-template.extract.x.two-msas-two-laws]
sources:
  - pm:request-2026-11-26-templates.md "Master Services Agreement"
  - pm:request-2026-11-26-templates.md "with the other party's role when that is clearer"
  - pm:request-2026-11-26-templates.md "and the jurisdiction or language when two templates would otherwise share a name"
```

#### legal-template.extract.r.wording-per-clause-and-what-is-removed · Wording clause by clause, by the chosen rule; signatures and envelope ids removed
**When** Extract writes a template's wording, **the system shall** take each clause by the rule chosen for it (what most agreed, or the most recent), and remove certificate pages, signature images and envelope ids (conv.template-drafting.r.signatures-are-removed-and-signatory-details-become-placeholders).

```rule
id: legal-template.extract.r.wording-per-clause-and-what-is-removed
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "per clause, the chosen rule (majority or most recent); certificate pages, signature images and envelope ids removed."
```

#### legal-template.extract.r.makes-one-draft-per-group · Extract stores one Draft for each template of the grouping
**When** the person applies the blanks card, **the system shall** save each template of the confirmed grouping as a new Draft at v1 (legal-template.r.a-template-clavia-makes-starts-as-a-draft-v1), its type, language and jurisdiction from the contracts and the wording kept, its placeholder style square brackets (conv.template-drafting.r.how-the-placeholder-style-is-set), its wording and fields, a one-line description, and this chat as the conversation of all of them; write one Activity line each, "created the template (built from N signed contracts)" (legal-template.history.created); and post one card per template, the first opening beside the chat (conv.template-drafting.r.one-card-per-template-and-the-first-opens-beside).

```rule
id: legal-template.extract.r.makes-one-draft-per-group
ears: event
uses: [legal-template.f.key, legal-template.f.title, legal-template.f.status, legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.description, legal-template.f.conversation, legal-template.f.created-on, legal-template.f.last-updated, legal-template.f.drafts-made, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
cases: [lands-where, numeric-range]
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "One card per template; the first opens beside the chat (§B4.3)."
  - pm:request-2026-11-26-templates.md "created the template (and how — described, uploaded <file>, built from N signed contracts)"
```

#### legal-template.extract.r.the-reply-of-extract · The reply of Extract
**When** Extract has built, **the system shall** reply as legal-template.extract.t.built shows: "Built <name> as a draft.", then "Where the signed versions differed, I kept what most of them agreed:" with one line per difference giving the value kept, its count ("2 of 3 contracts") and who differed, then the contracts left out with their reasons when there are any, and end "Open it beside this chat to check it, or ask me to change it."; with several templates it starts "Built N templates as drafts." and gives the differences template by template (legal-template.extract.t.built-several); a line says so when a tie went to the most recently signed.

```rule
id: legal-template.extract.r.the-reply-of-extract
ears: event
uses: [legal-template.f.title, legal-template.f.blocks]
cases: []
states: [legal-template.s.draft]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Where the signed versions differed, I kept what most of them agreed:"
  - pm:request-2026-11-26-templates.md "Open it beside this chat to check it, or ask me to change it."
  - pm:request-2026-11-26-templates.md "Several templates:"
```

#### legal-template.extract.r.one-contract-has-no-differed-part · One contract in a template: no "differed" part
**When** a template was built from one contract, **the system shall** leave the "Where the signed versions differed" part out of the reply for it.

```rule
id: legal-template.extract.r.one-contract-has-no-differed-part
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract.x.the-acme-supply-agreement]
sources:
  - pm:request-2026-11-26-templates.md "With one contract in a template, there is no"
  - pm:request-2026-11-26-templates.md "(Fixes the design, which said it even for one contract.)"
```

## 3. Examples

```example
id: legal-template.extract.x.a-non-legal-call-is-refused
rules: [legal-template.extract.r.who-may]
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
id: legal-template.extract.x.four-msas
rules: [legal-template.extract.r.who-may, legal-template.extract.r.only-pdf-doc-docx-scans-included, legal-template.extract.r.continue-in-chat-opens-a-chat, legal-template.extract.r.the-person-owns-what-extract-builds, legal-template.extract.r.runs-all-six-steps-with-contract-counts, legal-template.extract.r.case-many-signed-contracts, legal-template.extract.r.the-working-steps-of-extract, legal-template.extract.r.file-from-the-repository, legal-template.extract.r.file-signed-by-every-party, legal-template.extract.r.file-not-signed-by-every-party, legal-template.extract.r.file-on-the-other-sides-paper, legal-template.extract.r.file-an-amendment, legal-template.extract.r.nothing-usable-builds-nothing, legal-template.extract.r.the-grouping-card-is-always-shown, legal-template.extract.r.same-four-make-one-template, legal-template.extract.r.the-plan-counts-contracts-per-section, legal-template.extract.r.the-wording-question, legal-template.extract.r.the-wording-options-show-wording-and-basis, legal-template.extract.r.skipped-is-majority-and-a-tie-is-the-newest, legal-template.extract.r.a-blanks-row-shows-the-first-contracts-value, legal-template.extract.r.the-building-step, legal-template.extract.r.how-extract-names-a-template, legal-template.extract.r.wording-per-clause-and-what-is-removed, legal-template.extract.r.makes-one-draft-per-group, legal-template.extract.r.the-reply-of-extract]
case: happy
states: [legal-template.s.draft]
given:
  - Grace, a Legal Senior; the company keeps no MSA template
  - she adds Northwind MSA and Harbor Retail MSA from the Repository, Brightwell MSA (signed by all, from her computer) with "Northwind Amendment No. 1.pdf", Kestrel MSA (on Kestrel's paper) and Acme MSA (signed by Acme only)
when: she presses Continue in Chat with no note
then:
  - the steps read "Read 6 signed contracts" (one row each, with the other party), "Checked signatures · 3 signed, 1 not signed by all parties", "Grouped them into 1 template", "Compared the wording · differences found"; the Repository contracts are not checked again
  - the grouping card shows one template, "Master Services Agreement": Northwind (with Amendment No. 1), Harbor Retail, Brightwell; Left out: Kestrel MSA, on the other side's paper, with Use it; Acme MSA, not signed by all parties, with Use it anyway; nothing is built yet
  - after Build these, the plan says "In all 3 contracts" for Services and Fees, "In 2 of 3" for Service levels, and "In none of them — standard for this type" for Order of precedence, offered as + Add
  - one card asks "Where the signed versions differ, which wording should Master Services Agreement keep?" with a row for Liability cap ("12 months of fees — 2 of 3 contracts" Recommended; the most recently signed, 24 months; Market standard) and one for Notice period; Grace skips it, so what most agreed is kept
  - the blanks card shows one group; the Customer row reads "Northwind Ltd" with +2, "Also Harbor Retail Ltd, Brightwell plc" on hover, ticked
  - the step reads "Built Master Services Agreement from 3 contracts · 11 fields"; no signature image, certificate page or envelope id is in the wording
  - the reply reads "Built Master Services Agreement as a draft." then "Where the signed versions differed, I kept what most of them agreed:", "Liability cap: 12 months of fees (2 of 3 contracts). Harbor Retail had 24 months.", "Notice period: 30 days (2 of 3). Brightwell had 60 days.", "Left out: Kestrel MSA (on the other side's paper), Acme MSA (not signed by all parties).", "Open it beside this chat to check it, or ask me to change it."
  - read back: the Templates list after a reload shows "Master Services Agreement" at the top, Draft v1, owner Grace, shared with no one; its Activity reads "Grace created the template (built from 3 signed contracts)"
proof: none
```

```example
id: legal-template.extract.x.a-spreadsheet-and-a-scan
rules: [legal-template.extract.r.only-pdf-doc-docx-scans-included, legal-template.extract.r.file-a-scan]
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
id: legal-template.extract.x.a-renamed-contract
rules: [legal-template.extract.r.renaming-a-file-changes-nothing]
case: happy
states: [legal-template.s.draft]
given:
  - the dialog lists "scan_0042.pdf", a signed supplier MSA
when: Grace renames it "Best supplier deal" and continues
then:
  - the template is named from the contract, "Supplier Agreement", not "Best supplier deal"
  - read back: the Templates list after a reload shows "Supplier Agreement"
proof: none
```

```example
id: legal-template.extract.x.the-acme-supply-agreement
rules: [legal-template.extract.r.case-one-signed-contract, legal-template.extract.r.the-grouping-card-is-always-shown, legal-template.extract.r.one-contract-has-no-differed-part]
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

```example
id: legal-template.extract.x.all-on-their-paper
rules: [legal-template.extract.r.file-on-the-other-sides-paper]
case: bad-input
states: [legal-template.s.draft]
given:
  - Grace adds three signed reseller agreements, all on the resellers' own paper
when: Clavia groups them
then:
  - the grouping card says the template will be built from their wording, since all its contracts are theirs
  - read back: after Build these and Apply, the template after a reload follows the resellers' wording
proof: none
```

```example
id: legal-template.extract.x.an-amendment-alone
rules: [legal-template.extract.r.file-an-amendment]
case: bad-input
states: []
given:
  - Grace adds Orion MSA and "Amendment No. 2.pdf", which names no contract Clavia can match
when: Clavia groups them
then:
  - the amendment is under Left out, "I couldn't tell which contract it changes", with Choose contract
  - Grace leaves it out; the reply says "Amendment No. 2 was not used: it changes another contract, so it isn't a template on its own."
  - read back: the template built from Orion MSA after a reload has none of the amendment's wording
proof: none
```

```example
id: legal-template.extract.x.nothing-usable
rules: [legal-template.extract.r.nothing-usable-builds-nothing, legal-template.extract.r.file-cannot-be-read]
case: empty-input
states: []
given:
  - Grace adds "Old MSA.doc" (damaged) and "Draft NDA.docx", signed by nobody
when: Clavia checks them and Grace does not press Use it anyway
then:
  - nothing is built; Clavia says "None of the files could be used:" and lists both files with their reasons
proof: none
```

```example
id: legal-template.extract.x.most-recent-wording-by-note
rules: [legal-template.extract.r.the-working-steps-of-extract, legal-template.extract.r.the-wording-question]
case: happy
states: [legal-template.s.draft]
given:
  - Grace types the note "Keep the most recent wording where they differ"
when: she continues with three signed DPAs whose wording differs
then:
  - the step reads "Read your note · wording settled", and no wording question is asked
  - read back: the template after a reload has each differing clause as the most recently signed DPA has it
proof: none
```

```example
id: legal-template.extract.x.a-tie-on-the-notice-period
rules: [legal-template.extract.r.skipped-is-majority-and-a-tie-is-the-newest]
case: empty-input
states: [legal-template.s.draft]
given:
  - of four signed MSAs, two say 30 days' notice and two say 60 days; the newest of them, Brightwell, says 60
when: Grace skips the wording question
then:
  - the notice period is 60 days, and the reply says it was a tie and the most recently signed was kept
  - read back: the template's wording after a reload reads 60 days
proof: none
```

```example
id: legal-template.extract.x.the-northwind-one
rules: [legal-template.extract.r.something-else-is-followed-or-asked-once]
case: bad-input
states: [legal-template.s.draft]
given:
  - the wording card shows the Liability cap row
when: Grace types "the Northwind one", and on the Indemnity row "whatever is fairest"
then:
  - Liability cap takes Northwind's wording; for Indemnity, Clavia asks once more, with the three options
  - read back: the template after a reload has Northwind's liability cap
proof: none
```

```example
id: legal-template.extract.x.two-msas-two-laws
rules: [legal-template.extract.r.how-extract-names-a-template]
case: same-time
states: [legal-template.s.draft]
given:
  - Grace's signed MSAs are under Delaware law and under English law
when: Extract builds the two templates
then:
  - they are named "MSA (Delaware)" and "MSA (England and Wales)"; a name already taken would get "(2)"
  - read back: the Templates list after a reload shows both names
proof: none
```

```example
id: legal-template.extract.x.a-picked-contract-is-deleted
rules: [legal-template.extract.r.a-repository-contract-deleted-after-it-was-picked]
case: deleted-link
states: []
given:
  - Ben picks three signed reseller agreements from the Repository in the Extract dialog; before he presses Continue in Chat, a Legal Admin deletes the Harbor agreement from the Repository
when: Ben presses Continue in Chat and Clavia checks the contracts
then:
  - the grouping card lists Harbor under Left out with the reason "it is no longer in the Repository" and no button to bring it back, and the working steps read "Read 2 signed contracts"
  - Harbor's wording is never read, counted or quoted, in the plan, the cards or the reply
  - read back: the template built, opened after a reload, holds no wording taken from Harbor
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.extract~legal-template.l.owner | legal-template.l.owner | keep | the person who extracts becomes the owner of each template built; the platform user is not changed | legal-template.extract.r.the-person-owns-what-extract-builds | decided | see legal-template.extract.r.the-person-owns-what-extract-builds |
| legal-template.extract~legal-template.l.conversation | legal-template.l.conversation | keep | the Extract chat is kept in History and is the conversation of every template it built | legal-template.extract.r.makes-one-draft-per-group | decided | see legal-template.r.the-chat-a-template-was-made-in-is-its-conversation |

## 5. People part way through
None: no reach row names a part-way state of a template, and a new template has no Word session yet.
Contracts taken as a new version of a kept template are handled on legal-template.take-a-new-version-from-a-file.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.extract.k.same-time | same-time | legal-template.extract.x.two-msas-two-laws |
| legal-template.extract.k.copy | copy | n/a: Extract makes templates from contracts; copying a template is legal-template.clone |
| legal-template.extract.k.outside | outside | legal-template.extract.r.file-signed-by-every-party |
| legal-template.extract.k.who-may | who-may | legal-template.extract.r.who-may |
| legal-template.extract.k.server-check | server-check | legal-template.extract.r.who-may |
| legal-template.extract.k.time | time | legal-template.extract.r.skipped-is-majority-and-a-tie-is-the-newest |
| legal-template.extract.k.part-done | part-done | legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template |
| legal-template.extract.k.call-fails | call-fails | legal-template.extract.r.the-building-step |
| legal-template.extract.k.input-while-busy | input-while-busy | chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box |
| legal-template.extract.k.empty-input | empty-input | legal-template.extract.r.continue-in-chat-opens-a-chat |
| legal-template.extract.k.deleted-link | deleted-link | legal-template.extract.r.a-repository-contract-deleted-after-it-was-picked |
| legal-template.extract.k.read-cap | read-cap | n/a: Extract reads exactly the contracts the person added, each in full; it reads no list in pages |
| legal-template.extract.k.outside-value | outside-value | q.legal-template-which-research-service |
| legal-template.extract.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |
| legal-template.extract.k.numeric-range | numeric-range | legal-template.extract.r.makes-one-draft-per-group |
| legal-template.extract.k.lands-where | lands-where | legal-template.extract.r.makes-one-draft-per-group |
| legal-template.extract.k.lost-answer | lost-answer | legal-template.extract.r.the-building-step |
| legal-template.extract.k.file-sources | file-sources | legal-template.describe.r.each-file-source-is-one-company-connection |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.extract.t.first-message | screen.extract-contracts-dialog.continue-in-chat | Build a template from this signed contract. / Build templates from these N signed contracts. | the first message of the chat when no note was typed; the request gives no words for it, so these are the prototype's (proto:src/template-new.js "Build a template from this signed contract.") | legal-template.extract.r.continue-in-chat-opens-a-chat | yes |
| legal-template.extract.t.amendment-which-contract | screen.template-grouping-card.choose-contract | I couldn't tell which contract it changes | the amendment's contract is not in the set or not clear; Choose contract lets the person place it under one | legal-template.extract.r.file-an-amendment | yes |
| legal-template.extract.t.amendment | screen.bot-turn | <file> was not used: it changes another contract, so it isn't a template on its own. | the amendment stays out and is not built into any template | legal-template.extract.r.file-an-amendment | yes |
| legal-template.extract.t.none-could-be-used | screen.bot-turn | None of the files could be used: | every contract was left out, each listed with its reason, and nothing is built; the same words as Upload's (B11.2), not B9.2's table words | legal-template.extract.r.nothing-usable-builds-nothing | yes |
| legal-template.extract.t.built | screen.bot-turn | Built <name> as a draft. Where the signed versions differed, I kept what most of them agreed: - Liability cap: 12 months of fees (2 of 3 contracts). Harbor Retail had 24 months. - Notice period: 30 days (3 of 4). Brightwell had 60 days. Left out: Kestrel MSA (on the other side's paper), Acme MSA (not signed by all parties). Open it beside this chat to check it, or ask me to change it. | one Draft at v1 per template is stored and the first opens beside the chat; each line names the value kept, how many contracts had it, and who differed; the left-out line shows only when a contract was left out | legal-template.extract.r.the-reply-of-extract | yes |
| legal-template.extract.t.taken-name | screen.template-grouping-card | <name> (2) | a template built from signed contracts whose name, type, role, jurisdiction or language added, is still a Published template's name is made with the next free number | conv.template-drafting.r.a-taken-name-gets-a-number | yes |
| legal-template.extract.t.built-several | screen.bot-turn | Built N templates as drafts. | several templates were stored, each a Draft at v1 with its own card; the differences follow, template by template | legal-template.extract.r.the-reply-of-extract | yes |

## 8. Open questions

```question
id: q.legal-template-extract-picked-contract-deleted
blocks: [legal-template.extract.r.a-repository-contract-deleted-after-it-was-picked]
ask: A contract picked from the Repository in the Extract dialog is deleted from the Repository before Clavia reads it. The request says Clavia never reads what the person could not open, and that every file left out is listed with its reason, but names no reason for this one. What does Extract do?
options: [it is left out on the grouping card with a reason ("it is no longer in the Repository") and no button to bring it back; its words are never read, counted or quoted, and the rest go on (recommended) | Extract stops before the grouping card and says the contract was deleted, so the person picks again | it is dropped with no row on the card, and the reply names it]
recommended: it is left out on the grouping card with a reason ("it is no longer in the Repository") and no button to bring it back; its words are never read, counted or quoted, and the rest go on
default_if_no_answer: it is left out on the grouping card with a reason ("it is no longer in the Repository") and no button to bring it back; its words are never read, counted or quoted, and the rest go on
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, the reason reading it is no longer in the Repository — pm:answers.md "and no button to bring it back; its words are never read, counted or quoted, and the rest go on". Decided by Hitansh Chandra, 2026-11-27
```

```question
id: q.legal-template-extract-nothing-usable-words
blocks: [legal-template.extract.t.none-could-be-used]
ask: When every file is left out, Extract's table (B9.2) says "None of these could be used:" and the exact messages (B11.2) say "None of the files could be used:", for Upload and Extract alike. Which words does Extract show?
options: [None of the files could be used: (recommended); None of these could be used:]
default_if_no_answer: None of the files could be used:
door: two-way
level: edge
who: [product]
status: answered
answer: None of the files could be used: — pm:answers.md "None of the files could be used:". Decided by Hitansh Chandra, 2026-11-27
```
