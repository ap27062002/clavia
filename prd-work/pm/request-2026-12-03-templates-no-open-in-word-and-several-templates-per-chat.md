---
who: Hitansh Chandra
date: 2026-12-03
kind: request
part: part-3-templates
feature: feat.template-word-and-download, feat.template-page, feat.template-describe, feat.template-edit-with-chat
source: said in chat on 2026-12-03, while reviewing the clavia-template-drafting skill (Clavia's instructions for the template flows) against the book
authority: Hitansh Chandra decides for the PM team (as in request-2026-11-26-templates.md). His words decide what is new here
---

# Request: templates have no Open in Word, and any template chat can make several templates

## His words, word for word

On the skill's "One template per chat" rule:

> Multiple templates possible in any chat, even in describe and rework

On the proposal that a chat holding several templates changes the one open beside it, and asks when none is:

> Yes need to change

On the book:

> give me the text to update in PRD (please include here that we need to remove the Open in Word capability completely)

## What he was shown (the book on main before this request)

- Templates are edited in Word or in Clavia, as one company setting says (Settings › Templates, "Where templates
  are edited": Edit in Word · Edit in Clavia, kind.template-edit-mode). In Word mode the template page has Open in
  Word for the owner, Legal Admins and Editors; a SharePoint file is made once and reused; while Word is open the
  content is read only in Clavia; when the session closes its changes come back into the draft
  (feat.template-word-and-download, legal-template.open-in-editor, legal-template.reclaim-into-the-draft).
- Use Template has a button named Open in Word that downloads the filled .docx (legal-template.download-filled).
- A Describe chat makes one template. A second one asked for gets "please start a new chat"
  (legal-template.start-describing.r.one-template-per-chat, feat.template-describe.scope.second-template-in-one-chat).
  Upload and Extract chats already make several.
- In a chat that made several templates, changes go to the template open beside the chat, stated for "one Upload or
  Extract chat" only (legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat).

## The plain reading (the coordinator's, from his words)

### 1. Open in Word is removed from Templates

- A template is edited only in Clavia: in Clavia's own .docx editor on the template page, or by asking Clavia in
  the template's chat. There is no Open in Word on the template page, for any role, in any state.
- The company setting "Where templates are edited" is removed. Every company works as Clavia mode did. It was the
  only control on Settings › Templates, so that tab goes too.
- No Word file is made in SharePoint for a template, no Word session is opened or followed, and nothing is read
  back from Word. Templates no longer need a SharePoint connection.
- **Download stays** (row ⋯ and the template page): a .docx with the placeholders in the template's style; the
  owner, Legal Admins and Editors get the draft, everyone else the published version.
- **Use Template:** the button named Open in Word, which only ever downloaded the filled .docx, is renamed
  **Download**. What it does is unchanged: the last published version with the boxes' values, every empty field as
  its name in brackets, nothing recorded.
- Upload still reads .docx and PDF files (tracked changes accepted, comments left out). That is reading a file the
  person gives, not Open in Word, and it stays.
- This is Templates only. Open in Word on a request's documents in Intake is not changed by this request.
- The design (clavia-ten.vercel.app/#templates) shows Open in Word in the template header. This request departs from
  the design on purpose.

### 2. Any template chat can make several templates

- A Describe chat, a Rework in a template's chat, an Upload chat and an Extract chat can each make more than one
  template. Nobody is sent to a new chat to make another.
- An ask that names several ("an NDA and a DPA") makes them one after the other in the same chat, in the order
  asked. Each runs its own flow (Existing check, plan, questions, draft, reply). The second starts once the first is
  drafted, with the line "Next, the <second>."
- A later ask in the same chat that asks for a new template ("now make a DPA", "a new template for Germany") makes
  one. Any other ask is a change to the template open beside the chat.
- Rework's **A new template** (another jurisdiction, a translation, a variant) is made in the same chat, by
  Describe with the template beside the chat as its basis, owned by the person who asked. When it is made, it opens
  beside the chat. The template it was based on is not changed. This replaces "start it with New Template,
  Describe, naming this template as the basis".
- The chat is the conversation of every template it made (as today for Upload and Extract): Edit with Chat on any
  of them opens that chat with that template beside it.
- Every change asked in the chat goes to the template open beside it, never to another one, even the one made
  last. When no template is open beside the chat and it made more than one, Clavia asks on one question card
  "Which template should I change?", one option per template the chat made (newest first) and Something else, and
  changes nothing until it is answered.

### Follows from this, for him to confirm

- **Suggested changes have no source left.** Since dec.2026-12-02.no-track-changes-in-the-clavia-editor, a
  suggestion came only from Word's tracked changes (legal-template-suggestion.create is started only by
  legal-template.open-in-editor and legal-template.reclaim-into-the-draft). With Word gone, nothing makes one.
  Recommended: remove suggestions from Templates (the suggestion marks, Accept and Reject, the Publish box's
  "suggestion waiting" warning, the "suggested a change" Activity line). The other way: keep them for a later
  source, unused for now.

## What changes in the book

### Open in Word

| Book item | Change |
|---|---|
| feat.template-word-and-download | renamed **Download**. Scopes open-in-word, editing-and-reviewing and back-into-the-draft move to out, each "removed by dec.2026-12-03.templates-have-no-open-in-word". Download stays in. Section 4 (idle close, file changed) is emptied |
| legal-template.open-in-editor | removed |
| legal-template.reclaim-into-the-draft | removed; timer.editor-idle and actor.editor-connector no longer act on templates |
| legal-intake-settings.set-template-edit-mode, legal-intake-settings.f.template-edit-mode, kind.template-edit-mode, screen.settings.templates-edit-mode, the Settings › Templates tab | removed |
| legal-template.r.wording-changes-in-clavia-and-in-word | rewritten, see "New rule text" below |
| legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features | kept, no longer a "While" rule: always true |
| legal-template.r.in-word-mode-the-content-is-read-only-in-clavia | removed |
| legal-template.s.open-in-word, legal-template.f.editor-file, legal-template.c.wording-is-edited-in-word | removed |
| legal-template-field.add.r.in-word-mode-a-field-comes-from-word-or-the-chat, legal-template-field.rename.r.in-word-mode-no-rename-in-clavia, legal-template-field.delete.r.in-word-mode-no-delete-in-clavia, legal-template-field.delete-placeholder.r.in-word-mode-none-in-clavia | removed |
| legal-template-comment.add.r.a-comment-made-in-word | removed |
| legal-template-version.r.a-clavia-version-while-someone-is-in-word | removed |
| legal-template-version.publish.r.word-changes-not-yet-back-stay-in-the-draft | removed |
| legal-template.archive.r.an-open-word-session-goes-into-the-draft-first | removed |
| legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word, .r.works-in-both-edit-modes | removed |
| screen.template-page.open-in-word | removed |
| screen.use-template.open-in-word, legal-template.download-filled | the button is renamed **Download**; the action is unchanged; feat.use-template.scope.open-in-word renamed scope.download |
| target.template-word-and-download-load, cost.template-word-open-or-download | cover Download only |
| Word mentions in share, restore-a-version, clone, delete, update, set-placeholder-style, take-a-new-version-from-a-file, start-reworking-with-chat, legal-template-version/00-about | the Word-mode sentences are taken out; nothing else in those rules changes |
| decisions carried by Open in Word (dec.2026-11-26.word-edits-go-into-the-draft, dec.2026-11-27.templates-are-edited-in-word-or-in-clavia, dec.2026-11-27.templates-are-edited-in-clavia-until-a-legal-admin-picks-word, dec.2026-11-27.word-mode-needs-sharepoint, dec.2026-11-27.in-word-mode-the-content-is-read-only-in-clavia, dec.2026-11-27.in-word-mode-clavias-controls-still-work-and-sync-live, dec.2026-11-27.a-mode-switch-lets-open-word-sessions-finish, dec.2026-11-27.a-clavia-version-holds-the-word-edits-synced-so-far, dec.2026-11-27.the-word-file-holds-every-waiting-suggestion, dec.2026-11-27.a-commenter-sees-the-template-in-clavia-only, dec.2026-11-29.the-word-file-is-the-draft-wording, dec.2026-11-29.template-word-and-download-load-and-cost, dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle, dec.2026-10-31.template-editor-file-lives-in-the-shared-library-folder) | each superseded by dec.2026-12-03.templates-have-no-open-in-word |

### Several templates per chat

| Book item | Change |
|---|---|
| legal-template.start-describing.r.one-template-per-chat | removed; replaced by legal-template.start-describing.r.several-templates-in-one-chat (below) |
| legal-template.start-describing.t.another-template and its example | removed |
| feat.template-describe.scope.second-template-in-one-chat | moves to in: "several templates from one Describe chat, one after the other" |
| legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat | widened to any chat, with the "Which template should I change?" card (below) |
| start-reworking-with-chat, "A new template" | made in the same chat (below); the line telling the person to start it with New Template, Describe goes |

### New rule text

**legal-template.r.wording-changes-in-clavia-only** · The template is changed in Clavia only; the owner, Legal
Admins and Editors change it directly

**The system shall** let a template's wording be changed by hand only in Clavia's own .docx editor on the template
page, or by asking Clavia in the template's chat, with no Open in Word for anyone; the owner, Legal Admins and
Editors change the draft directly, an Editor as the owner does; Commenters and everyone else only read.

**legal-template.start-describing.r.several-templates-in-one-chat** · Several templates in one chat, one after the
other

**When** the ask names more than one template ("an NDA and a DPA"), **the system shall** make each in the same chat,
one after the other in the order asked, each through its own Existing check, plan, questions, draft and reply, and
start the next one, once the one before is drafted, with "Next, the <second>."; **when** a later ask in the chat asks
for a new template, **the system shall** make it in the same chat, and treat any other ask as a change to the
template open beside the chat.

**legal-template.start-reworking-with-chat.r.a-new-template-is-made-here** · Rework's new template is made in the
same chat

**When** the person picks A new template in a Rework (another jurisdiction, a translation, a variant), **the system
shall** make it in the same chat, by Describe with the template beside the chat as its basis, owned by the person
who asked, open it beside the chat once it is made, and leave the template it was based on unchanged.

**legal-template.edit-with-chat-land-the-change.r.changes-go-to-the-template-beside-the-chat** (widened) · Changes
go to the template open beside the chat

**When** a conversation is the conversation of several templates (any chat that made more than one: Describe,
Rework, Upload or Extract), **the system shall** make every change asked there to the template open beside the
chat, never to another of them, whichever was made last; **if** no template is open beside the chat, **then the
system shall** ask on one question card "Which template should I change?", one option per template the chat made,
newest first, and Something else, and change nothing until it is answered.

Carried by dec.2026-12-03.templates-have-no-open-in-word and dec.2026-12-03.several-templates-in-any-template-chat.
