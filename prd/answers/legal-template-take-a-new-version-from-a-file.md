---
id: book.answer-legal-template-take-a-new-version-from-a-file
kind: generated
title: What happens when someone does this: Take a new version of a kept template from an uploaded file or signed contracts
status: generated
---

# What happens when: Take a new version of a kept template from an uploaded file or signed contracts

Action `legal-template.take-a-new-version-from-a-file`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/take-a-new-version-from-a-file.md](../part-3-templates/legal-template/take-a-new-version-from-a-file.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** Clavia (agent); the action Upload existing templates and keep them as they are; the action Extract a template from signed contracts.
- **Its own rules:** 10 (10 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in legal-template.s.open-in-word → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

While Upload or Extract runs, a file (or a group of signed contracts) may match a template the company
already keeps: the same contract type, and a close name or wording. Clavia then asks whether to make
a new template or a new version of the kept one. A new version goes into the kept template's
**draft**: its published version stays in use in Intake until the owner or a Legal Admin publishes.
Only the template's owner, a Legal Admin or an Editor of it may pick a new version; an Editor's new
wording lands as suggested changes. Anyone else is told they cannot edit it and offered a new template
instead, or to stop. No version is written here: only Publish makes one
(legal-template.r.every-change-goes-into-the-draft). Nothing of this is built (`ours: no-code-yet`).

(from [part-3-templates/legal-template/take-a-new-version-from-a-file.md](../part-3-templates/legal-template/take-a-new-version-from-a-file.md))

## 2. Rules it follows

#### legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists · Asked when a close template exists
**When** a template that Upload or Extract is about to build has the same contract type as one the company keeps **and** a close name or wording, **the system shall** ask **Existing** (kind.template-card.new-or-version), a needed, fixed-choice question card: "You already keep <name>. Make a new template, or a new version of <name>?" (legal-template.take-a-new-version-from-a-file.t.existing-question), once for each such template.
- Status: decided.
- Example legal-template.take-a-new-version-from-a-file.x.a-blank-vendor-msa: Given "Vendor MSA" is Published at v3, owned by Roger Bennett, shared with Matt Rivera as Editor; Grace, a Legal Admin, uploads "Vendor MSA 2026.docx", a blank template close to it. When Clavia reads it, and Grace picks "A new version of Vendor MSA", the Recommended option. Then the card read "You already keep Vendor MSA. Make a new template, or a new version of Vendor MSA?"; after the blanks card, the step reads "Saved a new version of Vendor MSA in its draft · 8 fields"; Intake still offers Vendor MSA v3; the owner stays Roger, and Matt stays an Editor; read back: Vendor MSA's Details after a reload read "v4 · v3 published", its draft holds the file's wording, and its Versions list still ends at v3.
- Example legal-template.take-a-new-version-from-a-file.x.a-signed-reseller-agreement: Given the company keeps a published "Reseller Agreement"; Grace uploads "Reseller Agreement – Brightwell signed.pdf". When Clavia asks Existing. Then "A new template, alongside it" is Recommended, since the file is signed; in Extract it is always the Recommended one; Grace keeps it; a new template "Reseller Agreement (2)" is made and the kept one is untouched; read back: the kept Reseller Agreement's Last updated after a reload has not moved.

#### legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended · Which option is Recommended
**When** Clavia asks Existing, **the system shall** offer "A new version of <name>" and "A new template, alongside it", and mark "A new version of <name>" Recommended when the file is a blank template, and "A new template, alongside it" Recommended when the file is filled in or signed, and always in Extract.
- Status: decided.
- Example legal-template.take-a-new-version-from-a-file.x.a-blank-vendor-msa: Given "Vendor MSA" is Published at v3, owned by Roger Bennett, shared with Matt Rivera as Editor; Grace, a Legal Admin, uploads "Vendor MSA 2026.docx", a blank template close to it. When Clavia reads it, and Grace picks "A new version of Vendor MSA", the Recommended option. Then the card read "You already keep Vendor MSA. Make a new template, or a new version of Vendor MSA?"; after the blanks card, the step reads "Saved a new version of Vendor MSA in its draft · 8 fields"; Intake still offers Vendor MSA v3; the owner stays Roger, and Matt stays an Editor; read back: Vendor MSA's Details after a reload read "v4 · v3 published", its draft holds the file's wording, and its Versions list still ends at v3.
- Example legal-template.take-a-new-version-from-a-file.x.a-signed-reseller-agreement: Given the company keeps a published "Reseller Agreement"; Grace uploads "Reseller Agreement – Brightwell signed.pdf". When Clavia asks Existing. Then "A new template, alongside it" is Recommended, since the file is signed; in Extract it is always the Recommended one; Grace keeps it; a new template "Reseller Agreement (2)" is made and the kept one is untouched; read back: the kept Reseller Agreement's Last updated after a reload has not moved.

#### legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft · A new version goes into the kept template's draft
**When** the person picks "A new version of <name>" and may change <name> directly (legal-template.c.may-change), **the system shall** put the file's wording and fields, after its blanks card, into <name>'s draft, move its Last updated, and write no version: the published version stays the one Intake and Use Template use until the owner or a Legal Admin publishes, and Publish makes the new version (legal-template-version.publish); Upload's building step names it (legal-template.upload.r.the-building-steps).
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): legal-template.c.may-manage holds and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft
- Uses the test [legal-template.c.has-unpublished-changes](../part-3-templates/legal-template/00-about.md) (has unpublished changes): the template has a published version, and a change has been saved to its draft since the last Publish, to its wording, fields, name, type, language, jurisdiction or placeholder style, since a version holds all of them (dec.2026-11-27.a-version-holds-the-details-too): its Last updated is later than that version's published on. Then Details reads "v5 · v4 published", the Publish button reads Publish with "vN has changes. New documents are still created from vM", and the next Publish makes the next number. Worked out when read; nothing stores it
- Example legal-template.take-a-new-version-from-a-file.x.a-blank-vendor-msa: Given "Vendor MSA" is Published at v3, owned by Roger Bennett, shared with Matt Rivera as Editor; Grace, a Legal Admin, uploads "Vendor MSA 2026.docx", a blank template close to it. When Clavia reads it, and Grace picks "A new version of Vendor MSA", the Recommended option. Then the card read "You already keep Vendor MSA. Make a new template, or a new version of Vendor MSA?"; after the blanks card, the step reads "Saved a new version of Vendor MSA in its draft · 8 fields"; Intake still offers Vendor MSA v3; the owner stays Roger, and Matt stays an Editor; read back: Vendor MSA's Details after a reload read "v4 · v3 published", its draft holds the file's wording, and its Versions list still ends at v3.

#### legal-template.take-a-new-version-from-a-file.r.the-permission-check · The permission check: owner, Legal Admin or Editor only
**If** the person who picks "A new version of <name>" is not <name>'s owner, a Legal Admin, or an Editor on it, **then the system shall** change nothing of <name>, and ask with a needed question card (kind.template-card.permission) "You can't edit <name>. Ask <owner> to add you as an Editor, or make this a new template instead." (legal-template.take-a-new-version-from-a-file.t.you-cant-edit), whose two options are **Make a new template** and **Stop here**; "Make a new template" builds it as a new template as the flow does, and "Stop here" is legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): legal-template.c.may-manage holds and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Example legal-template.take-a-new-version-from-a-file.x.ravi-cannot-edit-the-vendor-msa: Given "Vendor MSA" is owned by Roger Bennett; Ravi, a Legal Junior, is not on its share list; Ravi uploads "Vendor MSA 2026.docx" and "Order Form.docx" in one chat. When Ravi picks "A new version of Vendor MSA", then Stop here. Then the card reads "You can't edit Vendor MSA. Ask Roger Bennett to add you as an Editor, or make this a new template instead." with Make a new template and Stop here; Clavia says "Nothing was made for Vendor MSA."; the Order Form template is still built; read back: Vendor MSA's draft after a reload is unchanged, and the Templates list shows the new "Order Form".
- Example legal-template.take-a-new-version-from-a-file.x.a-blank-vendor-msa: Given "Vendor MSA" is Published at v3, owned by Roger Bennett, shared with Matt Rivera as Editor; Grace, a Legal Admin, uploads "Vendor MSA 2026.docx", a blank template close to it. When Clavia reads it, and Grace picks "A new version of Vendor MSA", the Recommended option. Then the card read "You already keep Vendor MSA. Make a new template, or a new version of Vendor MSA?"; after the blanks card, the step reads "Saved a new version of Vendor MSA in its draft · 8 fields"; Intake still offers Vendor MSA v3; the owner stays Roger, and Matt stays an Editor; read back: Vendor MSA's Details after a reload read "v4 · v3 published", its draft holds the file's wording, and its Versions list still ends at v3.

#### legal-template.take-a-new-version-from-a-file.r.an-editors-new-version-lands-as-suggestions · An Editor's new version lands as suggested changes
**When** the person who picks "A new version of <name>" is an Editor of <name> (legal-template.c.may-suggest), **the system shall** leave <name>'s draft as it is and start legal-template-suggestion.create for every change the file's wording makes to it, each carrying the Editor's name and counted as the Editor's (legal-template-suggestion.create.r.a-change-asked-of-clavia-is-the-editors), for the owner or a Legal Admin to accept (conv.template-drafting.r.clavia-acts-with-the-askers-rights).
- Status: decided.
- Uses the test [legal-template.c.may-suggest](../part-3-templates/legal-template/00-about.md) (may suggest changes): the person is on the share list as Editor (in chat share, Admin or Contributor), is neither the owner nor a Legal Admin, and the template is not read only. Then every change they make, typed in Clavia, made in Word in Reviewing mode or asked of Clavia, is a suggestion (legal-template-suggestion) and not a change to the draft
- Example legal-template.take-a-new-version-from-a-file.x.an-editor-uploads-a-new-nda: Given "Mutual NDA" is owned by Grace; Ravi is shared on it as Editor. When Ravi uploads "Mutual NDA v5.docx" and picks "A new version of Mutual NDA". Then Mutual NDA's draft is not changed; each difference is a suggested change by Ravi for Grace or a Legal Admin to accept; read back: when Grace reopens Mutual NDA, she sees Ravi's suggested changes as tracked changes, and its Details show no unpublished changes.

#### legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template · Stop here makes nothing for that template; the rest go on
**When** the person picks **Stop here**, **the system shall** make nothing for that template, say "Nothing was made for <name>." (legal-template.take-a-new-version-from-a-file.t.nothing-was-made), and go on with the other templates of the chat.
- Status: decided.
- Example legal-template.take-a-new-version-from-a-file.x.ravi-cannot-edit-the-vendor-msa: Given "Vendor MSA" is owned by Roger Bennett; Ravi, a Legal Junior, is not on its share list; Ravi uploads "Vendor MSA 2026.docx" and "Order Form.docx" in one chat. When Ravi picks "A new version of Vendor MSA", then Stop here. Then the card reads "You can't edit Vendor MSA. Ask Roger Bennett to add you as an Editor, or make this a new template instead." with Make a new template and Stop here; Clavia says "Nothing was made for Vendor MSA."; the Order Form template is still built; read back: Vendor MSA's draft after a reload is unchanged, and the Templates list shows the new "Order Form".

#### legal-template.take-a-new-version-from-a-file.r.the-owner-and-share-list-stay · The kept template keeps its owner and its share list
**When** a new version goes into a kept template's draft, or lands as suggestions on it, **the system shall** leave that template's owner, its share list and its conversation as they are: the person who uploaded the file becomes neither owner nor shared, and the Upload or Extract chat does not become the kept template's conversation, which stays the chat it was made in: B1.5 makes a chat the conversation of the templates made in it, and a new version makes no template. A kept template that has no conversation gets a new one on Edit with Chat (chat-thread.template-thread.r.a-template-with-no-conversation-gets-one), and one whose chat was deleted is q.legal-template-the-conversation-is-deleted; the Upload or Extract chat stands in for neither.
- Status: decided.
- Example legal-template.take-a-new-version-from-a-file.x.a-blank-vendor-msa: Given "Vendor MSA" is Published at v3, owned by Roger Bennett, shared with Matt Rivera as Editor; Grace, a Legal Admin, uploads "Vendor MSA 2026.docx", a blank template close to it. When Clavia reads it, and Grace picks "A new version of Vendor MSA", the Recommended option. Then the card read "You already keep Vendor MSA. Make a new template, or a new version of Vendor MSA?"; after the blanks card, the step reads "Saved a new version of Vendor MSA in its draft · 8 fields"; Intake still offers Vendor MSA v3; the owner stays Roger, and Matt stays an Editor; read back: Vendor MSA's Details after a reload read "v4 · v3 published", its draft holds the file's wording, and its Versions list still ends at v3.

#### legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes · The kept template's draft already holds unpublished changes
**If** the kept template's draft already holds changes not yet published when a new version goes into it, **then the system shall** ask first, on the card, whether the file's wording replaces the draft's unpublished changes, naming who made them, and on yes replace them with the file's wording.
- Status: decided; open: q.legal-template-new-version-a-no-to-replacing; answered: q.legal-template-new-version-over-unpublished-changes.
- Uses the test [legal-template.c.has-unpublished-changes](../part-3-templates/legal-template/00-about.md) (has unpublished changes): the template has a published version, and a change has been saved to its draft since the last Publish, to its wording, fields, name, type, language, jurisdiction or placeholder style, since a version holds all of them (dec.2026-11-27.a-version-holds-the-details-too): its Last updated is later than that version's published on. Then Details reads "v5 · v4 published", the Publish button reads Publish with "vN has changes. New documents are still created from vM", and the next Publish makes the next number. Worked out when read; nothing stores it
- Example legal-template.take-a-new-version-from-a-file.x.unpublished-changes-in-the-way: Given "Vendor MSA" reads "v4 · v3 published": Roger changed its liability clause yesterday. When Grace picks "A new version of Vendor MSA" for an uploaded file. Then before anything goes into the draft, the card asks Grace whether the file's wording replaces the draft's unpublished changes, naming Roger as the one who made them; Grace says yes: the file's wording replaces Roger's change in the draft; read back: Vendor MSA's draft after a reload holds the file's wording, and still reads "v4 · v3 published".

#### legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved · The kept template is archived or deleted before the new version is saved
**If** the kept template is archived or deleted between the Existing answer and the save, **then the system shall** say "<name> is no longer available" and ask again with Make a new template · Stop here; an archived template is read only (legal-template.c.is-read-only), so nothing may go into its draft.
- Status: decided; answered: q.legal-template-new-version-target-gone.
- Uses the test [legal-template.c.is-read-only](../part-3-templates/legal-template/00-about.md) (is read only): the template is Archived, or the template page shows an older version (legal-template-version.r.every-published-version-is-kept-and-opens-read-only). Then no one changes its wording, fields or details, nor suggests a change; with an older version on show, Fields, Details and Activity are read only too
- Example legal-template.take-a-new-version-from-a-file.x.vendor-msa-archived-mid-way: Given Grace picked "A new version of Vendor MSA" and is on the blanks card. When Roger archives Vendor MSA before she presses Apply. Then nothing goes into the archived template's draft; Clavia says "Vendor MSA is no longer available" and asks again with Make a new template · Stop here; read back: Vendor MSA after a reload is Archived and its draft unchanged; reopening Grace's chat shows the message and the card.

#### legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word · Someone has the kept template open in Word
**While** someone has the kept template open in Word (legal-template.s.open-in-word), **when** a new version goes into its draft, **the system shall** wait, as Clavia does in Edit with Chat (legal-template.edit-with-chat.r.while-someone-has-it-open-in-word), and put the new version into the draft once that Word session has closed.
- Status: decided; open: q.legal-template-what-the-chat-shows-while-clavia-waits-for-word; answered: q.legal-template-clavia-changes-the-draft-while-open-in-word.
- Example legal-template.take-a-new-version-from-a-file.x.roger-has-vendor-msa-open-in-word: Given Roger has Vendor MSA open in Word, in Editing. When Grace's upload saves a new version into Vendor MSA's draft. Then Clavia waits: nothing goes into the draft while Roger's Word session is open, and his changes come back into the draft when he closes Word; then the new version goes into the draft; read back: Vendor MSA's draft after Roger's session closes holds the new version, read after a reload.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Has the template open in Word on legal-template** (`legal-template.s.open-in-word`): **block**. Someone has the kept template open in Word when the new version is to go into its draft: Clavia waits until they close Word, their changes come back into the draft, and then the new version goes in.
  - Rule [legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word](../part-3-templates/legal-template/take-a-new-version-from-a-file.md) · Someone has the kept template open in Word (its words are above).

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [chat-turn.r.a-failed-step-offers-try-again](../part-1-chat/chat-turn/00-about.md) · A step that fails says why and offers Try again from that step (decided).
- **copy**: n/a, the action changes a kept template's draft; nothing is copied, and "A new template, alongside it" makes a new template through the flow.
- **deleted-link**: [legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved](../part-3-templates/legal-template/take-a-new-version-from-a-file.md) · The kept template is archived or deleted before the new version is saved (decided; answered: q.legal-template-new-version-target-gone).
- **empty-input**: n/a, the action starts only from a file that matched a kept template; it never starts with no file.
- **outside**: n/a, the files were read by legal-template.upload or legal-template.extract; this action only writes the kept template's draft.
- **part-done**: [legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template](../part-3-templates/legal-template/take-a-new-version-from-a-file.md) · Stop here makes nothing for that template; the rest go on (decided).
- **read-cap**: n/a, it reads one kept template's last published version, whole.
- **same-time**: [legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes](../part-3-templates/legal-template/take-a-new-version-from-a-file.md) · The kept template's draft already holds unpublished changes (decided; open: q.legal-template-new-version-a-no-to-replacing; answered: q.legal-template-new-version-over-unpublished-changes).
- **server-check**: [legal-template.take-a-new-version-from-a-file.r.the-permission-check](../part-3-templates/legal-template/take-a-new-version-from-a-file.md) · The permission check: owner, Legal Admin or Editor only (decided).
- **time**: n/a, the draft changes when the blanks card is applied; nothing waits on a clock.
- **who-may**: [legal-template.take-a-new-version-from-a-file.r.the-permission-check](../part-3-templates/legal-template/take-a-new-version-from-a-file.md) · The permission check: owner, Legal Admin or Editor only (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [chat-turn.r.a-failed-step-offers-try-again](../part-1-chat/chat-turn/00-about.md) · A step that fails says why and offers Try again from that step (decided).

## 10. Open questions on the way

- [q.legal-template-clavia-changes-the-draft-while-open-in-word](../part-3-templates/legal-template/edit-with-chat.md) (two-way door, answered): Clavia changes a template's draft (an ask in chat, or a new version from a file) while someone has the template open in Word. What does the Word session see, and what happens to that person's own changes when it closes? This is Clavia against a person, not two people: between two people, legal-template.update.r.two-people-in-one-paragraph keeps the later save of a paragraph; between Clavia and a person, B1.6 has the person's words win in the same paragraph (conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph). The recommended option keeps both: the update rule for how Word and the page meet, and B1.6 for a paragraph Clavia and the Word user both changed. If no answer: as a change typed on the template page while Word has the file (legal-template.update.r.two-people-in-one-paragraph), except that in a paragraph both changed the Word user's words win (conv.template-drafting.r.a-persons-words-win-in-the-same-paragraph).
- [q.legal-template-new-version-a-no-to-replacing](../part-3-templates/legal-template/take-a-new-version-from-a-file.md) (two-way door, open): A file is taken as a new version of a kept template whose draft holds unpublished changes. Clavia asks first whether the file's wording replaces them, and on yes it replaces them (q.legal-template-new-version-over-unpublished-changes). What happens when the person says no? If no answer: nothing goes into the draft, the unpublished changes stay, and Clavia asks again with Make a new template · Stop here.
- [q.legal-template-new-version-over-unpublished-changes](../part-3-templates/legal-template/take-a-new-version-from-a-file.md) (two-way door, answered): A file is taken as a new version of a kept template whose draft already holds changes not yet published. What happens to those changes? If no answer: Clavia asks first, on the card, whether the file's wording replaces the draft's unpublished changes, naming who made them; on yes it replaces them.
- [q.legal-template-new-version-target-gone](../part-3-templates/legal-template/take-a-new-version-from-a-file.md) (two-way door, answered): The kept template is archived or deleted after "A new version" was picked and before it is saved. What does Clavia do? If no answer: it says <name> is no longer available and asks again with Make a new template · Stop here.
- [q.legal-template-what-the-chat-shows-while-clavia-waits-for-word](../part-3-templates/legal-template/edit-with-chat.md) (two-way door, open): For now Clavia waits until the person who has the template open in Word closes it, then makes its change (q.legal-template-clavia-changes-the-draft-while-open-in-word). What does the chat show while Clavia waits, and can the person still send? If no answer: the reply says <name> has the template open in Word and Clavia will make the change when Word is closed; the step stays working until then, and the box keeps a new message until the change is made.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
