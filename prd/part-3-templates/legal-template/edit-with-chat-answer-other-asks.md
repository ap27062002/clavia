---
id: legal-template.edit-with-chat-answer-other-asks
kind: action
thing: legal-template
verb: domain
title: Answer the other asks in a template's conversation
feature: feat.template-edit-with-chat.scope.asks
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: []
started_by: [legal-template.start-editing-with-chat]
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: [legal-template.edit-with-chat.r.ask-change-a-detail -> legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail, legal-template.edit-with-chat.r.ask-several-changes -> legal-template.edit-with-chat-answer-other-asks.r.ask-several-changes, legal-template.edit-with-chat.r.ask-a-question-about-the-template -> legal-template.edit-with-chat-answer-other-asks.r.ask-a-question-about-the-template, legal-template.edit-with-chat.r.ask-use-a-files-wording -> legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording, legal-template.edit-with-chat.r.ask-undo -> legal-template.edit-with-chat-answer-other-asks.r.ask-undo, legal-template.edit-with-chat.r.ask-unclear-which-clause-or-field -> legal-template.edit-with-chat-answer-other-asks.r.ask-unclear-which-clause-or-field, legal-template.edit-with-chat.r.ask-make-a-document -> legal-template.edit-with-chat-answer-other-asks.r.ask-make-a-document, legal-template.edit-with-chat.r.ask-something-unrelated -> legal-template.edit-with-chat-answer-other-asks.r.ask-something-unrelated, legal-template.edit-with-chat.r.ask-something-clavia-never-does -> legal-template.edit-with-chat-answer-other-asks.r.ask-something-clavia-never-does, legal-template.edit-with-chat.r.ask-not-understood -> legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood, legal-template.edit-with-chat.x.asked-to-publish-share-and-change-the-owner -> legal-template.edit-with-chat-answer-other-asks.x.asked-to-publish-share-and-change-the-owner, legal-template.edit-with-chat.x.set-the-language-to-german -> legal-template.edit-with-chat-answer-other-asks.x.set-the-language-to-german, legal-template.edit-with-chat.x.whats-our-cap -> legal-template.edit-with-chat-answer-other-asks.x.whats-our-cap, legal-template.edit-with-chat.x.use-the-termination-clause-from-this -> legal-template.edit-with-chat-answer-other-asks.x.use-the-termination-clause-from-this, legal-template.edit-with-chat.x.undo-after-roger-typed -> legal-template.edit-with-chat-answer-other-asks.x.undo-after-roger-typed, legal-template.edit-with-chat.x.which-notice-period -> legal-template.edit-with-chat-answer-other-asks.x.which-notice-period, legal-template.edit-with-chat.x.draft-one-for-brightwell -> legal-template.edit-with-chat-answer-other-asks.x.draft-one-for-brightwell, legal-template.edit-with-chat.x.make-it-better -> legal-template.edit-with-chat-answer-other-asks.x.make-it-better, legal-template.edit-with-chat.k.part-done -> legal-template.edit-with-chat-answer-other-asks.k.part-done, legal-template.edit-with-chat.k.empty-input -> legal-template.edit-with-chat-answer-other-asks.k.empty-input, legal-template.edit-with-chat.t.detail-set -> legal-template.edit-with-chat-answer-other-asks.t.detail-set, legal-template.edit-with-chat.t.translate-or-label -> legal-template.edit-with-chat-answer-other-asks.t.translate-or-label, legal-template.edit-with-chat.t.which-section -> legal-template.edit-with-chat-answer-other-asks.t.which-section, legal-template.edit-with-chat.t.put-back -> legal-template.edit-with-chat-answer-other-asks.t.put-back, legal-template.edit-with-chat.t.whose-words -> legal-template.edit-with-chat-answer-other-asks.t.whose-words, legal-template.edit-with-chat.t.make-a-document -> legal-template.edit-with-chat-answer-other-asks.t.make-a-document, legal-template.edit-with-chat.t.something-unrelated -> legal-template.edit-with-chat-answer-other-asks.t.something-unrelated, legal-template.edit-with-chat.t.not-understood -> legal-template.edit-with-chat-answer-other-asks.t.not-understood]
---

# Answer the other asks in a template's conversation

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-edit-with-chat-answer-other-asks.md](../../answers/legal-template-edit-with-chat-answer-other-asks.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-29.split-edit-with-chat, the asks that change a detail, bundle several changes, ask a question, use a file's wording, undo, are unclear, or are not Clavia's to do are an action of their own, run by legal-template.start-editing-with-chat.

## 2. Rules

### What Clavia does with each kind of ask

#### legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail · Change Type, Language, Jurisdiction or Placeholder Style
**When** the person asks to change the Type, Language, Jurisdiction or Placeholder Style, **the system shall** set it as Details does, by starting legal-template.set-detail or legal-template.set-placeholder-style, and reply "Type set to Data Processing Agreement." and the like, a type by its full name as Details shows it (legal-template.edit-with-chat-answer-other-asks.t.detail-set); **when** the new Language is not the language the wording is in, it shall first ask, on a needed question card (kind.template-card.translate-or-only-the-label), "The wording is in English. Translate it into German, make it bilingual, or only change the label?" (legal-template.edit-with-chat-answer-other-asks.t.translate-or-label): Translate and make it bilingual go on as legal-template.start-reworking-with-chat.r.ask-translate-or-bilingual, and only the label sets Language alone.

```rule
id: legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail
ears: event
uses: [legal-template.f.type, legal-template.f.language, legal-template.f.jurisdiction, legal-template.f.placeholder-style]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-answer-other-asks.x.set-the-language-to-german]
sources:
  - pm:request-2026-11-26-templates.md "Sets it, as in Details"
  - pm:request-2026-11-26-templates.md "Language: setting it to another language than the wording is in asks first:"
  - pm:request-2026-11-26-templates.md "The wording is in English. Translate it into German, make it bilingual, or only change the label?"
  - pm:answers.md "long for both"
```

#### legal-template.edit-with-chat-answer-other-asks.r.ask-several-changes · Several changes in one message
**When** one message asks several changes, **the system shall** make all of them, each as its own row of this section says, and reply with one line per change; a change that its row refuses (a taken name) is said in its own line, and the other changes are still made.

```rule
id: legal-template.edit-with-chat-answer-other-asks.r.ask-several-changes
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: [part-done]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-change-wording-and-fields.x.fields-in-one-message]
sources:
  - pm:request-2026-11-26-templates.md "Does all of them; lists each"
  - pm:request-2026-11-26-templates.md "One line per change"
```

#### legal-template.edit-with-chat-answer-other-asks.r.ask-a-question-about-the-template · A question about the template is answered; nothing changes
**When** the person asks a question about the template ("what's our cap?", "where's the governing law?"), **the system shall** answer it, highlight the place in the template beside the chat, change nothing, and end the reply with no "Saved…" line.

```rule
id: legal-template.edit-with-chat-answer-other-asks.r.ask-a-question-about-the-template
ears: event
uses: [legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-answer-other-asks.x.whats-our-cap]
sources:
  - pm:request-2026-11-26-templates.md "Answers; highlights the place; changes nothing"
  - pm:request-2026-11-26-templates.md "Answer, no"
```

#### legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording · Use a file's wording
**When** the person attaches a file and asks to use some of its wording ("use the termination clause from this"), **the system shall** read the file (PDF, DOC or DOCX), take only what is asked, make its deal values fields (conv.template-drafting.r.never-keeps-deal-values), and reply as for a reword, or as for an added clause when it adds one.

```rule
id: legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-answer-other-asks.x.use-the-termination-clause-from-this]
sources:
  - pm:request-2026-11-26-templates.md "Reads it (PDF, DOC, DOCX); takes what is asked; deal values become fields"
  - pm:request-2026-11-26-templates.md "As for a reword or add"
```

#### legal-template.edit-with-chat-answer-other-asks.r.ask-undo · Undo puts back Clavia's last change, unless someone changed it since
**When** the person asks to undo ("undo that", "put it back"), **the system shall** put the draft back as it was before Clavia's last change and reply "Put back <section> as it was." (legal-template.edit-with-chat-answer-other-asks.t.put-back); **if** someone has changed those paragraphs since, **then the system shall** first ask, on one needed question card (kind.template-card.whose-words), "<Name> changed <section> since. Which should stay?" (legal-template.edit-with-chat-answer-other-asks.t.whose-words), Their words (Recommended) · The version before my change (B10.4's words).

```rule
id: legal-template.edit-with-chat-answer-other-asks.r.ask-undo
ears: complex
uses: [legal-template.f.blocks]
cases: [same-time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-card-words-differ]
examples: [legal-template.edit-with-chat-answer-other-asks.x.undo-after-roger-typed]
sources:
  - pm:request-2026-11-26-templates.md "Puts back the draft as it was before Clavia's last change, if nobody has changed those paragraphs since; otherwise asks which to keep"
  - pm:request-2026-11-26-templates.md "Put back <section> as it was."
  - pm:request-2026-11-26-templates.md "changed <section> since. Which should stay?"
  - pm:answers.md "B10.4 for Replace a field and the Undo clash, with "
```

#### legal-template.edit-with-chat-answer-other-asks.r.ask-unclear-which-clause-or-field · Unclear which clause or field: Clavia asks which
**When** a change could apply to more than one place, **the system shall** ask, on one needed question card (kind.template-card.which-part), "Which section do you mean?" (legal-template.edit-with-chat-answer-other-asks.t.which-section), with up to four likely sections by name and Something else, and change nothing until it is answered.

```rule
id: legal-template.edit-with-chat-answer-other-asks.r.ask-unclear-which-clause-or-field
ears: event
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-answer-other-asks.x.which-notice-period]
sources:
  - pm:request-2026-11-26-templates.md "Which section do you mean?"
  - pm:request-2026-11-26-templates.md "up to four likely sections by name, + Something else."
```

#### legal-template.edit-with-chat-answer-other-asks.r.ask-make-a-document · Make a document: nothing is done to the template
**If** the person asks for a document from the template ("draft one for Brightwell"), **then the system shall** do nothing to the template and reply "This chat changes the template. To make a document from it, use Use Template once it's published." (legal-template.edit-with-chat-answer-other-asks.t.make-a-document).

```rule
id: legal-template.edit-with-chat-answer-other-asks.r.ask-make-a-document
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-words-that-name-use-template]
examples: [legal-template.edit-with-chat-answer-other-asks.x.draft-one-for-brightwell, legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "Does nothing to the template"
  - pm:request-2026-11-26-templates.md "This chat changes the template. To make a document from it, use Use Template once it's published."
  - pm:answers.md "keep the request's words; Use Template is the Intake part's screen, as it already stands"
```

#### legal-template.edit-with-chat-answer-other-asks.r.ask-something-unrelated · Something unrelated: nothing is done
**If** the person asks something unrelated to the template ("review this NDA"), **then the system shall** do nothing and reply "This chat changes the <name> template. For that, start a new chat." (legal-template.edit-with-chat-answer-other-asks.t.something-unrelated).

```rule
id: legal-template.edit-with-chat-answer-other-asks.r.ask-something-unrelated
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-answer-other-asks.x.draft-one-for-brightwell]
sources:
  - pm:request-2026-11-26-templates.md "This chat changes the <name> template. For that, start a new chat."
```

#### legal-template.edit-with-chat-answer-other-asks.r.ask-something-clavia-never-does · Publish, approval, archive, delete, share, owner or status: Clavia does nothing
**If** the person asks Clavia to publish, send for approval, archive, delete, share, change the owner or change the status, **then the system shall** do nothing and reply with who can do it and where, as conv.template-drafting.r.never-publishes-or-manages-a-template says, in the words of legal-template.start-editing-with-chat.t.publish-owner, .t.publish-anyone-else, .t.archive-or-delete, .t.share, .t.change-owner and .t.status.

```rule
id: legal-template.edit-with-chat-answer-other-asks.r.ask-something-clavia-never-does
ears: unwanted
uses: [legal-template.f.status, legal-template.f.owner, legal-template-version.publish, legal-template.archive, legal-template.delete, legal-template.share]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-answer-other-asks.x.asked-to-publish-share-and-change-the-owner, legal-template.edit-with-chat-land-the-change.x.make-confidentiality-mutual]
sources:
  - pm:request-2026-11-26-templates.md "**Publish, send for approval, archive, delete, share, change owner or status**"
```

#### legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood · Not understood at all: nothing changes
**If** Clavia cannot tell what to change, **then the system shall** change nothing, reply "I couldn't tell what to change. Say which clause or field, and what it should say." (legal-template.edit-with-chat-answer-other-asks.t.not-understood), and offer suggestions under the reply (conv.template-drafting.r.up-to-three-suggestions).

```rule
id: legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood
ears: unwanted
uses: [legal-template.f.blocks]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.edit-with-chat-answer-other-asks.x.make-it-better]
sources:
  - pm:request-2026-11-26-templates.md "I couldn't tell what to change. Say which clause or field, and what it should say."
  - pm:request-2026-11-26-templates.md "+ suggestions"
```

## 3. Examples

```example
id: legal-template.edit-with-chat-answer-other-asks.x.asked-to-publish-share-and-change-the-owner
rules: [legal-template.edit-with-chat-answer-other-asks.r.ask-something-clavia-never-does, legal-template.edit-with-chat-land-the-change.r.the-owner-and-share-list-are-left-alone]
case: who-may
states: [legal-template.s.draft]
given:
  - Grace owns "Mutual NDA"; Matt Rivera is its Editor
when: Grace types "publish it", and Matt types "publish it", "share it with Nora", "make me the owner" and "set it to Published"
then:
  - to Grace: "Use Publish above the template when it reads right."
  - to Matt: "Only Grace or a Legal Admin can publish this template.", "Use Share to add people.", "A template's owner can't be changed.", "Status changes are made from the template's status, not in this chat."
  - nothing is published, shared or changed
  - read back: Mutual NDA after a reload is still a Draft owned by Grace, shared only with Matt
proof: none
```

```example
id: legal-template.edit-with-chat-answer-other-asks.x.set-the-language-to-german
rules: [legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail]
case: happy
states: [legal-template.s.draft]
given:
  - "Customer MSA" is worded in English, type MSA
when: Grace types "set the type to DPA", then "set the language to German"
then:
  - the first reply reads "Type set to Data Processing Agreement."
  - the second asks "The wording is in English. Translate it into German, make it bilingual, or only change the label?"; she picks only the label
  - read back: Details after a reload show Type Data Processing Agreement and Language German, and the wording is still English
proof: none
```

```example
id: legal-template.edit-with-chat-answer-other-asks.x.whats-our-cap
rules: [legal-template.edit-with-chat-answer-other-asks.r.ask-a-question-about-the-template]
case: happy
states: [legal-template.s.published]
given:
  - "Customer MSA" caps liability at 12 months of fees, in clause 9
when: Grace types "what's our cap?"
then:
  - Clavia answers that clause 9 caps it at 12 months of fees and highlights clause 9; the reply has no "Saved…" line
  - read back: the template's Last updated after a reload has not moved
proof: none
```

```example
id: legal-template.edit-with-chat-answer-other-asks.x.use-the-termination-clause-from-this
rules: [legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording]
case: happy
states: [legal-template.s.draft]
given:
  - Grace attaches "Harbor MSA – signed.pdf", whose termination clause names Harbor Retail Ltd and 60 days
when: she types "use the termination clause from this"
then:
  - Clavia takes only the termination clause; "Harbor Retail Ltd" becomes [Customer], and the reply reads as for a reword: "Changed Termination: …"
  - read back: the template's termination clause after a reload holds no "Harbor"
proof: none
```

```example
id: legal-template.edit-with-chat-answer-other-asks.x.undo-after-roger-typed
rules: [legal-template.edit-with-chat-answer-other-asks.r.ask-undo]
case: same-time
states: [legal-template.s.draft]
given:
  - Clavia's last change, on Grace's ask, rewrote Indemnity; Roger Bennett has since typed in its second paragraph
when: Grace types "undo that"
then:
  - the card asks "Roger Bennett changed Indemnity since. Which should stay?" with Their words (Recommended) and the version before Clavia's change
  - she picks the version before; the reply reads "Put back Indemnity as it was."
  - had nobody changed it since, it would be put back with no card
  - read back: Indemnity after a reload reads as it did before Clavia's change
proof: none
```

```example
id: legal-template.edit-with-chat-answer-other-asks.x.which-notice-period
rules: [legal-template.edit-with-chat-answer-other-asks.r.ask-unclear-which-clause-or-field]
case: bad-input
states: [legal-template.s.draft]
given:
  - "Supply Agreement" has a notice period in Termination, Renewal and Notices
when: Grace types "make the notice period 60 days"
then:
  - the card asks "Which section do you mean?" with Termination, Renewal, Notices and Something else; nothing changes until she answers
  - read back: after she picks Renewal, the template after a reload has 60 days in Renewal only
proof: none
```

```example
id: legal-template.edit-with-chat-answer-other-asks.x.draft-one-for-brightwell
rules: [legal-template.edit-with-chat-answer-other-asks.r.ask-make-a-document, legal-template.edit-with-chat-answer-other-asks.r.ask-something-unrelated]
case: bad-input
states: [legal-template.s.published]
given:
  - Grace is in the conversation of "Customer MSA"
when: she types "draft one for Brightwell", then "review this NDA"
then:
  - the replies read "This chat changes the template. To make a document from it, use Use Template once it's published." and "This chat changes the Customer MSA template. For that, start a new chat."
  - nothing changes
proof: none
```

```example
id: legal-template.edit-with-chat-answer-other-asks.x.make-it-better
rules: [legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood]
case: bad-input
states: [legal-template.s.draft]
given:
  - Grace is in the conversation of "Mutual NDA"
when: she types "hmm, better"
then:
  - the reply reads "I couldn't tell what to change. Say which clause or field, and what it should say." with suggestions under it; nothing changes
proof: none
```

## 4. Ripple
None: it sets no link row of this book. The flow's ripple rows are on its starter, legal-template.start-editing-with-chat.

## 5. People part way through
None: it is a part of the run its starter, legal-template.start-editing-with-chat, begins, and that page answers for people part way through.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.edit-with-chat-answer-other-asks.k.part-done | part-done | legal-template.edit-with-chat-answer-other-asks.r.ask-several-changes |
| legal-template.edit-with-chat-answer-other-asks.k.empty-input | empty-input | n/a: an empty box cannot be sent (chat-thread.ask), so no edit starts with no words; words Clavia cannot read as a change are legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood |
| legal-template.edit-with-chat-answer-other-asks.k.same-time | same-time | legal-template.edit-with-chat-answer-other-asks.r.ask-undo |
| legal-template.edit-with-chat-answer-other-asks.k.copy | copy | n/a: an edit changes one template; copying is legal-template.clone, and a new template for another country or language is legal-template.start-reworking-with-chat |
| legal-template.edit-with-chat-answer-other-asks.k.outside | outside | conv.template-drafting.r.what-the-model-is-given |
| legal-template.edit-with-chat-answer-other-asks.k.who-may | who-may | legal-template.edit-with-chat-answer-other-asks.r.ask-something-clavia-never-does |
| legal-template.edit-with-chat-answer-other-asks.k.time | time | n/a: the change is made when Clavia's reply ends; nothing waits on a clock |
| legal-template.edit-with-chat-answer-other-asks.k.deleted-link | deleted-link | legal-template.start-editing-with-chat.r.a-deleted-templates-chat-takes-no-change |
| legal-template.edit-with-chat-answer-other-asks.k.server-check | server-check | legal-template.start-editing-with-chat.r.who-may-send |
| legal-template.edit-with-chat-answer-other-asks.k.outside-value | outside-value | conv.template-drafting.r.what-the-model-is-given |
| legal-template.edit-with-chat-answer-other-asks.k.outside-must-not-hold | outside-must-not-hold | conv.template-drafting.r.search-words-hold-no-client-data |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.edit-with-chat-answer-other-asks.t.detail-set | screen.bot-turn | Type set to Data Processing Agreement. | the detail is set as in Details, and Details shows it | legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail | yes |
| legal-template.edit-with-chat-answer-other-asks.t.translate-or-label | screen.question-card | The wording is in English. Translate it into German, make it bilingual, or only change the label? | asked before Language is set to a language the wording is not in; only the label changes Language alone | legal-template.edit-with-chat-answer-other-asks.r.ask-change-a-detail | yes |
| legal-template.edit-with-chat-answer-other-asks.t.which-section | screen.question-card | Which section do you mean? | up to four likely sections by name and Something else; nothing changes until it is answered | legal-template.edit-with-chat-answer-other-asks.r.ask-unclear-which-clause-or-field | yes |
| legal-template.edit-with-chat-answer-other-asks.t.put-back | screen.bot-turn | Put back <section> as it was. | the section reads as before Clavia's last change | legal-template.edit-with-chat-answer-other-asks.r.ask-undo | yes |
| legal-template.edit-with-chat-answer-other-asks.t.whose-words | screen.question-card | <Name> changed <section> since. Which should stay? Their words (Recommended) · The version before my change | asked when someone changed the paragraphs since Clavia's change (legal-template.edit-with-chat-answer-other-asks.r.ask-undo); B10.4's words are used, not B3.4's "As it was before my change" | kind.template-card.whose-words | yes |
| legal-template.edit-with-chat-answer-other-asks.t.make-a-document | screen.bot-turn | This chat changes the template. To make a document from it, use Use Template once it's published. | nothing is done to the template; Use Template itself is the Intake part's (section 12 of the request, 2026-11-27), as it already stands; the words are kept, Hitansh Chandra's answer of 2026-11-27 (q.legal-template-words-that-name-use-template) | legal-template.edit-with-chat-answer-other-asks.r.ask-make-a-document | yes |
| legal-template.edit-with-chat-answer-other-asks.t.something-unrelated | screen.bot-turn | This chat changes the <name> template. For that, start a new chat. | nothing is done; New Chat in the rail starts another chat | legal-template.edit-with-chat-answer-other-asks.r.ask-something-unrelated | yes |
| legal-template.edit-with-chat-answer-other-asks.t.not-understood | screen.bot-turn | I couldn't tell what to change. Say which clause or field, and what it should say. | nothing changes; suggestions show under the reply | legal-template.edit-with-chat-answer-other-asks.r.ask-not-understood | yes |

## 8. Open questions

```question
id: q.legal-template-words-that-name-use-template
blocks: [legal-template.edit-with-chat-answer-other-asks.r.ask-make-a-document, legal-template.edit-with-chat-answer-other-asks.t.make-a-document, conv.template-drafting.r.edge-not-a-template]
ask: Two of the request's lines send the person to Use Template: Edit with Chat's reply "This chat changes the template. To make a document from it, use Use Template once it's published.", and the It isn't a template question, "a reusable template, or one document from a template (Use Template)?". On 2026-11-27 Use Template (section 12) went to the Intake part, as it already stands, so no page of Templates draws it. Keep the words?
options: [keep the request's words; Use Template is the Intake part's screen, as it already stands (recommended) | name Intake instead, for example "To make a document from it, start a request in Intake once it's published." | leave the second sentence out of the reply, and ask only "a reusable template, or one document?"]
recommended: keep the request's words; Use Template is the Intake part's screen, as it already stands
default_if_no_answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "keep the request's words; Use Template is the Intake part's screen, as it already stands"
door: two-way
level: edge
who: [product]
status: answered
answer: none
```

Recommended because they are the request's own words, and the screen they name is Intake's as it
already stands (today's Create Draft, screen.template-page.create-draft); the same was asked and kept
for the Settings words (q.legal-template-settings-words-before-settings).
