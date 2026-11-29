---
id: legal-template.share
kind: action
thing: legal-template
verb: update
title: Share a template as Editor or Commenter
feature: feat.template-review.scope.share
who_may: [actor.legal-admin, actor.lawyer, actor.requester]
started_from: [screen.template-share-dialog.add-person, screen.template-share-dialog.role-option, screen.template-share-dialog.remove, screen.thread-screen.share, screen.thread-screen.share-warning-share]
started_by: []
touches: [legal-template.l.shared-with]
writes_fields: [legal-template.f.shared-with, legal-template.f.conversation]
writes_history: []
edits_kinds: []
reads: []
ours: no-code-yet
status: draft
old_ids: []
---

# Share a template as Editor or Commenter

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-share.md](../../answers/legal-template-share.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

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
dec.2026-11-27.a-chat-admin-shares-a-templates-chat settles. The one list is the conversation's chat share,
and the template row keeps nothing (dec.2026-11-29.the-template-share-list-is-the-chat-share). Unlike Playbook, there is one list, not two. Clavia never
shares a template (conv.template-drafting.r.never-publishes-or-manages-a-template). Nothing of it is
built (`ours: no-code-yet`).

## 2. Rules

#### legal-template.share.r.who-may · The owner, a Legal Admin or an Editor shares from the list or the page
**The system shall** offer Share in the row ⋯ and in the template page header to the template's owner, Legal Admins and the Editors on its share list, Legal or Non-legal, and accept an add, a role change or a removal through it only from them; a Commenter and everyone else are offered no Share; who shares on the template's chat is legal-template.share.r.a-chat-admin-shares-the-templates-chat.

```rule
id: legal-template.share.r.who-may
ears: ubiquitous
uses: [legal-template.f.owner, legal-template.f.shared-with, legal-template.c.may-change, legal-template.r.list-share-and-chat-share-are-one-list]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published, legal-template.s.archived]
status: decided
decision: dec.2026-11-27.an-editor-shares-from-the-list-too
questions: []
examples: [legal-template.share.x.matt-sees-no-share, legal-template.share.x.roger-shares-with-matt-and-lena, legal-template.share.x.matt-an-editor-shares-from-the-list]
sources:
  - pm:request-2026-11-26-templates.md "an Editor may share from the list's Share as well as from the chat, since both write the one share list."
  - pm:request-2026-11-26-templates.md "**Share** opens the Share dialog (from the list row's ⋯ and the template page header), same as Playbook's, with **Copy link**."
  - pm:request-2026-11-26-templates.md "**Editor** (list share Editor = chat Admin or Contributor)"
```

The server refuses a share from anyone else (legal-template.r.the-server-checks-every-action). The
request's roles table gave list Share to the owner or a Legal Admin only; Hitansh Chandra widened it to
the Editors on 2026-11-27, since list Share and chat share write the one list
(dec.2026-11-27.an-editor-shares-from-the-list-too). The request's words are of list Share; the page
header's Share opens the same dialog and writes the same list, so it follows the same rule.

#### legal-template.share.r.a-chat-admin-shares-the-templates-chat · The owner, a chat Admin or a Legal Admin shares the template's chat
**When** the owner, a chat Admin of the template's conversation or a Legal Admin adds, changes or removes a person on the template's chat share, **the system shall** accept it and write it to the template's one share list, a chat Admin or Contributor showing in list Share as Editor and a Commenter as Commenter, whether the chat Admin is a Legal role or Non-legal; anyone else's chat share of it is refused.

```rule
id: legal-template.share.r.a-chat-admin-shares-the-templates-chat
ears: event
uses: [legal-template.f.shared-with, legal-template.f.conversation, legal-template.f.owner, legal-template.r.list-share-and-chat-share-are-one-list, legal-template.r.the-server-checks-every-action]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.a-chat-admin-shares-a-templates-chat
questions: []
examples: [legal-template.share.x.nora-a-chat-admin-adds-lena]
sources:
  - pm:request-2026-11-26-templates.md "3.2 Roles: Share · List Share: the owner or a Legal Admin. Chat share: the owner, a chat Admin or a Legal Admin"
  - pm:request-2026-11-26-templates.md "**Editor** (list share Editor = chat Admin or Contributor)"
  - pm:request-2026-11-26-templates.md "**List Share and chat share are one list.** Someone added as Admin or Contributor on the template's chat appears in list Share as **Editor**; someone added as Editor in list Share appears in the chat as **Contributor**; **Commenter** is the same in both."
  - pm:answers.md "yes, as the request's roles table says: the owner, a chat Admin or a Legal Admin shares the chat, and each change is written to the one list"
```

The request lets a chat Admin share the template's chat, and a chat Admin is an Editor on the list
(who may be Non-legal); a chat share adds people to the template's draft. Hitansh Chandra confirmed
the request's roles table on 2026-11-27 (dec.2026-11-27.a-chat-admin-shares-a-templates-chat). Who
reads a template's conversation is chat-thread.r.a-templates-conversation-is-read-by-its-templates-people
(dec.2026-11-27.a-templates-people-read-its-conversation).

#### legal-template.share.r.a-chat-contributor-shares-from-the-chat · A Contributor on the template's chat shares only from list Share
**If** a Contributor of a template's conversation (an Editor on its one share list who is not a chat Admin) tries to add, change or remove a person on the template's chat share, **then the system shall** offer them no way to share in the chat and refuse the call on the server; they share from list Share (legal-template.share.r.who-may), and in the chat only the owner, a chat Admin or a Legal Admin shares.

```rule
id: legal-template.share.r.a-chat-contributor-shares-from-the-chat
ears: unwanted
uses: [legal-template.f.shared-with, legal-template.f.conversation, legal-template.r.list-share-and-chat-share-are-one-list, legal-template.share.r.who-may]
cases: [who-may]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.a-chat-contributor-shares-only-from-the-list
questions: []
examples: [legal-template.share.x.ben-a-contributor-shares-in-the-chat]
sources:
  - pm:request-2026-11-26-templates.md "an Editor may share from the list's Share as well as from the chat, since both write the one share list."
  - pm:request-2026-11-26-templates.md "3.2 Roles: Share · List Share: the owner or a Legal Admin. Chat share: the owner, a chat Admin or a Legal Admin"
  - pm:answers.md "no: a Contributor shares only from list Share; in the chat only the owner, a chat Admin or a Legal Admin shares"
```

The answer of 2026-11-27 lets every Editor share from list Share, and an Editor added there is a
Contributor in the chat, while the chat's own share is for the owner, a chat Admin or a Legal Admin. Hitansh
Chandra decided on 2026-11-27 that it stays so (dec.2026-11-27.a-chat-contributor-shares-only-from-the-list): a Contributor shares a
template from the list and not from its chat.

#### legal-template.share.r.the-dialog-and-copy-link · Share opens the dialog, with Copy link
**When** someone who may share (legal-template.share.r.who-may) presses Share in the row ⋯ or the page header, **the system shall** open the Share dialog, laid out as Playbook's Share dialog, listing the owner first and then each person with their role, with a way to add people, and Copy link, which copies the template page's address and says "Link copied."

```rule
id: legal-template.share.r.the-dialog-and-copy-link
ears: event
uses: [legal-template.f.shared-with, legal-template.r.the-template-page-has-its-own-address]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.share.x.roger-copies-the-link]
sources:
  - pm:request-2026-11-26-templates.md "**Share** opens the Share dialog (from the list row's ⋯ and the template page header), same as Playbook's, with **Copy link**."
  - pm:request-2026-11-26-templates.md "14. Messages: Link copied (Share) · "
```

A person who opens the copied link and may not see the draft gets "You don't have access to this
template. Ask its owner to share it." (legal-template.r.a-draft-you-may-not-see-says-ask-the-owner).

#### legal-template.share.r.anyone-in-the-company-with-a-role · Anyone in the company is added, as Editor or Commenter
**When** someone who may share (legal-template.share.r.who-may) adds a person in the Share dialog, **the system shall** let them pick anyone in the company by name, Legal or Non-legal, give them the role Editor or Commenter, save it at once, and give them that role's access to the draft at once; a role picked for a person already listed changes their role.

```rule
id: legal-template.share.r.anyone-in-the-company-with-a-role
ears: event
uses: [legal-template.f.shared-with, legal-template.c.may-change, legal-template.c.may-comment, legal-template.c.may-see-the-draft, legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word]
cases: []
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template.share.x.roger-shares-with-matt-and-lena]
sources:
  - pm:request-2026-11-26-templates.md "People are added by name, anyone in the company, Legal or Non-legal, with a role:"
  - pm:request-2026-11-26-templates.md "Lets change the permissions of Editor, they would be able to edit in word as well as Clavia."
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "The commenter would only be able to see in Clavia, with open in word either not visible or staying disabled."
  - pm:request-2026-11-26-templates.md "**Commenter** — reads the draft and comments, in Clavia only."
```

What each role may then do is on the template's page: legal-template.c.may-change for an Editor, who
edits the draft directly in Clavia and in Word and comments, and
legal-template.r.a-commenter-reads-the-draft-and-comments-in-clavia-only for a Commenter, who sees the
template and comments in Clavia only and is not offered Open in Word
(legal-template.open-in-editor.r.a-commenter-is-not-offered-open-in-word,
dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only). The request had an Editor who "suggests
changes (in Clavia and in Word)"; that ended on 27 Nov under dec.2026-11-27.editors-edit-the-draft-directly.

#### legal-template.share.r.the-owner-is-first-and-stays · The owner is listed first and cannot be removed
**The system shall** list the template's owner first in the Share dialog, with no role choice and no Remove, and refuse a removal of the owner from either side, the list or the chat.

```rule
id: legal-template.share.r.the-owner-is-first-and-stays
ears: ubiquitous
uses: [legal-template.f.owner, legal-template.f.shared-with, legal-template.r.the-owner-never-changes]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.share.x.grace-cannot-be-removed, legal-template.share.x.roger-removes-matt]
sources:
  - pm:request-2026-11-26-templates.md "The owner is always listed first and cannot be removed. Removing someone takes their access away at once."
```

#### legal-template.share.r.a-removal-takes-access-at-once · Removing someone takes their access away at once
**When** someone who may share (legal-template.share.r.who-may) removes a person in the Share dialog, **the system shall** take them off the one list and take away their access to the draft at once: their next action on the draft is refused, and from then on they see only the published version, or nothing for a template never published.

```rule
id: legal-template.share.r.a-removal-takes-access-at-once
ears: event
uses: [legal-template.f.shared-with, legal-template.c.may-see-the-draft]
cases: [changed-while-open]
states: [legal-template.s.draft, legal-template.s.published]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.share.x.roger-removes-matt]
sources:
  - pm:request-2026-11-26-templates.md "The owner is always listed first and cannot be removed. Removing someone takes their access away at once."
  - pm:request-2026-11-26-templates.md "Published templates are visible to everyone whatever the sharing; sharing decides who sees and works on the **draft**."
```

#### legal-template.share.r.a-share-changes-only-the-list · A share changes only the list, kept on the template's conversation
**When** someone who may share adds, changes or removes a person, **the system shall** write that change to the template's one share list, kept as its conversation's chat share, starting a conversation for a template that has none, and leave its owner, its status, its wording and its Last updated as they were.

```rule
id: legal-template.share.r.a-share-changes-only-the-list
ears: event
uses: [legal-template.f.shared-with, legal-template.f.conversation, legal-template.f.owner, legal-template.f.status, legal-template.f.last-updated]
cases: [link]
states: []
level: edge
status: decided
decision: dec.2026-11-29.the-template-share-list-is-the-chat-share
questions: []
examples: [legal-template.share.x.sharing-a-clone-starts-its-conversation]
sources:
  - pm:request-2026-11-26-templates.md "**List Share and chat share are one list.** Someone added as Admin or Contributor on the template's chat appears in list Share as **Editor**; someone added as Editor in list Share appears in the chat as **Contributor**; **Commenter** is the same in both."
  - pm:answers.md "the conversation chat share is the one list; a template with no conversation gets one at its first share, and the template row keeps nothing"
```

Sharing never moves Last updated (legal-template.r.last-updated-moves-on-every-change-and-never-on-use).
When one chat is the conversation of several templates, a share of one is a share of all of them, after
a warning that names the others: chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people
(dec.2026-11-27.sharing-one-template-of-a-chat-shares-them-all).

#### legal-template.share.r.a-removed-editors-work-in-progress · What happens to a removed Editor's open Word file and earlier tracked changes
**When** an Editor is removed, or moved to Commenter, while they have the template open in Word, **the system shall** refuse their next change from that Word session, tracked or not, and bring nothing they type after the removal into the draft (legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more); what they changed before the removal stays as it came back: their untracked changes are in the draft, and the changes Word tracked keep waiting as suggestions, still named as theirs, for the owner or a Legal Admin to accept or reject (legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait).

```rule
id: legal-template.share.r.a-removed-editors-work-in-progress
ears: event
uses: [legal-template.f.shared-with, legal-template-suggestion.f.state, legal-template.f.editor-file, legal-template.f.blocks, legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more, legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait]
cases: [in-progress]
states: [legal-template.s.open-in-word, legal-template-suggestion.s.waiting]
level: edge
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template.share.x.matt-is-removed-while-in-word]
sources:
  - pm:request-2026-11-26-templates.md "The owner is always listed first and cannot be removed. Removing someone takes their access away at once."
  - pm:answers.md "their waiting suggestions stay for the owner or a Legal Admin to settle, nothing they type in Word after the removal comes back; nobody is sent a message; two changes keep both, the later wins for one person"
  - pm:request-2026-11-26-templates.md "suggested changes then come only from Word's own tracked changes when someone turns them on"
```

The request had an Editor in Word in Reviewing, so all their waiting work was suggestions. Since 27 Nov
an Editor edits the draft directly (dec.2026-11-27.editors-edit-the-draft-directly): only the changes
Word tracked wait as suggestions after a removal, and the rest are already in the draft.

#### legal-template.share.r.the-shared-chat-warning · Sharing one template of a shared chat warns first, with Share and Cancel
**While** one chat is the conversation of several templates (chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people), **when** a person who may share adds someone to one of them, in its Share dialog or on the chat's share, **the system shall** write nothing yet and show in the dialog "Sharing <name> also shares <other names>, made in the same chat." (legal-template.share.t.shared-chat-warning) with Share and Cancel; Share writes the person, with the role picked, to the one list of every one of those templates, and Cancel, Escape or closing the dialog writes nothing to any of them. On the chat's own share, where no one template is being shared, the same warning shows, naming every template made in that chat (its words are legal-template.share.r.the-warning-words-on-the-chats-share-and-for-a-removal).

```rule
id: legal-template.share.r.the-shared-chat-warning
ears: complex
uses: [legal-template.f.shared-with, legal-template.f.conversation, screen.template-share-dialog.warning-share, screen.template-share-dialog.warning-cancel, screen.thread-screen.share-warning-share, screen.thread-screen.share-warning-cancel, chat-thread.template-thread.r.one-chat-for-templates-shared-with-different-people]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-share-the-shared-chat-warning-words]
examples: [legal-template.share.x.roger-shares-the-msa-of-an-upload-chat, legal-template.share.x.roger-cancels-the-shared-chat-warning, legal-template.share.x.roger-shares-the-upload-chat-itself]
sources:
  - pm:answers.md "While sharing template A, we should show a warning that other templates created together in same chat would also be shared. Please note this behaviour for now."
  - pm:answers.md "Yes (the dialog reads Sharing <name> also shares <other names>, made in the same chat. with Share and Cancel; Cancel writes nothing) and even when sharing chat, we should tell that all templates within the chat would be shared as a warning"
```

The warning itself is decided (dec.2026-11-27.sharing-one-template-of-a-chat-shares-them-all); its
words, and that the person may stop there with Cancel, are Hitansh Chandra's answer of 2026-11-27,
which also asked for the warning when the chat itself is shared. A template whose chat made no other template
gets no warning: the share is written at once, as legal-template.share.r.anyone-in-the-company-with-a-role says.
That holds on the chat's own share too: a chat that made one template shows no warning when it is shared,
since sharing it shares nothing but that one template, which the person sharing the chat already sees
beside it.

#### legal-template.share.r.a-removal-or-role-change-in-a-shared-chat · A removal or a role change on one template of a shared chat
**While** one chat is the conversation of several templates, **when** a person who may share removes someone or changes their role on one of them, **the system shall** show the same warning, with Share and Cancel (its words for a removal or a role change are legal-template.share.r.the-warning-words-on-the-chats-share-and-for-a-removal), and on Share make the same removal or role change on every template of that chat, so their lists never differ; Cancel writes nothing.

```rule
id: legal-template.share.r.a-removal-or-role-change-in-a-shared-chat
ears: complex
uses: [legal-template.f.shared-with, legal-template.f.conversation, legal-template.share.r.the-shared-chat-warning]
cases: [who-may]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-share-a-removal-or-role-change-in-a-shared-chat]
examples: [legal-template.share.x.roger-removes-matt-from-an-upload-chat]
sources:
  - pm:answers.md "While sharing template A, we should show a warning that other templates created together in same chat would also be shared. Please note this behaviour for now."
  - pm:answers.md "the same warning, with Share and Cancel, and on Share the change applies to every template of that chat"
```

#### legal-template.share.r.the-warning-words-on-the-chats-share-and-for-a-removal · The warning's words on the chat's own share, and for a removal or a role change
**While** one chat is the conversation of several templates, **when** the chat itself is shared, or someone is removed or their role changed on one of its templates, **the system shall** show the warning "Sharing this chat also shares <names>, made in it." on the chat's own share, and "This also changes access to <other names>, made in the same chat." for a removal or a role change, with Share and Cancel.

```rule
id: legal-template.share.r.the-warning-words-on-the-chats-share-and-for-a-removal
ears: complex
uses: [legal-template.f.shared-with, legal-template.f.conversation, legal-template.share.r.the-shared-chat-warning, legal-template.share.r.a-removal-or-role-change-in-a-shared-chat]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-share-the-chat-share-and-removal-warning-words]
examples: [legal-template.share.x.roger-shares-the-upload-chat-itself]
sources:
  - pm:answers.md "for a removal or role change"
  - pm:answers.md "and even when sharing chat, we should tell that all templates within the chat would be shared as a warning"
  - pm:answers.md "the same warning, with Share and Cancel, and on Share the change applies to every template of that chat"
```

Hitansh Chandra asked for the warning on the chat's own share too, and for the same warning on a
removal or a role change; on 28 Nov he picked the words for those two cases.

#### legal-template.share.r.two-changes-at-once-and-no-message · Two changes at once, and nobody is told
**When** two people change the same template's list at the same moment, **the system shall** keep both changes when they are about different people and the later one when they are about the same person, and a person added, changed or removed is sent no message: they see the template in their list.

```rule
id: legal-template.share.r.two-changes-at-once-and-no-message
ears: event
uses: [legal-template.f.shared-with]
cases: [same-time]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.share.x.grace-and-roger-share-together]
sources:
  - pm:request-2026-11-26-templates.md "Notifications for suggested changes and comments."
  - pm:answers.md "their waiting suggestions stay for the owner or a Legal Admin to settle, nothing they type in Word after the removal comes back; nobody is sent a message; two changes keep both, the later wins for one person"
```

What the suggestion side does with an Editor taken off the list is legal-template-suggestion's:
legal-template-suggestion.create.r.an-editor-taken-off-the-list-suggests-no-more and
legal-template-suggestion.create.r.a-removed-editors-suggestions-still-wait.

## 3. Examples

```example
id: legal-template.share.x.matt-sees-no-share
rules: [legal-template.share.r.who-may]
case: who-may
states: [legal-template.s.draft]
given:
  - Matt Rivera is a Commenter of the Draft "DPA (EU)", owned by Roger Bennett
when: Matt opens its row ⋯ and the page header
then:
  - neither offers Share
  - an add call Matt sends straight to the server is refused, and the list is unchanged
proof: none
```

```example
id: legal-template.share.x.matt-an-editor-shares-from-the-list
rules: [legal-template.share.r.who-may]
case: who-may
states: [legal-template.s.draft]
given:
  - Matt Rivera, Non-legal, is an Editor of the Draft "DPA (EU)", owned by Roger Bennett
when: Matt opens Share from its row ⋯ on the Templates list and adds Lena as Commenter
then:
  - the Share dialog opens for him, Roger listed first with no Remove
  - Lena is added as Commenter, and the template's chat lists her as Commenter
  - read back: Roger reopens Share and the list reads Roger (owner), Matt as Editor and Lena as Commenter
proof: none
```

```example
id: legal-template.share.x.roger-shares-with-matt-and-lena
rules: [legal-template.share.r.who-may, legal-template.share.r.anyone-in-the-company-with-a-role]
case: happy path
states: [legal-template.s.draft]
given:
  - Roger owns the Draft "DPA (EU)"; Matt Rivera is Non-legal, Lena is a Legal Junior
when: Roger opens Share from the header, adds Matt as Editor and Lena as Commenter
then:
  - the dialog lists Roger first, then Matt (Editor), then Lena (Commenter)
  - read back: Matt reloads Templates and sees "DPA (EU)" and may change its draft directly, in Clavia and in Word; Lena sees it in Clavia, reads the draft and may comment, and is not offered Open in Word; the template's chat lists Matt as Contributor and Lena as Commenter
proof: none
```

```example
id: legal-template.share.x.ben-a-contributor-shares-in-the-chat
rules: [legal-template.share.r.a-chat-contributor-shares-from-the-chat]
case: who-may
states: [legal-template.s.draft]
given:
  - Ana owns the Draft "Mutual NDA"; Ben, a Legal Senior, is an Editor on it, so a Contributor on its chat
when: Ben adds Lena to the template's chat as Commenter
then:
  - Ben finds no way to add Lena in the chat, and a call he sends is refused; Lena is not added
  - from the template's row ⋯ → Share, Ben adds Lena as Commenter, and the list reads Ana (owner), Ben as Editor and Lena as Commenter
proof: none
```

```example
id: legal-template.share.x.roger-copies-the-link
rules: [legal-template.share.r.the-dialog-and-copy-link]
case: happy path
states: [legal-template.s.published]
given:
  - "Mutual NDA (UK)" is Published
when: Roger presses Copy link in its Share dialog and pastes it in a message to Priya
then:
  - the message says "Link copied."
  - read back: Priya opens the link and the template page of "Mutual NDA (UK)" opens straight away
proof: none
```

```example
id: legal-template.share.x.grace-cannot-be-removed
rules: [legal-template.share.r.the-owner-is-first-and-stays]
case: who-may
states: [legal-template.s.draft]
given:
  - Grace owns "SoW (US)"; Roger is a Legal Admin
when: Roger opens its Share dialog, and then sends a removal of Grace straight to the server
then:
  - Grace is listed first, with no role choice and no Remove
  - the removal is refused, and Grace is still its owner and listed first
proof: none
```

```example
id: legal-template.share.x.roger-shares-the-msa-of-an-upload-chat
rules: [legal-template.share.r.the-shared-chat-warning]
case: who-may
states: [legal-template.s.draft]
given:
  - one Upload chat made Vendor MSA and DPA (EU), both owned by Roger and shared with no one
when: Roger opens Share on Vendor MSA, adds Matt as Editor, and presses Share on the warning
then:
  - before anything is written the dialog reads "Sharing Vendor MSA also shares DPA (EU), made in the same chat." with Share and Cancel
  - after Share, Matt is an Editor of both
  - read back: Roger reloads DPA (EU); its Share lists Matt as Editor
proof: none
```

```example
id: legal-template.share.x.roger-cancels-the-shared-chat-warning
rules: [legal-template.share.r.the-shared-chat-warning]
case: n/a: just across the line, the person stops at the warning
states: [legal-template.s.draft]
given:
  - the same Vendor MSA and DPA (EU), made in one Upload chat, shared with no one
when: Roger adds Matt as Editor on Vendor MSA and presses Cancel on the warning
then:
  - nothing is written: Matt is on neither list
  - read back: Roger reloads both pages; neither Share lists Matt, and Matt's Templates list shows neither draft
proof: none
```

```example
id: legal-template.share.x.roger-removes-matt-from-an-upload-chat
rules: [legal-template.share.r.a-removal-or-role-change-in-a-shared-chat]
case: who-may
states: [legal-template.s.draft]
given:
  - Vendor MSA and DPA (EU), made in one Upload chat, both list Matt as Editor
when: Roger removes Matt on Vendor MSA and presses Share on the warning
then:
  - Matt is taken off both lists at once
  - read back: Roger reloads DPA (EU); its Share no longer lists Matt
proof: none
```

```example
id: legal-template.share.x.roger-shares-the-upload-chat-itself
rules: [legal-template.share.r.the-warning-words-on-the-chats-share-and-for-a-removal, legal-template.share.r.the-shared-chat-warning]
case: who-may
states: [legal-template.s.draft]
given:
  - one Upload chat made Vendor MSA and DPA (EU), both owned by Roger and shared with no one
when: Roger shares the chat itself with Matt as Contributor
then:
  - under the recommended answer, before anything is written the chat's share reads "Sharing this chat also shares Vendor MSA, DPA (EU), made in it." with Share and Cancel
  - after Share, Matt is an Editor of both templates
  - read back: Roger reloads Vendor MSA; its Share lists Matt as Editor
proof: none
```

```example
id: legal-template.share.x.roger-removes-matt
rules: [legal-template.share.r.a-removal-takes-access-at-once, legal-template.share.r.the-owner-is-first-and-stays]
case: changed-while-open
states: [legal-template.s.published]
given:
  - Matt Rivera is an Editor of "Mutual NDA (UK)", Published at v4 with changes in its draft, and has its page open
when: Roger removes Matt in Share, then Matt types in clause 4
then:
  - Matt's typing is refused and changes nothing; his page shows v4, read only
  - read back: Matt reloads the page; he sees the published v4 without the draft's changes, and the chat no longer lists him
proof: none
```

```example
id: legal-template.share.x.sharing-a-clone-starts-its-conversation
rules: [legal-template.share.r.a-share-changes-only-the-list]
case: link
states: [legal-template.s.draft]
given:
  - Nora's "Vendor MSA (copy)" was cloned and has no conversation; its Last updated reads Today, 09:10
when: at 11:00 Nora shares it with Grace as Commenter
then:
  - under the recommended answer, a conversation is started for it and Grace is its Commenter
  - read back: Nora reloads the list; Last updated still reads Today, 09:10, the owner is Nora and the status Draft; Edit with Chat opens that new conversation
proof: none
```

```example
id: legal-template.share.x.matt-is-removed-while-in-word
rules: [legal-template.share.r.a-removed-editors-work-in-progress]
case: in-progress
states: [legal-template.s.open-in-word, legal-template-suggestion.s.waiting]
given:
  - Matt Rivera, an Editor of "SaaS MSA", has it open in Word; he has reworded clause 3 with Track changes off, and made 2 changes with Track changes on, which wait as suggestions
when: Roger removes Matt, and Matt types again in Word
then:
  - Matt's next change is refused and does not come back into the draft
  - his clause 3 wording stays in the draft, and the 2 tracked changes stay waiting for Roger or a Legal Admin to settle, named as Matt's
  - read back: Roger reopens "SaaS MSA"; clause 3 reads as Matt reworded it, Matt's 2 suggestions are marked, and nothing Matt typed after the removal is there
proof: none
```

```example
id: legal-template.share.x.grace-and-roger-share-together
rules: [legal-template.share.r.two-changes-at-once-and-no-message]
case: same-time
states: [legal-template.s.draft]
given:
  - Grace owns "SoW (US)"; Roger is a Legal Admin
when: in the same second Grace adds Matt as Editor and Roger adds Lena as Commenter
then:
  - both are on the list, and neither Matt nor Lena gets a message
  - read back: Grace reopens Share; it lists Grace, Matt (Editor) and Lena (Commenter)
proof: none
```

```example
id: legal-template.share.x.nora-a-chat-admin-adds-lena
rules: [legal-template.share.r.a-chat-admin-shares-the-templates-chat]
case: who-may
states: [legal-template.s.draft]
given:
  - Ana owns the Draft "Mutual NDA"; Nora, Non-legal, was added as Admin on its chat and shows in list Share as Editor
  - Kai is on no share list of it and is not a Legal Admin
when: Nora adds Lena to the template's chat as Commenter, and Kai then sends a call to remove Lena from the chat
then:
  - Lena is added, and the Share dialog lists her as Commenter
  - Kai's removal is refused, since he is neither the owner, a chat Admin nor a Legal Admin
  - read back: Ana reopens Share; the list reads Ana (owner), Nora as Editor and Lena as Commenter
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.share~legal-template.l.shared-with | legal-template.l.shared-with | keep | the people added or removed are platform users and stay as they are; only their access to this template's draft changes, at once | legal-template.share.r.a-removal-takes-access-at-once | decided | see legal-template.share.r.a-removal-takes-access-at-once |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.share~legal-template.s.open-in-word | legal-template.s.open-in-word | keep | an Editor removed while in Word has their next change refused, and nothing they type after the removal comes back; their earlier untracked changes stay in the draft, and the changes Word tracked keep waiting as suggestions, for the owner or a Legal Admin to settle | legal-template.share.r.a-removed-editors-work-in-progress | decided | see legal-template.share.r.a-removed-editors-work-in-progress |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.share.k.same-time | same-time | legal-template.share.r.two-changes-at-once-and-no-message |
| legal-template.share.k.copy | copy | n/a: sharing copies nothing; a clone carries no sharing (legal-template.clone.r.the-copy-carries-no-comments-activity-versions-or-sharing) |
| legal-template.share.k.outside | outside | n/a: no message is sent to the people added or removed, and nothing goes out of the app (legal-template.share.r.two-changes-at-once-and-no-message) |
| legal-template.share.k.who-may | who-may | legal-template.share.r.who-may |
| legal-template.share.k.server-check | server-check | legal-template.r.the-server-checks-every-action |
| legal-template.share.k.time | time | n/a: each add, role change or removal is saved at once; nothing waits |
| legal-template.share.k.changed-while-open | changed-while-open | legal-template.share.r.a-removal-takes-access-at-once |
| legal-template.share.k.empty-input | empty-input | n/a: a person is added by picking them by name; with nobody picked there is nothing to add |
| legal-template.share.k.deleted-link | deleted-link | legal-template.delete.r.a-gone-template-refuses-what-an-open-page-sends |
| legal-template.share.k.part-done | part-done | legal-template.share.r.a-share-changes-only-the-list |
| legal-template.share.k.call-fails | call-fails | legal-template.share.r.a-share-changes-only-the-list |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.share.t.link-copied | screen.template-share-dialog.copy-link | Link copied. | the template page's address is copied; a person who may not see the draft gets the no-access page from it | legal-template.share.r.the-dialog-and-copy-link | n/a: no code yet |
| legal-template.share.t.shared-chat-warning | screen.template-share-dialog.warning-share | Sharing <name> also shares <other names>, made in the same chat. · Share · Cancel | the share, removal or role change asked is held; Share writes it to every template the chat is the conversation of (screen.template-share-dialog.warning-share), and Cancel writes nothing (screen.template-share-dialog.warning-cancel); the words are Hitansh Chandra's of 2026-11-27; the chat's own share and a removal or role change use the words of legal-template.share.r.the-warning-words-on-the-chats-share-and-for-a-removal | legal-template.share.r.the-shared-chat-warning | n/a: no code yet |
| legal-template.share.t.roles | screen.template-share-dialog.role-option | Editor · Commenter | an Editor edits the draft directly, in Clavia and in Word, and comments; a Commenter sees the template and comments in Clavia only, and is not offered Open in Word; on the template's chat they show as Contributor and Commenter | legal-template.share.r.anyone-in-the-company-with-a-role | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-template-share-the-shared-chat-warning-words
blocks: [legal-template.share.r.the-shared-chat-warning, legal-template.share.t.shared-chat-warning]
ask: When a template whose chat made other templates too is shared, a warning shows first (your answer of 2026-11-27). What does it say, and may the person stop there? The words below fit a template's own Share dialog only: what does the warning say on the chat's own Share, where no one template is being shared (for example "Sharing this chat also shares <names>, made in it."), and what does it say for a removal or a role change, where "Sharing" is wrong (for example "This also changes access to <other names>, made in the same chat.")?
options: [the dialog reads "Sharing <name> also shares <other names>, made in the same chat." with Share and Cancel; Cancel writes nothing (recommended) | the same words with only OK, and the share is made either way | the same words shown as a note under the person added, with no button, and the share is made at once]
recommended: the dialog reads "Sharing <name> also shares <other names>, made in the same chat." with Share and Cancel; Cancel writes nothing
default_if_no_answer: the dialog reads "Sharing <name> also shares <other names>, made in the same chat." with Share and Cancel; Cancel writes nothing
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, with the warning shown on the chat's own share too, Hitansh Chandra on 2026-11-27 - pm:answers.md "Yes (the dialog reads Sharing <name> also shares <other names>, made in the same chat. with Share and Cancel; Cancel writes nothing) and even when sharing chat, we should tell that all templates within the chat would be shared as a warning"
```

Recommended because a warning the person cannot act on shares the other templates anyway, and the
words name each template that would be shared.

```question
id: q.legal-template-share-a-removal-or-role-change-in-a-shared-chat
blocks: [legal-template.share.r.a-removal-or-role-change-in-a-shared-chat]
ask: One chat is the conversation of several templates, so their share lists never differ. When someone is removed, or their role is changed, on one of them, does the same warning show, and does the change apply to every template of that chat?
options: [the same warning, with Share and Cancel, and on Share the change applies to every template of that chat (recommended) | no warning; the change applies to every template of that chat at once | the change applies to that template only, and the chat stays readable by everyone still on any list]
recommended: the same warning, with Share and Cancel, and on Share the change applies to every template of that chat
default_if_no_answer: the same warning, with Share and Cancel, and on Share the change applies to every template of that chat
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "the same warning, with Share and Cancel, and on Share the change applies to every template of that chat"
```

```question
id: q.legal-template-share-the-chat-share-and-removal-warning-words
blocks: [legal-template.share.r.the-warning-words-on-the-chats-share-and-for-a-removal]
ask: You asked for the shared-chat warning on the chat's own share too, and for the same warning on a removal or a role change. The words "Sharing <name> also shares <other names>, made in the same chat." name one template being shared. What does the warning say when the chat itself is shared, and when someone is removed or their role changed?
options: [on the chat's share "Sharing this chat also shares <names>, made in it."; for a removal or role change "This also changes access to <other names>, made in the same chat." (recommended) | the same "Sharing <name> also shares <other names>, made in the same chat." in every case, naming the template the person opened from | on the chat's share "This chat made <names>. Sharing it shares them too."; for a removal or role change the same words as a share]
recommended: on the chat's share "Sharing this chat also shares <names>, made in it."; for a removal or role change "This also changes access to <other names>, made in the same chat."
default_if_no_answer: on the chat's share "Sharing this chat also shares <names>, made in it."; for a removal or role change "This also changes access to <other names>, made in the same chat."
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-28 - pm:answers.md "for a removal or role change"
```

Recommended because each reads true for what the person did: the chat names no one template, and a
removal shares nothing.

Recommended because it keeps the lists the same, which is what keeps one chat the conversation of
all of them (dec.2026-11-27.sharing-one-template-of-a-chat-shares-them-all).

```question
id: q.legal-template-share-details
blocks: [legal-template.share.r.a-removed-editors-work-in-progress, legal-template.share.r.two-changes-at-once-and-no-message, legal-template.share~legal-template.s.open-in-word]
ask: Three things the request does not say about Share. What happens to a removed Editor's waiting suggestions and an open Word session? Is anyone told when they are added or removed? What do two changes to one list at once give?
options: [their waiting suggestions stay for the owner or a Legal Admin to settle, nothing they type in Word after the removal comes back; nobody is sent a message; two changes keep both, the later wins for one person (recommended) | a removed Editor's waiting suggestions are rejected | the person added gets an email with the link]
recommended: their waiting suggestions stay for the owner or a Legal Admin to settle, nothing they type in Word after the removal comes back; nobody is sent a message; two changes keep both, the later wins for one person
default_if_no_answer: their waiting suggestions stay for the owner or a Legal Admin to settle, nothing they type in Word after the removal comes back; nobody is sent a message; two changes keep both, the later wins for one person
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "their waiting suggestions stay for the owner or a Legal Admin to settle, nothing they type in Word after the removal comes back; nobody is sent a message; two changes keep both, the later wins for one person"
```

Recommended because notifications come later (feat.template-review.scope.notifications), and a
suggestion is the Editor's work, which the owner may still want. Since 27 Nov the only suggestions are
the changes Word tracked (dec.2026-11-27.editors-edit-the-draft-directly), so the waiting suggestions
of this answer are a removed Editor's tracked changes; their untracked changes are already in the draft.

```question
id: q.legal-template-share-by-a-chat-admin
blocks: [legal-template.share.r.a-chat-admin-shares-the-templates-chat]
ask: The request says the template's chat is shared by "the owner, a chat Admin or a Legal Admin", and a chat Admin is an Editor on the one share list, who may be Non-legal. May a chat Admin add, change and remove people on a template's chat, and so on its share list?
options: [yes, as the request's roles table says: the owner, a chat Admin or a Legal Admin shares the chat, and each change is written to the one list (recommended) | no: only the owner or a Legal Admin shares a template, on the list or in the chat; a chat Admin is an Editor and shares nothing | a chat Admin may add people as Commenter only]
recommended: yes, as the request's roles table says: the owner, a chat Admin or a Legal Admin shares the chat, and each change is written to the one list
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "yes, as the request's roles table says: the owner, a chat Admin or a Legal Admin shares the chat, and each change is written to the one list". Carried by dec.2026-11-27.a-chat-admin-shares-a-templates-chat
```

It was recommended because it is the request's own row for chat share (§3.2). Who reads a template's
conversation is now part-1's chat-thread.r.a-templates-conversation-is-read-by-its-templates-people.

```question
id: q.legal-template-a-chat-contributor-shares-from-the-chat
blocks: [legal-template.share.r.a-chat-contributor-shares-from-the-chat]
ask: An Editor may now share a template from list Share (answer of 2026-11-27), and an Editor added there is a Contributor on the template's chat. Chat share still names only the owner, a chat Admin or a Legal Admin. May a Contributor on a template's chat share it from the chat too?
options: [yes: on a template's chat a Contributor shares as a chat Admin does, since an Editor shares from list Share and both write the one list (recommended) | no: a Contributor shares only from list Share; in the chat only the owner, a chat Admin or a Legal Admin shares]
recommended: yes: on a template's chat a Contributor shares as a chat Admin does, since an Editor shares from list Share and both write the one list
default_if_no_answer: wait
door: one-way
level: main
who: [product]
status: answered
answer: not the recommended option, carried by dec.2026-11-27.a-chat-contributor-shares-only-from-the-list, Hitansh Chandra on 2026-11-27 - pm:answers.md "no: a Contributor shares only from list Share; in the chat only the owner, a chat Admin or a Legal Admin shares"
```

Recommended because the person may already make the same change from list Share; refusing it in the
chat only moves the click.
