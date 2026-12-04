---
id: feat.template-describe
kind: feature
title: Template description
part: part-3-templates
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.clavia, actor.legal-research]
load: [target.template-describe-load]
cost: [cost.template-describe-run]
---

# Template description

## 1. Job
When the company needs a template it does not have, I want to say in my own words what it is for, and have Clavia research it, ask me only the real decisions, draft it and tell me what went into it, so I get a sound first draft on our terms without anything assumed or made up.

## 2. In and out
How Clavia thinks in every flow (the six steps, the cases, the sources, the plan, the check) has one home, conv.template-drafting; the rows below are what Describe adds.

| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.template-describe.scope.entry | in | New Template → Describe a template opens the Create New Template page, with its ask box and its + menu (Upload files, then Repository, SharePoint, OneDrive, Google Drive, iManage, Dropbox, Box). Send opens a new chat. The same flow runs when someone asks for a template in New Chat or picks Turn it into a template after a redline. Only Legal roles start it | the one way to make a template from nothing but words | pm:request-2026-11-26-templates.md "Send opens a new chat:" · pm:request-2026-11-26-templates.md "The same flow runs when someone asks for a template in **New Chat**" |
| feat.template-describe.scope.read-the-ask | in | step 1, reading the ask: each kind of ask in the request's B7.2 table, from a clear kind to a kind outside the company's contract types (filed under Other), a new jurisdiction, too little to tell, several templates at once, an ask that is no template, a specific deal, a language, and files with no words | what Clavia drafts depends on reading the ask right, and every kind of ask has its own answer | pm:request-2026-11-26-templates.md "Never turns it into an MSA or another type silently." |
| feat.template-describe.scope.basis | in | step 2, what to base it on: the Basis question when published templates of the type exist (one of ours, market standard, or both); with none, no card, market standard and the Stance question. Basing it on a template copies its published wording and leaves the original untouched | a new template should start from the company's own paper where it has some | pm:request-2026-11-26-templates.md "Clavia looks for **published** templates of the same type. Drafts are not offered." |
| feat.template-describe.scope.new-or-version | in | before step 2, when the company keeps a published template of the type with a close name, the same Existing question Upload and Extract ask, "You already keep <name>. Make a new template, or a new version of <name>?", with the same permission check: a new version is drafted from the kept template into its draft and saves a Clavia version, publishing nothing; a new template goes on to the Basis question. A new jurisdiction (case 16) asks no Existing | Clavia is one agent, so the same situation gets the same question in every flow (dec.2026-12-01.describe-asks-new-or-version-like-upload) | pm:request-2026-12-01-templates-describe-new-or-version.md "as at all places the agent is same, so the behaviour cannot be different" |
| feat.template-describe.scope.questions | in | step 3, the questions: only positions the company sets once for every deal, at most four at a time, direction or role questions required, a recommended answer with its basis, and none the description already answers; the worked examples per type | the lawyer makes only the real decisions | pm:request-2026-11-26-templates.md "Ask **at most four questions at a time**" · pm:request-2026-11-26-templates.md "A question is **not asked** when the description already answers it." |
| feat.template-describe.scope.drafting | in | step 4, drafting: the standard sections for the type in the usual order, or the base template's; every answer written in; every skip or Leave it as a field becomes a field | the draft follows the plan and the answers, and nothing else | pm:request-2026-11-26-templates.md "Every answer is **written into the wording**; every skip or" |
| feat.template-describe.scope.name | in | the name is the type's short name and "Template" ("Mutual NDA Template", "One-way NDA Template"), as in every flow; only a template filed under Other is named from the description, cut as the request's B7.6 says; a taken name gets (2), (3) (dec.2026-12-03.new-templates-are-named-by-type) | a template needs a name before it is listed | pm:request-2026-12-03-templates-named-by-type.md "A new template is named by its agreement type and the word Template, for example Mutual NDA Template." |
| feat.template-describe.scope.files | in | files attached in Describe: PDF, DOC and DOCX only, used as the wording to start from; a filled or signed contract shows the blanks card before drafting; of several files the newest is followed; a file that cannot be read is said, and Clavia goes on from the words. No signature check here | a person often has a document like the one they want | pm:request-2026-11-26-templates.md "No signature check in Describe: files here are only a starting point." |
| feat.template-describe.scope.reply | in | the reply: what was drafted, how many sections and fields, what is written in and what is a field, what it was based on, that it is a draft; then the card and the suggestions | the person must know what Clavia did and what is theirs to check | pm:request-2026-11-26-templates.md "It is a draft. Tell me what to change, and publish it when it reads right." |
| feat.template-describe.scope.second-template-in-one-chat | in | several templates from one Describe chat, one after the other: an ask that names several makes them in the order asked, each through its own Existing check, plan, questions, draft and reply, and a later ask for a new template makes one in the same chat (legal-template.start-describing.r.several-templates-in-one-chat) | Hitansh Chandra let any template chat make several templates (dec.2026-12-03.several-templates-in-any-template-chat); until then one Describe chat made one | pm:request-2026-12-03-templates-no-open-in-word-and-several-templates-per-chat.md "Multiple templates possible in any chat, even in describe and rework" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.template-describe.step.open | pick Describe a template from New Template | screen.templates-list.new-describe | n/a: it opens screen.create-template-page and writes nothing |
| feat.template-describe.step.add-files | add files to the ask box from the computer | screen.create-template-page.upload-files | n/a: the files become chips in the box; nothing is sent yet |
| feat.template-describe.step.send | send the description | screen.create-template-page.send | legal-template.start-describing |
| feat.template-describe.step.from-new-chat | ask for a template in New Chat | screen.composer.send | legal-template.start-describing |
| feat.template-describe.step.answer | answer a question card and go on | screen.question-card.next | chat-thread.ask |
| feat.template-describe.step.open-beside | open the template's card beside the chat | screen.bot-turn.artifact-card | canvas.open-template |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.template-describe.work.new-version | a described template the person makes a new version of a kept template goes into that template's draft | actor.clavia | legal-template.take-a-new-version-from-a-file |
| feat.template-describe.work.research | Clavia reads the company's published templates, signed contracts, the law and market samples, as the person chose, before it plans | actor.clavia | legal-template.start-describing |

## 5. Targets
| target | why it matters here |
|---|---|
| target.template-describe-load | Describe a template carries its expected use with no run refused or queued for load: 5 runs at once; 30 runs a day; the cost of one is cost.template-describe-run (dec.2026-11-29.template-describe-load-and-cost) |

## 6. Slices
None: no slice cuts Describe yet.

## 7. Questions about scope
Depth: full, from the person's Full run answer (dec.2026-11-26.templates-depth).

```question
id: q.feat-template-describe-load-and-cost
blocks: [feat.template-describe]
ask: How many Describe runs happen at once, how many a day, and what may one run cost? One run reads the ask and its files, researches the company's templates, signed contracts, the law and market samples (deep web research when the person picks it), plans, asks, drafts and checks: several model calls and searches. The request gives no number.
options: [5 runs at once, 30 a day, a run under 1 dollar; 20 runs at once, 200 a day, a run under 3 dollars]
recommended: 5 runs at once, 30 a day, a run under 1 dollar
default_if_no_answer: 5 runs at once, 30 a day, a run under 1 dollar
door: two-way
level: main
who: [engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-29 - pm:answers.md "5 runs at once, 30 a day, a run under 1 dollar". Carried by dec.2026-11-29.template-describe-load-and-cost
```
