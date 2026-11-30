---
id: feat.templates-library
kind: feature
title: Publish and keep the library
part: part-3-templates
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.requester]
load: [target.templates-library-load]
cost: [cost.templates-library-call]
---

# Publish and keep the library

## 1. Job
When the company's paper changes, I want to publish a template's next version, put away the ones we no longer use, bring one back, copy one, or delete one, so every new document is drafted from the wording legal has approved and nothing else.

## 2. In and out
This page kept its id when Hitansh Chandra's request of 26 Nov 2026 rescoped it from the stored record alone to the library job (dec.2026-11-26.templates-is-written-from-the-request). Rows the code-era page had are kept as `out` rows, each saying what took its place.

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.templates-library.scope.the-stored-record | in | the stored template: its name, status, versions, owner, contract type, language, jurisdiction, placeholder style, fields, drafts made, dates, description and wording ([legal-template/00-about.md](legal-template/00-about.md)), and the messages of the request's section 14 | every screen and every flow of this part reads and writes this one record | pm:request-2026-11-26-templates.md "Templates is where the legal team keeps the company's **own standard paper**" |
| feat.templates-library.scope.statuses | in | three statuses, Draft, Published and Archived; only a published template is offered in Intake and Use Template, and an archived one is read only (dec.2026-11-26.owner-or-legal-admin-publishes) | the status says whether a template may be used | pm:request-2026-11-26-templates.md "Three statuses in this version:" · pm:request-2026-11-26-templates.md "Replace both (Recommended)" |
| feat.templates-library.scope.status-changes | in | the status changes that make sense, by actions and from the Status cell and the Status row in Details, by the owner or a Legal Admin only; the three changes refused with their messages | a status menu must not offer a change that skips Publish or Restore | pm:request-2026-11-26-templates.md "but only the changes that make sense. By the owner or a Legal Admin only." |
| feat.templates-library.scope.versions | in | each change Clavia makes saves a new numbered version, marked as made by Clavia and not in use, an Editor's ask included, and the template Clavia makes is v1 (dec.2026-11-27.a-template-clavia-makes-is-v1); each writes one Activity line naming who asked; Publish puts the latest version in use, making the next number from the draft when it holds changes typed by hand or made in Word; every version is kept and opens read only; Intake and Use Template use the last published version (was out: the code keeps one number on the row; Clavia's versions added on 2026-11-27, dec.2026-11-27.an-agent-change-saves-a-version) | a document must be drafted from wording that has been approved and does not move under it | pm:request-2026-11-26-templates.md "Intake and Use Template always use the **last published version**, never unpublished changes." · pm:request-2026-11-26-templates.md "Into the draft; Publish makes versions (Recommended)" · pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia" |
| feat.templates-library.scope.edit-in-word-or-in-clavia | in | one company setting in Settings › Templates, set by a Legal Admin, for every template: Word mode, where the template's content in Clavia (wording, fields, placeholders, suggestions) is read only for everyone and is changed in Word (a name typed in brackets there makes a field when it syncs) or by asking Clavia in the chat, its changes syncing live into an open Word file, while Publish, Versions (view and restore), Share, Archive, Restore, Delete, Clone, Download, comments and the Details tab still work in Clavia (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia); or Clavia mode, where the template is edited in a native .docx editor of Clavia's own with Word's main features, and everything can be done in the template itself or through the chat, and there is no Open in Word button at all (legal-template.r.in-clavia-mode-a-docx-editor-with-words-main-features, dec.2026-11-30.the-word-file-is-kept-in-clavia-and-editing-follows-the-toggle); the template's Word file is kept in Clavia in both modes, and while SharePoint is down in Word mode the content stays read only in Clavia; in both modes the owner, Legal Admins and Editors change the draft directly; Clavia mode holds until a Legal Admin picks Word, and Word mode needs the company's SharePoint connection (legal-intake-settings.set-template-edit-mode, dec.2026-11-27.templates-are-edited-in-word-or-in-clavia) | both at once can never happen, which removes most cases of two people editing in two places | pm:request-2026-11-26-templates.md "in settings we would have the option to either edit in word or in Clavia. Both can never be done, so that solves a few problem." · pm:request-2026-11-26-templates.md "Settings › Templates, set by a Legal Admin, for every template." · pm:request-2026-11-26-templates.md "If Clavia - then there would be native docx editor which would have all major functionalities from word, and everything can be don through the artefact or the chat via agent." · pm:request-2026-11-26-templates.md "If word - then adding tags / placeholder inside clavia wont be possible through artefacts, basically no changes in the clavia artefaxct. But we can still change using the chat via agent.. so thats fine" · pm:request-2026-11-26-templates.md "in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only" · pm:request-2026-11-26-templates.md "Publish, Versions (view and restore), Share, Archive, Restore, Delete, Clone, Download, comments and the Details tab still work" · pm:request-2026-11-26-templates.md "content changes are made in Word or by asking Clavia in the chat." · pm:request-2026-11-26-templates.md "a name typed in brackets in Word makes a field when it syncs; in Clavia a field comes through the chat (Clavia), not the template's own controls." |
| feat.templates-library.scope.publish | in | the Publish button above the template for the owner and Legal Admins, its three hovers, the small box (first time, replacing, suggestions waiting, already published), and the refusal when another published template has the same name. Only accepted wording is published; an archived template cannot be | publishing is the one act that puts wording in use | pm:request-2026-11-26-templates.md "Publishing makes the next version, sets Published, writes Activity" · pm:request-2026-11-26-templates.md "Only accepted wording is published. Archived templates cannot be published (restore first)." |
| feat.templates-library.scope.names | in | two published templates never share a name, compared ignoring case and spaces at the ends and checked at Publish; a draft may hold any name; Clavia numbers a name that is taken, Mutual NDA (2) | Intake offers templates by name, so two published ones of one name would be a guess | pm:request-2026-11-26-templates.md "A draft may hold any name; the check is made at Publish." |
| feat.templates-library.scope.contract-types | in | a template's type is one of the company's contract types, the seven the Repository uses plus Other, from the one list the Repository picks from (dec.2026-11-26.templates-use-the-contract-types, dec.2026-11-26.contract-types-stay-in-part-6). Several published templates may share a type | one list of types across the app, so Intake, Templates and the Repository agree | pm:request-2026-11-26-templates.md "The Repository picks from the same list." · pm:request-2026-11-26-templates.md "Till the time we build settings, please take them from repository." |
| feat.templates-library.scope.roles | in | who sees and does what (the request's section 3.2): Legal roles create and clone; the owner, Legal Admins and Editors change the draft directly, in Word and in Clavia; the owner and Legal Admins also publish, archive, restore, delete, restore versions and accept or reject suggestions in Clavia; Commenters read in Clavia only, with no Open in Word, and comment; everyone sees and uses a published template. Every control shows only to who may use it, and the server checks every action | permissions are a one-way door, and the request settles each | pm:request-2026-11-26-templates.md "Every control is shown only to the people who may use it; the server checks every action." · pm:request-2026-11-26-templates.md "Lets change the permissions of Editor, they would be able to edit in word as well as Clavia." · pm:request-2026-11-26-templates.md "The commenter would only be able to see in Clavia, with open in word either not visible or staying disabled." · pm:request-2026-11-26-templates.md "accept and reject stay with the owner and Legal Admins." |
| feat.templates-library.scope.archive | in | Archive from the row ⋯, Name ▾, the Status cell or Details, with no dialog and an Undo; an archived template is read only, offered nowhere, and keeps its versions, comments and activity | the way to take a template out of use, since there is no Unpublish | pm:request-2026-11-26-templates.md "An archived template is read only, offered nowhere (Intake, Use Template), and keeps its versions, comments and activity." |
| feat.templates-library.scope.restore | in | Restore from the same four places; it always comes back as a draft | a template put away by mistake must be able to come back, and must be published again on purpose | pm:request-2026-11-26-templates.md "It always comes back as a **Draft**." |
| feat.templates-library.scope.delete | in | Delete from the row ⋯ and Name ▾, any status, by the owner or a Legal Admin: a dialog first, then the template is removed with an Undo while the message shows. Documents already drafted from it are not changed. Once the message goes, it is gone for good with its versions, fields, suggestions, comments, Activity and Word file, and its conversation stays in History (legal-template.delete.r.what-a-delete-takes) | removing paper legal no longer wants, without touching what was drafted from it | pm:request-2026-11-26-templates.md "It is removed from Templates for everyone. Documents already drafted from it are not changed." |
| feat.templates-library.scope.in-approval | out | the In Approval status | later: feat.templates-library.scope.approval-flow; it returns with the approval flow | pm:request-2026-11-26-templates.md "the **In Approval** status returns." |
| feat.templates-library.scope.approval-flow | out | an approval before publishing: owners who are not Legal Admins send a template for approval (Settings › Templates › Approval flow) | later: section 15 of the request; in this version the owner or a Legal Admin publishes with no approval | pm:request-2026-11-26-templates.md "Approval before publishing comes later (section 15)." |
| feat.templates-library.scope.unpublish | out | an Unpublish | the request has none: a template is taken out of use by archiving it | pm:request-2026-11-26-templates.md "There is **no Unpublish**: to take a template out of use, archive it." |
| feat.templates-library.scope.change-owner | out | changing a template's owner | the owner never changes, and no one may change it | pm:request-2026-11-26-templates.md "No one — the owner never changes" |
| feat.templates-library.scope.contract-types-in-settings | out | contract types managed in Settings: added, renamed and removed. When it comes, the list moves from part-6-vault to part-9-settings, kept as the person asked | later: section 15 of the request, after the Settings screen for contract types is built; until then the seven plus Other, read from the Repository's list (dec.2026-11-26.contract-types-stay-in-part-6) | pm:request-2026-11-26-templates.md "until then the seven plus Other." · pm:request-2026-11-26-templates.md "But keep note for future please." |
| feat.templates-library.scope.change-many-at-once | out | changing many templates at once: a company policy change ("payment terms are now 45 days everywhere"), a change in the law across every template, or merging near-duplicate templates into one | later: section 15 of the request | pm:request-2026-11-26-templates.md "a company policy change (" · pm:request-2026-11-26-templates.md "payment terms are now 45 days everywhere" · pm:request-2026-11-26-templates.md "a change in the law across every template, or merging near-duplicate templates into one." |
| feat.templates-library.scope.live-is-the-only-filter | out | the live flag as the one column anything filters on (was in) | replaced by feat.templates-library.scope.statuses under dec.2026-11-26.owner-or-legal-admin-publishes: Draft, Published and Archived replace the live switch | pm:request-2026-11-26-templates.md "Draft / Published / Archived and versions replace the live switch" |
| feat.templates-library.scope.the-four-kinds | out | the four kinds of paper, agreement, addendum, order form and letter (was in) | replaced by feat.templates-library.scope.contract-types under dec.2026-11-26.templates-use-the-contract-types | pm:request-2026-11-26-templates.md "contract types (the seven plus Other) replace the four kinds." |
| feat.templates-library.scope.who-writes-one | out | which list is the library, and who may change it (was in, as a record of both lists) | answered and replaced: the stored object is the library, and the owner or a Legal Admin publishes it (dec.2026-11-26.owner-or-legal-admin-publishes) | pm:request-2026-11-26-templates.md "the owner or a Legal Admin publishes, with no approval in this version" |
| feat.templates-library.scope.publish-changes-nothing-stored | out | the old Publish, which changed one value in the browser's own list and reached nothing stored (was in) | replaced by feat.templates-library.scope.publish; the browser-only Publish is gone since LB-1546 and LB-1550: Publish now goes to the server | fe:clavia/templates/api/publish.ts "Publish vN is Manage publish" |
| feat.templates-library.scope.template-screens | out | the Templates screens | the reason changed: they are written now, as feat.templates-list and feat.template-page | fe:clavia/templates/list/TemplatesListScreen.tsx "out.push({ label: 'Clone', icon: 'copy', run: () => setCloneOf(r) })" |
| feat.templates-library.scope.open-in-word | out | opening a template in Word | the reason changed: it is feat.template-word-and-download.scope.open-in-word now | fe:clavia/templates/page/word/WordButton.tsx "void openInWord(t.id)" |
| feat.templates-library.scope.a-request-first-draft | out | turning a template into a request's first draft | the reason changed: the draft a request gets is part-4's legal-document.add, and Use Template is the Intake part's since 2026-11-27 | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_49.json "properties_key" |
| feat.templates-library.scope.picking-a-type-standard | out | picking the standard template for a request type from a map in the automation | the reason changed: the map goes, and Clavia offers the published template that fits the request (dec.2026-11-26.clavia-offers-the-template-that-fits, feat.use-template.scope.submit-with-ai-picks) | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_64.json "if (pick && live.contains(pick)) { tplIds = [pick]; picked = pick }" |
| feat.templates-library.scope.picker-on-the-request-form | out | the template picker on the request form | the reason changed: it is part-4's control, and it offers every published template (feat.use-template.scope.intake) | fe:clavia/intake/RequestForm.tsx "const templates = useMemo(() => offeredTemplates(all), [all])" · fe:clavia/templates/who.ts "export const isOffered = (t: Template) => t.status === 'published' && !t.deleted" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.templates-library.step.open-publish-box | open the Publish box above the template and read what publishing will do | screen.template-page.publish | legal-template-version.open-publish-box |
| feat.templates-library.step.publish | publish the draft from the Publish box | screen.template-publish-box.publish | legal-template-version.publish |
| feat.templates-library.step.choose-where-templates-are-edited | as a Legal Admin, open Settings › Templates and pick Edit in Word or Edit in Clavia; every template follows it | screen.settings.templates-edit-mode | legal-intake-settings.set-template-edit-mode |
| feat.templates-library.step.archive | archive a template from Name ▾ | screen.template-page.archive | legal-template.archive |
| feat.templates-library.step.restore | restore an archived template as a draft | screen.template-page.restore | legal-template.restore |
| feat.templates-library.step.status | archive a template from the Status row in Details | screen.template-page.detail-status-option | legal-template.archive |
| feat.templates-library.step.delete | delete a template in the Delete dialog | screen.template-delete-dialog.delete | legal-template.delete |

## 4. Work with no screen
None: no timer or program changes a template's status or versions; each change on this page starts from a person's control.

## 5. Targets
| target | why it matters here |
|---|---|
| target.templates-library-load | Publishing, archiving, restoring, deleting and cloning templates carry their expected use with no call refused or queued for load: 5 people at once; 50 calls a day; the cost of one is cost.templates-library-call (dec.2026-11-29.templates-library-load-and-cost) |

## 6. Slices
None: the Templates part has no slices yet.

## 7. Questions about scope
Depth: full (dec.2026-11-26.templates-depth). q.templates-depth, answered small on 2026-10-30, was replaced by q.templates-full-run.

```question
id: q.feat-templates-library-load-and-cost
blocks: [feat.templates-library]
ask: How many people publish, archive, restore, delete or clone templates at once, how many times a day, and what may one such call cost? Each writes the template row, and Publish also writes a version and checks every published name. The request gives no number.
options: [5 people at once, 50 calls a day, a call under 0.1 cent; 20 people at once, 500 calls a day, a call under 0.5 cent]
recommended: 5 people at once, 50 calls a day, a call under 0.1 cent
default_if_no_answer: 5 people at once, 50 calls a day, a call under 0.1 cent
door: two-way
level: main
who: [engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-29 - pm:answers.md "5 people at once, 50 calls a day, a call under 0.1 cent". Carried by dec.2026-11-29.templates-library-load-and-cost
```

```question
id: q.legal-template-settings-words-before-settings
blocks: [legal-template.describe-read-the-ask.t.filed-under-other, feat.templates-library.scope.contract-types-in-settings]
ask: When Clavia files a template under Other, the reply ends "If you need the type, ask a Legal Admin to add it in Settings." (also in Upload's and Extract's replies), but no screen can add a contract type until Settings is built (feat.templates-library.scope.contract-types-in-settings, later). Keep the words now?
options: [keep the words; the control comes with Settings (recommended) | until Settings is built, say only "If you need the type, ask a Legal Admin." | leave the second sentence out until Settings is built]
recommended: keep the words; the control comes with Settings
default_if_no_answer: keep the words; the control comes with Settings
door: two-way
level: edge
who: [product]
status: answered
answer: the recommended option, Hitansh Chandra on 2026-11-27 - pm:answers.md "keep the words; the control comes with Settings"
```

Recommended because they are the request's own words, and the Legal Admin who is asked can add the
type once the Settings row is built; until then the type is Other, and nothing else is promised.

