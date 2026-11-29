---
id: legal-template.take-a-new-version-from-a-file
kind: action
thing: legal-template
verb: domain
title: Take a new version of a kept template from an uploaded file or signed contracts
feature: feat.template-upload.scope.new-version
who_may: [actor.legal-admin, actor.lawyer]
started_from: []
started_by: [legal-template.upload-group-and-name, legal-template.extract-group-and-ask]
touches: [legal-template-version.l.template]
writes_fields: [legal-template.f.blocks, legal-template.f.field-list, legal-template.f.last-updated, legal-template-version.f.template, legal-template-version.f.number, legal-template-version.f.made-by, legal-template-version.f.made-on, legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.details]
writes_history: [kind.legal-template-activity.clavia-saved-a-version]
edits_kinds: []
reads: [legal-template-version]
ours: no-code-yet
status: draft
old_ids: [legal-template.take-a-new-version-from-a-file.r.an-editors-new-version-lands-as-suggestions -> legal-template.take-a-new-version-from-a-file.r.an-editors-new-version-goes-into-the-draft, legal-template.take-a-new-version-from-a-file.x.an-editor-uploads-a-new-nda -> legal-template.take-a-new-version-from-a-file.x.ravi-uploads-a-new-nda]
---

# Take a new version of a kept template from an uploaded file or signed contracts

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-template-take-a-new-version-from-a-file.md](../../answers/legal-template-take-a-new-version-from-a-file.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
While Upload or Extract runs, a file (or a group of signed contracts) may match a template the company
already keeps: the same contract type, and a close name or wording. Clavia then asks whether to make
a new template or a new version of the kept one. A new version goes into the kept template's
**draft**: its published version stays in use in Intake until the owner or a Legal Admin publishes.
Only the template's owner, a Legal Admin or an Editor of it may pick a new version, and Upload and
Extract are for Legal roles only, so an Editor who picks it is a Legal person shared on the template as
Editor; their new wording goes into the draft and saves a version as anyone's does
(dec.2026-11-27.editors-edit-the-draft-directly). Anyone else is told they cannot edit it and offered a new template
instead, or to stop. Putting the file's wording into the draft is a change Clavia makes, so it also
saves a new numbered version, marked as made by Clavia and not in use, until Publish puts the latest
version in use (legal-template-version.r.each-clavia-change-saves-a-version). Nothing of this is built (`ours: no-code-yet`).

## 2. Rules

#### legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists · Asked when a close template exists
**When** a template that Upload or Extract is about to build has the same contract type as one the company keeps **and** a close name or wording, **the system shall** ask **Existing** (kind.template-card.new-or-version), a needed, fixed-choice question card: "You already keep <name>. Make a new template, or a new version of <name>?" (legal-template.take-a-new-version-from-a-file.t.existing-question), once for each such template.

```rule
id: legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists
ears: event
uses: [legal-template.f.type, legal-template.f.title, legal-template.f.blocks]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.take-a-new-version-from-a-file.x.a-blank-vendor-msa, legal-template.take-a-new-version-from-a-file.x.a-signed-reseller-agreement]
sources:
  - pm:request-2026-11-26-templates.md "Asked for each template that matches one the company keeps: same contract type **and** a close name or wording."
  - pm:request-2026-11-26-templates.md "(needed, fixed choice):"
  - pm:request-2026-11-26-templates.md "when the company keeps a template of the same type with close wording."
```

#### legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended · Which option is Recommended
**When** Clavia asks Existing, **the system shall** offer "A new version of <name>" and "A new template, alongside it", and mark "A new version of <name>" Recommended when the file is a blank template, and "A new template, alongside it" Recommended when the file is filled in or signed, and always in Extract.

```rule
id: legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended
ears: event
uses: [legal-template.f.title]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.take-a-new-version-from-a-file.x.a-blank-vendor-msa, legal-template.take-a-new-version-from-a-file.x.a-signed-reseller-agreement]
sources:
  - pm:request-2026-11-26-templates.md "**Recommended** when the file is a blank template."
  - pm:request-2026-11-26-templates.md "**Recommended** when the file is filled in or signed."
  - pm:request-2026-11-26-templates.md "is Recommended here), with the same permission check."
```

#### legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft · A new version goes into the kept template's draft
**When** the person picks "A new version of <name>" and may change <name> directly (legal-template.c.may-change), **the system shall** put the file's wording and fields, after its blanks card, into <name>'s draft, move its Last updated, and save the draft as a new numbered version marked as made by Clavia (legal-template-version.r.each-clavia-change-saves-a-version): the published version stays the one Intake and Use Template use until the owner or a Legal Admin publishes, and Publish puts the latest version in use (legal-template-version.publish); Upload's building step names it (legal-template.upload-build-and-reply.r.the-building-steps).

```rule
id: legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft
ears: event
uses: [legal-template-version.f.wording, legal-template-version.f.fields, legal-template-version.f.made-by, legal-template-version.f.number, legal-template.f.blocks, legal-template.f.field-list, legal-template.f.last-updated, legal-template.c.may-change, legal-template.c.has-unpublished-changes]
cases: []
states: [legal-template.s.published, legal-template.s.draft]
status: decided
decision: dec.2026-11-27.an-agent-change-saves-a-version
questions: []
examples: [legal-template.take-a-new-version-from-a-file.x.a-blank-vendor-msa]
sources:
  - pm:request-2026-11-26-templates.md "The published version stays in use in Intake until the owner or a Legal Admin publishes; publishing makes the new version."
  - pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia; Intake keeps using the published version until Publish, which puts the latest version in use; typing by hand and Word edits stay in the draft with no new number."
```

#### legal-template.take-a-new-version-from-a-file.r.the-permission-check · The permission check: owner, Legal Admin or Editor only
**If** the person who picks "A new version of <name>" is not <name>'s owner, a Legal Admin, or an Editor on it, **then the system shall** change nothing of <name>, and ask with a needed question card (kind.template-card.permission) "You can't edit <name>. Ask <owner> to add you as an Editor, or make this a new template instead." (legal-template.take-a-new-version-from-a-file.t.you-cant-edit), whose two options are **Make a new template** and **Stop here**; "Make a new template" builds it as a new template as the flow does, and "Stop here" is legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template.

```rule
id: legal-template.take-a-new-version-from-a-file.r.the-permission-check
ears: unwanted
uses: [legal-template.c.may-change, legal-template.f.owner, legal-template.f.shared-with]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.take-a-new-version-from-a-file.x.ravi-cannot-edit-the-vendor-msa, legal-template.take-a-new-version-from-a-file.x.a-blank-vendor-msa]
sources:
  - pm:request-2026-11-26-templates.md "is picked: the person must be <name>'s owner, a Legal Admin, or an Editor on it."
  - pm:request-2026-11-26-templates.md "Ask <owner> to add you as an Editor, or make this a new template instead."
  - pm:request-2026-11-26-templates.md "**[Make a new template]** · **[Stop here]**"
```

#### legal-template.take-a-new-version-from-a-file.r.an-editors-new-version-goes-into-the-draft · An Editor's new version goes into the draft, as anyone's does
**When** the person who picks "A new version of <name>" is an Editor of <name> (legal-template.c.may-change; Upload and Extract being for Legal roles, a Legal person shared on it as Editor), **the system shall** put the file's wording into <name>'s draft and save a new version marked as made by Clavia, as for the owner or a Legal Admin (legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft, legal-template-version.r.each-clavia-change-saves-a-version); no difference the file makes waits as a suggested change (legal-template-suggestion.create.r.a-change-asked-of-clavia-is-no-suggestion), and the version in use stays in use until the owner or a Legal Admin publishes.

```rule
id: legal-template.take-a-new-version-from-a-file.r.an-editors-new-version-goes-into-the-draft
ears: event
uses: [legal-template.c.may-change, legal-template.f.blocks, legal-template-version.r.each-clavia-change-saves-a-version]
cases: []
states: []
status: decided
decision: dec.2026-11-27.editors-edit-the-draft-directly
questions: []
examples: [legal-template.take-a-new-version-from-a-file.x.ravi-uploads-a-new-nda]
sources:
  - pm:request-2026-11-26-templates.md "Editors edit the draft directly in both places, like the owner and Legal Admins"
  - pm:request-2026-11-26-templates.md "Direct edits, no suggestions"
  - pm:request-2026-11-26-templates.md "is picked: the person must be <name>'s owner, a Legal Admin, or an Editor on it."
```

The request had an Editor's new wording land as suggested changes for the owner or a Legal Admin to
accept (this rule was legal-template.take-a-new-version-from-a-file.r.an-editors-new-version-goes-into-the-draft).
That ended on 27 Nov under dec.2026-11-27.editors-edit-the-draft-directly. The Editor rule still applies:
Upload and Extract are for Legal roles, but a Legal Junior or Legal Counsel may be shared on a template
as its Editor without owning it or being a Legal Admin.

#### legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template · Stop here makes nothing for that template; the rest go on
**When** the person picks **Stop here**, **the system shall** make nothing for that template, say "Nothing was made for <name>." (legal-template.take-a-new-version-from-a-file.t.nothing-was-made), and go on with the other templates of the chat.

```rule
id: legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template
ears: event
uses: [legal-template.f.blocks]
cases: [part-done]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.take-a-new-version-from-a-file.x.ravi-cannot-edit-the-vendor-msa]
sources:
  - pm:request-2026-11-26-templates.md "makes nothing for this template"
  - pm:request-2026-11-26-templates.md "the other templates in the chat go on."
```

#### legal-template.take-a-new-version-from-a-file.r.the-owner-and-share-list-stay · The kept template keeps its owner and its share list
**When** a new version goes into a kept template's draft, **the system shall** leave that template's owner, its share list and its conversation as they are: the person who uploaded the file becomes neither owner nor shared, and the Upload or Extract chat does not become the kept template's conversation, which stays the chat it was made in: B1.5 makes a chat the conversation of the templates made in it, and a new version makes no template. A kept template that has no conversation gets a new one on Edit with Chat (chat-thread.template-thread.r.a-template-with-no-conversation-gets-one), and one whose chat was deleted is q.legal-template-the-conversation-is-deleted; the Upload or Extract chat stands in for neither.

```rule
id: legal-template.take-a-new-version-from-a-file.r.the-owner-and-share-list-stay
ears: event
uses: [legal-template.f.owner, legal-template.f.shared-with, legal-template.f.conversation]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-template.take-a-new-version-from-a-file.x.a-blank-vendor-msa]
sources:
  - pm:request-2026-11-26-templates.md "A template's owner can't be changed."
  - pm:request-2026-11-26-templates.md "Everything Clavia makes or changes goes into the template's **draft**."
  - pm:request-2026-11-26-templates.md "The chat a template was made in **becomes that template's conversation**."
```

#### legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes · The kept template's draft already holds unpublished changes
**If** the kept template's draft already holds changes not yet published when a new version goes into it, **then the system shall** ask first, on the card, whether the file's wording replaces the draft's unpublished changes, naming who made them, and on yes replace them with the file's wording; on no, put nothing into the draft, keep the unpublished changes, and ask again with Make a new template · Stop here.

```rule
id: legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes
ears: unwanted
uses: [legal-template.c.has-unpublished-changes, legal-template.f.blocks]
cases: [changed-while-open]
states: [legal-template.s.published]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-new-version-over-unpublished-changes, q.legal-template-new-version-a-no-to-replacing]
examples: [legal-template.take-a-new-version-from-a-file.x.unpublished-changes-in-the-way]
sources:
  - pm:request-2026-11-26-templates.md "goes into <name>'s **draft**."
  - pm:answers.md "on yes it replaces them"
  - pm:answers.md "nothing goes into the draft, the unpublished changes stay, and Clavia asks again with Make a new template · Stop here"
```

#### legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved · The kept template is archived or deleted before the new version is saved
**If** the kept template is archived or deleted between the Existing answer and the save, **then the system shall** say "<name> is no longer available" and ask again with Make a new template · Stop here; an archived template is read only (legal-template.c.is-read-only), so nothing may go into its draft.

```rule
id: legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved
ears: unwanted
uses: [legal-template.c.is-read-only, legal-template.f.status]
cases: [deleted-link]
states: [legal-template.s.archived]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-new-version-target-gone]
examples: [legal-template.take-a-new-version-from-a-file.x.vendor-msa-archived-mid-way]
sources:
  - pm:answers.md "it says <name> is no longer available and asks again with Make a new template · Stop here"
  - pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity."
```

#### legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word · Someone has the kept template open in Word
**While** someone has the kept template open in Word (legal-template.s.open-in-word), **when** a new version goes into its draft, **the system shall** put it into the draft at once and sync it into the open Word file, as Clavia does in Edit with Chat (legal-template.edit-with-chat-land-the-change.r.while-someone-has-it-open-in-word), and keeps the Word user's own words where they are changing the same paragraph, as that rule says.

```rule
id: legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word
ears: complex
uses: [legal-template.f.editor-file, legal-template.f.blocks]
cases: [in-progress]
states: [legal-template.s.open-in-word]
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: [q.legal-template-clavia-changes-the-draft-while-open-in-word, q.legal-template-what-the-chat-shows-while-clavia-waits-for-word]
examples: [legal-template.take-a-new-version-from-a-file.x.roger-has-vendor-msa-open-in-word]
sources:
  - pm:request-2026-11-26-templates.md "while it is open in Word the page in Clavia follows the changes; when the Word session closes, its changes come back into the"
  - pm:answers.md "There would be live sync. Yes, live sync: Clavia makes the change at once, it syncs into the open Word file, and the chat says it is done; a paragraph the person is changing in Word at that moment keeps their words (B1.6)"
```

## 3. Examples

```example
id: legal-template.take-a-new-version-from-a-file.x.a-blank-vendor-msa
rules: [legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists, legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended, legal-template.take-a-new-version-from-a-file.r.a-new-version-goes-into-the-draft, legal-template.take-a-new-version-from-a-file.r.the-owner-and-share-list-stay, legal-template.take-a-new-version-from-a-file.r.the-permission-check]
case: happy
states: [legal-template.s.published]
given:
  - "Vendor MSA" is Published at v3, owned by Roger Bennett, shared with Matt Rivera as Editor
  - Grace, a Legal Admin, uploads "Vendor MSA 2026.docx", a blank template close to it
when: Clavia reads it, and Grace picks "A new version of Vendor MSA", the Recommended option
then:
  - the card read "You already keep Vendor MSA. Make a new template, or a new version of Vendor MSA?"
  - after the blanks card, the step reads "Saved a new version of Vendor MSA in its draft · 8 fields"
  - Intake still offers Vendor MSA v3; the owner stays Roger, and Matt stays an Editor
  - read back: Vendor MSA's Details after a reload read "v4 · v3 published", its draft holds the file's wording, and its Versions list shows v4 marked as made by Clavia above v3
proof: none
```

```example
id: legal-template.take-a-new-version-from-a-file.x.a-signed-reseller-agreement
rules: [legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists, legal-template.take-a-new-version-from-a-file.r.which-option-is-recommended]
case: happy
states: [legal-template.s.published]
given:
  - the company keeps a published "Reseller Agreement"; Grace uploads "Reseller Agreement – Brightwell signed.pdf"
when: Clavia asks Existing
then:
  - "A new template, alongside it" is Recommended, since the file is signed; in Extract it is always the Recommended one
  - Grace keeps it; a new template "Reseller Agreement (2)" is made and the kept one is untouched
  - read back: the kept Reseller Agreement's Last updated after a reload has not moved
proof: none
```

```example
id: legal-template.take-a-new-version-from-a-file.x.ravi-cannot-edit-the-vendor-msa
rules: [legal-template.take-a-new-version-from-a-file.r.the-permission-check, legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template]
case: who-may
states: [legal-template.s.published]
given:
  - "Vendor MSA" is owned by Roger Bennett; Ravi, a Legal Junior, is not on its share list
  - Ravi uploads "Vendor MSA 2026.docx" and "Order Form.docx" in one chat
when: Ravi picks "A new version of Vendor MSA", then Stop here
then:
  - the card reads "You can't edit Vendor MSA. Ask Roger Bennett to add you as an Editor, or make this a new template instead." with Make a new template and Stop here
  - Clavia says "Nothing was made for Vendor MSA."; the Order Form template is still built
  - read back: Vendor MSA's draft after a reload is unchanged, and the Templates list shows the new "Order Form"
proof: none
```

```example
id: legal-template.take-a-new-version-from-a-file.x.ravi-uploads-a-new-nda
rules: [legal-template.take-a-new-version-from-a-file.r.an-editors-new-version-goes-into-the-draft]
case: happy
states: [legal-template.s.published]
given:
  - "Mutual NDA" is owned by Grace and published at v4; Ravi, a Legal Junior, is shared on it as Editor
when: Ravi uploads "Mutual NDA v5.docx" and picks "A new version of Mutual NDA"
then:
  - the file's wording goes into Mutual NDA's draft, and Clavia saves v5, marked as made by Clavia; nothing waits as a suggestion
  - Intake still offers v4
  - read back: when Grace reopens Mutual NDA, its draft holds the file's wording with no suggestions on it, and its Details read "v5 · v4 published"
proof: none
```

```example
id: legal-template.take-a-new-version-from-a-file.x.unpublished-changes-in-the-way
rules: [legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes]
case: changed-while-open
states: [legal-template.s.published]
given:
  - "Vendor MSA" reads "v4 · v3 published": Roger changed its liability clause yesterday
when: Grace picks "A new version of Vendor MSA" for an uploaded file
then:
  - before anything goes into the draft, the card asks Grace whether the file's wording replaces the draft's unpublished changes, naming Roger as the one who made them
  - Grace says yes: the file's wording replaces Roger's change in the draft
  - read back: Vendor MSA's draft after a reload holds the file's wording, and still reads "v4 · v3 published"
proof: none
```

```example
id: legal-template.take-a-new-version-from-a-file.x.vendor-msa-archived-mid-way
rules: [legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved]
case: deleted-link
states: [legal-template.s.archived]
given:
  - Grace picked "A new version of Vendor MSA" and is on the blanks card
when: Roger archives Vendor MSA before she presses Apply
then:
  - nothing goes into the archived template's draft; Clavia says "Vendor MSA is no longer available" and asks again with Make a new template · Stop here
  - read back: Vendor MSA after a reload is Archived and its draft unchanged; reopening Grace's chat shows the message and the card
proof: none
```

```example
id: legal-template.take-a-new-version-from-a-file.x.roger-has-vendor-msa-open-in-word
rules: [legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word]
case: in-progress
states: [legal-template.s.open-in-word]
given:
  - Roger has Vendor MSA open in Word
when: Grace's upload saves a new version into Vendor MSA's draft
then:
  - the new wording goes into the draft at once and shows in Roger's open Word file; a paragraph Roger is changing at that moment keeps his words
  - read back: Grace reloads Vendor MSA's page; its draft holds the new wording, and Roger's Word file shows it too
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.take-a-new-version-from-a-file~legal-template-version.l.template | legal-template-version.l.template | keep | the kept template gains one version, the next number, holding the file's wording and marked as made by Clavia; its version in use stays in use | legal-template-version.r.each-clavia-change-saves-a-version | decided | see legal-template-version.r.each-clavia-change-saves-a-version |

The action also changes the kept template's draft wording, fields and Last updated, and no other link
it holds. It makes no suggestions, an Editor's new version included
(legal-template.take-a-new-version-from-a-file.r.an-editors-new-version-goes-into-the-draft).

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-template.take-a-new-version-from-a-file~legal-template.s.open-in-word | legal-template.s.open-in-word | keep | someone has the kept template open in Word when the new version goes into its draft: it goes in at once and syncs into their open Word file, and a paragraph they are changing at that moment keeps their words | legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word | decided | see legal-template.take-a-new-version-from-a-file.r.while-the-kept-template-is-open-in-word |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-template.take-a-new-version-from-a-file.k.same-time | same-time | legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes |
| legal-template.take-a-new-version-from-a-file.k.copy | copy | n/a: the action changes a kept template's draft; nothing is copied, and "A new template, alongside it" makes a new template through the flow |
| legal-template.take-a-new-version-from-a-file.k.outside | outside | n/a: the files were read by legal-template.start-uploading or legal-template.start-extracting; this action only writes the kept template's draft |
| legal-template.take-a-new-version-from-a-file.k.who-may | who-may | legal-template.take-a-new-version-from-a-file.r.the-permission-check |
| legal-template.take-a-new-version-from-a-file.k.server-check | server-check | legal-template.take-a-new-version-from-a-file.r.the-permission-check |
| legal-template.take-a-new-version-from-a-file.k.time | time | n/a: the draft changes when the blanks card is applied; nothing waits on a clock |
| legal-template.take-a-new-version-from-a-file.k.part-done | part-done | legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template |
| legal-template.take-a-new-version-from-a-file.k.call-fails | call-fails | chat-turn.r.a-failed-step-offers-try-again |
| legal-template.take-a-new-version-from-a-file.k.empty-input | empty-input | n/a: the action starts only from a file that matched a kept template; it never starts with no file |
| legal-template.take-a-new-version-from-a-file.k.deleted-link | deleted-link | legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved |
| legal-template.take-a-new-version-from-a-file.k.read-cap | read-cap | n/a: it reads one kept template's last published version, whole |
| legal-template.take-a-new-version-from-a-file.k.numeric-range | numeric-range | legal-template-version.r.version-numbers-are-never-reused |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-template.take-a-new-version-from-a-file.t.existing-question | screen.question-card | You already keep <name>. Make a new template, or a new version of <name>? | a needed, fixed-choice card; a new version goes into the kept template's draft and publishes nothing; a new template is made alongside it | legal-template.take-a-new-version-from-a-file.r.asked-when-a-close-template-exists | yes |
| legal-template.take-a-new-version-from-a-file.t.you-cant-edit | screen.question-card | You can't edit <name>. Ask <owner> to add you as an Editor, or make this a new template instead. Make a new template · Stop here | nothing of <name> changes; the owner adds people from Share (screen.template-page.share), and the two choices are options of the card, not new buttons | legal-template.take-a-new-version-from-a-file.r.the-permission-check | yes |
| legal-template.take-a-new-version-from-a-file.t.nothing-was-made | screen.bot-turn | Nothing was made for <name>. | that template is dropped from this run; the other templates of the chat are still built | legal-template.take-a-new-version-from-a-file.r.stop-here-makes-nothing-for-that-template | yes |

## 8. Open questions

```question
id: q.legal-template-new-version-over-unpublished-changes
blocks: [legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes]
ask: A file is taken as a new version of a kept template whose draft already holds changes not yet published. What happens to those changes?
options: [Clavia asks first, on the card, whether the file's wording replaces the draft's unpublished changes, naming who made them; on yes it replaces them (recommended); the file's wording replaces the draft and the reply says the unpublished changes were replaced; the file's differences land as suggested changes against the draft, for the owner to accept]
default_if_no_answer: Clavia asks first, on the card, whether the file's wording replaces the draft's unpublished changes, naming who made them; on yes it replaces them
door: two-way
level: edge
who: [product]
status: answered
answer: Clavia asks first, on the card, naming who made them; on yes it replaces them — pm:answers.md "on yes it replaces them". What a no does is asked in q.legal-template-new-version-a-no-to-replacing. Decided by Hitansh Chandra, 2026-11-27
```

```question
id: q.legal-template-new-version-target-gone
blocks: [legal-template.take-a-new-version-from-a-file.r.a-kept-template-gone-before-it-is-saved]
ask: The kept template is archived or deleted after "A new version" was picked and before it is saved. What does Clavia do?
options: [it says <name> is no longer available and asks again with Make a new template · Stop here (recommended); it makes a new template without asking]
default_if_no_answer: it says <name> is no longer available and asks again with Make a new template · Stop here
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option — pm:answers.md "it says <name> is no longer available and asks again with Make a new template · Stop here". Decided by Hitansh Chandra, 2026-11-27
```

```question
id: q.legal-template-new-version-a-no-to-replacing
blocks: [legal-template.take-a-new-version-from-a-file.r.a-draft-with-unpublished-changes]
ask: A file is taken as a new version of a kept template whose draft holds unpublished changes. Clavia asks first whether the file's wording replaces them, and on yes it replaces them (q.legal-template-new-version-over-unpublished-changes). What happens when the person says no?
options: [nothing goes into the draft, the unpublished changes stay, and Clavia asks again with Make a new template · Stop here (recommended) | the file's differences go in as suggested changes against the draft, for the owner to settle | nothing goes into the draft and the flow ends]
recommended: nothing goes into the draft, the unpublished changes stay, and Clavia asks again with Make a new template · Stop here
default_if_no_answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "nothing goes into the draft, the unpublished changes stay, and Clavia asks again with Make a new template · Stop here"
door: two-way
level: edge
who: [product]
status: answered
answer: none
```
