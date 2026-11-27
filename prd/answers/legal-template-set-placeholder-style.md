---
id: book.answer-legal-template-set-placeholder-style
kind: generated
title: What happens when someone does this: Choose how a template's placeholders look
status: generated
---

# What happens when: Choose how a template's placeholders look

Action `legal-template.set-placeholder-style`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/set-placeholder-style.md](../part-3-templates/legal-template/set-placeholder-style.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "Square brackets (default), Parentheses, Curly braces, Double braces or Merge fields, each with how it looks" on One template's page (ours: the Placeholder Style menu, one row each); the changed placeholders to <style> kind on Template activity events; the Curly braces: {Counterparty} kind on Template placeholder styles; the Double braces: {{Counterparty}} kind on Template placeholder styles; the Merge fields: «Counterparty» kind on Template placeholder styles; the Parentheses: (Counterparty) kind on Template placeholder styles; the Square brackets (default): [Counterparty] kind on Template placeholder styles; the action Change a template by asking Clavia in its conversation.
- **Where the code starts it:** `screen.template-page.placeholder-style-option`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in legal-template.s.open-in-word → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Under the Fields list on the template page, **Placeholder Style** offers five styles: Square brackets
(the default) [Counterparty], Parentheses (Counterparty), Curly braces {Counterparty}, Double braces
{{Counterparty}} and Merge fields «Counterparty»; the closed list is
kinds-legal-template-placeholder-style.md. The owner, a Legal Admin or an Editor picks one
(dec.2026-11-27.editors-edit-the-draft-directly), and every placeholder
of the template takes that look: in the wording, in its Word file and in documents drafted from it.
Clavia picks the style when it makes a template (conv.template-drafting.r.how-the-placeholder-style-is-set).
A field is a name in the template, not its brackets, so a style change changes no field
(legal-template-field.r.a-field-shows-as-a-placeholder-in-the-style). Nothing of it is built
(`ours: no-code-yet`).


**Word mode:** the style is part of the content, read only in Clavia; it changes only when someone asks
Clavia in the chat (legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat).

(from [part-3-templates/legal-template/set-placeholder-style.md](../part-3-templates/legal-template/set-placeholder-style.md))

## 2. Rules it follows

#### legal-template.set-placeholder-style.r.who-may · Who changes the placeholder style
**The system shall** let the owner, Legal Admins and Editors pick the placeholder style, each straight in the draft, and show it read only to a Commenter and everyone else who may not change the template.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia and in Word, wherever the company's edit mode lets the change be made (legal-template.c.wording-is-edited-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Uses the test [legal-template.c.is-read-only-for-the-person](../part-3-templates/legal-template/00-about.md) (is read only for this person): legal-template.c.may-change does not hold for the person: a Commenter, and everyone else who may see the template. They read the wording in Clavia and change nothing; a Commenter is not offered Open in Word (dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only)
- Example legal-template.set-placeholder-style.x.lena-sees-the-style: Given Lena is a Commenter on "DPA (EU)", whose style is Square brackets. When Lena opens Fields. Then Placeholder Style reads Square brackets and opens no choice; a pick Lena sends straight to the server is refused.
- Example legal-template.set-placeholder-style.x.roger-picks-curly-braces: Given "Vendor MSA" uses Square brackets and has [Customer] in 4 places and [Fee] in 2. When Roger Bennett, a Legal Admin, picks Curly braces under the Fields list. Then every place reads {Customer} and {Fee}; Activity's top line reads "You changed placeholders to Curly braces"; Fields still lists Customer and Fee, used in 4 places and 2; read back: Roger downloads "Vendor MSA" as a .docx; its blanks read {Customer} and {Fee}.

#### legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder · The style restyles every placeholder
**When** the owner, a Legal Admin or an Editor picks a style under the Fields list, **the system shall** save it at once, show every placeholder of the template in that style, in the wording, in its Word file and in documents drafted from it, write the Activity line "changed placeholders to <style>", move Last updated, and leave the owner, the status, the share list and the conversation as they were.
- Status: decided.
- Example legal-template.set-placeholder-style.x.roger-picks-curly-braces: Given "Vendor MSA" uses Square brackets and has [Customer] in 4 places and [Fee] in 2. When Roger Bennett, a Legal Admin, picks Curly braces under the Fields list. Then every place reads {Customer} and {Fee}; Activity's top line reads "You changed placeholders to Curly braces"; Fields still lists Customer and Fee, used in 4 places and 2; read back: Roger downloads "Vendor MSA" as a .docx; its blanks read {Customer} and {Fee}.

#### legal-template.set-placeholder-style.r.an-editors-pick-goes-into-the-draft · An Editor's style pick goes into the draft
**When** an Editor picks a style, **the system shall** restyle every placeholder at once, as legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder says, and make no suggestion of it.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia and in Word, wherever the company's edit mode lets the change be made (legal-template.c.wording-is-edited-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template.set-placeholder-style.x.matt-picks-merge-fields-directly: Given the company edits templates in Clavia; Matt Rivera is an Editor of "DPA (EU)", which uses Square brackets. When Matt picks Merge fields. Then every placeholder reads «Name» at once, and no suggestion waits; read back: Roger reopens the page; the wording shows merge fields, and Activity reads "Matt Rivera changed placeholders to Merge fields".

#### legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat · In Word mode the style changes only through the chat
**While** the company edits templates in Word (legal-template.c.wording-is-edited-in-word), **the system shall** show Placeholder Style read only in Clavia, for everyone, the owner and Legal Admins too, and refuse on the server a pick sent from the page; the style changes only when someone asks Clavia in the chat, and the new look syncs into an open Word file at once (legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks).
- Status: decided.
- Uses the test [legal-template.c.wording-is-edited-in-word](../part-3-templates/legal-template/00-about.md) (the content is edited in Word): the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then the template's content in Clavia, its wording, fields, placeholders, placeholder style and suggestions, is read only, for the owner and Legal Admins too; content changes are made in Word or by asking Clavia in the chat, and Open in Word opens Word (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia). When it is `clavia`, the template is edited in Clavia's own .docx editor and through the chat, and Open in Word becomes Download (dec.2026-11-27.templates-are-edited-in-word-or-in-clavia). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). While the company's SharePoint connection is missing or has dropped, the mode counts as `clavia` until it is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it
- Example legal-template.set-placeholder-style.x.style-changes-while-grace-is-in-word: Given the company edits templates in Word; Grace has "Mutual NDA" open in Word, its blanks reading [Counterparty]; Roger has its page open in Clavia. When Roger finds Placeholder Style read only, and asks Clavia in the chat "use double braces". Then Grace's open file reads {{Counterparty}} at once, without her closing it; read back: Grace closes Word and opens it again; it still reads {{Counterparty}}, and so does the template page after a reload.

#### legal-template.set-placeholder-style.r.a-read-only-template-keeps-its-style · A read-only template keeps its style
**If** the template is Archived, or an older version is on show, **then the system shall** show Placeholder Style read only and refuse a pick that arrives anyway.
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Example legal-template.set-placeholder-style.x.old-msa-style-is-read-only: Given "Old MSA" is Archived. When Roger opens Fields. Then Placeholder Style opens no choice, and a pick sent straight to the server is refused.
- Example legal-template.set-placeholder-style.x.roger-picks-curly-braces: Given "Vendor MSA" uses Square brackets and has [Customer] in 4 places and [Fee] in 2. When Roger Bennett, a Legal Admin, picks Curly braces under the Fields list. Then every place reads {Customer} and {Fee}; Activity's top line reads "You changed placeholders to Curly braces"; Fields still lists Customer and Fee, used in 4 places and 2; read back: Roger downloads "Vendor MSA" as a .docx; its blanks read {Customer} and {Fee}.

#### legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks · An open Word file, and two picks at once
**When** the style changes while someone has the template open in Word, which in Word mode is only when Clavia sets it on an ask and, just after a switch to Clavia mode, may be a person's pick, **the system shall** sync the new style into the open Word file at once (legal-template.edit-with-chat.r.while-someone-has-it-open-in-word); **when** two people pick a style at once, **the system shall** keep the later pick.
- Status: decided.
- Example legal-template.set-placeholder-style.x.style-changes-while-grace-is-in-word: Given the company edits templates in Word; Grace has "Mutual NDA" open in Word, its blanks reading [Counterparty]; Roger has its page open in Clavia. When Roger finds Placeholder Style read only, and asks Clavia in the chat "use double braces". Then Grace's open file reads {{Counterparty}} at once, without her closing it; read back: Grace closes Word and opens it again; it still reads {{Counterparty}}, and so does the template page after a reload.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Has the template open in Word on legal-template** (`legal-template.s.open-in-word`): **keep**. The person in Word keeps working; their open file shows the new style, set by Clavia on an ask, at once.
  - Rule [legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks](../part-3-templates/legal-template/set-placeholder-style.md) · An open Word file, and two picks at once (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- changed placeholders to <style> (kind.legal-template-activity.placeholder-style-changed): the changed placeholders to <style> kind on Template activity events. Home: [kind.legal-template-activity.placeholder-style-changed](../part-3-templates/kinds-legal-template-activity.md).
- Curly braces: {Counterparty} (kind.legal-template-placeholder-style.curly): the Curly braces: {Counterparty} kind on Template placeholder styles. Home: [kind.legal-template-placeholder-style.curly](../part-3-templates/kinds-legal-template-placeholder-style.md).
- Double braces: {{Counterparty}} (kind.legal-template-placeholder-style.double): the Double braces: {{Counterparty}} kind on Template placeholder styles. Home: [kind.legal-template-placeholder-style.double](../part-3-templates/kinds-legal-template-placeholder-style.md).
- Merge fields: «Counterparty» (kind.legal-template-placeholder-style.merge): the Merge fields: «Counterparty» kind on Template placeholder styles. Home: [kind.legal-template-placeholder-style.merge](../part-3-templates/kinds-legal-template-placeholder-style.md).
- Parentheses: (Counterparty) (kind.legal-template-placeholder-style.parentheses): the Parentheses: (Counterparty) kind on Template placeholder styles. Home: [kind.legal-template-placeholder-style.parentheses](../part-3-templates/kinds-legal-template-placeholder-style.md).
- Square brackets (default): [Counterparty] (kind.legal-template-placeholder-style.square): the Square brackets (default): [Counterparty] kind on Template placeholder styles. Home: [kind.legal-template-placeholder-style.square](../part-3-templates/kinds-legal-template-placeholder-style.md).

History types it writes, and the triggers that listen to them:

- changed placeholders to <style> (kind.legal-template-activity.placeholder-style-changed). Triggers that listen: none.

## 6. History rows it writes

- [legal-template.history.placeholder-style-changed](../part-3-templates/legal-template/00-about.md): one row of kind kind.legal-template-activity.placeholder-style-changed: who, when, and the new style. Copies: legal-template.f.placeholder-style. Name readable after the target is deleted: yes: the row keeps the style it copied. Kept for: unknown q.legal-template-activity-store-and-keep.
- A person's history row of type changed placeholders to <style> (kind.legal-template-activity.placeholder-style-changed); see [kind.legal-template-activity.placeholder-style-changed](../part-3-templates/kinds-legal-template-activity.md).

## 7. Other cases

- **changed-while-open**: [legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks](../part-3-templates/legal-template/set-placeholder-style.md) · An open Word file, and two picks at once (decided).
- **copy**: n/a, a style change copies nothing; a clone copies the style (legal-template.clone).
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: n/a, the style is one of five choices, one always picked (Square brackets by default); there is no empty choice.
- **locked**: [legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat](../part-3-templates/legal-template/set-placeholder-style.md) · In Word mode the style changes only through the chat (decided).
- **outside**: n/a, the style is saved on the template; its own Word file takes it at once while open (legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks), or when it is next made or opened, and nothing else outside the app changes.
- **same-time**: [legal-template.set-placeholder-style.r.an-open-word-file-and-two-picks](../part-3-templates/legal-template/set-placeholder-style.md) · An open Word file, and two picks at once (decided).
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: n/a, the style saves at once.
- **who-may**: [legal-template.set-placeholder-style.r.who-may](../part-3-templates/legal-template/set-placeholder-style.md) · Who changes the placeholder style (decided).

## 8. Where the screen says something else

- screen.template-page.placeholder-style-option shows: Square brackets (default) [Counterparty] · Parentheses (Counterparty) · Curly braces {Counterparty} · Double braces {{Counterparty}} · Merge fields «Counterparty». What really happens: the pick changes how every placeholder looks, never which fields exist; typing in square brackets keeps making placeholders whichever style is picked (rule [legal-template.set-placeholder-style.r.the-style-restyles-every-placeholder](../part-3-templates/legal-template/set-placeholder-style.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-template-activity-store-and-keep](../part-3-templates/legal-template/00-about.md) (one-way door, open): Where are a template's Activity lines kept, what may each copy, and how long do they stay? The draft-made line names a counterparty, which may be a person. If no answer: wait.
- [q.legal-template-placeholder-style-open-points](../part-3-templates/legal-template/set-placeholder-style.md) (two-way door, answered): The request says who picks a placeholder style and what it restyles. It does not say whether an Editor may pick one, what an open Word file shows, or what two picks at once give. If no answer: an Editor's pick is a suggestion, as every Editor change is; an open Word file keeps the old look until its session closes; the later of two picks is kept.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
