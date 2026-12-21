# Drafting from a template with values from another document — Product Requirements

Status: draft for PM review · 4 December 2026
Behaviour reference: this prototype (`src/template.js`, `src/template-source.js`)

This is written from the prototype. Under the repo rules, prototype behaviour is not decided
until a PM confirms it. Section 11 lists the questions to answer before this goes into the
product book (`prd/`). Requirement ids (DD-xx) are local to this document, not book ids.

## 1. Problem
The facts for a new agreement usually already exist in another document: an order form, a term
sheet, a quote, meeting notes, an email. Someone retypes them into our template. Retyping is
slow, and a wrong value in a contract reads as perfectly correct.

## 2. Goal
A user attaches any document, asks for one of our templates, confirms which value fills which
field, answers only what is left, and gets a draft where every value shows its source.

**Success looks like:**
- No field is filled with a value that is neither in an attached document, said by the user,
  nor a stated house default.
- The user sees every value read from a document before it enters the draft.
- The user is asked only about fields that nothing answered.

Targets for time saved and reading accuracy are not set (see 11).

## 3. Users
- **Business requester** (sales, procurement) – has the deal document and needs our paper.
- **Drafting lawyer** – checks the values and finishes the draft.

## 4. Scope
**In:** filling an existing template from one or more attached documents, started in chat.

**Out:** creating a new reusable template from a document; redlining or comparing the attached
document; translating; sending or signing the draft.

## 5. The flow
1. **Ask.** The user attaches a document and asks in their own words.
2. **Tell the two apart.** Clavia decides which template is meant and which attachment holds
   the values.
3. **Choose the template**, only if it is not clear.
4. **Read.** The steps show: documents read, values found, fields matched.
5. **Confirm.** A card lists each value against the field it fills.
6. **Fill the gaps.** One question per unanswered field.
7. **Draft.** The document is made, with a summary of what was filled, from where, and what is
   still open.

## 6. Requirements

### 6.1 Starting
- **DD-01** The flow starts from a chat message with at least one attachment and a drafting
  intent: draft, prepare, generate, fill, populate, complete, or "use … template … values".
- **DD-02** An ask to mark up, redline, compare, translate or summarise is not this flow. Nor is
  asking for a summary, memo, email, reply, note, deck, list or report.
- **DD-03** Asking to make a new template is not this flow, unless the user speaks of values or
  details to put into one.

### 6.2 Which template
| The user | Clavia |
|---|---|
| **DD-04** gives the full name | uses it |
| **DD-05** tags a template | uses the tagged one, over anything in the sentence |
| **DD-06** gives a part name that fits one (DPA, order form, reseller, non-renewal) | uses it |
| **DD-07** gives a part name that fits several (NDA, MSA) | asks which of those |
| **DD-08** names none | suggests up to five approved templates, best covered first |

- **DD-09** Words that describe the attachment ("from the attached order form") never choose the
  template.
- **DD-10** Each suggestion shows how many of its fields the attachments answer, and says when a
  template is not yet approved.

### 6.3 Which attachment is what
- **DD-11** An attachment is a source of values unless it is called a template: "from the
  attached template", "the template on SharePoint", or a file named as a template when the user
  does not speak of values.
- **DD-12** When one attachment is the template, the others are sources of values.
- **DD-13** With several sources, they are read in the order attached and the first to answer a
  field wins.

### 6.4 Reading values
- **DD-14** Labelled lines and two-column table rows are read first, then common contract
  sentences.
- **DD-15** The other party is a labelled line (Customer, Client, Supplier and the like), or
  else the first company named that is not us.
- **DD-16** Each value keeps the document and the words it was read from.
- **DD-17** A value in hedged words (about, probably, should be, to be confirmed) is found but
  not selected. The user has to tick it.
- **DD-18** Values with no matching field are listed, a few at most, so the user can point them
  at a field or leave them out.
- **DD-19** A document that cannot be opened is named. Nothing from any other document is put in
  its place.

Fields the prototype knows how to read: other party, address, entity type; start or effective
date, date of the main agreement, end date; term, confidentiality period; users or seats; annual
fee; payment days; liability cap; governing law; purpose; territory; discount; hosting region;
agreement name; notice clause. A field of a custom template is read only from a line labelled
with the field's own name.

### 6.5 Confirming
- **DD-20** Nothing is drafted until the user presses **Use n values**.
- **DD-21** Each row shows their label and value, our field, and on hover the source sentence and
  file.
- **DD-22** The user can untick a value, move it to another field, or mark it "Not a field".

### 6.6 Filling the rest
- **DD-23** Order of precedence for a field: the confirmed document value, then what the user's
  message says, then the house default or record.
- **DD-24** House defaults in the prototype: governing law (England and Wales), our signatory,
  our entity, and today's date for date fields.
- **DD-25** Each remaining field is asked once, with up to three suggested answers and **Leave it
  blank**.
- **DD-26** A blank stays marked in the draft. Nothing plausible is invented.

### 6.7 The draft
- **DD-27** The draft is a new document named after the other party and the template, noting the
  template version.
- **DD-28** The summary lists filled fields with a source pointer each, and the open fields.
- **DD-29** The document keeps, per field, how it was filled: from a file, said by the user, our
  default, or a gap.
- **DD-30** Where a playbook position exists for a value, the draft is checked against it and
  anything below our position is said. The draft is not changed.
- **DD-31** Nothing is sent or signed. A covering email is offered as a draft with no recipient
  filled in.

## 7. States and messages
| State | What the user gets |
|---|---|
| Template unclear | A choice of templates (DD-07, DD-08) |
| Values found | The confirmation card |
| Some documents unreadable | The card, plus the names of those not read |
| Nothing readable | Says it could not read the file, then asks for values one at a time |
| Readable but nothing matches | Says so, then asks for values one at a time |
| User chooses "Leave it for now" on the card | Nothing is drafted |

## 8. Sources the prototype reads
| Source | Read? |
|---|---|
| Word (`.docx`) from the user's computer | Yes, paragraphs and tables |
| Text, Markdown, CSV, saved email text from the user's computer | Yes |
| Documents already in the prototype (chat artifacts, request documents, sample order form and meeting notes) | Yes |
| The sample deal sheet and sales email | Yes, prepared values |
| PDF, spreadsheet or old `.doc` from the user's computer; scans | No |

## 9. Acceptance tests
| # | Given and when | Expected |
|---|---|---|
| T1 | Sample order form attached; "Draft from our Order Form template using the values in the attached document" | Order Form template; customer, start date, seats, annual fee and term found |
| T2 | Same file; "Use our MSA template and fill it from the attached order form" | Asks which of the two MSAs, with a count for each |
| T3 | T2, choose short form, confirm, leave the cap blank | Draft with 5 of 6 fields filled and the liability cap marked blank |
| T4 | Same file; "Draft a template from the values in the attached order form" | Suggests templates; does not assume Order Form |
| T5 | Meeting notes with "probably around £60,000", a template with an annual fee field | The fee is not pre-selected |
| T6 | A PDF from the computer | Says it could not read it; no values carried over |
| T7 | "Draft an NDA from the attached template" | The attachment is treated as the template |

Checked so far in the prototype: T1, T2 and T7 by routing and reading, T3 end to end. T4 was
checked for routing only. T5 and T6 have not been run through the screen.

## 10. Known gaps in the prototype
- Reading is by rules. Unusual wording is missed, and there is no confidence score on screen.
- Two documents that disagree are not shown as a conflict; the first one wins.
- A date field the document does not answer is filled with today, including dates that should
  not default, such as the date of the main agreement.
- The summary calls any file's values "the deal desk's numbers".
- "Us" is recognised by one company name.
- The playbook check covers only a few fields.
- Files are read only when added through the file picker, and are forgotten on reload.
- Uploading through the real picker, and a real-world Word file, have not been tested.

## 11. Questions for the PM
Each has a recommended answer. None is decided.

| # | Question | Recommended |
|---|---|---|
| Q1 | Who may draft from a template with an outside document? | Anyone who may use that template |
| Q2 | May a not-yet-approved template be filled? (prototype: yes, when part-named) | Only by its owner, clearly marked |
| Q3 | When the message and the document disagree, which wins? (prototype: document) | Show both and ask |
| Q4 | When two documents disagree? | Show both and ask |
| Q5 | Should a missing date ever default to today? | Only the effective date, and say so |
| Q6 | Is the source file kept with the draft, and for how long? | Keep with the draft, under its retention |
| Q7 | May the attached document be sent to a model, and in which region? | Decide with privacy before build |
| Q8 | Which file types must work at launch? | Word, PDF including scans, spreadsheets, email |
| Q9 | What reading accuracy is needed before values are pre-selected? | Set from a test set of real documents |
| Q10 | What history is recorded? | Who drafted, template version, source files, each value's source and who confirmed it |

## 12. Needed for a real build
Document parsing for PDF and spreadsheets with OCR; model-based extraction that returns each
value with its source span and confidence; stored templates with typed fields; permissions and
audit history; and tests on real documents.
