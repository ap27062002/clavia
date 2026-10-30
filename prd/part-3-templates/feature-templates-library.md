---
id: feat.templates-library
kind: feature
title: The template library
part: part-3-templates
depth: unknown
status: draft
actors: [actor.lawyer, actor.clavia]
---

# The template library

## 1. Job
When the business asks for something legal has written before, I want our approved wording kept in one place with the blanks named, so a request's first draft starts from our own paper and nobody retypes an NDA.

## 2. In and out
This part was opened on 2026-10-29 by the Intake re-point, which needed the stored template written down because three Legal automations read it. It was not opened by a run of its own, and that is why most of this table is a boundary rather than a scope: what is in is the record and the readers, and what is out is every screen a person would actually use to maintain one.

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.templates-library.scope.the-stored-record | in | the stored template: its key, its wording as ordered paragraphs, the named blanks, which request type it says it is for, and the one flag that decides whether anything will offer it | it is the record three Legal automations read, so the book owes a reader what each column means before it owes anybody a screen; [legal-template/00-about.md](legal-template/00-about.md) is that page and it is the whole of this part today | be:entities/ENTITY_TYPE/legal_template_0.json:17 "An approved template a request's first draft is filled from" |
| feat.templates-library.scope.live-is-the-only-filter | in | that the live flag is the one column anything filters on, so a template with it unset is invisible to every reader at once | it is the only behaviour of this thing a person can affect, and nothing in the app sets it on the stored record; legal-template.s.live and legal-template.s.not-live carry it | be:entities/ENTITY_TYPE/legal_template_0.json:124 "live" |
| feat.templates-library.scope.the-four-kinds | in | the four shapes of paper a template says it is: an agreement, an addendum, an order form or a letter | the closed list has its own page, [kinds-legal-template-kind.md](kinds-legal-template-kind.md), and nothing in the app filters or branches on the value, which is worth a reader knowing before they build a filter on it | be:entities/ENTITY_TYPE/legal_template_0.json:54 "kind" |
| feat.templates-library.scope.who-writes-one | in, as a record of both lists and of neither being picked | who maintains the library, and which of the two lists is it: the stored record that drafts are made from, or the list the Templates screens keep in the browser | the two have no connection at all, and the PM deferred the choice to this chapter on 2026-10-30, so what is in scope is both lists and the consequence of neither being picked: a template added on the Templates screen can never reach a draft, and the browser list is per-person and per-device. q.legal-template-who-writes-one on [legal-template/00-about.md](legal-template/00-about.md) carries the deferral, with legal-template.conflict.screens-read-another-store setting out the split | fe:clavia/data/templateStore.ts:15 "templates: SEED_TEMPLATES," |
| feat.templates-library.scope.publish-changes-nothing-stored | in | that pressing Publish on a template says it is published and changes one value in the browser's own list, reaching neither the stored record nor anything that reads it | it is the second shape on [not-built-yet.md](../conventions/not-built-yet.md) — a control whose choice looks as though it landed — and on this surface it is the sharpest case of it, because the word published is what a person would rely on to know a template may be used | fe:clavia/templates/TemplatePage.tsx:429 "update(t.id, { status: 'live' })" |
| feat.templates-library.scope.a-request-first-draft | out | turning a template into a request's first draft, filling its blanks from the request and saving the result as a document | out of scope here: the action that does it is `Legal Document \| Add`, which is a not-written row on [features.md](../part-0-front/features.md) because its page is owed: documents came back into scope on 2026-10-30 under [dec.2026-10-30.intake-documents-back-in](../decisions/dec.2026-10-30.intake-documents-back-in.md), and the seven document pages are a pass of their own. It is also the only thing a stored template is for, which is why this part reads thin | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_0.json:631 "properties_key" |
| feat.templates-library.scope.picking-a-type-standard | out | picking the standard template for a request type when nobody chose one | out of scope here: it is a step inside `Legal Intake \| Create Request`, whose page is in part-9-settings because that run owns the number allocator. legal-template.conflict.request-type-is-not-what-picks-one records that the step never reads the request-type column at all | be:entities/WORKFLOW_DEFINITION/6adca356a9322f77ca4a336b_0.json:963 "if (pick && live.contains(pick)) { tplIds = [pick]; picked = pick }" |
| feat.templates-library.scope.template-screens | out | the Templates screens themselves: the list with its Use, Edit, Duplicate and Delete items, the new-template dialog, and the template page where the wording and the blanks are typed | out of scope this run: there is no screens page for this part, and there cannot honestly be one from the inventory, which holds one control for the whole surface. Writing the screens means reading them off the files, which is a run of its own | fe:clavia/templates/TemplatesListScreen.tsx:51 "{ label: 'Duplicate', onSelect: (row) => duplicate(row.id) }," |
| feat.templates-library.scope.open-in-word | out | downloading a template for Word from the template page | out of scope this run: it is the one control of this part the inventory holds, it calls nothing and does its work in the browser, and one browser-only control is not a screens page | fe:clavia/templates/TemplatePage.tsx:436 "onClick={toWord}>" |
| feat.templates-library.scope.picker-on-the-request-form | out | the template picker on the request form, which offers templates to attach when a request is raised | out of scope here: it is a control of the request form and belongs to feat.intake-submit, and it reads the browser's list rather than the stored record, which is the same split as the row above it | fe:clavia/intake/RequestForm.tsx:60 "all.filter((t) => t.status === 'live')" |
| feat.templates-library.scope.versions | out | earlier versions of a template's wording, and going back to one | out of scope because there is nothing to write: the record keeps one version number on the row and no earlier wording anywhere, so raising the number overwrites what the last one said and there is no version to go back to | be:entities/ENTITY_TYPE/legal_template_0.json:118 "version" |

## 3. How a user does it
Two steps, and neither has the halves a step row is meant to carry. A step names a screen control and the one action it calls; this part has no screens page to give the first and no action at all to give the second, so both cells say why rather than invent an id. The steps themselves are real: a person does maintain templates, and a person does attach one to a request.

| id | step | screen control | action |
|---|---|---|---|
| feat.templates-library.step.maintain-a-template | write a template's wording and its named blanks on the template page, and press Publish to say it may be used | n/a: this part has no screens page, so no control id exists to name here. The inventory holds one control for the whole Templates surface and it calls nothing, which is why feat.templates-library.scope.template-screens leaves the screens out | n/a: nothing in this app writes the stored template, so there is no action to call; what Publish does reach is one value in the browser's own list, which feat.templates-library.scope.publish-changes-nothing-stored carries. What this step will one day write was deferred to this chapter on 2026-10-30, under q.legal-template-who-writes-one, so this cell says what Publish reaches today and nothing about what it ought to reach |
| feat.templates-library.step.attach-one-to-a-request | pick a template when raising a request, so its wording becomes that request's first draft | n/a: the picker is a control of the request form and belongs to feat.intake-submit, so it is indexed on [screens/part-4-requests.md](../screens/part-4-requests.md) rather than here | n/a: the action is `Legal Document \| Add`, which is a not-written row on [features.md](../part-0-front/features.md) because its page is owed under [dec.2026-10-30.intake-documents-back-in](../decisions/dec.2026-10-30.intake-documents-back-in.md), and which fails before any write in any case |

## 4. Work with no screen
None: nothing runs on its own against a template. The three automations that read one are each started by something else — a request being created, a document being added, or a caller asking for the live list — so each is work of the part that owns it rather than of this one.

## 5. Targets
None: no target on [goals-duties-cost.md](../part-0-front/goals-duties-cost.md) names a template, and this page does not open one. All three targets written there are about Intake, by that page's own words.

## 6. Slices
None: no slice is written yet; the slices page is not part of the 2026-10-29 run.

## 7. Questions about scope
Depth: unknown, under q.templates-depth on [features.md](../part-0-front/features.md). That question is only how much to write in the meantime. The prior one, q.legal-template-who-writes-one, was closed on 2026-10-30 by being deferred to this chapter: it is answered in form and open in substance, so what there is to write at all is still to be settled here, with this book recording both lists and picking neither. q.legal-template-request-type-picks-nothing is still to be asked, and decides whether the record's own request-type column means anything. Both are on [legal-template/00-about.md](legal-template/00-about.md) and neither is redefined here.
