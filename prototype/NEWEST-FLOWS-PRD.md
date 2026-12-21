# Clavia — The Newest Flows — Product Requirements

Status: draft for PM review · 4 December 2026
Behaviour reference: this prototype (`src/word-flows.js`, `src/word-tools.js`,
`src/template-source.js`, `src/template.js`)

Covers only what was added most recently: the longer Word add-in Toolkit flows, and drafting
from a template with values from another document. Older drafting flows are in
[DRAFTING-FLOWS-PRD.md](DRAFTING-FLOWS-PRD.md).

This is written from the prototype. Under the repo rules, prototype behaviour is not decided
until a PM confirms it. Ids (NF-xx) are local to this document, not book ids.

## 1. Problem
The everyday jobs around an agreement (drafting, translating, redacting, summarising, getting to
signature) are done by hand or in separate tools, and facts are retyped from one document into
the next.

## 2. Goal
A user does these jobs on the open document or from chat, checks the result before it touches
anything, and always knows what was changed and what was left out.

**Success looks like:** no change to a document without a button press; every limit of a result
said on screen. Usage and accuracy targets are not set.

## 3. Users
Reviewing lawyer, drafting lawyer and business requester.

## 4. The flows
| | Flow | Where | Result |
|---|---|---|---|
| 1 | Draft from a template with another document's values | Chat | New document |
| 2 | Draft a clause | Word Toolkit | Tracked change or copy |
| 3 | Draft a document | Word Toolkit | File, tracked change or copy |
| 4 | Cover email | Word Toolkit | Email text |
| 5 | Translate | Word Toolkit | Side-by-side file or appended text |
| 6 | Redact and anonymise | Word Toolkit | Tracked changes or clean copy |
| 7 | Summaries and memos | Word Toolkit | Word file or copy |
| 8 | Data protection check | Word Toolkit | Findings, wording for gaps |
| 9 | Closing checklist | Word Toolkit | Checklist, CSV |

## 5. Shared rules for the Toolkit (flows 2 to 9)
- **NF-01** The Toolkit opens from the bottom of the add-in pane, is grouped by job and can be
  searched.
- **NF-02** Each flow runs **Set up → Run → Review**. Leaving during the run cancels it.
- **NF-03** Nothing changes the document until the user presses a button that says so.
- **NF-04** Changes to the document are tracked changes.
- **NF-05** Nothing is sent from any flow.

## 6. Requirements by flow

### 1. Draft from a template with another document's values
- **NF-10** Any attached document may hold the values.
- **NF-11** The template may be named, part-named, tagged or left out; Clavia asks when unclear.
- **NF-12** The user confirms which value fills which field before drafting.
- **NF-13** Hedged values are not pre-selected. Unanswered fields are asked or left blank.
- **NF-14** An unreadable document is named and nothing is substituted for it.

Full detail: [DRAFT-FROM-DOC-PRD.md](DRAFT-FROM-DOC-PRD.md).

### 2. Draft a clause
- **NF-20** The user describes the need, or picks: limitation of liability, confidentiality,
  termination for convenience, indemnification, data protection or non-solicitation.
- **NF-21** The user picks a position (favours us, balanced, concession) and the key number.
- **NF-22** If the document already has such a clause, Clavia says so.
- **NF-23** The draft is editable, then inserted as a tracked change or copied.

### 3. Draft a document
- **NF-30** Types: mutual NDA, statement of work, amendment, notice of non-renewal.
- **NF-31** Parties are taken from the open document where found, and are editable.
- **NF-32** Empty answers stay as marked blanks, and the number of blanks is said.
- **NF-33** The draft can be downloaded as a Word file, inserted at the end, or copied.

### 4. Cover email
- **NF-40** The user gives a recipient name, a tone (warm, direct, firm) and an optional note.
- **NF-41** Main points come from the tracked changes; with none readable, from clauses worth
  discussing.
- **NF-42** The email can be edited, copied or downloaded.

### 5. Translate
- **NF-50** Scope: the whole document or one section. Languages: French, German, Spanish.
- **NF-51** Original and translation are shown paragraph by paragraph; company names stay as
  written.
- **NF-52** A paragraph that cannot be translated is marked, never skipped silently.
- **NF-53** The result can be downloaded side by side or appended as a tracked change.

### 6. Redact and anonymise
- **NF-60** Categories, each with a count: company names, people, emails and phone numbers, money
  and percentages, dates (on by default); durations, places and governing law (off).
- **NF-61** The user can add their own words, and choose placeholders or black bars.
- **NF-62** Found items are listed; any can be unticked.
- **NF-63** Preview, redact in the document, or download a clean copy.
- **NF-64** After redacting in the document, the user is told the original words remain until the
  tracked changes are accepted.
- **NF-65** The user is told that matching can miss names, and that headers, footers and comments
  are not scanned.

### 7. Summaries and memos
- **NF-70** Kinds: executive summary, issues list, advice note. Audience: business, legal,
  leadership.
- **NF-71** The issues list gives clause, issue, priority and suggested response, and jumps to
  the clause.
- **NF-72** The result can be downloaded as a Word file or copied.

### 8. Data protection check
- **NF-80** Checks eight processor terms of GDPR Article 28(3): instructions, personnel
  confidentiality, security, sub-processors, data subject rights, breach notice, deletion or
  return, audits.
- **NF-81** Each is shown as found, with its clause, or missing, with suggested wording.
- **NF-82** The user picks which missing terms to insert as a tracked change.
- **NF-83** It says it is a wording check; whether Article 28 applies is a legal judgement.

### 9. Closing checklist
- **NF-90** Tasks are grouped before signing, signature and after signing, from blanks, broken
  references, tracked changes and deadlines.
- **NF-91** Tasks can be ticked, with a count, and exported as CSV.

## 7. Acceptance tests
| # | Given and when | Expected |
|---|---|---|
| T1 | Sample order form; fill the short-form MSA from it | Values confirmed, then drafted |
| T2 | Draft a clause: "cap liability at 18 months" | Liability clause with 18 months |
| T3 | Draft a mutual NDA with no purpose given | Purpose left as a marked blank |
| T4 | Cover email on the sample redline | Points match its tracked changes |
| T5 | Translate the sample agreement into French | Every paragraph translated |
| T6 | Redact the sample, then undo | Items replaced as tracked changes, then restored |
| T7 | Issues list on the sample | Missing clauses and risky wording listed |
| T8 | Data protection check on an agreement with no data clause | All eight missing |
| T9 | Closing checklist on the sample redline | Includes accepting the tracked changes |

All nine were run once in the prototype's browser mock, with default or sample input. Downloads,
copy, CSV export and real Word were not tested.

## 8. Gaps in the prototype
- No model: rules and prepared wording throughout.
- Translation knows only the sample agreements.
- Clause and document drafting use built-in wording, not our templates or playbooks.
- A description in Draft a clause sets only the clause type and number.
- Choosing an audience for a memo changes only its heading.
- Text appended to the document (a drafted document, a translation) arrives as one block.
- In real Word the cover email and checklist cannot read tracked changes, and redaction has no
  undo button.
- The Intake pane has no Toolkit.

## 9. Questions for the PM
Each has a recommended answer. None is decided.

| # | Question | Recommended |
|---|---|---|
| Q1 | Which flows ship first? | 1, 6 and 2 |
| Q2 | Should redacting in the document be offered at all, given the originals remain? | Offer a clean copy first; warn before sharing |
| Q3 | Who may redact, and is a record kept of what was removed? | Anyone who can edit; record items and who |
| Q4 | What may be sent to a model, and in which region? | Decide with privacy before build |
| Q5 | Is a translation ever authoritative? | No; mark it as a working translation |
| Q6 | Should drafting use our approved templates and clause library only? | Yes |
| Q7 | Which languages and document types at launch? | Set from customer demand |
| Q8 | What history is kept for a run? | Who, flow, source documents, what was applied |
