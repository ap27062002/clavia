---
id: legal-template.extract-check-the-contracts
kind: action
thing: legal-template
verb: domain
title: Check each signed contract before a template is built from it
feature: feat.template-extract.scope.dialog
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-template.start-extracting]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.extract.r.the-working-steps-of-extract -> legal-template.extract-check-the-contracts.r.the-working-steps-of-extract, legal-template.extract.r.file-from-the-repository -> legal-template.extract-check-the-contracts.r.file-from-the-repository, legal-template.extract.r.file-signed-by-every-party -> legal-template.extract-check-the-contracts.r.file-signed-by-every-party, legal-template.extract.r.file-not-signed-by-every-party -> legal-template.extract-check-the-contracts.r.file-not-signed-by-every-party, legal-template.extract.r.file-on-the-other-sides-paper -> legal-template.extract-check-the-contracts.r.file-on-the-other-sides-paper, legal-template.extract.r.file-an-amendment -> legal-template.extract-check-the-contracts.r.file-an-amendment, legal-template.extract.r.file-cannot-be-read -> legal-template.extract-check-the-contracts.r.file-cannot-be-read, legal-template.extract.r.a-repository-contract-deleted-after-it-was-picked -> legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked, legal-template.extract.r.file-a-scan -> legal-template.extract-check-the-contracts.r.file-a-scan, legal-template.extract.r.nothing-usable-builds-nothing -> legal-template.extract-check-the-contracts.r.nothing-usable-builds-nothing, legal-template.extract.x.four-msas -> legal-template.extract-check-the-contracts.x.four-msas, legal-template.extract.x.all-on-their-paper -> legal-template.extract-check-the-contracts.x.all-on-their-paper, legal-template.extract.x.an-amendment-alone -> legal-template.extract-check-the-contracts.x.an-amendment-alone, legal-template.extract.x.nothing-usable -> legal-template.extract-check-the-contracts.x.nothing-usable, legal-template.extract.x.most-recent-wording-by-note -> legal-template.extract-check-the-contracts.x.most-recent-wording-by-note, legal-template.extract.x.a-picked-contract-is-deleted -> legal-template.extract-check-the-contracts.x.a-picked-contract-is-deleted, legal-template.extract.k.outside -> legal-template.extract-check-the-contracts.k.outside, legal-template.extract.k.deleted-link -> legal-template.extract-check-the-contracts.k.deleted-link, legal-template.extract.t.amendment-which-contract -> legal-template.extract-check-the-contracts.t.amendment-which-contract, legal-template.extract.t.amendment -> legal-template.extract-check-the-contracts.t.amendment, legal-template.extract.t.none-could-be-used -> legal-template.extract-check-the-contracts.t.none-could-be-used]
---

# Check each signed contract before a template is built from it

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-extract-check-the-contracts.md](../../answers/legal-template-extract-check-the-contracts.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-extract, the checks on each signed contract before anything is built (Repository or not, signed by every party, the other side's paper, amendments, scans, unreadable files) are an action of their own, run by legal-template.start-extracting. Since chg.2026-12-01.templates-ask-about-files-that-dont-fit, a file that doesn't read like a contract, or doesn't match its name, is asked about before the grouping card, as in Upload.

## 2. Rules

### Checks before anything is built

#### legal-template.extract-check-the-contracts.r.the-working-steps-of-extract · The working steps Extract shows while it checks
**While** Extract reads and checks the contracts, **the system shall** show these working steps: "Read your note", with "· wording settled" when the note answers the wording question; "Read N signed contracts", one row per file with its name and other party; "Checked signatures · N signed, M not signed by all parties"; "Grouped them into K templates"; and "Compared the wording · differences found" when a template has more than one contract.

```rule
id: legal-template.extract-check-the-contracts.r.the-working-steps-of-extract
ears: state
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas, legal-template.extract-check-the-contracts.x.most-recent-wording-by-note]
sources:
  - pm:request-2026-11-26-templates.md "wording settled"
  - pm:request-2026-11-26-templates.md "(one row per file: name, other party)"
  - pm:request-2026-11-26-templates.md "Checked signatures · N signed, M not signed by all parties"
  - pm:request-2026-11-26-templates.md "Compared the wording · differences found"
  - pm:request-2026-11-26-templates.md "(when a template has more than one contract)"
```

#### legal-template.extract-check-the-contracts.r.file-from-the-repository · A contract from the Repository is not checked again
**When** a contract comes from the Repository, **the system shall** take it as signed and not check its signatures again.

```rule
id: legal-template.extract-check-the-contracts.r.file-from-the-repository
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Already signed; not checked again"
```

#### legal-template.extract-check-the-contracts.r.file-signed-by-every-party · A contract from anywhere else is used when every party signed it
**When** a contract comes from anywhere but the Repository, **the system shall** check its signatures with the Repository's signature check (actor.signature-check), and use it when every party signed it.

```rule
id: legal-template.extract-check-the-contracts.r.file-signed-by-every-party
ears: event
uses: [legal-template.f.blocks]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "(the Repository's signature check)"
```

#### legal-template.extract-check-the-contracts.r.file-not-signed-by-every-party · A contract not signed by every party is left out, unless Use it anyway
**If** a contract is not signed by every party, **then the system shall** leave it out, list it under Left out on the grouping card with "not signed by all parties" and a **Use it anyway** button, and use it only when the person presses that button or says so.

```rule
id: legal-template.extract-check-the-contracts.r.file-not-signed-by-every-party
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Left out unless the person says *Use it anyway*"
  - pm:request-2026-11-26-templates.md "not signed by all parties"
```

#### legal-template.extract-check-the-contracts.r.file-on-the-other-sides-paper · A contract on the other side's paper is left out, unless Use it
**If** a contract is on the other side's paper (their name or logo in the header or footer, their form's name in the title, or the company in the counterparty's role throughout), **then the system shall** leave it out, list it under Left out on the grouping card with "on the other side's paper" and a **Use it** button, and use it only when the person presses that button or says so; when **all** of a template's contracts are the other side's, it shall build that template from their wording and the grouping card says so.

```rule
id: legal-template.extract-check-the-contracts.r.file-on-the-other-sides-paper
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas, legal-template.extract-check-the-contracts.x.all-on-their-paper]
sources:
  - pm:request-2026-11-26-templates.md "(their name or logo in the header or footer, their form name in the title, or our company in the counterparty's role throughout)"
  - pm:request-2026-11-26-templates.md "Left out unless the person says *Use it*; when **all** of a template's contracts are theirs, it is built from their wording and the card says so"
```

#### legal-template.extract-check-the-contracts.r.file-an-amendment · An amendment, side letter or renewal notice is read with its contract
**When** a file is an amendment, a side letter or a renewal notice, **the system shall** show it on the grouping card under its main contract ("Northwind MSA (with Amendment No. 1)") and read the two together; **if** its contract is not in the set, or it is not clear which one it changes, **then the system shall** list it under Left out with "I couldn't tell which contract it changes" (legal-template.extract-check-the-contracts.t.amendment-which-contract) and a **Choose contract** button, and say in the reply "<file> was not used: it changes another contract, so it isn't a template on its own." (legal-template.extract-check-the-contracts.t.amendment) when it stays out.

```rule
id: legal-template.extract-check-the-contracts.r.file-an-amendment
ears: complex
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-check-the-contracts.x.four-msas, legal-template.extract-check-the-contracts.x.an-amendment-alone]
sources:
  - pm:request-2026-11-26-templates.md "Shown on the grouping card under its main contract"
  - pm:request-2026-11-26-templates.md "and read with it. Its contract not in the set, or not clear which one: under Left out,"
  - pm:request-2026-11-26-templates.md "I couldn't tell which contract it changes"
  - pm:request-2026-11-26-templates.md "was not used: it changes another contract, so it isn't a template on its own."
```

#### legal-template.extract-check-the-contracts.r.file-that-doesnt-fit-is-asked-about · A file that doesn't read like a contract, or doesn't match its name, is asked about, as in Upload
**If** a file given to Extract doesn't read like a contract (a memo, a policy, a guide), or its content doesn't match the type its name, or the note, gives it (a tenancy agreement named "Mutual NDA"), **then the system shall** ask about it before the grouping card, as Upload does and as conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about says: "<file> reads like a <what it is>, not a <type>. Leave it out, or use it anyway?" (legal-template.extract-check-the-contracts.t.does-not-fit); on Leave it out, list it under Left out with "it doesn't read like a contract", or "it reads like a <what it is>, not a <type>", with no button, and name it with that reason in the reply's Left out line; on Use it anyway, run the other checks of this page on it (signatures, the other side's paper, amendments) and group it as Extract groups every contract. A contract that cannot be read is not asked about (legal-template.extract-check-the-contracts.r.file-cannot-be-read), and a contract not signed by every party, on the other side's paper, or an amendment keeps its own Left out row and button: Clavia knows what each of those is.

```rule
id: legal-template.extract-check-the-contracts.r.file-that-doesnt-fit-is-asked-about
ears: unwanted
uses: [legal-template.f.blocks, conv.template-drafting.r.a-file-that-doesnt-fit-is-asked-about, kind.template-card.does-not-fit]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-12-01.a-file-that-doesnt-fit-is-asked-about
questions: []
examples: [conv.template-drafting.x.the-grouping-card]
sources:
  - pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "Clavia is one agent and must behave the same in every flow"
  - pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "whenever Clavia is unsure what something is or means, it asks rather than guessing or skipping."
  - pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "reads like a tenancy agreement, not a Mutual NDA. Leave it out, or use it anyway?"
  - pm:request-2026-12-01-templates-ask-about-files-that-dont-fit.md "Confirm + change PRD"
  - pm:request-2026-11-26-templates.md "files left out with the reason (not signed, other side's paper, amendment without its contract, not a contract, unreadable)"
```

#### legal-template.extract-check-the-contracts.r.file-cannot-be-read · A contract that cannot be read is left out
**If** a contract cannot be read, **then the system shall** leave it out and list it under Left out on the grouping card with "it could not be read", with no button to bring it back.

```rule
id: legal-template.extract-check-the-contracts.r.file-cannot-be-read
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.extract-check-the-contracts.x.nothing-usable]
sources:
  - pm:request-2026-11-26-templates.md "**Cannot be read**"
```

#### legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked · A Repository contract deleted after it was picked
**If** a contract picked from the Repository in the Extract dialog is deleted from the Repository before Clavia reads it, **then the system shall** leave it out on the grouping card with the reason "it is no longer in the Repository" and no button to bring it back, never read, count or quote its words, and go on with the rest; Clavia never reads what the person could not open (conv.template-drafting.r.never-reads-what-the-person-cannot-open), and a deleted document is one nobody can open.

```rule
id: legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked
ears: unwanted
uses: [legal-template.f.blocks, conv.template-drafting.r.never-reads-what-the-person-cannot-open, conv.template-drafting.r.left-out-files-say-why]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-extract-picked-contract-deleted]
examples: [legal-template.extract-check-the-contracts.x.a-picked-contract-is-deleted]
sources:
  - pm:answers.md "it is no longer in the Repository"
  - pm:answers.md "and no button to bring it back; its words are never read, counted or quoted, and the rest go on"
  - pm:request-2026-11-26-templates.md "It never reads anything the person could not open themselves: only the files they give, Repository documents they can see, and published templates."
  - pm:request-2026-11-26-templates.md "**Left out** lists every file that will not be used, with the reason"
```

#### legal-template.extract-check-the-contracts.r.file-a-scan · A scanned contract is read with text recognition, then checked
**When** a contract is a scan, **the system shall** read it with text recognition (actor.ocr) first, and then run the checks above on it.

```rule
id: legal-template.extract-check-the-contracts.r.file-a-scan
ears: event
uses: [legal-template.f.blocks]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.start-extracting.x.a-spreadsheet-and-a-scan]
sources:
  - pm:request-2026-11-26-templates.md "Text recognition, then the checks"
```

#### legal-template.extract-check-the-contracts.r.nothing-usable-builds-nothing · Every contract left out: nothing is built
**If** every contract is left out, **then the system shall** build nothing; Clavia's message is B11.2's, the one Upload shows too (legal-template.extract-check-the-contracts.t.none-could-be-used), with each file and its reason under it.

```rule
id: legal-template.extract-check-the-contracts.r.nothing-usable-builds-nothing
ears: unwanted
uses: [legal-template.f.blocks]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-extract-nothing-usable-words]
examples: [legal-template.extract-check-the-contracts.x.nothing-usable, legal-template.extract-check-the-contracts.x.four-msas]
sources:
  - pm:request-2026-11-26-templates.md "Nothing built"
  - pm:request-2026-11-26-templates.md "None of the files could be used:"
  - pm:answers.md "None of the files could be used:"
```

## 3. Examples

```example
id: legal-template.extract-check-the-contracts.x.four-msas
rules: [legal-template.start-extracting.r.who-may, legal-template.start-extracting.r.only-pdf-doc-docx-scans-included, legal-template.start-extracting.r.continue-in-chat-opens-a-chat, legal-template.extract-build-and-reply.r.the-person-owns-what-extract-builds, legal-template.start-extracting.r.runs-all-six-steps-with-contract-counts, legal-template.start-extracting.r.case-many-signed-contracts, legal-template.extract-check-the-contracts.r.the-working-steps-of-extract, legal-template.extract-check-the-contracts.r.file-from-the-repository, legal-template.extract-check-the-contracts.r.file-signed-by-every-party, legal-template.extract-check-the-contracts.r.file-not-signed-by-every-party, legal-template.extract-check-the-contracts.r.file-on-the-other-sides-paper, legal-template.extract-check-the-contracts.r.file-an-amendment, legal-template.extract-check-the-contracts.r.nothing-usable-builds-nothing, legal-template.extract-group-and-ask.r.the-grouping-card-is-always-shown, legal-template.extract-group-and-ask.r.same-four-make-one-template, legal-template.extract-group-and-ask.r.the-plan-counts-contracts-per-section, legal-template.extract-group-and-ask.r.the-wording-question, legal-template.extract-group-and-ask.r.the-wording-options-show-wording-and-basis, legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest, legal-template.extract-group-and-ask.r.a-blanks-row-shows-the-first-contracts-value, legal-template.extract-build-and-reply.r.the-building-step, legal-template.extract-build-and-reply.r.how-extract-names-a-template, legal-template.extract-build-and-reply.r.wording-per-clause-and-what-is-removed, legal-template.extract-build-and-reply.r.makes-one-draft-per-group, legal-template.extract-build-and-reply.r.the-reply-of-extract]
case: happy
states: [legal-template.s.draft]
given:
  - Grace, a Legal Senior; the company keeps no MSA template
  - she adds Northwind MSA and Harbor Retail MSA from the Repository, Brightwell MSA (signed by all, from her computer) with "Northwind Amendment No. 1.pdf", Kestrel MSA (on Kestrel's paper) and Acme MSA (signed by Acme only)
when: she presses Continue in Chat with no note
then:
  - the steps read "Read 6 signed contracts" (one row each, with the other party), "Checked signatures · 3 signed, 1 not signed by all parties", "Grouped them into 1 template", "Compared the wording · differences found"; the Repository contracts are not checked again
  - the grouping card shows one template, "Master Services Agreement": Northwind (with Amendment No. 1), Harbor Retail, Brightwell; Left out: Kestrel MSA, on the other side's paper, with Use it; Acme MSA, not signed by all parties, with Use it anyway; nothing is built yet
  - after Build these, Clavia says in one line what it read and posts no plan; its plan holds under In "Services — in all 3 contracts", "Fees — in all 3 contracts" and "Service levels — in 2 of 3", and under To decide "Order of precedence — in none of them; 3 market MSAs read", offered on the card as + Add; the In counts show in the reply after drafting
  - one card asks "Where the signed versions differ, which wording should Master Services Agreement keep?" with a row for Liability cap ("12 months of fees — 2 of 3 contracts" Recommended; the most recently signed, 24 months; Market standard) and one for Notice period; Grace skips it, so what most agreed is kept
  - the blanks card shows one group; the Customer row reads "Northwind Ltd" with +2, "Also Harbor Retail Ltd, Brightwell plc" on hover, ticked
  - the step reads "Built Master Services Agreement from 3 contracts · 11 fields"; no signature image, certificate page or envelope id is in the wording
  - the reply opens "Your Master Services Agreement is ready: 14 sections and 11 fields, built from 3 signed contracts. It is a customer MSA on your paper."; then "Added beyond your answers:" with "Wording where they differ: you skipped it: what most of them agreed" and "Where the signed versions differed, I kept what most of them agreed:", "Liability cap: 12 months of fees (2 of 3 contracts). Harbor Retail had 24 months.", "Notice period: 30 days (2 of 3 contracts). Brightwell had 60 days.", then "Services — in all 3 contracts", "Fees — in all 3 contracts", "Service levels — in 2 of 3" and the other sections; "Left out:" with "Kestrel MSA (contract): on the other side's paper.", "Acme MSA (contract): not signed by every party." and "Order of precedence (section): you skipped it; in none of them."; then Please check, and "Open it beside this chat to check it, or ask me to change it."
  - read back: the Templates list after a reload shows "Master Services Agreement" at the top, Draft v1, owner Grace, shared with no one; its Activity reads "Grace created the template (built from 3 signed contracts)"
proof: none
```

```example
id: legal-template.extract-check-the-contracts.x.all-on-their-paper
rules: [legal-template.extract-check-the-contracts.r.file-on-the-other-sides-paper]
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
id: legal-template.extract-check-the-contracts.x.an-amendment-alone
rules: [legal-template.extract-check-the-contracts.r.file-an-amendment]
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
id: legal-template.extract-check-the-contracts.x.nothing-usable
rules: [legal-template.extract-check-the-contracts.r.nothing-usable-builds-nothing, legal-template.extract-check-the-contracts.r.file-cannot-be-read]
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
id: legal-template.extract-check-the-contracts.x.most-recent-wording-by-note
rules: [legal-template.extract-check-the-contracts.r.the-working-steps-of-extract, legal-template.extract-group-and-ask.r.the-wording-question]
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
id: legal-template.extract-check-the-contracts.x.a-picked-contract-is-deleted
rules: [legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked]
case: deleted-link
states: []
given:
  - Ben picks three signed reseller agreements from the Repository in the Extract dialog; before he presses Continue in Chat, a Legal Admin deletes the Harbor agreement from the Repository
when: Ben presses Continue in Chat and Clavia checks the contracts
then:
  - the grouping card lists Harbor under Left out with the reason "it is no longer in the Repository" and no button to bring it back, and the working steps read "Read 2 signed contracts"
  - Harbor's wording is never read, counted or quoted, in the plan, the cards or the reply after drafting
  - read back: the template built, opened after a reload, holds no wording taken from Harbor
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The flow's ripple rows are on its starter, legal-template.start-extracting.

## 5. People part way through
None: it is a part of the run its starter, legal-template.start-extracting, begins, and that page answers for people part way through.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.extract-check-the-contracts.k.outside | outside | legal-template.extract-check-the-contracts.r.file-signed-by-every-party |
| legal-template.extract-check-the-contracts.k.deleted-link | deleted-link | legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked |
| legal-template.extract-check-the-contracts.k.same-time | same-time | legal-template.extract-build-and-reply.x.two-msas-two-laws |
| legal-template.extract-check-the-contracts.k.copy | copy | n/a: Extract makes templates from contracts; copying a template is legal-template.clone |
| legal-template.extract-check-the-contracts.k.who-may | who-may | legal-template.start-extracting.r.who-may |
| legal-template.extract-check-the-contracts.k.time | time | legal-template.extract-group-and-ask.r.skipped-is-majority-and-a-tie-is-the-newest |
| legal-template.extract-check-the-contracts.k.empty-input | empty-input | legal-template.extract-check-the-contracts.r.nothing-usable-builds-nothing |
| legal-template.extract-check-the-contracts.k.server-check | server-check | legal-template.start-extracting.r.who-may |
| legal-template.extract-check-the-contracts.k.outside-value | outside-value | conv.template-drafting.r.which-research-service-is-used |
| legal-template.extract-check-the-contracts.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.extract-check-the-contracts.t.amendment-which-contract | screen.template-grouping-card.choose-contract | I couldn't tell which contract it changes | the amendment's contract is not in the set or not clear; Choose contract lets the person place it under one | legal-template.extract-check-the-contracts.r.file-an-amendment | yes |
| legal-template.extract-check-the-contracts.t.does-not-fit | screen.question-card | <file> reads like a <what it is>, not a <type>. Leave it out, or use it anyway? | asked before the grouping card, one question per file that doesn't read like a contract or doesn't match its name; <type> is the type its name or the note gives it, else "contract"; Leave it out (Recommended) · Use it anyway · Something else; the same card as Upload's | legal-template.extract-check-the-contracts.r.file-that-doesnt-fit-is-asked-about | yes |
| legal-template.extract-check-the-contracts.t.amendment | screen.bot-turn | <file> was not used: it changes another contract, so it isn't a template on its own. | the amendment stays out and is not built into any template | legal-template.extract-check-the-contracts.r.file-an-amendment | yes |
| legal-template.extract-check-the-contracts.t.none-could-be-used | screen.bot-turn | None of the files could be used: | every contract was left out, each listed with its reason, and nothing is built; the same words as Upload's (B11.2), not B9.2's table words | legal-template.extract-check-the-contracts.r.nothing-usable-builds-nothing | yes |

## 8. Open questions

```question
id: q.legal-template-extract-picked-contract-deleted
blocks: [legal-template.extract-check-the-contracts.r.a-repository-contract-deleted-after-it-was-picked]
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
