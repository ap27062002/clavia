---
id: feat.template-review
kind: feature
title: Share, comment and suggest
part: part-3-templates
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.requester, actor.clavia]
load: [q.feat-template-review-load-and-cost]
cost: [q.feat-template-review-load-and-cost]
---

# Share, comment and suggest

## 1. Job
When a template needs other eyes before it is published, I want to share its draft with the people who should shape it, let them comment and suggest changes, and accept or reject each suggestion myself, so the wording that goes out is the one its owner approved.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.template-review.scope.share | in | Share, from the row ⋯ and the page header, for the owner, a Legal Admin or an Editor on the template (legal-template.share.r.who-may), opens the Share dialog, as Playbook's, with Copy link. Anyone in the company, Legal or Non-legal, is added by name as Editor (suggests and comments, in Clavia and in Word) or Commenter (reads the draft and comments, in Clavia only). The owner is listed first and cannot be removed; a removal takes access away at once | sharing decides who sees and works on a draft; a published template is seen by everyone whatever the sharing | pm:request-2026-11-26-templates.md "Removing someone takes their access away at once." · pm:request-2026-11-26-templates.md "sharing decides who sees and works on the **draft**." |
| feat.template-review.scope.one-share-list | in | list Share and the template chat's share are one list: a chat Admin or Contributor shows as Editor, an Editor shows in the chat as Contributor, and Commenter is the same in both. Where the one list is kept is q.legal-template-where-the-share-list-lives | two lists that disagree would let someone in through one and not the other | pm:request-2026-11-26-templates.md "List Share and chat share are one list." |
| feat.template-review.scope.comments | in | the Comments pane: + Comment on the whole template, a Comment button on selected words, the All, Open and Resolved tabs with counts, threads with replies, and Resolve, Reopen and Delete thread. Comments are seen by everyone who can see the template; a thread whose words were changed away stays with nothing lit | comments are how a Commenter takes part, and how anyone asks about a clause | pm:request-2026-11-26-templates.md "**Comments are visible to everyone** who can see the template." · pm:request-2026-11-26-templates.md "In Templates (Recommended)" |
| feat.template-review.scope.suggested-changes | in | every change an Editor makes, typed in Clavia, made in Word in Reviewing, or asked of Clavia, is a suggested change and not a change to the draft. It shows the way Word shows tracked changes, as in Intake; one asked of Clavia reads <Editor> via Clavia. Field and detail changes are suggestions too. A suggestion whose text the owner changed since stays, marked so | an Editor shapes the wording without being able to change what is published | pm:request-2026-11-26-templates.md "is a **suggested change**, not a change to the draft." |
| feat.template-review.scope.who-sees-suggestions | in | every suggested change is seen by everyone who can see the draft, in Clavia and in its Word file, the way Word shows tracked changes; this replaces the request's "each Editor sees their own" (Hitansh Chandra, 2026-11-27, dec.2026-11-27.every-suggestion-is-seen-by-who-sees-the-draft) | the PM chose it, and it is a permission | pm:request-2026-11-26-templates.md "every tracked change is seen by everyone who can see the draft, in Word and in Clavia (this replaces" |
| feat.template-review.scope.accept-and-reject | in | the owner or a Legal Admin accepts or rejects a suggestion, following Intake's tracked changes once Intake settles them (q.legal-template-suggestion-accept-and-reject-follow-intake); the Editor sees the outcome in Activity. Publishing with suggestions waiting is allowed, with a warning | only the owner and Legal Admins change the draft itself | pm:request-2026-11-26-templates.md "Only the Owner and Legal Admins accept or reject." · pm:request-2026-11-26-templates.md "The Editor sees in Activity when a suggestion was accepted or rejected. No other notification." |
| feat.template-review.scope.notifications | out | notifications for suggested changes and comments; until then the Editor sees Activity only | later: section 15 of the request | pm:request-2026-11-26-templates.md "Notifications for suggested changes and comments." |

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
| feat.template-review.step.suggest | as an Editor, type in the wording; the typing becomes a suggestion | screen.template-page.wording | legal-template.update |
| feat.template-review.step.accept | accept a suggested change | screen.template-page.suggestion-accept | legal-template-suggestion.accept |
| feat.template-review.step.reject | reject a suggested change | screen.template-page.suggestion-reject | legal-template-suggestion.reject |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.template-review.work.word-review | an Editor's closed Reviewing session in Word comes back as their suggested changes | actor.editor-connector | legal-template-suggestion.create |
| feat.template-review.work.clavia-for-an-editor | a change an Editor asks of Clavia lands as their suggestion | actor.clavia | legal-template-suggestion.create |

## 5. Targets
None: sharing, comments and suggestions carry no numeric target yet, which the load question below asks for.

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
status: open
answer: none
```
