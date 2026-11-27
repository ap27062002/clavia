---
id: book.answer-legal-template-update
kind: generated
title: What happens when someone does this: Type into a template's wording, or rename it
status: generated
---

# What happens when: Type into a template's wording, or rename it

Action `legal-template.update`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/update.md](../part-3-templates/legal-template/update.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "Rename" on One template's page (ours: Name ▾, first; Enter keeps, Escape puts the old name back); "the template's name, as the title of the document" on One template's page (ours: the top of the wording; Enter moves to the first paragraph); "the wording, laid out as its Word file; read only for everyone while the company edits templates in Word (legal-template.update.r.the-wording-follows-the-edit-mode)" on One template's page (ours: the middle of the page, page by page); the Edit in Clavia kind on Where templates are edited.
- **Where the code starts it:** `screen.template-page.wording`, `screen.template-page.title`, `screen.template-page.rename`.
- **Its own rules:** 16 (14 decided, 2 removed).
- **Linked things it reaches:** 2 rows. **People part way through:** 1 rows.
- **At a glance:** legal-template-comment.l.template → keep; legal-template-suggestion.l.template → keep; people in legal-template.s.open-in-word → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

On the template page the wording sits in the middle, laid out as its Word file
(legal-template.r.the-wording-is-laid-out-as-its-word-file). Whether anyone types in it at all is the
company's edit mode: in Clavia mode it is typed here, and in Word mode it is read only here and edited
in Word (legal-template.update.r.the-wording-follows-the-edit-mode). In Clavia mode the owner and Legal Admins type straight
into it; there is no Save button, and each change saves a moment after typing stops, into the draft
(legal-template.r.every-change-goes-into-the-draft). Typing in the title renames the template, as Name ▾
→ Rename does. An Editor's typing and renames are suggestions instead (legal-template-suggestion.create);
a Commenter and everyone else read only. Typing a name in brackets makes a placeholder
(legal-template-field.add). Nothing of it is built (`ours: no-code-yet`).

Until 26 Nov this page was "edit or approve": a legal admin edited a template that took effect at once,
and approved it by setting it live. Under dec.2026-11-26.owner-or-legal-admin-publishes and
dec.2026-11-26.word-edits-go-into-the-draft, approving is now Publish (legal-template-version.publish),
and every edit waits in the draft until then; the old rules stay below as removed.

(from [part-3-templates/legal-template/update.md](../part-3-templates/legal-template/update.md))

## 2. Rules it follows

#### legal-template.update.r.who-may · Who changes the wording and the name, and how
**The system shall** let the owner and Legal Admins change a template's wording and name directly, take every change an Editor makes as a suggestion, and let a Commenter and everyone else read only, changing nothing; a call from anyone else is refused on the server.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): legal-template.c.may-manage holds and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Uses the test [legal-template.c.is-read-only-for-the-person](../part-3-templates/legal-template/00-about.md) (is read only for this person): neither legal-template.c.may-change nor legal-template.c.may-suggest holds for the person: a Commenter, and everyone else who may see the template. They read the wording and change nothing
- Example legal-template.update.x.lena-types-nothing: Given Lena is a Commenter on the Draft "DPA (EU)"; Priya, Non-legal, has no share on the Published "Mutual NDA (UK)". When Lena types in clause 2 of "DPA (EU)", and Priya types in the title of "Mutual NDA (UK)". Then neither keystroke goes in, and no suggestion is made; a save call Lena sends straight to the server is refused and the draft is unchanged.
- Example legal-template.update.x.roger-fixes-clause-4: Given "Mutual NDA (UK)" is Published at v4, last updated on 24 Sep; Roger Bennett is a Legal Admin; the company edits templates in Clavia. When on 3 Nov at 14:05 Roger types "thirty" over "30" in clause 4 and stops. Then the change saves with no Save button and no mark; Details reads "v5 · v4 published"; its owner, status and share list are as before; read back: Roger goes back to the list and it reads Last updated "Today, 14:05"; Priya makes a draft with Use Template and gets v4's "30".

#### legal-template.update.r.the-wording-follows-the-edit-mode · The wording is typed in Clavia only in Clavia mode
**While** the company edits templates in Word (legal-template.c.wording-is-edited-in-word), **the system shall** show every template's wording read only in Clavia, for the owner and Legal Admins too, take no typing in it and refuse on the server a wording change sent from the page, and send the person to Open in Word to change it; every other control that changes the template still works in Clavia and syncs into an open Word file (legal-template.r.in-word-mode-only-typing-moves-to-word), and the changes Clavia makes on an ask still land. **While** the company edits templates in Clavia, **the system shall** take typing as legal-template.update.r.the-owner-and-legal-admins-type-straight-in and legal-template.update.r.an-editors-typing-is-a-suggestion say.
- Status: decided.
- Uses the test [legal-template.c.wording-is-edited-in-word](../part-3-templates/legal-template/00-about.md) (the wording is edited in Word): the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then no one types in a template's wording in Clavia, and Open in Word opens Word; when it is `clavia`, the wording is typed in Clavia and Open in Word becomes Download (dec.2026-11-27.templates-are-edited-in-word-or-in-clavia). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). While the company's SharePoint connection is missing or has dropped, the mode counts as `clavia` until it is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): legal-template.c.may-manage holds and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Example legal-template.update.x.word-mode-keeps-roger-out-of-the-wording: Given the company edits templates in Word; Roger Bennett owns "Mutual NDA (UK)". When Roger clicks into clause 4 on the template page and types, and then sends a wording change straight to the server. Then the wording takes no typing, and Open in Word in the header is how he changes it; the change sent to the server is refused, and the draft is as it was; read back: Roger reloads the page; clause 4 reads as before.
- Example legal-template.update.x.roger-fixes-clause-4: Given "Mutual NDA (UK)" is Published at v4, last updated on 24 Sep; Roger Bennett is a Legal Admin; the company edits templates in Clavia. When on 3 Nov at 14:05 Roger types "thirty" over "30" in clause 4 and stops. Then the change saves with no Save button and no mark; Details reads "v5 · v4 published"; its owner, status and share list are as before; read back: Roger goes back to the list and it reads Last updated "Today, 14:05"; Priya makes a draft with Use Template and gets v4's "30".

#### legal-template.update.r.the-owner-and-legal-admins-type-straight-in · The owner and Legal Admins type straight into the wording
**While** the company edits templates in Clavia, **when** the owner or a Legal Admin types in the wording of a template that is not read only, **the system shall** put the change straight into the draft, with no mark, and leave the published version as it was until the next Publish.
- Status: decided.
- Uses the test [legal-template.c.wording-is-edited-in-word](../part-3-templates/legal-template/00-about.md) (the wording is edited in Word): the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then no one types in a template's wording in Clavia, and Open in Word opens Word; when it is `clavia`, the wording is typed in Clavia and Open in Word becomes Download (dec.2026-11-27.templates-are-edited-in-word-or-in-clavia). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). While the company's SharePoint connection is missing or has dropped, the mode counts as `clavia` until it is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): legal-template.c.may-manage holds and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft
- Uses the test [legal-template.c.has-unpublished-changes](../part-3-templates/legal-template/00-about.md) (has unpublished changes): the template has a published version, and either Clavia has saved a newer version since (legal-template-version.r.each-clavia-change-saves-a-version) or a change has been saved to its draft since the last Publish, to its wording, fields, name, type, language, jurisdiction or placeholder style, since a version holds all of them (dec.2026-11-27.a-version-holds-the-details-too): its Last updated is later than that version's published on. Then Details reads "v5 · v4 published", the Publish button reads Publish with "vN has changes. New documents are still created from vM", and the next Publish puts the latest version in use (legal-template-version.publish). Worked out when read; nothing stores it
- Example legal-template.update.x.roger-fixes-clause-4: Given "Mutual NDA (UK)" is Published at v4, last updated on 24 Sep; Roger Bennett is a Legal Admin; the company edits templates in Clavia. When on 3 Nov at 14:05 Roger types "thirty" over "30" in clause 4 and stops. Then the change saves with no Save button and no mark; Details reads "v5 · v4 published"; its owner, status and share list are as before; read back: Roger goes back to the list and it reads Last updated "Today, 14:05"; Priya makes a draft with Use Template and gets v4's "30".

#### legal-template.update.r.an-editors-typing-is-a-suggestion · An Editor's typing becomes a suggested change
**While** the company edits templates in Clavia, **when** an Editor types in the wording, **the system shall** make each change a suggested change of theirs (legal-template-suggestion.create) and leave the draft as it was.
- Status: decided.
- Uses the test [legal-template.c.wording-is-edited-in-word](../part-3-templates/legal-template/00-about.md) (the wording is edited in Word): the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then no one types in a template's wording in Clavia, and Open in Word opens Word; when it is `clavia`, the wording is typed in Clavia and Open in Word becomes Download (dec.2026-11-27.templates-are-edited-in-word-or-in-clavia). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). While the company's SharePoint connection is missing or has dropped, the mode counts as `clavia` until it is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Example legal-template.update.x.matt-suggests-thirty-days: Given Matt Rivera is an Editor of "Mutual NDA (UK)". When Matt types "thirty" over "30" in clause 4. Then "30" shows struck through and "thirty" marked, as Matt's suggestion; the draft still reads "30"; read back: Roger reopens the template and sees Matt's mark on clause 4; Lena, a Commenter, sees "30" and no mark.

#### legal-template.update.r.typing-saves-a-moment-after-it-stops · Typing saves a moment after it stops
**When** typing in the wording or the title stops for a moment, **the system shall** save what was typed, with no Save button, move the template's Last updated to that moment, and change nothing else of the template: not its owner, its status, its share list or its conversation.
- Status: decided.
- Example legal-template.update.x.roger-fixes-clause-4: Given "Mutual NDA (UK)" is Published at v4, last updated on 24 Sep; Roger Bennett is a Legal Admin; the company edits templates in Clavia. When on 3 Nov at 14:05 Roger types "thirty" over "30" in clause 4 and stops. Then the change saves with no Save button and no mark; Details reads "v5 · v4 published"; its owner, status and share list are as before; read back: Roger goes back to the list and it reads Last updated "Today, 14:05"; Priya makes a draft with Use Template and gets v4's "30".

#### legal-template.update.r.typing-in-the-title-renames · Typing in the title renames the template
**When** the owner or a Legal Admin types in the template's title, or picks Name ▾ → Rename and edits the name in the header, **the system shall** rename the template, keep the new name on Enter and put the old one back on Escape, and show "Renamed". When a name another Published template has is checked is legal-template.update.r.when-a-new-name-is-checked.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): legal-template.c.may-manage holds and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft
- Example legal-template.update.x.grace-renames-from-name-menu: Given Grace owns the Draft "Mutual NDA"; "Mutual NDA (UK)" is Published. When Grace picks Name ▾ → Rename, types "Mutual NDA (UK)" and presses Enter. Then the message says "Renamed"; nothing is refused, since a draft may hold any name; read back: Grace reloads the list; the row reads "Mutual NDA (UK)", and only Publish will refuse the name.

#### legal-template.update.r.when-a-new-name-is-checked · A draft's new name is checked at Publish
**When** a template that is not Published is renamed, on its page (the title or Name ▾ → Rename) or by asking Clavia in Edit with Chat, **the system shall** keep the new name, whatever other templates are called, and check it against the other Published templates' names at Publish, which refuses a taken name (legal-template-version.publish.r.a-taken-name-is-refused); a rename of a Published template is checked at once (legal-template.update.r.renaming-a-published-template).
- Status: decided.
- Uses the test [legal-template.c.name-is-free](../part-3-templates/legal-template/00-about.md) (the name is free): no other Published template has the same name, compared ignoring upper and lower case and spaces at the ends. A Draft or Archived template's name never counts. Tested at Publish for a template that is not Published, whether renamed on its page or by asking Clavia in Edit with Chat, so a draft may hold any name until then (legal-template.update.r.when-a-new-name-is-checked); tested at once when a Published template is renamed (legal-template.update.r.renaming-a-published-template)
- Example legal-template.update.x.one-name-two-ways: Given "Mutual NDA (UK)" is Published; Grace owns two Drafts, "Mutual NDA" and "Supplier NDA". When Grace renames "Mutual NDA" to "Mutual NDA (UK)" in its title, and in "Supplier NDA"'s Edit with Chat asks Clavia "Rename it to Mutual NDA (UK)". Then both renames are kept: the title shows "Renamed" and Clavia's reply names the new name; when Grace presses Publish v1 on either, the box says "Another published template is called Mutual NDA (UK). Rename this one before publishing."; read back: Grace reloads the list on Draft; both rows read "Mutual NDA (UK)".

#### legal-template.update.r.renaming-a-published-template · A Published template is never renamed to another Published template's name
**If** the owner or a Legal Admin renames a Published template to the name of another Published template, compared ignoring case and spaces at the ends, **then the system shall** refuse the rename at once, put the old name back and say "A template with that name already exists."; a rename to a free name is kept in the draft, shown on the template page, and the template goes on being listed and offered under its published version's name until the next Publish.
- Status: decided.
- Uses the test [legal-template.c.name-is-free](../part-3-templates/legal-template/00-about.md) (the name is free): no other Published template has the same name, compared ignoring upper and lower case and spaces at the ends. A Draft or Archived template's name never counts. Tested at Publish for a template that is not Published, whether renamed on its page or by asking Clavia in Edit with Chat, so a draft may hold any name until then (legal-template.update.r.when-a-new-name-is-checked); tested at once when a Published template is renamed (legal-template.update.r.renaming-a-published-template)
- Example legal-template.update.x.saas-msa-renamed-to-a-published-name: Given "SaaS MSA" and "Vendor MSA" are both Published at v4. When Roger Bennett, a Legal Admin, renames "SaaS MSA" to "Vendor MSA" in its title and presses Enter. Then the rename is refused at once: the title reads "SaaS MSA" again and "A template with that name already exists." shows; read back: Roger reloads the template page; its title reads "SaaS MSA", and the list on Published holds one "Vendor MSA".

#### legal-template.update.r.an-editors-rename-is-a-suggestion · An Editor's rename is a suggestion
**When** an Editor types in the title or uses Rename, **the system shall** make the new name a suggested change of theirs, and leave the template's name as it was until the owner or a Legal Admin accepts it.
- Status: decided.
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Example legal-template.update.x.matt-suggests-a-new-name: Given Matt Rivera is an Editor of "DPA (EU)". When Matt types "DPA (EU, processors)" in the title. Then the name stays "DPA (EU)", and Matt's suggestion to rename it waits for Roger; read back: Roger reopens the page and sees Matt's suggested name on the title; the list still reads "DPA (EU)".

#### legal-template.update.r.enter-in-the-title-and-in-a-paragraph · Enter in the title and in a paragraph
**When** a person who may change the wording presses Enter, **the system shall** move from the title to the first paragraph, and in a paragraph start a new paragraph.
- Status: decided.
- Example legal-template.update.x.roger-adds-a-paragraph: Given Roger has his cursor at the end of the title of "DPA (EU)". When he presses Enter, moves to the end of clause 1 and presses Enter again, then types "Sub-processors.". Then the first Enter moves to the first paragraph; the second starts a new paragraph after clause 1; read back: Roger reloads the page; "Sub-processors." is its own paragraph after clause 1.

#### legal-template.update.r.read-only-takes-no-typing · A read-only template takes no typing
**If** the template is Archived, or an older version is on show, **then the system shall** take no typing, rename or paste in the wording or the title, for anyone, and a call that arrives anyway is refused and changes nothing.
- Status: decided.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Example legal-template.update.x.roger-on-v3: Given Roger is looking at v3 of "Mutual NDA (UK)" under the band "Viewing v3 · 5 Sep 2026 · Roger Bennett". When he types in clause 2 and in the title. Then nothing goes in; Back to latest brings the draft back, where he may type.
- Example legal-template.update.x.roger-fixes-clause-4: Given "Mutual NDA (UK)" is Published at v4, last updated on 24 Sep; Roger Bennett is a Legal Admin; the company edits templates in Clavia. When on 3 Nov at 14:05 Roger types "thirty" over "30" in clause 4 and stops. Then the change saves with no Save button and no mark; Details reads "v5 · v4 published"; its owner, status and share list are as before; read back: Roger goes back to the list and it reads Last updated "Today, 14:05"; Priya makes a draft with Use Template and gets v4's "30".

#### legal-template.update.r.a-blank-name-puts-the-old-one-back · A name left empty puts the old one back
**If** the name is emptied in the title or in Rename and the person presses Enter or leaves it, **then the system shall** put the old name back and save nothing.
- Status: decided.
- Example legal-template.update.x.grace-empties-the-name: Given Grace owns "SoW (US)". When she clears the title and clicks into clause 1. Then the title reads "SoW (US)" again and nothing is saved.
- Example legal-template.update.x.grace-renames-from-name-menu: Given Grace owns the Draft "Mutual NDA"; "Mutual NDA (UK)" is Published. When Grace picks Name ▾ → Rename, types "Mutual NDA (UK)" and presses Enter. Then the message says "Renamed"; nothing is refused, since a draft may hold any name; read back: Grace reloads the list; the row reads "Mutual NDA (UK)", and only Publish will refuse the name.

#### legal-template.update.r.two-people-in-one-paragraph · Two people typing in one paragraph
**When** two people's saves of the same paragraph arrive one after the other, both typing in Clavia in Clavia mode or both in the one Word file in Word mode, or, just after the mode is switched, one typing in Clavia and one in a Word session opened before the switch (legal-intake-settings.set-template-edit-mode.r.someone-is-editing-when-it-is-switched), **the system shall** keep each paragraph's own last save, show it to the other at once, and save the other paragraphs of each person as they are. Outside the moments after a switch, no one types in Clavia while the mode is Word, and no one is in Word while it is Clavia (legal-template.update.r.the-wording-follows-the-edit-mode).
- Status: decided; answered: q.legal-template-update-same-time.
- Uses the test [legal-template.c.wording-is-edited-in-word](../part-3-templates/legal-template/00-about.md) (the wording is edited in Word): the company's template edit mode (legal-intake-settings.f.template-edit-mode) is `word`. Then no one types in a template's wording in Clavia, and Open in Word opens Word; when it is `clavia`, the wording is typed in Clavia and Open in Word becomes Download (dec.2026-11-27.templates-are-edited-in-word-or-in-clavia). An empty setting counts as Clavia (legal-intake-settings.set-template-edit-mode.r.the-mode-before-anyone-sets-it). While the company's SharePoint connection is missing or has dropped, the mode counts as `clavia` until it is back (legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint). Read when the template page is read; nothing on the template stores it
- Example legal-template.update.x.grace-and-roger-in-clause-7: Given Grace owns "SoW (US)" and Roger is a Legal Admin; both have clause 7 open. When Grace's save of clause 7 lands, then Roger's a second later; Grace also changed clause 2. Then clause 7 reads as Roger typed it, and Grace sees it change at once; read back: Grace reloads the page; clause 7 is Roger's and clause 2 is hers.
- Example legal-template.update.x.roger-types-while-grace-is-in-word: Given the company edited templates in Word, and Grace has "SoW (US)" open in Word in Editing; Ana, a Legal Admin, has just switched the mode to Edit in Clavia, so Grace's session goes on and Roger now types in clause 3 in Clavia. When Grace's Word session closes with a change to clause 9 only. Then the draft has Roger's clause 3 and Grace's clause 9; read back: Roger reloads the page and sees both.

#### legal-template.update.r.a-save-and-its-suggestion-marks-land-together · A save and the marks it puts on waiting suggestions land together
**If** a save of typing fails, or would write the draft but not the "The text changed since this was suggested" mark on a waiting suggestion it changes the text of, **then the system shall** leave the draft and every suggestion as they were before that save and say the change was not saved.
- Status: decided.
- Example legal-template.update.x.the-mark-cannot-be-written: Given Matt Rivera's suggestion waits on clause 4 of "Mutual NDA (UK)"; the server will fail the write of the suggestion's mark. When Roger Bennett types "thirty" over "30" in clause 4 and stops. Then clause 4 still reads "30" in the draft, Matt's suggestion waits without the mark, and Roger is told the change was not saved; read back: Roger reloads the page and clause 4 reads "30".

#### legal-template.update.r.editing-does-not-touch-live · Editing a template's wording never changes whether it is live
#### legal-template.update.r.editing-does-not-touch-live · Editing a template's wording never changes whether it is live
- Status: removed; answered: q.legal-template-update-editing-a-live-template.

#### legal-template.update.r.approve-sets-live-and-nothing-else · Approve sets live true or false, and writes nothing else
#### legal-template.update.r.approve-sets-live-and-nothing-else · Approve sets live true or false, and writes nothing else
- Status: removed.

## 3. What happens to linked things

### Links this action changes

- **legal-template-comment.l.template** (legal-template-comment → legal-template): **keep**. A thread whose words are changed away stays, with nothing highlighted.
  - Rule [legal-template-comment.r.a-thread-outlives-its-words](../part-3-templates/legal-template-comment/00-about.md) (decided): **When** the words a thread is tied to are changed away, **the system shall** keep the thread, with its comments and replies, and light nothing when it is clicked.
- **legal-template-suggestion.l.template** (legal-template-suggestion → legal-template): **keep**. A waiting suggestion on words the owner or a Legal Admin changes stays, marked "The text changed since this was suggested", and accepting it still applies it.
  - Rule [legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text](../part-3-templates/legal-template-suggestion/00-about.md) (decided): **When** the owner or a Legal Admin changes text that has a waiting suggestion, **the system shall** keep the suggestion waiting, mark it "The text changed since this was suggested", and still apply it when it is accepted.

## 4. People part way through

- **Has the template open in Word on legal-template** (`legal-template.s.open-in-word`): **keep**. No one types in Clavia while the mode is Word, so typing in Clavia meets an open Word session only just after a switch to Clavia; then the person in Word keeps working until their session closes, what they change comes into the draft beside the typing in Clavia, and for one paragraph the last save is kept.
  - Rule [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Edit in Clavia (kind.template-edit-mode.clavia): the Edit in Clavia kind on Where templates are edited. Home: [kind.template-edit-mode.clavia](../part-9-settings/kinds-template-edit-mode.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-template-field.r.every-bracket-style-makes-a-field](../part-3-templates/legal-template-field/00-about.md) · Every bracket style of the design makes a field (decided).
- **call-fails**: [legal-template.update.r.a-save-and-its-suggestion-marks-land-together](../part-3-templates/legal-template/update.md) · A save and the marks it puts on waiting suggestions land together (decided).
- **changed-while-open**: [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- **copy**: n/a, typing copies nothing.
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: [legal-template.update.r.a-blank-name-puts-the-old-one-back](../part-3-templates/legal-template/update.md) · A name left empty puts the old one back (decided).
- **locked**: [legal-template.update.r.read-only-takes-no-typing](../part-3-templates/legal-template/update.md) · A read-only template takes no typing (decided).
- **outside**: n/a, typing saves into the draft inside the app; the Word file follows it when it is next opened (legal-template.open-in-editor).
- **part-done**: [legal-template.update.r.a-save-and-its-suggestion-marks-land-together](../part-3-templates/legal-template/update.md) · A save and the marks it puts on waiting suggestions land together (decided).
- **same-time**: [legal-template.update.r.two-people-in-one-paragraph](../part-3-templates/legal-template/update.md) · Two people typing in one paragraph (decided; answered: q.legal-template-update-same-time).
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: [legal-template.update.r.typing-saves-a-moment-after-it-stops](../part-3-templates/legal-template/update.md) · Typing saves a moment after it stops (decided).
- **who-may**: [legal-template.update.r.who-may](../part-3-templates/legal-template/update.md) · Who changes the wording and the name, and how (decided).

## 8. Where the screen says something else

- screen.template-page.rename shows: Renamed. What really happens: the draft's name changes; a template that is not Published has its new name checked at Publish (legal-template.update.r.when-a-new-name-is-checked), and a Published template's new name waits for its next Publish (legal-template.update.r.renaming-a-published-template) (rule [legal-template.update.r.typing-in-the-title-renames](../part-3-templates/legal-template/update.md)).
- screen.template-page.rename shows: A template with that name already exists.. What really happens: a Published template renamed to another Published template's name keeps its old name (rule [legal-template.update.r.renaming-a-published-template](../part-3-templates/legal-template/update.md)).

## 9. Rules on other pages that decide part of this

- [legal-template-comment.r.a-thread-outlives-its-words](../part-3-templates/legal-template-comment/00-about.md) · A thread outlives its words (decided).
- [legal-template-suggestion.r.a-suggestion-survives-a-change-to-its-text](../part-3-templates/legal-template-suggestion/00-about.md) · A suggestion survives a change to its text (decided).
- [legal-template-field.r.every-bracket-style-makes-a-field](../part-3-templates/legal-template-field/00-about.md) · Every bracket style of the design makes a field (decided).
- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-template-a-draft-write-that-stops-part-way](../part-3-templates/legal-template/update.md) (two-way door, answered): A write of a template's draft (a save of typing, or Restore this version) also puts "The text changed since this was suggested" on the waiting suggestions whose text it changes, and a restore writes an Activity line. When one of these writes fails and the others do not, or the whole write fails, what happens? If no answer: the writes land together or not at all: the draft, the suggestions and Activity stay as they were, and the person is told it did not go through.
- [q.legal-template-renaming-a-published-template](../part-3-templates/legal-template/update.md) (two-way door, answered): The owner renames a Published template to the name of another Published template. Until its next Publish, what do the list, Intake and Use Template show? If no answer: the new name waits in the draft and shows on the template page; the template is listed and offered under its published version's name until the next Publish, where the name check runs.
- [q.legal-template-two-people-type-at-once](../part-3-templates/legal-template/update.md) (two-way door, answered): Two people type in one paragraph of a template's draft at once (the owner and a Legal Admin, or one of them in Clavia and one in Word). Whose words stay? If no answer: each paragraph saves on its own; the later save of a paragraph wins and the other sees it at once; other paragraphs of each are kept.
- [q.legal-template-update-a-blank-name](../part-3-templates/legal-template/update.md) (two-way door, answered): A person empties the template's name in the title or in Rename and moves on. What happens? If no answer: the old name comes back and nothing is saved.
- [q.legal-template-update-editing-a-live-template](../part-3-templates/legal-template/update.md) (two-way door, answered): Editing a live template's wording takes effect at once, the same moment it is offered to the next request that reads it. A request already mid-draft from an earlier version of the wording is untouched — only a new first draft reads the current row. Is taking effect immediately, with no "save as a new draft, publish when ready" step, the right shape for a template that is already live and in active use? If no answer: yes: a live template's edit takes effect at once, and a legal admin who wants to stage a change first should unpublish, edit, then republish.
- [q.legal-template-update-same-time](../part-3-templates/legal-template/update.md) (two-way door, answered): Two legal admins editing the same template at the same moment can each write a version of the fields that leaves out the other's change — the same shape of race legal-document.update already accepts for a document's rename. Is that acceptable here too, or does a template's own edit need a guard? If no answer: acceptable, for the same reason the document rename race is: a lost edit is a small, visible mistake, and whoever notices redoes it.
- [q.legal-template-when-a-new-name-is-checked](../part-3-templates/legal-template/update.md) (two-way door, answered): The request leaves the check that two Published templates never share a name to Publish for a rename on the template page (2.7, 10.7), but says a rename asked of Clavia in Edit with Chat refuses a clash at once ("<name> is already a published template's name. Pick another."). Which holds? If no answer: the check at Publish, for both: a rename on the page and one asked in Edit with Chat are kept, and Publish refuses a taken name.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
