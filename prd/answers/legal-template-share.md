---
id: book.answer-legal-template-share
kind: generated
title: What happens when someone does this: Share a template as Editor or Commenter
status: generated
---

# What happens when: Share a template as Editor or Commenter

Action `legal-template.share`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-3-templates/legal-template/share.md](../part-3-templates/legal-template/share.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`), Requester (`actor.requester`).
- **Started from:** "a box to add people by name" on Share dialog (ours: the top of the dialog, as in Playbook's Share dialog); "remove" on Share dialog (ours: on each person listed but the owner, who is always first (legal-template.share.r.the-owner-is-first-and-stays)); "Editor or Commenter" on Share dialog (ours: beside each person added, and on each person listed); "Share, with Restricted · only the people with access can open this chat, Shared with people, or Shared via link as the tooltip" on One conversation (the header, on a chat that has been saved; on a chat that is a template's conversation, a change there is written to the share list of every template made in that chat, after the warning (legal-template.share.r.the-shared-chat-warning). On any other chat the book has no share action page yet: it opens the Share Chat dialog, which grants and removes access to the chat through the platform with the Admin, Contributor and Commenter roles, and turns link access on or off. Its rules are written on chat-thread.r.only-the-starter-may-read-it and dec.2026-10-31.chat-sharing-follows-the-enterprise-chat; it shows only to someone the chat gives SHARE, and on New Chat's own conversations too); "Share, under Sharing this chat also shares <names>, made in it." on One conversation (the Share Chat dialog, in place, only while the chat is the conversation of two or more templates and the change would add, remove or change someone (legal-template.share.r.the-shared-chat-warning, legal-template.share.r.the-warning-words-on-the-chats-share-and-for-a-removal); a chat that made one template shows no warning).
- **Where the code starts it:** `screen.template-share-dialog.add-person`, `screen.template-share-dialog.role-option`, `screen.template-share-dialog.remove`, `screen.thread-screen.share`, `screen.thread-screen.share-warning-share`.
- **Its own rules:** 13 (11 decided, 2 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 1 rows.
- **At a glance:** legal-template.l.shared-with → keep; people in legal-template.s.open-in-word → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner of a template, a Legal Admin or an Editor on it opens **Share** from the row ⋯ or the template
page header (dec.2026-11-27.an-editor-shares-from-the-list-too).
The Share dialog looks as Playbook's does (screen.share-playbook-dialog), with **Copy link**. People are
added by name, anyone in the company, Legal or Non-legal, as **Editor** (edits the draft directly, in
Clavia and in Word, and comments, dec.2026-11-27.editors-edit-the-draft-directly) or **Commenter** (sees
the template and comments in Clavia only, with no Open in Word,
dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only); a role can be
changed and a person removed. The owner is listed first and cannot be removed, and a removal takes
access away at once. Sharing decides who sees and works on the draft; a Published template is seen by
everyone whatever the sharing (legal-template.r.a-published-template-is-seen-by-everyone).

The list Share writes is one list with the template conversation's chat share
(legal-template.r.list-share-and-chat-share-are-one-list): an Editor here is a Contributor in the chat,
a Commenter is a Commenter in both, and an Admin or Contributor added in the chat shows here as Editor.
Who shares from the chat side (the owner, a chat Admin or a Legal Admin) is part-1's chat share
(dec.2026-10-31.chat-sharing-follows-the-enterprise-chat), for a template's chat as
dec.2026-11-27.a-chat-admin-shares-a-templates-chat settles. Where the one list is stored is
q.legal-template-where-the-share-list-lives. Unlike Playbook, there is one list, not two. Clavia never
shares a template (conv.template-drafting.r.never-publishes-or-manages-a-template). Nothing of it is
built (`ours: no-code-yet`).

(from [part-3-templates/legal-template/share.md](../part-3-templates/legal-template/share.md))

## 2. Rules it follows

#### legal-template.share.r.who-may · The owner, a Legal Admin or an Editor shares from the list or the page
**The system shall** offer Share in the row ⋯ and in the template page header to the template's owner, Legal Admins and the Editors on its share list, Legal or Non-legal, and accept an add, a role change or a removal through it only from them; a Commenter and everyone else are offered no Share; who shares on the template's chat is legal-template.share.r.a-chat-admin-shares-the-templates-chat.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia and in Word, wherever the company's edit mode lets the change be made (legal-template.c.wording-is-edited-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Example legal-template.share.x.matt-sees-no-share: Given Matt Rivera is a Commenter of the Draft "DPA (EU)", owned by Roger Bennett. When Matt opens its row ⋯ and the page header. Then neither offers Share; an add call Matt sends straight to the server is refused, and the list is unchanged.
- Example legal-template.share.x.roger-shares-with-matt-and-lena: Given Roger owns the Draft "DPA (EU)"; Matt Rivera is Non-legal, Lena is a Legal Junior. When Roger opens Share from the header, adds Matt as Editor and Lena as Commenter. Then the dialog lists Roger first, then Matt (Editor), then Lena (Commenter); read back: Matt reloads Templates and sees "DPA (EU)" and may change its draft directly, in Clavia and in Word; Lena sees it in Clavia, reads the draft and may comment, and is not offered Open in Word; the template's chat lists Matt as Contributor and Lena as Commenter.
- Example legal-template.share.x.matt-an-editor-shares-from-the-list: Given Matt Rivera, Non-legal, is an Editor of the Draft "DPA (EU)", owned by Roger Bennett. When Matt opens Share from its row ⋯ on the Templates list and adds Lena as Commenter. Then the Share dialog opens for him, Roger listed first with no Remove; Lena is added as Commenter, and the template's chat lists her as Commenter; read back: Roger reopens Share and the list reads Roger (owner), Matt as Editor and Lena as Commenter.

#### legal-template.share.r.a-chat-admin-shares-the-templates-chat · The owner, a chat Admin or a Legal Admin shares the template's chat
**When** the owner, a chat Admin of the template's conversation or a Legal Admin adds, changes or removes a person on the template's chat share, **the system shall** accept it and write it to the template's one share list, a chat Admin or Contributor showing in list Share as Editor and a Commenter as Commenter, whether the chat Admin is a Legal role or Non-legal; anyone else's chat share of it is refused.
- Status: decided.
- Example legal-template.share.x.nora-a-chat-admin-adds-lena: Given Ana owns the Draft "Mutual NDA"; Nora, Non-legal, was added as Admin on its chat and shows in list Share as Editor; Kai is on no share list of it and is not a Legal Admin. When Nora adds Lena to the template's chat as Commenter, and Kai then sends a call to remove Lena from the chat. Then Lena is added, and the Share dialog lists her as Commenter; Kai's removal is refused, since he is neither the owner, a chat Admin nor a Legal Admin; read back: Ana reopens Share; the list reads Ana (owner), Nora as Editor and Lena as Commenter.

#### legal-template.share.r.a-chat-contributor-shares-from-the-chat · A Contributor on the template's chat shares only from list Share
**If** a Contributor of a template's conversation (an Editor on its one share list who is not a chat Admin) tries to add, change or remove a person on the template's chat share, **then the system shall** offer them no way to share in the chat and refuse the call on the server; they share from list Share (legal-template.share.r.who-may), and in the chat only the owner, a chat Admin or a Legal Admin shares.
- Status: decided.
- Example legal-template.share.x.ben-a-contributor-shares-in-the-chat: Given Ana owns the Draft "Mutual NDA"; Ben, a Legal Senior, is an Editor on it, so a Contributor on its chat. When Ben adds Lena to the template's chat as Commenter. Then Ben finds no way to add Lena in the chat, and a call he sends is refused; Lena is not added; from the template's row ⋯ → Share, Ben adds Lena as Commenter, and the list reads Ana (owner), Ben as Editor and Lena as Commenter.

#### legal-template.share.r.the-dialog-and-copy-link · Share opens the dialog, with Copy link
**When** someone who may share (legal-template.share.r.who-may) presses Share in the row ⋯ or the page header, **the system shall** open the Share dialog, laid out as Playbook's Share dialog, listing the owner first and then each person with their role, with a way to add people, and Copy link, which copies the template page's address and says "Link copied."
- Status: decided.
- Example legal-template.share.x.roger-copies-the-link: Given "Mutual NDA (UK)" is Published. When Roger presses Copy link in its Share dialog and pastes it in a message to Priya. Then the message says "Link copied."; read back: Priya opens the link and the template page of "Mutual NDA (UK)" opens straight away.

#### legal-template.share.r.anyone-in-the-company-with-a-role · Anyone in the company is added, as Editor or Commenter
**When** someone who may share (legal-template.share.r.who-may) adds a person in the Share dialog, **the system shall** let them pick anyone in the company by name, Legal or Non-legal, give them the role Editor or Commenter, save it at once, and give them that role's access to the draft at once; a role picked for a person already listed changes their role.
- Status: decided.
- Uses the test [legal-template.c.may-change](../part-3-templates/legal-template/00-about.md) (may change the draft directly): the person owns the template, is a Legal Admin, or is on its share list as Editor (in chat share, Admin or Contributor), and the template is not read only (legal-template.c.is-read-only). Then their typing, renames, field changes, details and Clavia's changes on their ask go straight into the draft, in Clavia and in Word, wherever the company's edit mode lets the change be made (legal-template.c.wording-is-edited-in-word). Since 27 Nov an Editor changes the draft directly, like the owner and Legal Admins (dec.2026-11-27.editors-edit-the-draft-directly)
- Uses the test [legal-template.c.may-comment](../part-3-templates/legal-template/00-about.md) (may comment): the person owns the template, is a Legal Admin, or is on its share list as Editor or Commenter. Comments are made in Clavia only. Whether anyone comments on an Archived template is legal-template-comment.r.an-archived-templates-threads-are-read-only
- Uses the test [legal-template.c.may-see-the-draft](../part-3-templates/legal-template/00-about.md) (may see the draft): the person owns the template, is a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams), or is on its share list as Editor or Commenter (legal-template.f.shared-with). A Legal Senior or Junior who is none of these does not see another person's draft
- Example legal-template.share.x.roger-shares-with-matt-and-lena: Given Roger owns the Draft "DPA (EU)"; Matt Rivera is Non-legal, Lena is a Legal Junior. When Roger opens Share from the header, adds Matt as Editor and Lena as Commenter. Then the dialog lists Roger first, then Matt (Editor), then Lena (Commenter); read back: Matt reloads Templates and sees "DPA (EU)" and may change its draft directly, in Clavia and in Word; Lena sees it in Clavia, reads the draft and may comment, and is not offered Open in Word; the template's chat lists Matt as Contributor and Lena as Commenter.

#### legal-template.share.r.the-owner-is-first-and-stays · The owner is listed first and cannot be removed
**The system shall** list the template's owner first in the Share dialog, with no role choice and no Remove, and refuse a removal of the owner from either side, the list or the chat.
- Status: decided.
- Example legal-template.share.x.grace-cannot-be-removed: Given Grace owns "SoW (US)"; Roger is a Legal Admin. When Roger opens its Share dialog, and then sends a removal of Grace straight to the server. Then Grace is listed first, with no role choice and no Remove; the removal is refused, and Grace is still its owner and listed first.
- Example legal-template.share.x.roger-removes-matt: Given Matt Rivera is an Editor of "Mutual NDA (UK)", Published at v4 with changes in its draft, and has its page open. When Roger removes Matt in Share, then Matt types in clause 4. Then Matt's typing is refused and changes nothing; his page shows v4, read only; read back: Matt reloads the page; he sees the published v4 without the draft's changes, and the chat no longer lists him.

#### legal-template.share.r.a-removal-takes-access-at-once · Removing someone takes their access away at once
**When** someone who may share (legal-template.share.r.who-may) removes a person in the Share dialog, **the system shall** take them off the one list and take away their access to the draft at once: their next action on the draft is refused, and from then on they see only the published version, or nothing for a template never published.
- Status: decided.
- Uses the test [legal-template.c.may-see-the-draft](../part-3-templates/legal-template/00-about.md) (may see the draft): the person owns the template, is a Legal Admin (dec.2026-11-19.side-and-level-roles-given-by-six-teams), or is on its share list as Editor or Commenter (legal-template.f.shared-with). A Legal Senior or Junior who is none of these does not see another person's draft
- Example legal-template.share.x.roger-removes-matt: Given Matt Rivera is an Editor of "Mutual NDA (UK)", Published at v4 with changes in its draft, and has its page open. When Roger removes Matt in Share, then Matt types in clause 4. Then Matt's typing is refused and changes nothing; his page shows v4, read only; read back: Matt reloads the page; he sees the published v4 without the draft's changes, and the chat no longer lists him.

#### legal-template.share.r.a-share-changes-only-the-list · A share changes only the list, kept on the template's conversation
**When** someone who may share adds, changes or removes a person, **the system shall** write that change to the template's one share list, kept as its conversation's chat share, starting a conversation for a template that has none, and leave its owner, its status, its wording and its Last updated as they were (recommended; open).
- Status: unknown; open: q.legal-template-where-the-share-list-lives.
- Example legal-template.share.x.sharing-a-clone-starts-its-conversation: Given Nora's "Vendor MSA (copy)" was cloned and has no conversation; its Last updated reads Today, 09:10. When at 11:00 Nora shares it with Grace as Commenter. Then under the recommended answer, a conversation is started for it and Grace is its Commenter; read back: Nora reloads the list; Last updated still reads Today, 09:10, the owner is Nora and the status Draft; Edit with Chat opens that new conversation.

#### legal-template.share.r.a-removed-editors-work-in-progress · What happens to a removed Editor's open Word file and earlier tracked changes
**When** an Editor is removed, or moved to Commenter, while they have the template open in Word, **the system shall** refuse their next change from that Word session, tracked or not, and bring nothing they type after the removal into the draft (legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more); what they changed before the removal stays as it came back: their untracked changes are in the draft, and the changes Word tracked keep waiting as suggestions, still named as theirs, for the owner or a Legal Admin to accept or reject (legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait).
- Status: decided.
- Example legal-template.share.x.matt-is-removed-while-in-word: Given Matt Rivera, an Editor of "SaaS MSA", has it open in Word; he has reworded clause 3 with Track changes off, and made 2 changes with Track changes on, which wait as suggestions. When Roger removes Matt, and Matt types again in Word. Then Matt's next change is refused and does not come back into the draft; his clause 3 wording stays in the draft, and the 2 tracked changes stay waiting for Roger or a Legal Admin to settle, named as Matt's; read back: Roger reopens "SaaS MSA"; clause 3 reads as Matt reworded it, Matt's 2 suggestions are marked, and nothing Matt typed after the removal is there.

#### legal-template.share.r.the-shared-chat-warning · Sharing one template of a shared chat warns first, with Share and Cancel
**While** one chat is the conversation of several templates (chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people), **when** a person who may share adds someone to one of them, in its Share dialog or on the chat's share, **the system shall** write nothing yet and show in the dialog "Sharing <name> also shares <other names>, made in the same chat." (legal-template.share.t.shared-chat-warning) with Share and Cancel; Share writes the person, with the role picked, to the one list of every one of those templates, and Cancel, Escape or closing the dialog writes nothing to any of them. On the chat's own share, where no one template is being shared, the same warning shows, naming every template made in that chat (its words are legal-template.share.r.the-warning-words-on-the-chats-share-and-for-a-removal).
- Status: decided; answered: q.legal-template-share-the-shared-chat-warning-words.
- Example legal-template.share.x.roger-shares-the-msa-of-an-upload-chat: Given one Upload chat made Vendor MSA and DPA (EU), both owned by Roger and shared with no one. When Roger opens Share on Vendor MSA, adds Matt as Editor, and presses Share on the warning. Then before anything is written the dialog reads "Sharing Vendor MSA also shares DPA (EU), made in the same chat." with Share and Cancel; after Share, Matt is an Editor of both; read back: Roger reloads DPA (EU); its Share lists Matt as Editor.
- Example legal-template.share.x.roger-cancels-the-shared-chat-warning: Given the same Vendor MSA and DPA (EU), made in one Upload chat, shared with no one. When Roger adds Matt as Editor on Vendor MSA and presses Cancel on the warning. Then nothing is written: Matt is on neither list; read back: Roger reloads both pages; neither Share lists Matt, and Matt's Templates list shows neither draft.
- Example legal-template.share.x.roger-shares-the-upload-chat-itself: Given one Upload chat made Vendor MSA and DPA (EU), both owned by Roger and shared with no one. When Roger shares the chat itself with Matt as Contributor. Then under the recommended answer, before anything is written the chat's share reads "Sharing this chat also shares Vendor MSA, DPA (EU), made in it." with Share and Cancel; after Share, Matt is an Editor of both templates; read back: Roger reloads Vendor MSA; its Share lists Matt as Editor.

#### legal-template.share.r.a-removal-or-role-change-in-a-shared-chat · A removal or a role change on one template of a shared chat
**While** one chat is the conversation of several templates, **when** a person who may share removes someone or changes their role on one of them, **the system shall** show the same warning, with Share and Cancel (its words for a removal or a role change are legal-template.share.r.the-warning-words-on-the-chats-share-and-for-a-removal), and on Share make the same removal or role change on every template of that chat, so their lists never differ; Cancel writes nothing.
- Status: decided; answered: q.legal-template-share-a-removal-or-role-change-in-a-shared-chat.
- Example legal-template.share.x.roger-removes-matt-from-an-upload-chat: Given Vendor MSA and DPA (EU), made in one Upload chat, both list Matt as Editor. When Roger removes Matt on Vendor MSA and presses Share on the warning. Then Matt is taken off both lists at once; read back: Roger reloads DPA (EU); its Share no longer lists Matt.

#### legal-template.share.r.the-warning-words-on-the-chats-share-and-for-a-removal · The warning's words on the chat's own share, and for a removal or a role change
**While** one chat is the conversation of several templates, **when** the chat itself is shared, or someone is removed or their role changed on one of its templates, **the system shall** show the warning in the words q.legal-template-share-the-chat-share-and-removal-warning-words decides (recommended: "Sharing this chat also shares <names>, made in it." on the chat's own share, and "This also changes access to <other names>, made in the same chat." for a removal or a role change), with Share and Cancel.
- Status: unknown; open: q.legal-template-share-the-chat-share-and-removal-warning-words.
- Example legal-template.share.x.roger-shares-the-upload-chat-itself: Given one Upload chat made Vendor MSA and DPA (EU), both owned by Roger and shared with no one. When Roger shares the chat itself with Matt as Contributor. Then under the recommended answer, before anything is written the chat's share reads "Sharing this chat also shares Vendor MSA, DPA (EU), made in it." with Share and Cancel; after Share, Matt is an Editor of both templates; read back: Roger reloads Vendor MSA; its Share lists Matt as Editor.

#### legal-template.share.r.two-changes-at-once-and-no-message · Two changes at once, and nobody is told
**When** two people change the same template's list at the same moment, **the system shall** keep both changes when they are about different people and the later one when they are about the same person, and a person added, changed or removed is sent no message: they see the template in their list.
- Status: decided.
- Example legal-template.share.x.grace-and-roger-share-together: Given Grace owns "SoW (US)"; Roger is a Legal Admin. When in the same second Grace adds Matt as Editor and Roger adds Lena as Commenter. Then both are on the list, and neither Matt nor Lena gets a message; read back: Grace reopens Share; it lists Grace, Matt (Editor) and Lena (Commenter).

## 3. What happens to linked things

### Links this action changes

- **legal-template.l.shared-with** (legal-template → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The people added or removed are platform users and stay as they are; only their access to this template's draft changes, at once.
  - Rule [legal-template.share.r.a-removal-takes-access-at-once](../part-3-templates/legal-template/share.md) · Removing someone takes their access away at once (its words are above).

## 4. People part way through

- **Has the template open in Word on legal-template** (`legal-template.s.open-in-word`): **keep**. An Editor removed while in Word has their next change refused, and nothing they type after the removal comes back; their earlier untracked changes stay in the draft, and the changes Word tracked keep waiting as suggestions, for the owner or a Legal Admin to settle.
  - Rule [legal-template.share.r.a-removed-editors-work-in-progress](../part-3-templates/legal-template/share.md) · What happens to a removed Editor's open Word file and earlier tracked changes (its words are above).

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-template.share.r.a-share-changes-only-the-list](../part-3-templates/legal-template/share.md) · A share changes only the list, kept on the template's conversation (unknown; open: q.legal-template-where-the-share-list-lives).
- **changed-while-open**: [legal-template.share.r.a-removal-takes-access-at-once](../part-3-templates/legal-template/share.md) · Removing someone takes their access away at once (decided).
- **copy**: n/a, sharing copies nothing; a clone carries no sharing (legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing).
- **deleted-link**: [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- **empty-input**: n/a, a person is added by picking them by name; with nobody picked there is nothing to add.
- **outside**: n/a, no message is sent to the people added or removed, and nothing goes out of the app (legal-template.share.r.two-changes-at-once-and-no-message).
- **part-done**: [legal-template.share.r.a-share-changes-only-the-list](../part-3-templates/legal-template/share.md) · A share changes only the list, kept on the template's conversation (unknown; open: q.legal-template-where-the-share-list-lives).
- **same-time**: [legal-template.share.r.two-changes-at-once-and-no-message](../part-3-templates/legal-template/share.md) · Two changes at once, and nobody is told (decided).
- **server-check**: [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).
- **time**: n/a, each add, role change or removal is saved at once; nothing waits.
- **who-may**: [legal-template.share.r.who-may](../part-3-templates/legal-template/share.md) · The owner, a Legal Admin or an Editor shares from the list or the page (decided).

## 8. Where the screen says something else

- screen.template-share-dialog.copy-link shows: Link copied.. What really happens: the template page's address is copied; a person who may not see the draft gets the no-access page from it (rule [legal-template.share.r.the-dialog-and-copy-link](../part-3-templates/legal-template/share.md)).
- screen.template-share-dialog.warning-share shows: Sharing <name> also shares <other names>, made in the same chat. · Share · Cancel. What really happens: the share, removal or role change asked is held; Share writes it to every template the chat is the conversation of (screen.template-share-dialog.warning-share), and Cancel writes nothing (screen.template-share-dialog.warning-cancel); the words are Hitansh Chandra's of 2026-11-27; the chat's own share and a removal or role change use the words of legal-template.share.r.the-warning-words-on-the-chats-share-and-for-a-removal (rule [legal-template.share.r.the-shared-chat-warning](../part-3-templates/legal-template/share.md)).
- screen.template-share-dialog.role-option shows: Editor · Commenter. What really happens: an Editor edits the draft directly, in Clavia and in Word, and comments; a Commenter sees the template and comments in Clavia only, and is not offered Open in Word; on the template's chat they show as Contributor and Commenter (rule [legal-template.share.r.anyone-in-the-company-with-a-role](../part-3-templates/legal-template/share.md)).

## 9. Rules on other pages that decide part of this

- [legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing](../part-3-templates/legal-template/clone.md) · The copy carries no comments, Activity, versions or sharing (decided).
- [legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends](../part-3-templates/legal-template/delete.md) · A gone template refuses what a page still showing it sends (decided).
- [legal-template.r.the-server-checks-every-action](../part-3-templates/legal-template/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-template-a-chat-contributor-shares-from-the-chat](../part-3-templates/legal-template/share.md) (one-way door, answered): An Editor may now share a template from list Share (answer of 2026-11-27), and an Editor added there is a Contributor on the template's chat. Chat share still names only the owner, a chat Admin or a Legal Admin. May a Contributor on a template's chat share it from the chat too? If no answer: wait.
- [q.legal-template-share-by-a-chat-admin](../part-3-templates/legal-template/share.md) (one-way door, answered): The request says the template's chat is shared by "the owner, a chat Admin or a Legal Admin", and a chat Admin is an Editor on the one share list, who may be Non-legal. May a chat Admin add, change and remove people on a template's chat, and so on its share list? If no answer: wait.
- [q.legal-template-where-the-share-list-lives](../part-3-templates/legal-template/00-about.md) (one-way door, open): A template's list Share and its conversation's chat share are one list. Where is that one list kept? If no answer: wait.
- [q.legal-template-share-a-removal-or-role-change-in-a-shared-chat](../part-3-templates/legal-template/share.md) (two-way door, answered): One chat is the conversation of several templates, so their share lists never differ. When someone is removed, or their role is changed, on one of them, does the same warning show, and does the change apply to every template of that chat? If no answer: the same warning, with Share and Cancel, and on Share the change applies to every template of that chat.
- [q.legal-template-share-details](../part-3-templates/legal-template/share.md) (two-way door, answered): Three things the request does not say about Share. What happens to a removed Editor's waiting suggestions and an open Word session? Is anyone told when they are added or removed? What do two changes to one list at once give? If no answer: their waiting suggestions stay for the owner or a Legal Admin to settle, nothing they type in Word after the removal comes back; nobody is sent a message; two changes keep both, the later wins for one person.
- [q.legal-template-share-the-chat-share-and-removal-warning-words](../part-3-templates/legal-template/share.md) (two-way door, open): You asked for the shared-chat warning on the chat's own share too, and for the same warning on a removal or a role change. The words "Sharing <name> also shares <other names>, made in the same chat." name one template being shared. What does the warning say when the chat itself is shared, and when someone is removed or their role changed? If no answer: on the chat's share "Sharing this chat also shares <names>, made in it."; for a removal or role change "This also changes access to <other names>, made in the same chat.".
- [q.legal-template-share-the-shared-chat-warning-words](../part-3-templates/legal-template/share.md) (two-way door, answered): When a template whose chat made other templates too is shared, a warning shows first (your answer of 2026-11-27). What does it say, and may the person stop there? The words below fit a template's own Share dialog only: what does the warning say on the chat's own Share, where no one template is being shared (for example "Sharing this chat also shares <names>, made in it."), and what does it say for a removal or a role change, where "Sharing" is wrong (for example "This also changes access to <other names>, made in the same chat.")? If no answer: the dialog reads "Sharing <name> also shares <other names>, made in the same chat." with Share and Cancel; Cancel writes nothing.

See also: [the legal-template page](../part-3-templates/legal-template/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
