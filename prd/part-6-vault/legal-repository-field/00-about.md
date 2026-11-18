---
id: legal-repository-field
kind: thing
title: Repository custom field
part: part-6-vault
features: [feat.repository-details, feat.repository-add]
stored_as: nothing: a custom field is an item in its document's list of custom fields (legal-repository-document.f.custom-fields)
parent: legal-repository-document
held_by: []
runs: no
status: draft
old_ids: [legal-repository-field.f.document, legal-repository-field.f.order -> legal-repository-document.f.custom-fields, legal-repository-field.l.document, legal-repository-field.r.an-edited-value-still-points-at-its-passage -> legal-repository-field.r.an-edited-value-highlights-only-while-close, legal-repository-field.x.notice-period-corrected -> legal-repository-field.x.notice-period-corrected-a-lot]
---

# Repository custom field

## 1. What it is
One key and its value that the AI found important in one Repository document, such as a notice
period, a liability cap or the governing law. There is no fixed list: what is found depends on the
document. A custom field is not a record of its own: it is one item of the list its document
holds (legal-repository-document.f.custom-fields), kept in the order the values appear in the
document, with no id and no link back. An Editor of the document may change its value, and clicking it shows
where in the file it was read, which is why it keeps a page of its own
(legal-repository-field.r.custom-fields-are-a-list-in-the-document).

Nothing of it is built yet. It goes wherever its document goes: a delete or the retention erase of
the document takes the whole list. Not the same as a Document Field: every document has the same
nine of those (legal-repository-document.r.nine-document-fields-in-order).

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-field.f.key | key | `key` | text | yes | no | n/a: the field's own label, not a pointer | the label the AI gave the value, like "Notice period". One key appears once on a document, and is never the name of a Document Field (legal-repository-field.c.shown) | pm:request-2026-11-12-repository.md "and never repeats a Document Field" |
| legal-repository-field.f.value | value | `value` | text | yes | yes | n/a: words or a date, not an id | the value as found, or as a Legal user last saved it. At extraction a key with no value is not kept (legal-repository-field.r.only-pairs-with-a-value-show); since Atlas LB-872 a Legal user may clear a value, which stays blank rather than removing the field (legal-repository-field.r.a-cleared-pair-still-shows). A date value is held as a date and shown "D Mon YYYY". Marked personal: the AI decides what to pull out, so a value may name a person, such as a signatory or a notice contact | pm:request-2026-11-12-repository.md "Only pairs with a value are shown." · pm:answers.md "saving it clears the value" |
| legal-repository-field.f.read-value | value as read | `read` | text | yes | yes | n/a: words or a date, not an id | the value exactly as the field extractor read it from the document, kept when a Legal user changes legal-repository-field.f.value, so a click can tell whether the value is still close to what the passage says (legal-repository-field.r.an-edited-value-highlights-only-while-close). Not shown. Marked personal for the same reason as the value | pm:request-2026-11-12-repository.md "If the value does not change by much then we can show in the highlighted passage, basically more or less the same, but if it changes a lot then don't highlight. We would be tracking these field edits using the activity feature being built later" |
| legal-repository-field.f.kind | kind | `kind` | choice: text, date | yes | no | n/a: a choice, not an id | the kind of value the AI decided it is. It picks the editor: a text box for text, a calendar for a date | pm:request-2026-11-12-repository.md "reads it with legal knowledge and decides which key-value pairs are important, pulls them out, and decides each value's kind (text or date)." |
| legal-repository-field.f.source-passage | source sentence | `sourceSentence` | text | yes | yes | n/a: words, not an id | the sentence of the signed file the value was read from, as words, so the viewer can find and highlight it. Set once, by the add; an edit to the value does not change it. Marked personal: a sentence of a contract may name a person | pm:request-2026-11-12-repository.md "the passage the value was read from, and scrolls it into view." · proto:src/repository-data.js "return { key, kind, value, read: value, quote:" |

## 3. States
None: a custom field has no status. It exists while its document does, with a value from the
extractor until a Legal user clears it; a cleared one still exists, blank
(legal-repository-field.r.a-cleared-pair-still-shows, since Atlas LB-872).

## 4. Part-way states
None: nobody moves through a custom field over time, and nothing about it runs on a clock.

## 5. Part-way things that reach it
None: this thing has no part-way state.

## 6. Links it stores
None: a custom field is an item inside its document's list, so it stores no id and none is needed to
reach its document. A delete or the retention erase of the document takes the whole list with it,
and that answer lives on those action pages, not on a link row.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Correct the value of one custom field](../../answers/legal-repository-field-edit.md).

**Everything that reaches me.** Every action on another thing that changes this thing. The answer and its rule live on the page in the last column.

Nothing on another thing reaches it.

<!-- made by build.py: end -->

## 8. Conditions
| id | name | test, in plain words | source |
|---|---|---|---|
| legal-repository-field.c.shown | is shown | the custom field was found with a value at extraction (a value a Legal user cleared since still holds its key, blank, legal-repository-field.r.a-cleared-pair-still-shows), its key appears once on its document, and its key is not one of the seven Document Fields (no second "Counterparty" or "End date"). "Renewal" is not a Document Field, so a Renewal custom field shows (dec.2026-11-18.renewal-is-only-a-custom-field) | pm:request-2026-11-12-repository.md "Only pairs with a value are shown." · pm:request-2026-11-12-repository.md "and never repeats a Document Field" · pm:answers.md "Renewal - only add in custom field if present" |

## 9. Always-true rules

#### legal-repository-field.r.custom-fields-are-a-list-in-the-document · A document holds its custom fields as a list of its own
**The system shall** keep a document's custom fields as one list inside the document, each item holding its key, its kind, its value, the value as first read and the sentence it was read from, with no record or id of its own.

```rule
id: legal-repository-field.r.custom-fields-are-a-list-in-the-document
ears: ubiquitous
uses: [legal-repository-document.f.custom-fields, legal-repository-field.f.key, legal-repository-field.f.kind, legal-repository-field.f.value, legal-repository-field.f.read-value, legal-repository-field.f.source-passage]
cases: []
states: []
status: decided
decision: dec.2026-11-13.custom-fields-are-a-list-in-the-document
questions: []
examples: [legal-repository-field.x.an-nda-holds-three-fields]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Custom fields: one row each, or a list inside the document?"
  - pm:request-2026-11-12-repository.md "As per the design prototype"
  - pm:request-2026-11-12-repository.md "Its pushed, checked once"
  - proto:src/repository-data.js "return { key, kind, value, read: value, quote:"
  - proto:src/repository-data.js "created: at, updated: at, fields: kept, uploader: null };"
```

dec.2026-11-13.custom-fields-are-a-list-in-the-document records it. Hitansh Chandra settled the shape from his design prototype: the two proto: lines show the list and
its items. Only the shape is taken from the prototype; its sample documents and values are not rules.

```example
id: legal-repository-field.x.an-nda-holds-three-fields
rules: [legal-repository-field.r.custom-fields-are-a-list-in-the-document]
case: state
states: []
given:
  - a signed NDA states a term, a notice period and the governing law
when: it is added
then:
  - read back: the NDA holds one list of three custom fields, Term, Notice period and Governing law, in the order they appear in it
  - no custom field can be reached except through the NDA
proof: none
```

#### legal-repository-field.r.the-ai-decides-which-fields · The AI decides which key-value pairs a document has
**When** a document arrives, **the system shall** have the field extractor read it with legal knowledge, decide which key-value pairs are important, pull them out with their kind (text or date) and where each was read, and keep only those the document supports; there is no fixed list of keys.

```rule
id: legal-repository-field.r.the-ai-decides-which-fields
ears: event
uses: [legal-repository-field.f.key, legal-repository-field.f.kind, legal-repository-field.f.source-passage]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-field.x.an-msa-and-an-nda-differ]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "reads it with legal knowledge and decides which key-value pairs are important, pulls them out, and decides each value's kind (text or date)."
  - pm:request-2026-11-12-repository.md "Examples of what it may find: term, notice period, contract value, payment terms, liability cap, governing law."
```

A per-type settings screen that picks which custom fields apply is planned for later
(feat.repository-details.scope.field-settings-screen).

**A document not in English is read the same way.** Atlas LB-773, raised from the Repository
backend review on 2026-11-13: a key's label comes out in English, and its value is copied as the
document itself writes it, whatever language the document is in; the type matcher and the
Document Fields are read the same way too (legal-repository-document.r.type-is-matched-once-at-50-percent). pm:request-2026-11-13-repository-lb-771-and-lb-773.md "A" (Read the same way; custom field labels in English, values copied as the document writes them). q.legal-repository-import-not-in-english on legal-repository-import/check.md carries the same answer.

```example
id: legal-repository-field.x.an-msa-and-an-nda-differ
rules: [legal-repository-field.r.the-ai-decides-which-fields]
case: empty-input
states: []
given:
  - a signed MSA states a liability cap, payment terms and governing law
  - a signed mutual NDA states only a term and governing law
when: both are added
then:
  - the MSA has three custom fields: Liability cap, Payment terms, Governing law
  - the NDA has two: Term, Governing law
proof: none
```

#### legal-repository-field.r.renewal-is-a-custom-field-when-present · Renewal is kept as a custom field, only when the document says how it renews
**When** a document arrives, **the system shall** have the field extractor add a custom field with the key "Renewal" when, and only when, the document says how it renews or that it does not, its value in the document's own words; the extractor shall not sort it into Auto, Manual or None, and a document that says nothing of renewal gets no Renewal field.

```rule
id: legal-repository-field.r.renewal-is-a-custom-field-when-present
ears: event
uses: [legal-repository-field.f.key, legal-repository-field.f.source-passage]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-18.renewal-is-only-a-custom-field
questions: []
examples: [legal-repository-field.x.an-nda-says-how-it-renews]
proofs: []
sources:
  - pm:answers.md "Renewal - only add in custom field if present"
```

It is a custom field like any other: shown, highlighted and edited as legal-repository-field's other
rules say, and it decides neither the status nor the 7 years of keeping
(legal-repository-document.c.is-expired, legal-repository-document.c.past-seven-years).

```example
id: legal-repository-field.x.an-nda-says-how-it-renews
rules: [legal-repository-field.r.renewal-is-a-custom-field-when-present]
case: empty-input
states: []
given:
  - a signed NDA says "This Agreement renews automatically for successive 12-month terms unless either party gives 30 days' notice"
  - a signed DPA says nothing about renewal
when: both are added
then:
  - the NDA has a custom field Renewal, "renews automatically for successive 12-month terms unless either party gives 30 days' notice"
  - the DPA has no Renewal field
  - read back: on the NDA's details page, Renewal shows under Custom Fields, and Document Fields has no Renewal line
proof: none
```

#### legal-repository-field.r.only-pairs-with-a-value-show · Only pairs with a value show, each key once, in document order
**The system shall** show under "Custom Fields" only the custom fields for which legal-repository-field.c.shown holds, never one the extractor found blank, never one key twice, never a key that repeats a Document Field, in the order of the document's list, which is the order they appear in the document.

```rule
id: legal-repository-field.r.only-pairs-with-a-value-show
ears: ubiquitous
uses: [legal-repository-field.c.shown, legal-repository-document.f.custom-fields]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-field.x.governing-law-found-twice]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Only pairs with a value are shown."
  - pm:request-2026-11-12-repository.md "Nothing is shown blank."
  - pm:request-2026-11-12-repository.md "and never repeats a Document Field"
  - pm:request-2026-11-12-repository.md "They are ordered the way they appear in the document."
```

```example
id: legal-repository-field.x.governing-law-found-twice
rules: [legal-repository-field.r.only-pairs-with-a-value-show]
case: bad-input
states: []
given:
  - a DPA states its governing law on page 2 and again on page 9, names its End date, and has a "Contract value" heading with nothing after it
when: it is added and a Legal user opens it
then:
  - Custom Fields shows Governing law once, in its page-2 place
  - no custom field is called End date, and no Contract value line shows
proof: none
```

#### legal-repository-field.r.a-cleared-pair-still-shows · A custom field a Legal user clears still shows, blank
**While** a custom field's value was cleared by a Legal user (legal-repository-field.edit), **the system shall** keep showing its key under "Custom Fields", in its same place, with the same "—" placeholder any other empty field shows, and let an Editor fill it in again; this never applies to a pair the extractor found with no value, which legal-repository-field.r.only-pairs-with-a-value-show never adds in the first place.

```rule
id: legal-repository-field.r.a-cleared-pair-still-shows
ears: state
uses: [legal-repository-field.c.shown]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-16.a-cleared-custom-field-shows-blank
questions: [q.legal-repository-field-clear-a-text-value]
examples: [legal-repository-field.x.a-cleared-field-still-shows]
proofs: []
sources:
  - pm:answers.md "the field keeps showing with the same blank placeholder as other empty fields"
```

```example
id: legal-repository-field.x.a-cleared-field-still-shows
rules: [legal-repository-field.r.a-cleared-pair-still-shows]
case: empty-input
states: []
given:
  - a DPA's custom field Purpose reads "Data processing services", and its Payment date reads 1 Mar 2026
when: Ravi clears Purpose's box and saves, then clears Payment date with its calendar's Clear
then:
  - Purpose and Payment date still show under Custom Fields, in their same places, each with "—"
  - a key the extractor never found a value for still never appears at all
proof: none
```

#### legal-repository-field.r.values-are-edited-never-added-or-removed · People change values, never add or remove custom fields
**The system shall** let a Legal user change a custom field's value (legal-repository-field.edit), and shall offer no way to add a custom field or remove one in this version.

```rule
id: legal-repository-field.r.values-are-edited-never-added-or-removed
ears: ubiquitous
uses: [legal-repository-field.f.value]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-field.x.no-add-field-control]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "In this version people cannot add or remove custom fields."
```

```example
id: legal-repository-field.x.no-add-field-control
rules: [legal-repository-field.r.values-are-edited-never-added-or-removed]
case: who-may
states: []
given:
  - a Legal Admin has a document open whose custom fields miss its renewal notice period
when: they look under Custom Fields
then:
  - no control adds a field or removes one
  - each value there can be clicked and changed
proof: none
```

#### legal-repository-field.r.only-one-editor-is-open · Only one value editor is open at a time
**When** a Legal user opens a value editor while another is open, **the system shall** close the first one without saving it, so only one editor is ever open.

```rule
id: legal-repository-field.r.only-one-editor-is-open
ears: event
uses: []
cases: [input-while-busy]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-field.x.second-editor-closes-the-first]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "Only one editor is open at a time."
  - pm:request-2026-11-12-repository.md "Escape, Cancel or a click outside drops the change."
```

```example
id: legal-repository-field.x.second-editor-closes-the-first
rules: [legal-repository-field.r.only-one-editor-is-open]
case: input-while-busy
states: []
given:
  - a Legal user has typed "60 days" into Notice period's editor and not saved
when: they click Payment terms
then:
  - Notice period's editor closes and keeps its old value
  - Payment terms' editor opens
proof: none
```

#### legal-repository-field.r.a-click-highlights-the-source-passage · Clicking a custom field highlights where it was read
**When** a Legal user clicks a custom field, **the system shall** highlight, in the document on the right, the passage its value was read from, scroll it into view, and keep the highlight until another custom field is clicked, the open document changes by any means (the in-page switcher, the browser's Back or Forward buttons, or any other navigation to a different document), or the page is left; a Document Field highlights nothing, and no hint line shows under the document. A `.doc` document's own download card has nothing to highlight, so a click there says "Preview isn't available for this file, so nothing can be highlighted" (dec.2026-11-14.legal-repository-field-highlight-doc-file-kind-note).

```rule
id: legal-repository-field.r.a-click-highlights-the-source-passage
ears: event
uses: [legal-repository-field.f.source-passage]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-repository-field.x.liability-cap-on-page-7]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "the passage the value was read from, and scrolls it into view."
  - pm:request-2026-11-12-repository.md "The highlight stays until another custom field is clicked or the page is left."
  - pm:request-2026-11-12-repository.md "Document Fields do not highlight anything."
  - pm:request-2026-11-12-repository.md "There is no hint line under the document."
```

The highlight is screen state, not stored.

```example
id: legal-repository-field.x.liability-cap-on-page-7
rules: [legal-repository-field.r.a-click-highlights-the-source-passage]
case: state
states: []
given:
  - an MSA's Liability cap was read from clause 12.1 on page 7
when: a Legal user clicks Liability cap, then clicks End date
then:
  - page 7 scrolls into view with clause 12.1 highlighted
  - clicking End date leaves the highlight where it is
proof: none
```

#### legal-repository-field.r.an-edited-value-highlights-only-while-close · An edited value highlights its passage only while it stays close to what was read
**When** a Legal user clicks a custom field whose value was changed, **the system shall** highlight the passage it was read from only while the value is still close to the value read from the document (legal-repository-field.f.read-value) — a text similarity of 70% or more between the edited value and the value read — and highlight nothing once it has changed by more than that. Unchanged by this slice: `dec.2026-11-14.legal-repository-field-how-close-an-edit-is` records that the person's existing answer (`q.legal-repository-field-how-close-an-edit-is`) already settles this wording; `hp.closeto-vs-70-percent` (a mismatch between this wording and the server's shipped `closeTo` formula) is left for the PM team, not corrected by this slice.

```rule
id: legal-repository-field.r.an-edited-value-highlights-only-while-close
ears: event
uses: [legal-repository-field.f.source-passage, legal-repository-field.f.read-value, legal-repository-field.f.value]
cases: [changed-while-open]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-repository-field-how-close-an-edit-is]
examples: [legal-repository-field.x.notice-period-corrected-a-lot, legal-repository-field.x.a-typo-fixed]
proofs: []
sources:
  - pm:request-2026-11-12-repository.md "If the value does not change by much then we can show in the highlighted passage, basically more or less the same, but if it changes a lot then don't highlight. We would be tracking these field edits using the activity feature being built later"
  - pm:answers.md "a text similarity of 70% or more between the edited value and the value read"
```

How close is close is a text similarity of 70% or more between the edited value and the value read
(pm:answers.md "a text similarity of 70% or more between the edited value and the value read"). A
record of each edit is not kept now: it comes with the activity feature planned for later
(feat.repository-details.scope.change-history).

```example
id: legal-repository-field.x.notice-period-corrected-a-lot
rules: [legal-repository-field.r.an-edited-value-highlights-only-while-close]
case: state
states: []
given:
  - Payment terms was read as "30 days from invoice" from clause 9.1, and a Legal user changed it to "Quarterly in advance, by direct debit"
when: they click Payment terms
then:
  - nothing is highlighted in the document
proof: none
```

```example
id: legal-repository-field.x.a-typo-fixed
rules: [legal-repository-field.r.an-edited-value-highlights-only-while-close]
case: state
states: []
given:
  - Governing law was read as "Laws of England and Walse" from clause 20, and a Legal user corrected it to "Laws of England and Wales"
when: they click Governing law
then:
  - clause 20 is highlighted and scrolled into view
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: the list is written by legal-repository-document.add, together with its document; nobody adds an item by hand | pm:request-2026-11-12-repository.md "In this version people cannot add or remove custom fields." |
| update | legal-repository-field.edit | pm:request-2026-11-12-repository.md "Values can be edited (11.6)." |
| delete | n/a: nobody removes a custom field; they go only with their document's delete or retention erase, which takes the whole list | pm:request-2026-11-12-repository.md "In this version people cannot add or remove custom fields." |
| archive | n/a: a custom field has no archive | pm:request-2026-11-12-repository.md "In this version people cannot add or remove custom fields." |
| restore | n/a: nothing removes a custom field by itself, so there is nothing to restore | pm:request-2026-11-12-repository.md "In this version people cannot add or remove custom fields." |
| move | n/a: a custom field belongs to the one document it was read from | pm:request-2026-11-12-repository.md "the values extracted from this document (11.5)." |
| copy | n/a: a custom field is never copied | pm:request-2026-11-12-repository.md "In this version people cannot add or remove custom fields." |
| merge | n/a: custom fields are never merged; each key appears once per document | pm:request-2026-11-12-repository.md "and never repeats a Document Field" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| legal-repository-field.history.none | legal-repository-field.edit | none: an edit leaves no history, audit, log or activity row; the value before it is gone, though the list item still holds the value as first read. Only the document's Last updated moves (legal-repository-document.r.last-updated-moves-on-every-change). Change history is planned for later (feat.repository-details.scope.change-history) | n/a: no history row is written, so no field is copied into one | n/a: no history row exists | n/a: nothing is kept | pm:request-2026-11-12-repository.md "A history of changes is planned for later (13)." |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| legal-repository-field.keep.with-its-document | A custom field is kept as long as its document, and is erased with it: by a Legal user's delete, for good once the Undo message is off screen, or by the retention erase 7 years after the document's end (legal-repository-document.keep.seven-years-after-expiry). Its value may be personal, so both erases take it | n/a: no duty in goals-duties-cost.md names the Repository yet | pm:request-2026-11-12-repository.md "lets keep it 7 years long after expiry for now (might change later or can be configurable)" |

## 13. Conflicts
None: the sources agree.

## 14. Open questions

```question
id: q.legal-repository-field-is-its-own-row
blocks: [legal-repository-field.r.custom-fields-are-a-list-in-the-document, legal-repository-document.f.custom-fields]
ask: Are a document's custom fields one row each, or a list inside the document row? The person will settle it from a Repository design prototype that is not pushed yet (pm:request-2026-11-12-repository.md "As per the design prototype", pm:request-2026-11-12-repository.md "That prototype is yet to be pushed, you can have a look at it once pushed"); this waits on that prototype, and the shape is not taken from the old Vault prototype.
options: [one row each, naming the document, since the later per-type settings screen picks fields by key across documents; a list inside the document row]
recommended: one row each, naming the document, since the later per-type settings screen picks fields by key across documents
default_if_no_answer: wait
door: one-way
level: main
who: [product, engineering]
status: answered
answer: a list inside the document row — decided by Hitansh Chandra, pm:request-2026-11-12-repository.md "As per the design prototype" and pm:request-2026-11-12-repository.md "Its pushed, checked once"; the design prototype holds the list and its items, proto:src/repository-data.js "return { key, kind, value, read: value, quote:" and proto:src/repository-data.js "created: at, updated: at, fields: kept, uploader: null };"
```

```question
id: q.legal-repository-field-highlight-after-an-edit
blocks: [legal-repository-field.r.an-edited-value-highlights-only-while-close]
ask: After a Legal user changes a custom field's value, what does clicking it highlight?
options: [the passage the value was first read from; nothing, once the value no longer matches the file]
recommended: the passage the value was first read from
default_if_no_answer: the passage the value was first read from
door: two-way
level: edge
who: [product]
status: answered
answer: neither option as written — the passage while the value stays close to what was read, nothing once it changes a lot: pm:request-2026-11-12-repository.md "If the value does not change by much then we can show in the highlighted passage, basically more or less the same, but if it changes a lot then don't highlight. We would be tracking these field edits using the activity feature being built later"
```

```question
id: q.legal-repository-field-how-close-an-edit-is
blocks: [legal-repository-field.r.an-edited-value-highlights-only-while-close]
ask: An edited custom field still highlights its passage while its value stays close to what was read, and not once it changes a lot. How close is close?
options: [a text similarity of 70% or more between the edited value and the value read; the same words in any order; any edit stops the highlight]
recommended: a text similarity of 70% or more between the edited value and the value read
default_if_no_answer: a text similarity of 70% or more between the edited value and the value read
door: two-way
level: edge
who: [engineering]
status: answered
answer: a text similarity of 70% or more between the edited value and the value read — pm:answers.md "a text similarity of 70% or more between the edited value and the value read". Decided by Sujal Aggarwal, 2026-11-14
```
