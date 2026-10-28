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

This feature is **out** of the 2026-10-28 run, by [dec.2026-10-28.intake-documents-out](../decisions/dec.2026-10-28.intake-documents-out.md). It comes back as its own change note once file storage lands. The page is here so the reason is written down and nothing on it is read as a promise.

## 1. Job
When a request has a draft and somebody has changed it twice, I want every version of it on the request with who saved it and when, so I can send out the right one and show what changed.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.intake-documents.scope.first-draft | in | the first draft the create-request automation attaches from the matching template, and the request page showing it with its placeholders still marked | it is the only part of documents that works end to end today, and it is what makes the request useful the moment it is made | fe:clavia/intake/RequestForm.tsx:113 "Submit the request through" |
| feat.intake-documents.scope.upload | out | uploading a document to a request, from the request page or the Deal Team tab | the control says file storage comes in a later phase and nothing is stored | fe:clavia/intake/RequestPage.tsx:694 "comes with file storage, in a later phase" |
| feat.intake-documents.scope.send-by-outlook | out | sending a version out by email | the control says the connector comes in a later phase and nothing is sent | fe:clavia/intake/RequestPage.tsx:812 "Sending from Outlook comes with the connector" |
| feat.intake-documents.scope.open-in-word | out | opening a version in Word | it downloads the blocks joined into a plain text file, which Word opens as text and not as the document | fe:clavia/intake/RequestPage.tsx:424 "new Blob([text], { type: 'text/plain' })" |
| feat.intake-documents.scope.compare | out | a side-by-side redline between two versions | the compare dialog and the redline behind it are both in the code and nothing imports either one | fe:clavia/intake/CompareDialog.tsx:1 "Compare (the reference's compareDialog)" |
| feat.intake-documents.scope.new-version | out | saving a new version of a document on a request | no action in the inventory writes a document version after the request is made | fe:data/intakeActions.ts:1 "The six intake and import automations the app calls" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.intake-documents.step.read-draft | read the draft attached when the request was made | screen.request-page.tab-documents | n/a: it switches a tab and writes nothing |
| feat.intake-documents.step.pick-version | pick an earlier version to read | screen.request-page.version-switcher | n/a: it reads a version and writes nothing |
| feat.intake-documents.step.download | take a copy away | screen.request-page.download | n/a: the browser writes a file and the request is unchanged |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.intake-documents.work.first-draft | the first draft is attached while the request is being made, with nobody choosing it | actor.clavia | obj-lb-request.lb-intake-create-request |

## 5. Targets
None: no target is written for documents while the feature is proposed out.

## 6. Slices
None: no slice is written yet; the slices page is not part of the 2026-10-28 run.

## 7. Questions about scope
None: whether this feature is in at all was settled by [dec.2026-10-28.intake-documents-out](../decisions/dec.2026-10-28.intake-documents-out.md), whose question block is on [features.md](../part-0-front/features.md).
