---
id: feat.intake-requester-view
kind: feature
title: Requester view
part: part-4-requests
depth: medium
status: draft
actors: [actor.requester, actor.stakeholder, actor.lawyer, actor.link-guesser]
---

# Requester view

## 1. Job
When I have asked legal for something and I am not a legal person, I want one page that tells me where it stands and what legal needs from me, so I stop emailing somebody to ask.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.intake-requester-view.scope.no-seat | in | a page the person who asked opens from legal's acknowledgement, outside the app's own rail, with nothing internal on it | most people who ask legal for something will never have a seat in legal's tools | fe:App.tsx "no rail, nothing internal" |
| feat.intake-requester-view.scope.what-it-shows | in | the request number, the day it was sent, the due date, who in legal has it, and whether legal is waiting on the requester | they are the five things somebody asks when they chase a request | fe:clavia/intake/RequesterPortal.tsx "where it stands, who has it" |
| feat.intake-requester-view.scope.who-may-open | in | the page asking who is looking before it draws anything, and telling anybody else nothing at all about the request | having no seat is not the same as having no name. Until LB-85 the address was the only key, which is what actor.link-guesser is in this book for; the page now lets in legal, the person who asked and the request's deal team, and refuses everybody else without confirming that the request exists. Until roles exist, legal is every signed-in user (dec.2026-10-31.intake-people-are-platform-users), so today only a session that names nobody is refused — see obj-lb-request-activity.lb-intake-post-activity.r.requester-view-asks-who-is-looking | fe:clavia/intake/RequesterPortal.tsx "maySeeRequesterView({ userId: me.userId, email: me.email, legal }, r)" · fe:clavia/intake/RequesterPortal.tsx "This request is not yours to view." |
| feat.intake-requester-view.scope.visibility | in | only the activity rows the automation marked for the requester reaching this page at all, for the person who asked and for a stakeholder alike | a filter written in the browser is a guess about visibility that the next activity kind quietly breaks, and from 2026-10-28 two people read this page rather than one: actor.stakeholder may read and post on the requester-visible layer as freely as the person who asked, and never see an internal note, so the mark decides what both of them get. LB-72 renamed the mark, from `portal` written by our automations to `internal` written by the Legal ones and turned round by the adapter, and left the shape of the rule alone. LB-85 moved where it is applied: the read asks the server for the marked rows only, so an unmarked row is no longer fetched and hidden but never sent, and the browser's filter stays behind it as a second line of defence. See obj-lb-request-activity.lb-intake-post-activity.r.requester-view-reads-only-marked-rows | fe:clavia/intake/RequesterPortal.tsx "an internal note is not fetched and" · fe:data/intakeRecords.ts "portal: row.internal === false" |
| feat.intake-requester-view.scope.answer | in | the requester answering what legal asked, here or by replying on the channel they first used | the answer has to land in the same place either way, or legal chases twice. Only the answer here is built; since LB-320 the box no longer says a reply on the channel lands here, because nothing reads that channel | fe:clavia/intake/RequesterPortal.tsx "kind: 'reply', text: body })" |
| feat.intake-requester-view.scope.preview | in | legal opening the page to see exactly what the requester sees, and leaving it again | it is the only way to check that nothing internal leaked, and it is why the authority test on feat.intake-requester-view.scope.who-may-open lets legal in on any request (until roles exist, every signed-in user) | fe:clavia/intake/RequesterPortal.tsx "Exit requester view" |
| feat.intake-requester-view.scope.progress-tracker | in | the progress tracker as a path of steps with the current one marked, rather than the one current step the page shows now | dec.2026-10-28.prototype-is-the-target: the prototype draws Intake, then Drafting, then Negotiation, then Signing, then Signed, and the record stores a longer list of stages while the page draws only the one it is on | fe:data/intakeRecords.ts "export const REQUEST_STAGE_LABEL" |
| feat.intake-requester-view.scope.status-words | in | the plain-language status the page shows never disagreeing with the timeline below it | dec.2026-10-28.prototype-is-the-target: in the walkthrough the page said legal had not picked it up while the timeline said Clavia had | pm:request-2026-10-28.md "The status contradicted the activity" |
| feat.intake-requester-view.scope.branding | in | the company name at the top left of the page, beside the quill, read from the intake settings row (legal-intake-settings.f.company); with no name stored, or while the read runs, the quill stands alone | the page carried "Lumen Legal" written into the screen, so every environment showed the same made-up name (Atlas LB-629). The name lives on that row (q.intake-requester-view-company-name); since 2026-11-16 a legal admin changes it in Settings › General (legal-intake-settings.save-company), and the header shows the new name once the settings row is read again. The customer's own look stays out | fe:clavia/intake/RequesterPortal.tsx "{company && <span>{company}</span>}" · fe:data/intakeRecords.ts "export function useCompanyName(): string {" |
| feat.intake-requester-view.scope.shared-documents | out | the download of the request's documents from this page | out of scope this run, with feat.intake-documents. Nothing is marked shared any more: the PM dropped sharing, so everyone on a request sees every document on it (legal-document.r.everyone-on-the-request-sees-every-document), and since LB-85 the page lists every document on the request, with its latest version and date, and offers no download of it. When a request has none, the page says "Nothing shared yet", which still uses the old word. On 2026-11-23 Nishtha Sharma made it a rule: the requester sees a document listed and cannot open it, and no update is posted to a channel thread for it (dec.2026-11-23.a-shared-document-posts-no-update) | pm:answers.md "everyone on a request sees every document on it" · pm:answers.md "in requester view even if the user see the document they cannot open it" · fe:clavia/intake/RequesterPortal.tsx "THE DOCUMENT READ IS NOT NARROWED, on purpose." · fe:clavia/intake/RequesterPortal.tsx "Nothing shared yet." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.intake-requester-view.step.answer | type the answer legal asked for and send it | screen.requester-portal.send-answer | obj-lb-request-activity.lb-intake-post-activity |
| feat.intake-requester-view.step.stakeholder-replies | a stakeholder takes part in the same conversation | screen.requester-portal.send-answer | obj-lb-request-activity.lb-intake-post-activity |
| feat.intake-requester-view.step.preview | open the page the requester sees: legal from the request's own menu, the requester from the link in legal's acknowledgement | screen.request-page.more-requester-view | n/a: it navigates to the requester's page and writes nothing |
| feat.intake-requester-view.step.see-progress | see how far the work has got | screen.requester-portal.tracker-step | n/a: a step marks where the request is and nothing is clickable |
| feat.intake-requester-view.step.exit | leave the requester's page and go back to the request | screen.requester-portal.exit | n/a: it goes back and writes nothing |

## 4. Work with no screen
None: the updates that reach the requester are written by the actions on feat.intake-work, not by anything of this feature's own.

## 5. Targets
| target | why it matters here |
|---|---|
| target.intake-acknowledge | the acknowledgement is what carries the link to this page |

## 6. Slices
None: no slice is written yet; the slices page is not part of the 2026-10-28 run.

## 7. Questions about scope

```question
id: q.intake-requester-view-company-name
blocks: [feat.intake-requester-view.scope.branding, legal-intake-settings.f.company]
ask: The requester view shows "Lumen Legal" at its top left, written into the screen, and Settings › General shows a workspace name and a company from a seed in the browser. Each environment is a different company. Where does the company name come from, and who changes it?
options: [the intake settings row's company, set once per environment, shown on the requester view and edited on no screen; a name written into the code for each build; an editor in Settings › General]
recommended: the intake settings row's company, set once per environment, shown on the requester view and edited on no screen
default_if_no_answer: a name written into the code for each build
door: two-way
level: main
who: Harshal Kotti, for Atlas LB-629
status: answered
answer: the intake settings row's company, set once per environment, shown on the requester view and edited on no screen — pm:answers.md "Pick the company name from the tenant it is hosted on"
```

The other scope rows are settled. The tracker and the plain-language status are in, as targets, under [dec.2026-10-28.prototype-is-the-target](../decisions/dec.2026-10-28.prototype-is-the-target.md); the depth of medium is [dec.2026-10-28.intake-depth](../decisions/dec.2026-10-28.intake-depth.md).
