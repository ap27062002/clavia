---
id: book.answer-legal-template-reclaim-as-version
kind: generated
title: What happens when someone does this: Reclaim an editor session as a new template version
status: generated
---

# What happens when: Reclaim an editor session as a new template version

Action `legal-template.reclaim-as-version`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/reclaim-as-version.md](../part-3-templates/legal-template/reclaim-as-version.md).

## In short

- **Who may:** Editor connector (`actor.editor-connector`), timer.editor-idle (`timer.editor-idle`).
- **Started from:** Editor connector (outside).
- **Where the code starts it:** `timer.editor-idle`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). A session ends either by the file being closed, or by ten
idle minutes passing with Clavia hearing nothing back from it — the same threshold
[legal-document.reclaim-as-version](../part-3-templates/legal-document/reclaim-as-version.md) uses for a document.
Either way, Clavia pulls the file's current contents in as a new version and clears the live
session off `legal-template.f.editor-file`. One thing a document's own reclaim never has to do: a
template's `{{key}}` blanks are load-bearing data other automations read, not just words on the
page, so this action also re-derives `legal-template.f.field-list` from whatever blanks the
edited paragraphs still contain.

(from [part-3-templates/legal-template/reclaim-as-version.md](../part-3-templates/legal-template/reclaim-as-version.md))

## 2. Rules it follows

#### legal-template.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version · A closed or idle editing session is saved as a new version
**When** a template's own editor file is closed, or ten idle minutes pass with nothing reaching Clavia from it, **the system shall** save the file's contents as a new version, naming the editor it came from and carrying the name of every admin who had the session open, and **shall** clear the session off the template, so its version list always reflects what the outside file last held.
- Status: decided.
- Example legal-template.reclaim-as-version.x.idle-session-becomes-a-version: Given Grace and Tom both have "Mutual NDA v2" open in Word, inside the library folder; neither has typed anything for 10 minutes. When the idle timeout fires. Then a new version is saved, named "Edited in Word", carrying both Grace's and Tom's names; the template's editor-file is cleared, so the band showing who had it open disappears.

#### legal-template.reclaim-as-version.r.field-list-is-re-derived-from-the-edited-paragraphs · The field list is rebuilt from whatever blanks the edited wording still names
**When** a session is reclaimed, **the system shall** scan the new version's paragraphs for every `{{key}}` token and rewrite `field-list` to match — keeping the label and the request-fact binding for a key that already existed, and adding a new entry with no binding, left as its own label in square brackets, for a key that does not — and **shall** drop any `field-list` entry whose key no longer appears anywhere in the paragraphs.
- Status: decided; answered: q.legal-template-reclaim-field-list-rederivation-ambiguity.
- Example legal-template.reclaim-as-version.x.a-blank-is-renamed-in-word: Given "Mutual NDA v2" has one blank, {{counterparty_name}}, bound to the counterparty's name; in Word, Grace renames every occurrence to {{counterparty_full_name}} and adds a new {{effective_date}}. When the session is reclaimed as a new version. Then field-list now has counterparty_full_name, with no binding this book's four known facts match, left as its own label in square brackets; field-list also gains effective_date, the same way; the old counterparty_name entry is dropped, since no paragraph names it any more; read back: reopening the template afterward shows field-list with counterparty_full_name and effective_date, and no counterparty_name entry at all.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, not built yet; the Templates screen's own reload behaviour after a write is not asked here.
- **copy**: n/a, reclaiming never copies a template; it adds one version to the one row the session was on.
- **input-while-busy**: n/a, nothing on screen is "busy" waiting on this action; it runs off a timer, not a press.
- **outside**: [legal-template.reclaim-as-version.x.a-blank-is-renamed-in-word](../part-3-templates/legal-template/reclaim-as-version.md). Given "Mutual NDA v2" has one blank, {{counterparty_name}}, bound to the counterparty's name; in Word, Grace renames every occurrence to {{counterparty_full_name}} and adds a new {{effective_date}}. When the session is reclaimed as a new version. Then field-list now has counterparty_full_name, with no binding this book's four known facts match, left as its own label in square brackets; field-list also gains effective_date, the same way; the old counterparty_name entry is dropped, since no paragraph names it any more; read back: reopening the template afterward shows field-list with counterparty_full_name and effective_date, and no counterparty_name entry at all.
- **part-done**: n/a, one write, the version and the re-derived field-list land together or not at all, the same atomicity the document side of this action assumes without asking.
- **same-time**: [legal-template.reclaim-as-version.r.a-closed-or-idle-session-becomes-a-version](../part-3-templates/legal-template/reclaim-as-version.md) · A closed or idle editing session is saved as a new version (decided).
- **time**: n/a, it takes effect the moment the connector or the timer fires.
- **who-may**: n/a, no person calls this directly; it runs off the editor connector's own webhook or the idle timer, under actor.editor-connector and timer.editor-idle, not a person's own control.

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

None.


## 10. Open questions on the way

- [q.legal-template-reclaim-field-list-rederivation-ambiguity](../part-3-templates/legal-template/reclaim-as-version.md) (two-way door, answered): Re-deriving field-list from the edited paragraphs can meet a key this book's four known request facts do not match — today's rule already leaves that case as its own label in square brackets. But it can also meet a renamed key that is clearly meant to replace an old one (a typo fix, a reworded label) rather than a brand-new blank with no history. Should a rename be detected and the old binding and label carried forward, or does every changed key always start over as a fresh, unbound blank? If no answer: every changed key starts over as a fresh, unbound blank; simplest, and matches what scanning the text alone can actually tell.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
