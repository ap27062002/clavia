---
id: legal-template.reclaim-as-version
kind: action
thing: legal-template
verb: domain
title: Reclaim an editor session as a new template version
feature: feat.templates-library.scope.the-stored-record
who_may: [actor.editor-connector, timer.editor-idle]
started_from: [timer.editor-idle]
started_by: []
touches: []
writes_fields: [legal-template.f.editor-file, legal-template.f.versions, legal-template.f.field-list]
writes_history: []
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Reclaim an editor session as a new template version

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-reclaim-as-version.md](../../answers/legal-template-reclaim-as-version.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Not built yet (`ours: no-code-yet`). A session ends either by the file being closed, or by ten
idle minutes passing with Clavia hearing nothing back from it — the same threshold
[legal-document.reclaim-as-version](../legal-document/reclaim-as-version.md) uses for a document.
Either way, Clavia pulls the file's current contents in as a new version and clears the live
session off `legal-template.f.editor-file`. One thing a document's own reclaim never has to do: a
template's `{{key}}` blanks are load-bearing data other automations read, not just words on the
page, so this action also re-derives `legal-template.f.field-list` from whatever blanks the
edited paragraphs still contain.

## 2. Rules

#### legal-template.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version · A closed or idle editing session is saved as a new version
**When** a template's own editor file is closed, or ten idle minutes pass with nothing reaching Clavia from it, **the system shall** save the file's contents as a new version, naming the editor it came from and carrying the name of every admin who had the session open, and **shall** clear the session off the template, so its version list always reflects what the outside file last held.

```rule
id: legal-template.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version
ears: event
uses: [legal-template.f.editor-file, legal-template.f.versions]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder
questions: []
examples: [legal-template.reclaim-as-version.x.idle-session-becomes-a-version]
proofs: []
sources:
  - pm:answers.md "real version history, like documents"
  - pm:answers.md "10 minutes, the same for both SharePoint and Google Docs, as the 2026-10-30 spec already says"
```

#### legal-template.reclaim-as-version.r.field-list-is-re-derived-from-the-edited-paragraphs · The field list is rebuilt from whatever blanks the edited wording still names
**When** a session is reclaimed, **the system shall** scan the new version's paragraphs for every `{{key}}` token and rewrite `field-list` to match — keeping the label and the request-fact binding for a key that already existed, and adding a new entry with no binding, left as its own label in square brackets, for a key that does not — and **shall** drop any `field-list` entry whose key no longer appears anywhere in the paragraphs.

```rule
id: legal-template.reclaim-as-version.r.field-list-is-re-derived-from-the-edited-paragraphs
ears: event
uses: [legal-template.f.blocks, legal-template.f.field-list]
cases: [outside]
states: []
status: decided
decision: dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder
questions: [q.legal-template-reclaim-field-list-rederivation-ambiguity]
examples: [legal-template.reclaim-as-version.x.a-blank-is-renamed-in-word]
proofs: []
sources:
  - be:entities/ENTITY_TYPE/legal_template_12.json "fieldList"
  - be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_42.json "def fill = { String t -> (t ?: '').replaceAll"
```

**The one piece of this shape with no document-side precedent.** A document's own reclaim copies
whatever the file holds, verbatim, into a new version — there is no structured field list
underneath it to keep in step. A template's wording is data two other automations read by key
(`Legal Intake | Create Request`'s standard-template pick reads `request-type`, not this; it is
`Legal Document | Add` that reads `field-list` to fill a draft), so an edit in Word that adds,
removes or renames a `{{key}}` has to be reflected back into that list or the next draft made from
this template silently fills the wrong things, or nothing at all, for a blank Word now shows.

## 3. Examples

```example
id: legal-template.reclaim-as-version.x.idle-session-becomes-a-version
rules: [legal-template.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version]
case: n/a: an always-true rule, not a case
states: []
given:
  - Grace and Tom both have "Mutual NDA v2" open in Word, inside the library folder
  - neither has typed anything for 10 minutes
when: the idle timeout fires
then:
  - a new version is saved, named "Edited in Word", carrying both Grace's and Tom's names
  - the template's editor-file is cleared, so the band showing who had it open disappears
proof: none
```

```example
id: legal-template.reclaim-as-version.x.a-blank-is-renamed-in-word
rules: [legal-template.reclaim-as-version.r.field-list-is-re-derived-from-the-edited-paragraphs]
case: outside
states: []
given:
  - "Mutual NDA v2" has one blank, {{counterparty_name}}, bound to the counterparty's name
  - in Word, Grace renames every occurrence to {{counterparty_full_name}} and adds a new {{effective_date}}
when: the session is reclaimed as a new version
then:
  - field-list now has counterparty_full_name, with no binding this book's four known facts match, left as its own label in square brackets
  - field-list also gains effective_date, the same way
  - the old counterparty_name entry is dropped, since no paragraph names it any more
  - read back: reopening the template afterward shows field-list with counterparty_full_name and effective_date, and no counterparty_name entry at all
proof: none
```

## 4. Ripple
None: this action touches no link. It writes only the one template's own fields.

## 5. People part way through
None: this action is itself what ends the only part-way state this feature has — an open editing
session — rather than putting anybody into one.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.reclaim-as-version.k.same-time | same-time | legal-template.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version |
| legal-template.reclaim-as-version.k.copy | copy | n/a: reclaiming never copies a template; it adds one version to the one row the session was on |
| legal-template.reclaim-as-version.k.outside | outside | legal-template.reclaim-as-version.x.a-blank-is-renamed-in-word |
| legal-template.reclaim-as-version.k.who-may | who-may | n/a: no person calls this directly; it runs off the editor connector's own webhook or the idle timer, under actor.editor-connector and timer.editor-idle, not a person's own control |
| legal-template.reclaim-as-version.k.time | time | n/a: it takes effect the moment the connector or the timer fires |
| legal-template.reclaim-as-version.k.part-done | part-done | n/a: one write, the version and the re-derived field-list land together or not at all, the same atomicity the document side of this action assumes without asking |
| legal-template.reclaim-as-version.k.changed-while-open | changed-while-open | n/a: not built yet; the Templates screen's own reload behaviour after a write is not asked here |
| legal-template.reclaim-as-version.k.input-while-busy | input-while-busy | n/a: nothing on screen is "busy" waiting on this action; it runs off a timer, not a press |

## 7. Screen text that must match
None: this action is started by a timer and a connector webhook, not a screen control, so no
screen text describes it directly.

## 8. Open questions

```question
id: q.legal-template-reclaim-field-list-rederivation-ambiguity
blocks: [legal-template.reclaim-as-version.r.field-list-is-re-derived-from-the-edited-paragraphs]
ask: Re-deriving field-list from the edited paragraphs can meet a key this book's four known request facts do not match — today's rule already leaves that case as its own label in square brackets. But it can also meet a renamed key that is clearly meant to replace an old one (a typo fix, a reworded label) rather than a brand-new blank with no history. Should a rename be detected and the old binding and label carried forward, or does every changed key always start over as a fresh, unbound blank?
options: [every changed key starts over as a fresh, unbound blank; simplest, and matches what scanning the text alone can actually tell (recommended); detect a likely rename (same paragraph, similar position) and carry the old label and binding forward; add a stable per-blank id inside the paragraph markup itself, so a rename is unambiguous instead of guessed at]
recommended: every changed key starts over as a fresh, unbound blank; simplest, and matches what scanning the text alone can actually tell
default_if_no_answer: every changed key starts over as a fresh, unbound blank; simplest, and matches what scanning the text alone can actually tell
door: two-way
who: the PM, Apoorva Ankit
status: answered
answer: the developers' call — pm:answers.md "leave it for devs". None of the three listed options is chosen. This book asserts neither detection, nor the fresh-start default, nor a stable blank id: whoever builds this reclaim decides, and should record which way it goes
```
