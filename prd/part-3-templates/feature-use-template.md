---
id: feat.use-template
kind: feature
title: Templates in Intake
part: part-3-templates
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.requester, actor.clavia]
load: [target.use-template-load]
cost: [cost.use-template-fill, cost.use-template-draft]
old_ids: [feat.use-template.scope.open-in-word -> feat.use-template.scope.download]
---

# Templates in Intake

## 1. Job
When a request comes in, I want Intake to offer exactly the company's published templates, and Clavia to offer the one that fits, so every document starts on approved paper.

Since 2026-11-27 the Use Template page itself, which the request's section on Use Template describes, is not this feature's: starting it from the list or from a request's first pass, filling it with Clavia, its Create Draft and its own Open in Word. Hitansh Chandra, for the PM team: pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD". What turns a template into a document is the Intake part's, as it already stands; its pages (legal-template.fill-with-clavia, legal-template.make-a-draft, legal-template.download-filled) are kept with `status: removed`. What stays here is section 13: which templates Intake offers, and Clavia offering the one that fits. Since 2026-11-30 Clavia's main chat may also draft from a published template, the same way Intake does; that job is part 1's (kind.chat-job.draft-from-a-template, dec.2026-11-30.the-main-chat-may-draft-from-a-published-template).

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.use-template.scope.start | out | row ⋯ → Use Template, for published templates only, always from the published version | out of this feature since 2026-11-27: section 12 (Use Template) is the Intake part's, as it already stands, and this feature adds no handling of its own | pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD" · pm:request-2026-11-26-templates.md "**Published templates only**, always from the **published version**." |
| feat.use-template.scope.from-a-request | out | an Intake request's first pass, Draft from <template>, opens the same page with the values the request already knows carried over, and its back link is the request number | out of this feature since 2026-11-27: section 12 (Use Template) is the Intake part's, as it already stands, and this feature adds no handling of its own | pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD" · pm:request-2026-11-26-templates.md "which carries over the values the request already knows." |
| feat.use-template.scope.page | out | on the left the back link, the box Describe the deal, or attach a document (a file from the computer or the Repository), FILL IN with n of N filled, and one box per field with its example as a hint; in the middle the name of the draft, Open in Word, Create Draft, and the template read only, each blank showing its value or its bracketed name. Typing in a box fills every place of that field | out of this feature since 2026-11-27: section 12 (Use Template) is the Intake part's, as it already stands, and this feature adds no handling of its own | pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD" · pm:request-2026-11-26-templates.md "Typing in a box fills every place of that field at once" |
| feat.use-template.scope.fill-with-clavia | out | from a sentence or an attached document, Clavia fills only what is stated, never a guess; it never overwrites a value typed by hand without asking, never copies a precedent's effective date, asks with a card when two values are given for one field, and says what it filled and what is still empty | out of this feature since 2026-11-27: section 12 (Use Template) is the Intake part's, as it already stands, and this feature adds no handling of its own | pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD" · pm:request-2026-11-26-templates.md "Clavia fills **only what is stated** — never a guess. A missing value stays empty." · pm:request-2026-11-26-templates.md "It **never overwrites a value typed by hand** without asking." |
| feat.use-template.scope.create-draft | out | Create Draft, allowed with fields still empty. From a request, the draft becomes the request's next document version and the person goes back to the request; from the list, a new chat opens with the draft beside it, saved in History. Drafts made goes up by one and Activity says so; Last updated does not move; the typed values are cleared | out of this feature since 2026-11-27: section 12 (Use Template) is the Intake part's, as it already stands, and this feature adds no handling of its own | pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD" · pm:request-2026-11-26-templates.md "Allowed with fields still empty; they stay as their bracketed names in the draft." · pm:request-2026-11-26-templates.md "Its Last updated does not change." |
| feat.use-template.scope.download | out | Download on this page (named Open in Word until 2026-12-03, dec.2026-12-03.templates-have-no-open-in-word) downloads the filled document as a .docx and records nothing; what it does is unchanged | out of this feature since 2026-11-27: section 12 (Use Template) is the Intake part's, as it already stands, and this feature adds no handling of its own | pm:request-2026-11-26-templates.md "Lets ignore section 12 of Part A, because that part specifically belongs to Intake part of the PRD" · pm:request-2026-11-26-templates.md "Downloads the filled document as a .docx; nothing is recorded." |
| feat.use-template.scope.intake | in | every published template is offered in Intake: the New Request form's Our templates, the Slack and Teams forms, and Submit with AI, always on the published version. Archived and deleted templates are no longer offered, and a form where one was picked says it is no longer available. How a drafted document's blanks are filled is Intake's, as it stands | Intake is where most documents are drafted, so it must offer exactly what is published | pm:request-2026-11-26-templates.md "**Every published template** is offered in Intake" · pm:request-2026-11-26-templates.md "Archived and deleted templates are no longer offered; a form where one was picked says it is no longer available (Intake's rule)." |
| feat.use-template.scope.submit-with-ai-picks | in | whether a request comes through Submit with AI or as an uploaded document, Clavia works out its type, side, jurisdiction and language and offers the published template that fits, asking with a card when more than one could fit and saying so when none does; the fixed request-type map goes (dec.2026-11-26.clavia-offers-the-template-that-fits) | the person chose it at the plan check, so the map that ignored the template's own facts goes | pm:request-2026-11-26-templates.md "When more than one could fit, it asks with a card; when none fits, it says so." · pm:request-2026-11-26-templates.md "Submit with AI, upload both should both be able to understand the type" |
| feat.use-template.scope.drafted-documents-list | out | a list of the documents drafted from a template | later: section 15 of the request; until then Templates neither counts nor logs them (Drafts made and its Activity line were taken out on 2026-11-28, dec.2026-11-28.drafts-made-and-its-activity-line-are-taken-out) | pm:request-2026-11-26-templates.md "A list of the documents drafted from a template." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.use-template.step.pick-on-the-form | pick a template under Our templates on the New Request form | screen.request-form.pick-templates | n/a: it opens part-4's template picker, which offers every published template |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.use-template.work.submit-with-ai | in a Submit with AI chat, Clavia offers the published template that fits the request | actor.clavia | legal-request.legal-intake-update-draft |

## 5. Targets
| target | why it matters here |
|---|---|
| target.use-template-load | Drafting and filling from a template carry their expected use with no draft or fill refused or queued for load: 30 people at once; 300 drafts and fills a day; the cost of one is cost.use-template-fill and cost.use-template-draft (dec.2026-11-29.use-template-load-and-cost) |

## 6. Slices
None: Use Template has no slice written.

## 7. Questions about scope
Depth: full (q.templates-full-run answered it).

```question
id: q.feat-use-template-load-and-cost
blocks: [feat.use-template]
ask: How many people use a template at once, how many drafts and Clavia fills a day, and what may one cost? A fill with Clavia is a model call over a sentence or an attached document; Create Draft writes a document or a new chat. The request gives no number.
options: [30 people at once, 300 drafts and fills a day, a fill under 5 cents and a draft under 1 cent; 200 people at once, 3000 a day, a fill under 20 cents and a draft under 2 cents]
recommended: 30 people at once, 300 drafts and fills a day, a fill under 5 cents and a draft under 1 cent
default_if_no_answer: 30 people at once, 300 drafts and fills a day, a fill under 5 cents and a draft under 1 cent
door: two-way
level: main
who: [engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-29 - pm:answers.md "30 people at once, 300 drafts and fills a day, a fill under 5 cents and a draft under 1 cent". Carried by dec.2026-11-29.use-template-load-and-cost
```
