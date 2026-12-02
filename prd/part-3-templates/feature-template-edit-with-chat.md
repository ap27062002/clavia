---
id: feat.template-edit-with-chat
kind: feature
title: Edit with Chat
part: part-3-templates
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.requester, actor.clavia, actor.legal-research]
load: [target.template-edit-with-chat-load]
cost: [cost.template-edit-with-chat-one-step-turn, cost.template-edit-with-chat-scope-change]
---

# Edit with Chat

## 1. Job
When a template needs changing, I want to tell Clavia in plain words what to change, beside the template, and see each change land in the draft, whether I own it, am a Legal Admin or am an Editor, so I change the paper without hunting through it clause by clause.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.template-edit-with-chat.scope.open | in | Edit with Chat on the template page opens the template's conversation with the template beside it, the Playbook way, shared with the template's chat-share people; a Commenter reads it and cannot send. A template with no conversation yet gets a new empty Ask Clavia chat, as a playbook does, linked by its first message and with no opening line (Hitansh Chandra, 2026-11-27); an archived template offers no Edit with Chat | the chat a template was made in is where it is changed | pm:request-2026-11-26-templates.md "opens the template's conversation with the template beside it (the Playbook way)." · pm:request-2026-11-26-templates.md "A template with no conversation yet (cloned, or made before conversations were kept) gets a new one that starts:" |
| feat.template-edit-with-chat.scope.into-the-draft | in | every change goes into the draft, and each reply that changes it saves a new numbered version marked as made by Clavia, not in use until Publish (dec.2026-11-27.an-agent-change-saves-a-version); the changed place is lit and scrolled to; a reply that changed something ends Saved in the draft, not yet published. An Editor's asks go into the draft and save a version as anyone's do, never as suggestions (dec.2026-11-27.editors-edit-the-draft-directly); a reply to an Editor in a B10.3 shape ends Saved in the draft, not yet published., and one shaped as after drafting ends with the owner-or-Legal-Admin publish line (legal-template.edit-with-chat-land-the-change.r.the-ending-of-an-editors-reply). In Word mode the chat is how content is changed in Clavia, its changes syncing live into an open Word file (legal-template.r.in-word-mode-the-content-is-read-only-in-clavia) | Intake keeps using the published version until someone publishes | pm:request-2026-11-26-templates.md "The template beside the chat returns to the latest draft" · pm:request-2026-11-26-templates.md "each change Clavia makes saves a new numbered version (v5, v6…) in Versions, marked as made by Clavia" · pm:request-2026-11-26-templates.md "Direct edits, no suggestions" · pm:request-2026-11-26-templates.md "If word - then adding tags / placeholder inside clavia wont be possible through artefacts, basically no changes in the clavia artefaxct. But we can still change using the chat via agent.. so thats fine" |
| feat.template-edit-with-chat.scope.asks | in | every one-step ask of the request's B10.3 table, each with its reply shape: reword, remove or move a section, add, rename, remove or write in a field, turn text into a field, change a value, rename, set a detail, several changes in one message, a question, a file's wording, undo, and the asks Clavia does nothing for | Clavia understands plain words, and each kind of ask has its own answer | pm:request-2026-11-26-templates.md "Clavia understands plain words; these are the cases it must handle." |
| feat.template-edit-with-chat.scope.change-of-scope | in | the asks that run all six steps: add a clause or section, ask what is missing, make a version for another jurisdiction, translate or make it bilingual, and the other cases that change the scope | a change of scope needs research and the lawyer's decisions, as a new template does | pm:request-2026-11-26-templates.md "Then runs all six steps as case 16 (§B2.2)" |
| feat.template-edit-with-chat.scope.questions | in | the questions Edit with Chat asks on the same card, one at a time: which section is meant, what stands where a removed field was, and which words stay when an undo clashes with a later change | an unclear ask is asked, never guessed | pm:request-2026-11-26-templates.md "Same card (§B3), one question, fixed choice unless noted:" |
| feat.template-edit-with-chat.scope.people-at-once | in | a person changing the same paragraph while Clavia works keeps their words, and the reply says that section was left as they wrote it; Clavia's other changes stay | a person's words are never overwritten by Clavia | pm:request-2026-11-26-templates.md "the person's words win in the paragraph both touched" |
| feat.template-edit-with-chat.scope.make-a-document | out | making a document from the Edit with Chat conversation | the chat changes the template; a document is made with Use Template once it is published, which is the Intake part's | pm:request-2026-11-26-templates.md "This chat changes the template. To make a document from it, use Use Template once it's published." |
| feat.template-edit-with-chat.scope.manage-from-chat | out | publishing, sending for approval, archiving, restoring, deleting, cloning or sharing a template, or changing its owner or status, from the chat | Clavia never does these, whatever is typed; it says who can and where | pm:request-2026-11-26-templates.md "It never **publishes**, sends for approval, archives, restores, deletes, clones or shares a template" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.template-edit-with-chat.step.open | press Edit with Chat on the template page | screen.template-page.edit-with-chat | chat-thread.template-thread |
| feat.template-edit-with-chat.step.ask | type what to change and send it | screen.composer.send | legal-template.start-editing-with-chat |
| feat.template-edit-with-chat.step.answer | answer Which section do you mean? | screen.question-card.next | chat-thread.ask |
| feat.template-edit-with-chat.step.change-of-scope | ask for a clause the template lacks | n/a: legal-template.start-editing-with-chat starts it when the ask changes the scope | legal-template.start-reworking-with-chat |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.template-edit-with-chat.work.rework | an ask that changes the scope runs all six steps | actor.clavia | legal-template.start-reworking-with-chat |
| feat.template-edit-with-chat.work.editor-suggests | an Editor's ask goes into the draft and saves a version, as anyone's does; it is never a suggestion | actor.clavia | legal-template.start-editing-with-chat |

## 5. Targets
| target | why it matters here |
|---|---|
| target.template-edit-with-chat-load | Edit with Chat carries its expected use with no turn refused or queued for load: 10 turns at once; 300 turns a day; the cost of one is cost.template-edit-with-chat-one-step-turn and cost.template-edit-with-chat-scope-change (dec.2026-11-29.template-edit-with-chat-load-and-cost) |

## 6. Slices
None: Edit with Chat is not cut into slices yet.

## 7. Questions about scope
Depth: full, the person's choice for all ten.

```question
id: q.feat-template-edit-with-chat-load-and-cost
blocks: [feat.template-edit-with-chat]
ask: How many Edit with Chat turns run at once, how many a day, and what may one turn cost? A one-step ask is one model call over the template; a change of scope researches, plans, asks, drafts and checks, as Describe does. The request gives no number.
options: [10 turns at once, 300 a day, a one-step turn under 10 cents and a change of scope under 1 dollar; 50 turns at once, 3000 a day, a one-step turn under 30 cents and a change of scope under 3 dollars]
recommended: 10 turns at once, 300 a day, a one-step turn under 10 cents and a change of scope under 1 dollar
default_if_no_answer: 10 turns at once, 300 a day, a one-step turn under 10 cents and a change of scope under 1 dollar
door: two-way
level: main
who: [engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-29 - pm:answers.md "10 turns at once, 300 a day, a one-step turn under 10 cents and a change of scope under 1 dollar". Carried by dec.2026-11-29.template-edit-with-chat-load-and-cost
```
