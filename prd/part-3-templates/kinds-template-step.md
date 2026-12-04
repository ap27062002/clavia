---
id: kind.template-step
kind: kinds
title: The six steps a template flow runs
of: chat-turn.f.steps, as the step of a template flow each working step belongs to; no record stores the step itself
closed: yes
status: draft
---

# The six steps a template flow runs

## 1. What the list is
Every Clavia flow that makes or changes a template's wording runs these steps, in this order, and the
working steps of its reply show each one as it happens (conv.template-drafting.r.every-flow-runs-its-steps,
conv.template-drafting.r.working-steps-name-what-and-the-result). The step is not a stored value: the
working steps (chat-turn.f.steps) hold what Clavia did, and each line belongs to one of these steps.
The list is closed: the request names six steps and no more
(pm:request-2026-11-26-templates.md "Every flow that makes or changes wording runs these steps."), and
the PM confirmed them as decided (pm:request-2026-11-26-templates.md "Confirmed, write as decided"),
which dec.2026-11-26.clavias-template-drafting-is-decided carries. Nothing is built yet, so every step
is `planned`.

A step starts nothing of its own. Its "calls actions" cell names the flow actions that run it; a flow
runs one step at a time, so the cell reads `or`. Which flow runs which steps is in the second table
below, and each flow's own rule holds it. Only Research reaches outside the app: it reads the law and
market samples through web and legal search (actor.legal-research).

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.template-step.understand | n/a: not stored; a working step belongs to it | 1. Understand | planned | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-26-templates.md "Works out what is being asked: the kind of document, the jurisdiction, which side we are, what it is for, and whether it is new or a variant of a template we keep" |
| kind.template-step.research | n/a: not stored; a working step belongs to it | 2. Research | planned | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-reworking-with-chat | n/a: a step stores no id | yes | n/a: a step is not a trigger | pm:request-2026-11-26-templates.md "then reads the evidence, in the order of §B2.3" |
| kind.template-step.plan | n/a: not stored; a working step belongs to it | 3. Plan | planned | legal-template.start-describing or legal-template.start-extracting or legal-template.start-reworking-with-chat | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-26-templates.md "Lists every section the template will have, and for each: keep, standard, required by law, your decision, add, or leave out — with the reason and where it came from" |
| kind.template-step.decide | n/a: not stored; a working step belongs to it | 4. Decide | planned | legal-template.start-describing or legal-template.start-extracting or legal-template.start-reworking-with-chat | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-26-templates.md "Asks each open decision with the existing question card: a recommended answer, and its reason and source in the message" |
| kind.template-step.draft | n/a: not stored; a working step belongs to it | 5. Draft | planned | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-26-templates.md "Writes the template from the plan and the decisions; every section keeps where it came from (§B2.7)" |
| kind.template-step.check | n/a: not stored; a working step belongs to it | 6. Check | planned | legal-template.start-describing or legal-template.start-uploading or legal-template.start-extracting or legal-template.start-editing-with-chat or legal-template.start-reworking-with-chat | n/a: a step stores no id | no | n/a: a step is not a trigger | pm:request-2026-11-26-templates.md "Checks the draft against the plan, the decisions, the law and drafting basics before showing it (§B2.8)" |

What Clavia does in each step, and what the person sees:

| step | what Clavia does | what the person sees |
|---|---|---|
| kind.template-step.understand | Works out what is being asked: the kind of document, the jurisdiction, which side we are, what it is for, and whether it is new or a variant of a template we keep (conv.template-drafting.r.works-out-the-case-first-and-asks-when-unsure) | Nothing, unless unsure: then the Is that what you mean? card (kind.template-card.is-that-what-you-mean) |
| kind.template-step.research | First settles where to look (the Where should I look? question, kind.template-card.where-to-look, when the context does not make it clear), then reads the evidence, in the order of kind.template-source | Working steps naming each thing read: "Read your Mutual NDA (UK) v4", "Read 12 signed NDAs in the Repository", "Read 3 market-standard NDAs", "Read the German Civil Code, §§ 305–310" |
| kind.template-step.plan | Lists every section the template will have, and for each: keep, standard, required by law, your decision, add, or leave out, with the reason and where it came from; since 2026-12-01 each section has one status (In, To decide, Left out) and each In section names its sources (conv.template-drafting.r.every-section-has-one-status, conv.template-drafting.r.the-plan-sources); since 2026-12-03 the plan is made but not posted | One line on what research found; the plan's lists show only in the reply after drafting (conv.template-drafting.r.the-plan-is-made-but-not-shown) |
| kind.template-step.decide | Asks each open decision with the existing question card: a recommended answer, and its reason and source in the message (conv.template-drafting.r.the-basis-is-written-above-the-card) | Question cards, with the suggestion Go with your recommendations (conv.template-drafting.r.go-with-your-recommendations) |
| kind.template-step.draft | Writes the template from the plan and the decisions; every section keeps where it came from (conv.template-drafting.r.every-section-knows-its-origin) | The template beside the chat |
| kind.template-step.check | Checks the draft against the plan, the decisions, the law and drafting basics before showing it (conv.template-drafting.r.checks-the-draft-and-lists-please-check) | The reply: Built from your answers, Added beyond your answers, Left out, Please check (conv.template-drafting.r.the-reply-after-drafting) |

Which flows run which steps:

| flow | the steps it runs | its rule |
|---|---|---|
| Describe (legal-template.start-describing) | All six | legal-template.describe-run-the-steps.r.runs-all-six-steps |
| Upload (legal-template.start-uploading) | Understand, Research (for the check, and for what the note or ask needs), Draft (the file kept as it is unless the how-to-go-on card says otherwise), Check; the findings go in the reply as Things to look at; Upload asks nothing about the content unless the note or ask needs research, when it asks how to go on (legal-template.upload-group-and-name.r.a-note-that-needs-research-asks-how-to-go-on) | legal-template.start-uploading.r.runs-four-steps-and-asks-nothing-about-content |
| Extract (legal-template.start-extracting) | All six; the plan also counts how many contracts have each section, shown in the reply after drafting | legal-template.start-extracting.r.runs-all-six-steps-with-contract-counts |
| Edit with Chat, a small change such as a rename or a reworded clause (legal-template.start-editing-with-chat) | Understand, Draft, Check | legal-template.edit-with-chat-land-the-change.r.a-small-change-runs-three-steps |
| Edit with Chat, a change of scope such as adding a clause, changing the jurisdiction or making a version for another country (legal-template.start-reworking-with-chat) | All six, on the part it touches | legal-template.start-reworking-with-chat.r.a-change-of-scope-runs-all-six |

## 3. Open questions
None: the list is closed. The request names six steps, the PM confirmed them, and each flow's rule says
which of them it runs.
