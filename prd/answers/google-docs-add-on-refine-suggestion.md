---
id: book.answer-google-docs-add-on-refine-suggestion
kind: generated
title: What happens when someone does this: Ask Clavia for other wording on a card in the Google Docs sidebar (Edit with AI)
status: generated
---

# What happens when: Ask Clavia for other wording on a card in the Google Docs sidebar (Edit with AI)

Action `google-docs-add-on.refine-suggestion`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-7-contracts/google-docs-add-on/refine-suggestion.md](../part-7-contracts/google-docs-add-on/refine-suggestion.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Edit with AI" on Clavia sidebar in Google Docs (target, no code yet: on each clause card).
- **Where the code starts it:** `screen.google-docs-sidebar.edit-with-ai`.
- **Its own rules:** 1 (1 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Not built yet (`ours: no-code-yet`). In the Google Docs sidebar, Edit with AI lets a person tell Clavia
how a card's wording should read instead. Clavia's answer replaces the wording on that card only; the
Google Doc changes only when the person then applies it (google-docs-add-on.apply-suggestion). The Word pane
does it through `Chargepoint || Refine With AI`
(fe:data/wordPlaybooks.ts "Chargepoint || Refine With AI"), which the sidebar would reuse.

(from [part-7-contracts/google-docs-add-on/refine-suggestion.md](../part-7-contracts/google-docs-add-on/refine-suggestion.md))

## 2. Rules it follows

#### google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card · Edit with AI rewrites the card's wording and writes nothing into the document
**When** someone allowed to apply sends Edit with AI from a sidebar card with their own words, **the system shall** send the clause and those words to the Word pane's refine automation, which reads the playbook's published version when it is called, and put Clavia's reworded position on that card alone, for as long as the sidebar is open, leaving the Google Doc as it was until the person applies; Send stays off while the words are blank.
- Status: decided.
- Example google-docs-add-on.refine-suggestion.x.ana-asks-for-a-shorter-cap: Given Ana ran the Mutual NDA playbook in the sidebar beside the Northwind NDA; the Liability card shows Fallback 1. When Ana presses Edit with AI, types "make the cap twelve months of fees" and sends it. Then the card shows Clavia's new Fallback 1 wording, and the Google Doc is unchanged; read back: the NDA in Google Docs still reads the Liability clause's old words until Ana applies.
- Example google-docs-add-on.refine-suggestion.x.clavia-gives-nothing-back: Given the same card. When Ana sends Edit with AI and Clavia gives back no wording. Then the card keeps Fallback 1's wording and says Edit with AI did not work.
- Example google-docs-add-on.refine-suggestion.x.a-blank-instruction: Given Ana opened Edit with AI on the Liability card. When Ana types only spaces. Then Send stays off, and the card keeps Fallback 1's wording.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **copy**: n/a, nothing is copied.
- **deleted-link**: [google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card](../part-7-contracts/google-docs-add-on/refine-suggestion.md) · Edit with AI rewrites the card's wording and writes nothing into the document (decided).
- **empty-input**: [google-docs-add-on.refine-suggestion.x.a-blank-instruction](../part-7-contracts/google-docs-add-on/refine-suggestion.md). Given Ana opened Edit with AI on the Liability card. When Ana types only spaces. Then Send stays off, and the card keeps Fallback 1's wording.
- **outside**: n/a, the call goes to the platform's own refine automation, and nothing is written to Google.
- **read-cap**: n/a, it reads one clause of one playbook.
- **same-time**: n/a, the new wording lives on this person's card only; another person's Edit with AI is on their own card.
- **server-check**: [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).
- **time**: [google-docs-add-on.refine-suggestion.r.edit-with-ai-rewrites-the-card](../part-7-contracts/google-docs-add-on/refine-suggestion.md) · Edit with AI rewrites the card's wording and writes nothing into the document (decided).
- **who-may**: [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [google-docs-add-on.r.who-may-use-the-sidebar](../part-7-contracts/google-docs-add-on/00-about.md) · Only the Legal access role may use the sidebar, checked on the server for every call (decided).

## 10. Open questions on the way

- [q.google-docs-add-on-refine-suggestion-same-as-word](../part-7-contracts/google-docs-add-on/refine-suggestion.md) (two-way door, answered): Does Edit with AI in the Google Docs sidebar work as in the Word pane: it sends the clause and what the person typed to the same refine automation, which reads the playbook's published version when it is called (fe:data/wordPlaybooks.ts "Edit with AI reads its published version by it."), so a playbook archived or republished since the run reaches it as Word's does; Send stays off while the instruction is blank; it shows the new wording on the card only, lasts while the sidebar is open, and writes nothing into the document until the person applies? If no answer: yes, as the Word pane.

See also: [the google-docs-add-on page](../part-7-contracts/google-docs-add-on/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
