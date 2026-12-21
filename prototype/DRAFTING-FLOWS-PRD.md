# Clavia Drafting Flows — Product Requirements

Status: draft for PM review · 4 December 2026
Behaviour reference: this prototype (`src/template.js`, `src/template-source.js`, `src/modules.js`,
`src/template-new.js`, `src/intake-ai.js`, `src/word-tools.js`, `src/word-flows.js`)

This is written from the prototype. Under the repo rules, prototype behaviour is not decided
until a PM confirms it. Section 9 lists the questions to answer before this goes into the
product book (`prd/`). Ids (DF-xx) are local to this document, not book ids.

[DRAFT-FROM-DOC-PRD.md](DRAFT-FROM-DOC-PRD.md) holds the full detail of flow D.

## 1. Problem
Most first drafts are our own paper with new facts in it. People look for the right template,
retype facts that already exist elsewhere, and fill gaps with whatever looks plausible. A wrong
value in a contract reads as perfectly correct.

## 2. Goal
Anyone with permission can get a correct first draft from wherever they are working (chat, the
Templates page, Intake or Word), see where every value came from, and see what is still open.

**Success looks like:** no invented values; every blank visible; a user is only asked what
nothing already answers. Targets for time saved and accuracy are not set (Q9).

## 3. Users
- **Business requester** – needs our paper for a deal, often without knowing which template.
- **Drafting lawyer** – drafts, checks and sends.
- **Template owner** – makes and publishes templates.

## 4. Rules for every flow
- **DF-01** Never invent a value. A value comes from a document, the user, a record or a stated
  house default. Otherwise it stays a marked blank.
- **DF-02** Every filled value can be traced to its source.
- **DF-03** The playbook may be used to check a draft. It does not silently change one.
- **DF-04** Nothing is sent or signed without a person choosing to.
- **DF-05** A template made by Clavia is a draft until a person publishes it.
- **DF-06** Our playbook positions never appear in anything written for the other side.

## 5. The flows
| | Flow | Starts in | Result |
|---|---|---|---|
| A | Draft from our template | Chat | New document |
| B | Draft when the template is not clear | Chat | A choice, then A or D |
| C | Draft from a template someone supplies | Chat | New document |
| D | Draft with values from another document | Chat | New document with sources |
| E | Fill a template on its page | Templates | New document or new request version |
| F | First draft from a request | Intake | Draft on the request, or out for signature |
| G | Make a template | Chat, Templates | Draft template |
| H | Draft inside Word | Word add-in Toolkit | Tracked change, file or text |
| I | Covering email | After a draft | Email draft |

### A. Draft from our template
"Draft a mutual NDA for Northwind Ltd."
- **DF-10** Clavia reads the template, looks up what is on record about the other party, and
  reads what the sentence itself says.
- **DF-11** House defaults fill governing law, our signatory, our entity and today's date.
- **DF-12** Each remaining field is asked once, with up to three suggestions and **Leave it
  blank**.
- **DF-13** The draft comes with a list of filled fields with sources, the open fields, and a
  playbook check where a position exists.

### B. Template not clear
- **DF-20** With no template named, Clavia asks which of the approved templates to use.
- **DF-21** A part name that fits several (NDA, MSA) offers just those.
- **DF-22** When a document is attached, choices are ordered by how much of each it can fill.

### C. A template someone supplies
"Draft an NDA for Birch Labs from the attached template." The template may be a file, a
SharePoint link, an email attachment or a Teams channel.
- **DF-30** A source that is not connected is connected first.
- **DF-31** Before reading a channel or mail thread, the user confirms which one and which
  document.
- **DF-32** Clavia says how many blanks the file has, asks for them, and carries the rest word
  for word.
- **DF-33** After drafting, saving it as one of our templates is offered, never automatic.

*Prototype limit: the supplied file is not parsed. The body comes from the nearest template.*

### D. Values from another document
"Fill our Order Form template from the attached quote."
- **DF-40** Any attached document may hold the values: order form, term sheet, quote, notes,
  spreadsheet, email.
- **DF-41** The template may be named in full, part-named, tagged or left out.
- **DF-42** Nothing is drafted until the user confirms which value fills which field.
- **DF-43** Hedged values ("probably", "to be confirmed") are not pre-selected.
- **DF-44** A document that cannot be read is named, and nothing is substituted for it.

### E. Fill a template on its page
- **DF-50** The user fills fields directly, describes the deal in a sentence, or picks a Vault
  document to fill from.
- **DF-51** Only what the sentence or document states is filled. Date fields default to today.
- **DF-52** The draft opens in a chat beside the document, naming what is still to fill, which
  appears in brackets.
- **DF-53** Started from a request, the draft becomes that request's next version, is logged, and
  moves a new request to its next stage.
- **DF-54** The template can also be opened as a Word file, filled as far as it is.

### F. First draft from a request
- **DF-60** A request submitted for an NDA or drafting job on our paper can carry a first draft
  from our template.
- **DF-61** Self-serve: a mutual NDA on our paper, for a company Clavia found in a record, with no
  attached files, may be filled and sent for signature once the requester chooses **Send for
  signature**. They can send it to legal instead.
- **DF-62** A self-serve NDA appears in Requests as resolved by Clavia, with each step logged.

### G. Make a template
- **DF-70** From several signed agreements: what they share is fixed text, what differs is a field.
- **DF-71** From one document: the split is offered as a reading to check.
- **DF-72** From a playbook: each clause at our starting position, fallbacks kept as alternatives.
- **DF-73** From a description (Templates page): a draft template with sections and fields.
- **DF-74** From uploaded Word files: each becomes a draft template.
- **DF-75** In chat, with nothing to build from, Clavia asks for a source and does not write one
  from nothing.
- **DF-76** Each part is marked fixed text, field, alternative or left out, and agreed before
  saving.

### H. Draft inside Word (Toolkit)
- **DF-80** **Draft a clause:** describe it or choose a type and position, edit the text, insert
  it as a tracked change.
- **DF-81** **Draft a document:** NDA, statement of work, amendment or non-renewal notice from a
  short form; download, insert or copy.
- **DF-82** **Cover email:** built from the tracked changes in the draft; copy or download.
- **DF-83** **Clause library:** insert an approved clause as a tracked change.
- **DF-84** Nothing changes the document until the user presses a button that says so.

*Prototype limit: these use built-in wording, not our stored templates or playbooks. In real Word
the cover email cannot yet read tracked changes.*

### I. Covering email
- **DF-90** Offered after a draft, with no recipient filled in.
- **DF-91** It names the fields still open and leaves out our positions.

## 6. Document and states
| State | What the user gets |
|---|---|
| Template unclear | A choice |
| Values missing | One question per field, or a marked blank |
| Below playbook position | Said in the summary; the draft unchanged |
| Source unreadable | The file named; values asked for |
| Source not connected | A prompt to connect, then the flow continues |
| Template not approved | Marked as such in the choice list |
| Draft made | A document with its template and version noted |

## 7. Acceptance tests
| # | Given and when | Expected |
|---|---|---|
| T1 | "Draft a mutual NDA for Northwind Ltd" | Known fields filled; the rest asked |
| T2 | "Draft an agreement for Birch Labs Inc." | Asks which template |
| T3 | A field left blank | It is marked in the draft |
| T4 | Sample order form; "Use our MSA template and fill it from the attached order form" | Asks which MSA, confirms values, drafts |
| T5 | A PDF from the computer as the value source | Says it cannot read it; nothing carried over |
| T6 | A value below our playbook position | Said; draft unchanged |
| T7 | "Make a template for NDAs" with nothing attached | Asks what to build from |
| T8 | Request for a standard mutual NDA, requester chooses **Submit to legal instead** | Nothing is sent for signature |
| T9 | Word: insert a drafted clause | Appears as a tracked change |
| T10 | Covering email after a draft with a blank | Blank named; no recipient; no playbook position |

Run in the prototype so far: T4 end to end with the short-form MSA; T9's clause flow was drafted
but its insert was not separately checked. The others have not been run as written.

## 8. Gaps in the prototype
- Drafting, reading and template building are rules and sample content, not a model.
- Supplied templates are not parsed (flow C).
- PDFs and spreadsheets from the user's computer are not read.
- Disagreeing source documents are not shown; the first wins.
- Missing dates default to today, even the date of an earlier agreement.
- Chat, the Templates page and Word each fill and draft in their own way.
- Real Word, the real file picker and downloads are untested.

## 9. Questions for the PM
Each has a recommended answer. None is decided. Q4 and Q7 touch messages to real people, law or
privacy, so a person must decide them.

| # | Question | Recommended |
|---|---|---|
| Q1 | Who may draft from a template? | Anyone with access to it |
| Q2 | May an unpublished template be used? | Only by its owner, marked as draft |
| Q3 | When message, document and record disagree? | Show the conflict and ask |
| Q4 | May a requester send an NDA for signature without legal? Who signs for us? | Only for named templates unchanged, with an authorised signatory set by legal |
| Q5 | Which house defaults exist, and who edits them? | Legal sets them per template |
| Q6 | Should a missing date default to today? | Only the effective date, and say so |
| Q7 | What may be sent to a model, from which sources, in which region? | Decide with privacy before build |
| Q8 | Which file types at launch? | Word, PDF including scans, spreadsheets, email |
| Q9 | What accuracy before values are pre-selected? | Set from a test set of real documents |
| Q10 | Should Word drafting use our templates and playbooks? | Yes, one drafting service for every surface |
| Q11 | What history is kept per draft? | Who, template version, sources, each value's origin, who confirmed |

## 10. Suggested order of build
1. Flows A and B on stored templates with typed fields, with sources and blanks.
2. Flow D with real document reading, and flow E on the same filling service.
3. Flows G and C, which need document parsing.
4. Flows H and I on the same service.
5. Flow F's self-serve send, after Q4 is decided.

## 11. Out of scope
Redlining and comparison, translation, redaction, e-signature itself, and template approval
workflow beyond publish.
