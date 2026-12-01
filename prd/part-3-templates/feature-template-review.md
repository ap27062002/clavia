---
id: feat.template-review
kind: feature
title: Share, comment and suggest
part: part-3-templates
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.requester, actor.clavia]
load: [target.template-review-load]
cost: [cost.template-review-plain-call, cost.template-review-clavia-call]
---

# Share, comment and suggest

## 1. Job
When a template needs other eyes before it is published, I want to share its draft with the people who should shape it, let Editors change it directly and Commenters comment, and accept or reject each change tracked in Word myself, so the wording that goes out is the one its owner approved.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.template-review.scope.share | in | Share, from the row ⋯ and the page header, for the owner, a Legal Admin or an Editor on the template (legal-template.share.r.who-may), opens the Share dialog, as Playbook's, with Copy link. Anyone in the company, Legal or Non-legal, is added by name as Editor (changes the draft directly, in Word and in Clavia, and comments) or Commenter (reads the draft and comments, in Clavia only, with no Open in Word). The owner is listed first and cannot be removed; a removal takes access away at once | sharing decides who sees and works on a draft; a published template is seen by everyone whatever the sharing | pm:request-2026-11-26-templates.md "Removing someone takes their access away at once." · pm:request-2026-11-26-templates.md "sharing decides who sees and works on the **draft**." · pm:request-2026-11-26-templates.md "Lets change the permissions of Editor, they would be able to edit in word as well as Clavia." · pm:request-2026-11-26-templates.md "The commenter would only be able to see in Clavia, with open in word either not visible or staying disabled." |
| feat.template-review.scope.one-share-list | in | list Share and the template chat's share are one list: a chat Admin or Contributor shows as Editor, an Editor shows in the chat as Contributor, and Commenter is the same in both. The one list is kept as the conversation's chat share (dec.2026-11-29.the-template-share-list-is-the-chat-share) | two lists that disagree would let someone in through one and not the other | pm:request-2026-11-26-templates.md "List Share and chat share are one list." |
| feat.template-review.scope.comments | in | the Comments pane: + Comment on the whole template, a Comment button on selected words, the All, Open and Resolved tabs with counts, threads with replies, and Resolve, Reopen and Delete thread. Comments are seen by everyone who can see the template; a thread whose words were changed away stays with nothing lit | comments are how a Commenter takes part, and how anyone asks about a clause | pm:request-2026-11-26-templates.md "**Comments are visible to everyone** who can see the template." · pm:request-2026-11-26-templates.md "In Templates (Recommended)" |
| feat.template-review.scope.suggested-changes | in | a suggested change is a tracked change made in Word while someone has Track changes on, by whoever made it, the owner, a Legal Admin or an Editor; it waits, and is not a change to the draft. Clavia's own editor has no Track changes, so nothing typed in Clavia mode is a suggestion (dec.2026-12-02.no-track-changes-in-the-clavia-editor). No change is a suggestion because of who made it: an Editor's typing, field, detail and name changes, and every change asked of Clavia, go into the draft directly (dec.2026-11-27.editors-edit-the-draft-directly). Only wording is suggested. It shows the way Word shows tracked changes, as in Intake. A suggestion whose text was changed since stays, marked so | Word's own tracked changes are how people propose wording, and the PM trusts Word as it is | pm:request-2026-12-02-templates-no-track-changes-in-clavia-and-plain-tabs.md "Showing button is not the correct way, please update that in PRD, remove the button from there" · pm:request-2026-11-26-templates.md "is a **suggested change**, not a change to the draft." · pm:request-2026-11-26-templates.md "Direct edits, no suggestions" · pm:request-2026-11-26-templates.md "suggested changes then come only from Word's own tracked changes when someone turns them on" · pm:request-2026-11-26-templates.md "Trust Word as it is" |
| feat.template-review.scope.who-sees-suggestions | in | every suggested change is seen by everyone who can see the draft, in Clavia and in its Word file, the way Word shows tracked changes, whoever made it; this replaces the request's "each Editor sees their own" (Hitansh Chandra, 2026-11-27, dec.2026-11-27.every-suggestion-is-seen-by-who-sees-the-draft) | the PM chose it, and it is a permission | pm:request-2026-11-26-templates.md "every tracked change is seen by everyone who can see the draft, in Word and in Clavia (this replaces" |
| feat.template-review.scope.accept-and-reject | in | in Clavia, only the owner or a Legal Admin accepts or rejects a suggestion, and only in Clavia mode; in Word mode Clavia offers no Accept or Reject, and whatever Word lets anyone do there (switch tracking, accept, reject) counts and comes back (dec.2026-11-27.word-is-trusted-as-it-is). It follows Intake's tracked changes once Intake settles them (q.legal-template-suggestion-accept-and-reject-follow-intake); the suggestion's author sees the outcome in Activity. Publishing with suggestions waiting is allowed, with a warning | in Clavia, accept and reject stay with the owner and Legal Admins; in Word, Word decides | pm:request-2026-11-26-templates.md "Only the Owner and Legal Admins accept or reject." · pm:request-2026-11-26-templates.md "The Editor sees in Activity when a suggestion was accepted or rejected. No other notification." · pm:request-2026-11-26-templates.md "accept and reject stay with the owner and Legal Admins." · pm:request-2026-11-26-templates.md "in Word mode the template's content in Clavia (wording, fields, placeholders, suggestions) is read only" · pm:request-2026-11-26-templates.md "Trust Word as it is" |
| feat.template-review.scope.notifications | out | notifications for suggested changes and comments; until then a suggestion's author sees Activity only | later: section 15 of the request | pm:request-2026-11-26-templates.md "Notifications for suggested changes and comments." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.template-review.step.add-person | add a person in the Share dialog | screen.template-share-dialog.add-person | legal-template.share |
| feat.template-review.step.role | make an Editor a Commenter | screen.template-share-dialog.role-option | legal-template.share |
| feat.template-review.step.remove | remove a person from the share list | screen.template-share-dialog.remove | legal-template.share |
| feat.template-review.step.copy-link | copy the template's link | screen.template-share-dialog.copy-link | n/a: it copies the address and writes nothing |
| feat.template-review.step.comment | send a comment on selected words | screen.template-comments.comment-send | legal-template-comment.add |
| feat.template-review.step.reply | reply in a thread | screen.template-comments.reply-send | legal-template-comment.reply |
| feat.template-review.step.resolve | resolve a thread | screen.template-comments.thread-resolve | legal-template-comment.resolve |
| feat.template-review.step.reopen | reopen a resolved thread | screen.template-comments.thread-reopen | legal-template-comment.reopen |
| feat.template-review.step.delete-thread | delete a thread | screen.template-thread-delete-dialog.delete | legal-template-comment.delete |
| feat.template-review.step.suggest | open the template in Word, turn Track changes on there and change the wording; the tracked change becomes a suggestion | screen.template-page.open-in-word | legal-template.open-in-editor |
| feat.template-review.step.accept | accept a suggested change, in Clavia mode, as the owner or a Legal Admin | screen.template-page.suggestion-accept | legal-template-suggestion.accept |
| feat.template-review.step.reject | reject a suggested change, in Clavia mode, as the owner or a Legal Admin | screen.template-page.suggestion-reject | legal-template-suggestion.reject |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.template-review.work.word-review | a change made in Word with Track changes on, by whoever made it, comes back as their suggested change, live or when the session closes | actor.editor-connector | legal-template-suggestion.create |
| feat.template-review.work.clavia-for-an-editor | a change an Editor asks of Clavia goes into the draft and saves a version, as anyone's ask does, and is never a suggestion | actor.clavia | legal-template.start-editing-with-chat |

## 5. Targets
| target | why it matters here |
|---|---|
| target.template-review-load | Sharing, comments and suggested changes on templates carry their expected use with no call refused or queued for load: 20 people at once; 500 calls a day; the cost of one is cost.template-review-plain-call and cost.template-review-clavia-call (dec.2026-11-29.template-review-load-and-cost) |

## 6. Slices
None: no slice exists for review work yet.

## 7. Questions about scope
Depth: full, as for every Templates feature (dec.2026-11-26.templates-depth).

```question
id: q.feat-template-review-load-and-cost
blocks: [feat.template-review]
ask: How many people share, comment on and suggest changes to templates at once, how many such calls a day, and what may one cost? A suggestion asked of Clavia is a model call; a comment or a share is a row written. The request gives no number.
options: [20 people at once, 500 calls a day, a plain call under 0.1 cent and one through Clavia under 5 cents; 100 people at once, 5000 calls a day, a plain call under 0.5 cent and one through Clavia under 20 cents]
recommended: 20 people at once, 500 calls a day, a plain call under 0.1 cent and one through Clavia under 5 cents
default_if_no_answer: 20 people at once, 500 calls a day, a plain call under 0.1 cent and one through Clavia under 5 cents
door: two-way
level: main
who: [engineering]
status: answered
answer: the recommended option, Vinay Khatri on 2026-11-29 - pm:answers.md "20 people at once, 500 calls a day, a plain call under 0.1 cent and one through Clavia under 5 cents". Carried by dec.2026-11-29.template-review-load-and-cost
```
