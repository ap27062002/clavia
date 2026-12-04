---
id: feat.intake-work
kind: feature
title: Request handling
part: part-4-requests
depth: full
status: draft
actors: [actor.lawyer, actor.clavia, actor.stakeholder]
---

# Request handling

## 1. Job
When a request is mine, I want everything about it on one page and one place to say things, so I can move it along and leave a record of why without ever posting an internal note to the person who asked.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.intake-work.scope.status | in | moving a request between New, Drafting, Negotiation, Waiting, Out for signature, Signed and, since LB-72, Cancelled, and the move being recorded on the thread. The screens offer the store's own seven, by the store's own values, so the status shown is the status sent and the thread's line needs no rewriting. They used to show four words over those seven, drawing drafting, negotiation and signature alike as an In progress the store has never held, and calling the finished one Done where the store calls it Signed | it is the one field everybody reads, including the person who asked | fe:clavia/intake/common.tsx "export const REQUEST_STATUSES" · fe:clavia/intake/common.tsx "the menu shows IS the status Update Field is sent" |
| feat.intake-work.scope.who-may | in | the move being refused when the person making it may not | a refusal that comes back as a successful call is the way this goes wrong, and the Legal automations refuse that way on purpose: each says no with an HTTP 200 of its own shape, which the wrappers turn into a throw. What none of them refuses on is who is acting. The superseded `LB \| intake.*` automations resolved an acting member and refused when they could not act; Update Field and Add Note take the caller's user id from the platform, write the change and record whom they wrote it as, and no authority test has been written in place of the one that went | fe:data/intakeActions.ts "WHO ACTS is the signed-in user" · fe:data/intakeActions.ts "THE LEGAL AUTOMATIONS DO NOT SAY NO WITH" |
| feat.intake-work.scope.tabs | in | the five tabs: an AI overview, the documents, the stored details, the deal team, and the activity timeline | they are the five questions a lawyer picking the request up asks in order | fe:clavia/intake/RequestPage.tsx "['team', 'Deal Team']" |
| feat.intake-work.scope.say | in | the things you can post, kept apart on purpose: legal posts an internal note that stays inside legal, and the person who asked replies from their own view. Since LB-318 legal has no Reply / Internal note switch: every post from legal is a note, and a note that names the requester or a non-legal stakeholder reaches that person under Messages (legal-activity.legal-intake-add-note.r.a-note-reaches-the-people-it-names), where they may reply to it. The superseded layer had a third, a comment for legal, and LB-72 left the thread with two | posting an internal note where the requester can read it cannot be taken back | pm:answers.md "every post from this box is an internal note" · fe:data/intakeActions.ts "Those are the only two kinds the automation knows" |
| feat.intake-work.scope.activity | in | one timeline holding the original message, everything Clavia did, the requester's replies, and legal's own notes, each with the channel it came through | it is the only honest answer to why a request is where it is | pm:request-2026-10-28.md "everything Clavia did" |
| feat.intake-work.scope.summary | in | the AI overview saying who needs what and why, how long there is, the latest document, what is still needed from the requester, and their last message | it is what makes a request pickupable by somebody who has not read the thread | pm:request-2026-10-28.md "An AI summary covering who needs what and why" |
| feat.intake-work.scope.summary-is-wrong | in | the overview never asking for something the request already carries | in the walkthrough it asked Roger for a purpose that had been given, which makes the whole summary untrustworthy | pm:request-2026-10-28.md "even though the purpose was" |
| feat.intake-work.scope.status-vs-activity | in | the status, the requester's own page and the timeline never contradicting each other | in the walkthrough the status said nobody had picked it up while the timeline said Clavia already had | pm:request-2026-10-28.md "The status contradicted the activity" |
| feat.intake-work.scope.ask-clavia | in | asking Clavia a question about this one request from a box on its page | the alternative is pasting the request into a general chat and losing the link | fe:clavia/intake/RequestPage.tsx "const askClavia = () =>" |
| feat.intake-work.scope.prototype-controls | in | an assignee picker, Delete Request, a Cancelled status, and Add a stakeholder on the deal team, each written as a target the app has still to reach | dec.2026-10-28.prototype-is-the-target: the prototype has all four, and all four have since been reached — LB-72 gave the request page an assignee picker through Update Field and made Cancelled a status the store keeps and the control offers, LB-92 built Add a stakeholder on the Deal Team tab through Change Deal Team, and LB-134 built Delete Request as the hard delete dec.2026-10-28.delete-is-a-hard-delete settles. LB-138 had repointed both screens at the reversible `removed` flag for a time (dec.2026-10-30.delete-is-reversible-for-now, since superseded by the PM's "Both permanent"); since 2026-11-04 LB-336 has both call the hard delete again, for a legal admin only, with no Undo | fe:clavia/intake/common.tsx "Give a request to someone, through Update Field" · fe:data/intakeActions.ts "export function useDeleteRequest()" · fe:clavia/intake/RequestPage.tsx "const { deleteRequest, isPending: deleting } = useDeleteRequest()" |
| feat.intake-work.scope.share | out | Share on the request's own menu | out of scope this run: the PM named it in the walkthrough, but dec.2026-10-28.prototype-is-the-target's own list does not, no control row carries it, and what it would share with whom is a Settings question. Copy link, beside it in the same menu, is what the app has instead | pm:request-2026-10-28.md "Open Requester View, Share, Copy Link" |
| feat.intake-work.scope.document-panel | out | the document beside the request, its versions, download, Email with Outlook and Open in Word | out of scope this run, with feat.intake-documents: sending is a message with nothing behind it and Open in Word writes a plain text file | fe:clavia/intake/RequestPage.tsx "Email with Outlook" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.intake-work.step.open | open the request from the list | screen.intake-list.row-open | n/a: it opens a page and writes nothing |
| feat.intake-work.step.read-summary | read the overview to see what is needed | screen.request-page.tab-overview | n/a: it switches a tab and writes nothing |
| feat.intake-work.step.open-status | open the status menu in the header | screen.request-page.status-button | n/a: it opens the menu that holds the statuses |
| feat.intake-work.step.move-status | pick Drafting to take it on, Negotiation or Out for signature as the work moves, Waiting while the requester answers, or Signed at the end | screen.intake-list.status-option | obj-lb-request.lb-intake-change-status |
| feat.intake-work.step.cancel | pick Cancelled on a request that is being dropped rather than finished | screen.request-page.status-option-cancelled | obj-lb-request.lb-intake-change-status |
| feat.intake-work.step.pick-reply | gone (LB-318): legal no longer chooses a reply the requester will read; a note that names the requester reaches them instead | screen.request-page.say-reply | n/a: the switch is gone |
| feat.intake-work.step.pick-comment | or a comment that only legal reads | screen.request-page.say-comment | n/a: it picks what the composer will post |
| feat.intake-work.step.pick-note | gone (LB-318): there is nothing to pick; legal's post is always an internal note | screen.request-page.say-note | n/a: the switch is gone |
| feat.intake-work.step.write | type it in the composer and press Enter | screen.request-page.say-box | obj-lb-request-activity.lb-intake-post-activity |
| feat.intake-work.step.say | or press the send button beside the composer | screen.request-page.say-send | obj-lb-request-activity.lb-intake-post-activity |
| feat.intake-work.step.assign | hand it to a named lawyer | screen.request-page.assignee-option | obj-lb-request.assign |
| feat.intake-work.step.add-stakeholder | add somebody who needs to take part in it without owning it, which from 2026-10-28 means reading and replying as freely as the person who asked | screen.request-page.add-stakeholder | obj-lb-request.add-stakeholder |
| feat.intake-work.step.delete | delete the request | screen.request-page.more-delete | obj-lb-request.delete |
| feat.intake-work.step.ask-clavia | ask Clavia about this request: since LB-81 the box goes to the real agent's screen for this request, not to a master-chat conversation | screen.request-page.ask-clavia | n/a: the box starts no action this book has a page for. It navigates to `/intake/<request key>/ask` with the typed question in the address, which is the Clavia Intake agent's own screen under dec.2026-10-29.submit-with-ai-opens-the-agent; what it stopped doing is chat-thread.start.r.a-request-page-ask-leaves-this-surface |

## 4. Work with no screen
None: every write on this page is started by a person at it; Clavia's own entries on the timeline are written by the actions above.

## 5. Targets
| target | why it matters here |
|---|---|
| target.intake-acknowledge | the thread the acknowledgement started is the same thread a reply goes back to |

## 6. Slices
None: no slice is written yet; the slices page is not part of the 2026-10-28 run.

## 7. Questions about scope
None: every scope row on this page is settled. The four controls the live page does not have are in, as targets, under [dec.2026-10-28.prototype-is-the-target](../decisions/dec.2026-10-28.prototype-is-the-target.md); the depth of full is [dec.2026-10-28.intake-depth](../decisions/dec.2026-10-28.intake-depth.md).
