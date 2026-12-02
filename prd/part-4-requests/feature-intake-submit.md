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
| feat.intake-submit.scope.two-ways | in | two ways to ask: a conversation with Clavia, or a short form | the conversation suits somebody who does not know the words; the form suits somebody who does | fe:clavia/intake/IntakeListScreen.tsx "name: 'Submit with AI'" · fe:clavia/intake/IntakeListScreen.tsx "name: 'Fill in a form'" |
| feat.intake-submit.scope.form-fields | in | on the form: a title, our templates or their paper, the other side's name, and their address | the shortest set that lets the automation decide a type, a routing rule and a due date | fe:clavia/intake/RequestForm.tsx "<b>Their paper</b>" |
| feat.intake-submit.scope.one-question | in | in the conversation, one question at a time, each with answer suggestions, and each one skippable with Clavia saying what it will then assume | a form of twenty fields is why people email legal instead | pm:request-2026-10-28.md "Clavia asks only for what's missing" |
| feat.intake-submit.scope.lookups | in | Clavia filling in the other side's registered details and the deal itself from a company register and from Salesforce, with each field saying where it came from | the person asking should not have to go and find a company number | pm:request-2026-10-28.md "Clavia looks it up and fills in the details" |
| feat.intake-submit.scope.suggestions-are-answers | in | each question's answer suggestions are only its likely answers: the question card always has its own box to write something else and its own Skip, so no suggestion stands for another answer, for typing one, for skipping or for not knowing ("Other", "Other (I'll type it)", "Skip"). Owed by Clavia's instructions and its intake-drafting skill, not the app (LB-469) | QA found the agent offering "Other (I'll type it)" beside the card's own box, two controls for the same thing; from 1 to 4 Nov about one intake card in seven carried such an option. The card's own box and Skip are not said in the platform's question tool, so the rule has to be in both the instructions and the skill: either one alone still let it through | fe:clavia/chat/Clarifications.tsx "Write something else" · be:entities/ai_agent/clavia_agent_2919.json "never one that stands for" |
| feat.intake-submit.scope.key-and-draft | in | the request number, the pipeline, the routing, the due date and a first draft from the matching template all being settled as the request is made | it must be the same whichever way the ask came in. Since LB-113 the routing and the due date are the server's again: Create Request decides the number, and the gated wrapper the form calls runs Route Request on the new row, so the form no longer routes anything. The form still adds the first draft afterwards through Legal Document Add. The conversation path is not yet the same: the assistant's submit tool calls Create Request directly, not the wrapper, so a chat draft is routed by Create Request's older rules kept on the settings row, which is feat.intake-submit.scope.ai-path-writes-nothing-real | fe:clavia/intake/RequestForm.tsx "Create Request decides the number; Route Request" · be:entities/WORKFLOW_DEFINITION/6ae307518ca2527ac1dab5bb_79.json "6ae3110f56c6807dc1e6dbdf" |
| feat.intake-submit.scope.ai-path-writes-nothing-real | in | the conversation ending in a real request | since LB-99 it does: Submit with AI opens the Clavia Intake agent instead of the simulated chat, and the agent's submit tool calls Create Request, so the number shown is the stored one (dec.2026-10-29.submit-with-ai-opens-the-agent). The old chat filled a draft and added a row to a store in the browser only. What still differs from the form is the routing and the undo: the agent's tool calls Create Request directly, not the gated wrapper, which is the agent team's to re-bind | fe:clavia/intake/IntakeListScreen.tsx "navigate('/assistant')" |
| feat.intake-submit.scope.self-serve | in | the self-serve offer on a routine ask: Clavia fills the template in and sends it for signature instead of handing it to legal, and the person asking chooses | it is the only path that takes work off legal rather than moving it | fe:clavia/intake/requestDraft.ts "export const selfServe" |
| feat.intake-submit.scope.submit-to-legal | in | choosing to submit to legal instead, and that choice holding | in the walkthrough it did not hold: the request was still routed end to end by a rule, so the choice has to beat the rule | pm:request-2026-10-28.md "Picking this option should probably skip that rule" |
| feat.intake-submit.scope.edit-preview | out | editing a field straight on the request preview beside the conversation | out of scope this run: clicking a field does nothing today and Escape closes the whole panel, and the fix is a screen question rather than a rule about the record | pm:request-2026-10-28.md "Clicking a field in the AI request preview" |
| feat.intake-submit.scope.upload | out | sending a file in with the request | out of scope this run, and no longer for the reason first written: since LB-72 the form uploads the file to platform storage as it is picked, lists only the uploads that finished, and adds each one to the request through Legal Document Add after the request is made. The file is stored; what fails is the document write, which refuses today for the LB-70 reason feat.intake-documents.scope.first-draft gives, so the request lands with a message naming the file that could not be added | fe:clavia/intake/RequestForm.tsx "uploads start now; only the ones that finished are listed" · fe:clavia/intake/RequestForm.tsx "file: toLegalFile(f), whose: 'theirs'" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.intake-submit.step.choose-way | choose how to ask | screen.intake-list.new-request | n/a: it opens one of the two ways and writes nothing |
| feat.intake-submit.step.say-it | say what you need in your own words, or pick a starter | screen.intake-list.new-with-ai | legal-request.legal-intake-update-draft: the agent stores a draft request as it learns, and it is not sent to legal until it is submitted |
| feat.intake-submit.step.submit-draft | ask the agent to submit the draft | screen.intake-list.new-with-ai | legal-intake-settings.legal-intake-create-request: the agent's submit tool sends the draft to legal, and the number it gives back is the stored one (dec.2026-10-29.submit-with-ai-opens-the-agent) |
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
