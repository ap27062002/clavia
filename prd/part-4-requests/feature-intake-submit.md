---
id: feat.intake-submit
kind: feature
title: Submit a request
part: part-4-requests
depth: full
status: draft
actors: [actor.requester, actor.clavia, actor.channel]
---

# Submit a request

## 1. Job
When I need something from legal and do not know what legal needs from me, I want to say it in my own words and be asked only for what is still missing, so I can hand it over in one go and get a number I can follow.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.intake-submit.scope.two-ways | in | two ways to ask: a conversation with Clavia, or a short form | the conversation suits somebody who does not know the words; the form suits somebody who does | fe:clavia/intake/IntakeListScreen.tsx:218 "n: 'Submit with AI'" · fe:clavia/intake/IntakeListScreen.tsx:219 "n: 'Fill in a form'" |
| feat.intake-submit.scope.form-fields | in | on the form: a title, our templates or their paper, the other side's name, and their address | the shortest set that lets the automation decide a type, a routing rule and a due date | fe:clavia/intake/RequestForm.tsx:230 "<b>Their paper</b>" |
| feat.intake-submit.scope.one-question | in | in the conversation, one question at a time, each with answer suggestions, and each one skippable with Clavia saying what it will then assume | a form of twenty fields is why people email legal instead | pm:request-2026-10-28.md:51 "Clavia asks only for what's missing" |
| feat.intake-submit.scope.lookups | in | Clavia filling in the other side's registered details and the deal itself from a company register and from Salesforce, with each field saying where it came from | the person asking should not have to go and find a company number | pm:request-2026-10-28.md:57 "Clavia looks it up and fills in the details" |
| feat.intake-submit.scope.key-and-draft | in | the automation deciding the request number, the pipeline, the routing and the due date, and attaching a first draft from the matching template | none of it is a screen's to make up, and it must be the same whichever way the ask came in | fe:clavia/intake/RequestForm.tsx:113 "Submit the request through" |
| feat.intake-submit.scope.ai-path-writes-nothing-real | in | the conversation ending in a real request | today it does not: the conversation fills a draft and then adds a row to a store in the browser, so the request never reaches the automation and is gone on reload | fe:clavia/chat/chatStore.ts:114 "add(makeRequest(d, id, tpl))" |
| feat.intake-submit.scope.self-serve | in | the self-serve offer on a routine ask: Clavia fills the template in and sends it for signature instead of handing it to legal, and the person asking chooses | it is the only path that takes work off legal rather than moving it | fe:clavia/intake/requestDraft.ts:218 "export const selfServe" |
| feat.intake-submit.scope.submit-to-legal | in | choosing to submit to legal instead, and that choice holding | in the walkthrough it did not hold: the request was still routed end to end by a rule, so the choice has to beat the rule | pm:request-2026-10-28.md:162 "Picking this option should probably skip that rule" |
| feat.intake-submit.scope.edit-preview | out | editing a field straight on the request preview beside the conversation | out of scope this run: clicking a field does nothing today and Escape closes the whole panel, and the fix is a screen question rather than a rule about the record | pm:request-2026-10-28.md:167 "Clicking a field in the AI request preview" |
| feat.intake-submit.scope.upload | out | sending a file in with the request | out of scope this run: the form takes a file in the browser and nothing stores it, which is the same gap as feat.intake-documents | fe:clavia/intake/RequestPage.tsx:694 "comes with file storage, in a later phase" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.intake-submit.step.choose-way | choose how to ask | screen.intake-list.new-request | n/a: it opens one of the two ways and writes nothing |
| feat.intake-submit.step.say-it | say what you need in your own words, or pick a starter | screen.intake-list.new-with-ai | n/a: the conversation fills a draft, and nothing is stored until it is submitted |
| feat.intake-submit.step.submit-draft | submit the draft from the preview beside the conversation | screen.request-artifact.submit | n/a: it sends the words into the chat thread, and the turn that follows writes nothing stored, which is feat.intake-submit.scope.ai-path-writes-nothing-real |
| feat.intake-submit.step.fill-form | fill the form in: title, paper, the other side and their address | screen.request-form.counterparty | n/a: nothing is stored until Submit |
| feat.intake-submit.step.submit-form | submit the form | screen.request-form.submit | obj-lb-request.lb-intake-create-request |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.intake-submit.work.from-channel | an ask that arrives on Slack, Teams, Outlook or Salesforce becomes a request without anybody opening the app | actor.channel | obj-lb-request.lb-intake-create-request |

## 5. Targets
| target | why it matters here |
|---|---|
| target.intake-acknowledge | somebody who asked on a channel and heard nothing back will ask again somewhere else |

## 6. Slices
None: no slice is written yet; the slices page is not part of the 2026-10-28 run.

## 7. Questions about scope
None: every scope row on this page is settled. The depth of full is [dec.2026-10-28.intake-depth](../decisions/dec.2026-10-28.intake-depth.md). The two rows marked out above are out only for this run, and each names what has to land first.
