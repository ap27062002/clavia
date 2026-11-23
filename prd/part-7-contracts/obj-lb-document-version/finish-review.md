---
id: obj-lb-document-version.finish-review
kind: action
thing: obj-lb-document-version
verb: domain
title: Finish a web review and save the reviewed text as a new version
feature: feat.web-review-redline.scope.finish-review
who_may: [actor.lawyer]
started_from: [screen.web-review.finish-review]
started_by: []
touches: [obj-lb-document-version.l.document]
writes_fields: [obj-lb-document-version.f.version-key, obj-lb-document-version.f.document, obj-lb-document-version.f.number, obj-lb-document-version.f.name, obj-lb-document-version.f.side, obj-lb-document-version.f.created-at, obj-lb-document-version.f.content, obj-lb-document-version.f.is-redline]
writes_history: []
edits_kinds: []
reads: [obj-lb-contract-review-clause]
ours: no-code-yet
status: draft
old_ids: []
---

# Finish a web review and save the reviewed text as a new version

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/obj-lb-document-version-finish-review.md](../../answers/obj-lb-document-version-finish-review.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A person presses Finish review on the web Review screen. Under the recommended answer to q.obj-lb-contract-review-clause-where-redline-work-is-saved, the reviewed text, with every accept, reject and edit in it, is saved as a new version of the contract's document, and no earlier version is changed. Until the Doc API answers (LB-76), the new version is text only; a .docx is made from it later. None of this is decided.

Today's screen has a different button, Complete review (fe:clavia/screens/ReviewScreen.tsx "Complete review"). It calls the review-complete automation, which refuses while any clause is ungraded and writes a first-pass summary; it saves no text (be:entities/WORKFLOW_DEFINITION/6ae1a2b0ee6a624e0e15f782_20.json "Completes the first pass of a contract review"). Whether Finish review is that button or a new one is q.obj-lb-document-version-finish-and-complete-review.

## 2. Rules

#### obj-lb-document-version.finish-review.r.finish-saves-a-new-version · Finish review saves the reviewed text as a new version
**When** a person presses Finish review, **the system shall** save the contract's reviewed text, with every accepted change and edit in it and every rejected change left out, as a new version of the contract's document, numbered one above the newest, and **shall not** change any earlier version. Where the text is taken from and what the version holds are not decided.

```rule
id: obj-lb-document-version.finish-review.r.finish-saves-a-new-version
ears: event
uses: [obj-lb-document-version.f.number, obj-lb-document-version.f.content]
cases: []
states: []
status: unknown
decision: none
questions: [q.obj-lb-contract-review-clause-where-redline-work-is-saved]
examples: [obj-lb-document-version.finish-review.x.v4-is-saved]
proofs: []
sources:
  - pm:request-2026-11-01-web-review-redline.md "Finish review."
```

#### obj-lb-document-version.finish-review.r.open-changes-are-asked-about · Finishing with open suggestions
**If** a person presses Finish review while some suggestions are still open, **the system shall** do what the PM decides. The recommended answer is to refuse, naming how many changes are still open, so nothing is saved with an undecided change in it.

```rule
id: obj-lb-document-version.finish-review.r.open-changes-are-asked-about
ears: unwanted
uses: [obj-lb-contract-review-clause.f.segments]
cases: []
states: []
status: unknown
decision: none
questions: [q.obj-lb-document-version-finish-and-complete-review]
examples: [obj-lb-document-version.finish-review.x.two-open-changes]
proofs: []
sources:
  - pm:request-2026-11-01-web-review-redline.md "Finish review."
```

#### obj-lb-document-version.finish-review.r.the-docx-comes-from-a-saved-version · Once the Doc API answers, the .docx is made from a saved version
**When** the Doc API answers again, **the system shall** make the .docx that is sent out from a saved version. Which version (the last one Finish review saved, or one a person picks) is not decided.

```rule
id: obj-lb-document-version.finish-review.r.the-docx-comes-from-a-saved-version
ears: event
uses: [obj-lb-document-version.f.content, obj-lb-document-version.f.file-name]
cases: [outside]
states: []
status: unknown
decision: none
questions: [q.obj-lb-document-version-which-version-becomes-the-docx]
examples: [obj-lb-document-version.finish-review.x.docx-from-v4]
proofs: []
sources:
  - pm:request-2026-11-01-web-review-redline.md "so they can be built while the Doc API (POST /api/doc, LB-76) is down"
  - fe:clavia/intake/CompareDialog.tsx "that automation reads both sides' text through `/api/doc`"
```

## 3. Examples

```example
id: obj-lb-document-version.finish-review.x.v4-is-saved
rules: [obj-lb-document-version.finish-review.r.finish-saves-a-new-version]
case: n/a: the happy path
states: []
given:
  - REQ-149's document has versions v1, v2 and v3, and v3 (theirs) is the one under review
  - every suggestion is accepted or rejected, and clause 6 was edited
when: a lawyer presses Finish review
then:
  - a new version v4 is saved, holding the reviewed text, with the accepted changes and the edit in it
  - v1, v2 and v3 are unchanged
  - read back: the contract page lists v4 as the newest version, and Review opened again shows v4's text
proof: none
```

```example
id: obj-lb-document-version.finish-review.x.two-open-changes
rules: [obj-lb-document-version.finish-review.r.open-changes-are-asked-about]
case: n/a: a refusal
states: []
given:
  - REQ-149 still has two open suggestion cards, both in clause 9
when: a lawyer presses Finish review
then:
  - under the recommended answer, nothing is saved, and the screen says two changes are still open
proof: none
```

```example
id: obj-lb-document-version.finish-review.x.docx-from-v4
rules: [obj-lb-document-version.finish-review.r.the-docx-comes-from-a-saved-version]
case: outside
states: []
given:
  - Finish review saved v4 of REQ-149's document while the Doc API was down, as text only
  - the Doc API now answers
when: a lawyer asks for the reviewed contract as a file to send
then:
  - under the recommended answer, a .docx is made from v4, and v4 is the version that goes out
  - read back: the contract page shows v4 with its file, and the file opens in Word with the text of v4
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| obj-lb-document-version.finish-review~obj-lb-document-version.l.document | obj-lb-document-version.l.document | unknown | the new version names the same document as the version under review; whether the document's own current-version number moves to it waits on q.obj-lb-contract-review-clause-where-redline-work-is-saved | q.obj-lb-contract-review-clause-where-redline-work-is-saved | unknown | see obj-lb-document-version.finish-review.r.finish-saves-a-new-version |

## 5. People part way through
None: a document version holds nobody part way through anything.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| obj-lb-document-version.finish-review.k.same-time | same-time | q.obj-lb-contract-review-clause-two-people-same-clause |
| obj-lb-document-version.finish-review.k.copy | copy | n/a: finishing makes one new version and copies no record |
| obj-lb-document-version.finish-review.k.outside | outside | obj-lb-document-version.finish-review.x.docx-from-v4 |
| obj-lb-document-version.finish-review.k.who-may | who-may | obj-lb-contract-review-clause.r.who-may-redline |
| obj-lb-document-version.finish-review.k.time | time | n/a: it takes effect at once |
| obj-lb-document-version.finish-review.k.changed-while-open | changed-while-open | obj-lb-contract-review-clause.r.a-stale-redline-is-refused |
| obj-lb-document-version.finish-review.k.input-while-busy | input-while-busy | n/a: not built yet; whether Finish review turns off while the save runs is the developers' call, under conv.not-built-yet |

## 7. Screen text that must match
None: the control is not built yet (`ours: no-code-yet`), so there are no words on a screen to match.

## 8. Open questions

```question
id: q.obj-lb-document-version-which-version-becomes-the-docx
blocks: [obj-lb-document-version.finish-review.r.the-docx-comes-from-a-saved-version]
ask: While the Doc API is down, Finish review can save the reviewed text only as text. When the Doc API answers again, a .docx can be made from a saved version. Which version is the one sent out to the other side?
options: [the newest version Finish review saved, made into a .docx when someone asks for the file, and earlier versions are never sent unless picked by hand (recommended); a person picks the version to send each time, from the version list; every version Finish review saved while the Doc API was down is turned into a .docx at once, and the newest is sent]
recommended: the newest version Finish review saved, made into a .docx when someone asks for the file, and earlier versions are never sent unless picked by hand
default_if_no_answer: wait
door: one-way
who: the PM team
status: open
answer: none
```

```question
id: q.obj-lb-document-version-finish-and-complete-review
blocks: [obj-lb-document-version.finish-review.r.open-changes-are-asked-about]
ask: Today's Review has Complete review, which refuses while any clause is ungraded and writes a first-pass summary, and saves no text. The redline adds Finish review, which saves the reviewed text as a new version. Are they one button or two, and may Finish review run while suggestions are still open?
options: [two buttons: Complete review stays for grading, Finish review saves the text, and Finish review refuses while any suggestion is open (recommended); one button: Finish review does both and refuses while any clause is ungraded or any suggestion is open; two buttons, and Finish review saves with open suggestions still marked in the text]
recommended: two buttons: Complete review stays for grading, Finish review saves the text, and Finish review refuses while any suggestion is open
default_if_no_answer: two buttons: Complete review stays for grading, Finish review saves the text, and Finish review refuses while any suggestion is open
door: two-way
who: the PM team
status: open
answer: none
```
