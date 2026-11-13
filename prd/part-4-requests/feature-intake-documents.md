---
id: feat.intake-documents
kind: feature
title: A request's documents
part: part-4-requests
depth: small
status: draft
actors: [actor.lawyer, actor.clavia]
---

# A request's documents

This feature was **out** of the 2026-10-28 run, by [dec.2026-10-28.intake-documents-out](../decisions/dec.2026-10-28.intake-documents-out.md), and it is **in** again from 2026-10-30, by [dec.2026-10-30.intake-documents-back-in](../decisions/dec.2026-10-30.intake-documents-back-in.md), which replaced that decision once file storage had landed.

> **This page has not yet been rewritten for that, and nothing on it should be read as current scope.**
> The six rows in §2 below, five of them `out` "by the decision above", were written under the replaced
> decision; so were the reasons in §3 and §4. Rewriting them belongs with the seven document action pages,
> which are owed and are a pass of their own. What has moved so far is the `feat.intake-documents` row on
> [features.md](../part-0-front/features.md), which reads `in`, and the four rules the PM's answers of
> 2026-10-30 put on [legal-document/00-about.md](legal-document/00-about.md). The page is kept, rather than
> emptied, so the reasoning is on the record and the pass that rewrites it starts from what was claimed.

## 1. Job
When a request has a draft and somebody has changed it twice, I want every version of it on the request with who saved it and when, so I can send out the right one and show what changed.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.intake-documents.scope.first-draft | in | the first draft from the matching template, and the request page showing it with its placeholders still marked | it is what makes the request useful the moment it is made. LB-72 moved it off the create-request automation: the form adds each chosen template afterwards, one Legal Document Add call each, so a draft that fails is named with the automation's own reason rather than being dropped inside Create Request. It no longer works end to end — that call fails before any write today, because its own call to the Doc API answers 404 (LB-70) — so a request reaches its page with no draft on it and a message naming the template that could not be added. Built in code on feat/lb-561-every-version-editable, not yet proven: the form sends the chosen templates with the submit, and the submit run adds each one, built in draft Legal Intake \| Create Request (gated) v8, not deployed; while the deployed run answers no papers, the form still adds each one afterwards as above | fe:clavia/intake/RequestForm.tsx "templateKey: t.id, whose: 'clavia', name: t.name" · fe:clavia/intake/RequestForm.tsx "a submit run from before LB-561 takes no papers" · fe:data/intakeActions.ts "this fails before any write" |
| feat.intake-documents.scope.upload | out | uploading a document to a request, from the request page or the Deal Team tab | out of scope this run by the decision above, and LB-72 has since built most of it: the control uploads the file to platform storage for real and then adds it through Legal Document Add, which refuses today for the same LB-70 reason. What is missing is no longer the storage but the document write, and the screen shows the automation's refusal rather than a success it did not give | fe:clavia/intake/RequestPage.tsx "Upload a document" · fe:clavia/intake/RequestPage.tsx "never a success it did not give" |
| feat.intake-documents.scope.send-by-outlook | in | sending the current document version(s) to the counterparty by email, drafted by Clavia and handed to Outlook as a draft the deal owner reviews and opens, with the request's Activity logging what was actually sent and any reply | brought in by the PM's own spec of 2026-11-01, "Email with Outlook: Feature Spec & Runtime Connection Guide" — a full Compose-then-Review flow, not a connector placeholder. Decided, and built 2026-11-01: see legal-email.create, which is the real write this control owes, under dec.2026-11-01.email-with-outlook-is-the-spec | pm:request-2026-11-01-email-with-outlook.md "lets a deal owner send the current document versions to the counterparty from inside a request" · fe:clavia/intake/EmailWithOutlook.tsx "onClick={() => void openInOutlook()}" |
| feat.intake-documents.scope.open-in-word | in | opening a version in Word | for a lawyer or a legal admin, the document's one SharePoint file in Word for the web (legal-document.open-in-editor); with no SharePoint in the workspace, the Word copy screen.request-page.download gives | pm:answers.md "full two-way, both editors: WD-3 in full, both directions, as the 2026-10-30 spec's section 9.9 lays it out" |
| feat.intake-documents.scope.edit-in-place | in | typing into the newest version of a document on the request page, saved as you type | for the legal side, on a document with a live doc, under dec.2026-11-03.a-document-is-typed-into-in-place and dec.2026-11-03.only-legal-types-into-a-document (legal-document.edit-in-place) | pm:answers.md "the document is typed into directly, as in the reference, with no Edit, Save or Cancel button" |
| feat.intake-documents.scope.track-changes | in | a toolbar over the document, and Track changes, on by default, marking people's edits in green (inserted) and red (deleted) with who and when, and hiding them when off | asked for on 2026-11-04 under dec.2026-11-04.track-changes-marks-manual-edits; being built (legal-document.track-changes) | pm:answers.md "we need this edit options in the up toolbar" · pm:answers.md "track changes will track our manual changes when on" |
| feat.intake-documents.scope.show-changes | in | Show changes, listing Clavia's proposed changes with Accept and Reject, and a ⋯ menu that accepts or rejects all of Clavia's changes or all of people's tracked edits, and Show clean copy | for the legal side to settle, everyone to see, under dec.2026-11-04.tracked-changes-are-saved-with-the-document; being built (legal-document.accept-reject-change) | pm:answers.md "the show changes will show the changes done by agent with a prompt to accept and reject those changes" |
| feat.intake-documents.scope.chat-edits | in | Clavia proposing edits to a request's document from the request page's Ask chat and the main New Chat, as tracked changes | under dec.2026-11-04.clavia-proposes-edits-from-both-chats; not built: it needs a new automation and a tool on Clavia's agent (legal-document.propose-edits-by-chat) | pm:answers.md "Both: Clavia may propose edits to a request's document from the request page's Ask chat and from the main New Chat" |
| feat.intake-documents.scope.save-version | out | freezing what was typed as the document's next version, from the version menu | removed on 2026-11-03: the editor saves as you type (dec.2026-11-03.save-as-version-is-removed); versions come from an upload and from Word | pm:answers.md "why is there a save as a version when it is autosaving" |
| feat.intake-documents.scope.compare | in | a redline between two versions, from the version menu and the document's menu | shown in the version menu as the reference has it, through Legal Document \| Compare; its action page is owed | pm:answers.md "also show here compare take reference form clavia main" · fe:clavia/intake/RequestPage.tsx "const COMPARE_IN_VERSION_MENU = true" |
| feat.intake-documents.scope.new-version | out | saving a new version of a document on a request | out of scope this run by the decision above. It is no longer true that nothing can write one: the action LB-72 brought in adds a document to a request or a new version to a document it is given, so the write exists and only a control that passes an existing document id is missing — and it would refuse today for the same LB-70 reason | fe:data/intakeActions.ts "Add a document to a request, or a new version to a document" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.intake-documents.step.read-draft | read the draft attached when the request was made | screen.request-page.tab-documents | n/a: it switches a tab and writes nothing |
| feat.intake-documents.step.pick-version | pick an earlier version to read | screen.request-page.version-switcher | n/a: it reads a version and writes nothing |
| feat.intake-documents.step.edit-in-place | change the words of the newest version where they stand | screen.request-page.live-doc | legal-document.edit-in-place |
| feat.intake-documents.step.track-changes | turn Track changes on or off | screen.request-page.live-doc-track-changes | legal-document.track-changes |
| feat.intake-documents.step.show-changes | review the open changes and accept or reject them | screen.request-page.live-doc-show-changes | legal-document.accept-reject-change |
| feat.intake-documents.step.download | take a copy away, as Word with the comments they may read | screen.request-page.download | legal-document.download |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.intake-documents.work.first-draft | the first draft is attached while the request is being made, with nobody choosing it | actor.clavia | obj-lb-request.lb-intake-create-request |

## 5. Targets
None: no target is written for documents while the feature is proposed out.

## 6. Slices
None: no slice is written yet; the slices page is not part of the 2026-10-28 run.

## 7. Questions about scope
None here: whether this feature is in at all was settled by [dec.2026-10-28.intake-documents-out](../decisions/dec.2026-10-28.intake-documents-out.md) and then settled the other way by [dec.2026-10-30.intake-documents-back-in](../decisions/dec.2026-10-30.intake-documents-back-in.md). Both question blocks are on [features.md](../part-0-front/features.md), q.intake-documents-in-or-out and q.intake-documents-back-in. What is open is not a scope question but the work: the seven document action pages, and this page's own six scope rows, are owed by the documents pass.
