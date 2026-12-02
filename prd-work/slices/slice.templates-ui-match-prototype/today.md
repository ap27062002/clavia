---
slice: slice.templates-ui-match-prototype
kind: today
from: request
book: prd
as_built: same as book for behaviour; screens drawn differently from the screens source
inventory: prd-work/inventory.json
reader: templates-ui-match
made_at: 2026-12-01T00:00:00Z
status: draft
slice_kind: bug
book_change: none (the book is right; the code drew the screens differently)
---

# Today: the Templates screens do not look like the prototype the book quotes

Read on branch templates-ui-match, off origin/main (ec3caf103).

## 1. The ask
> currently the UI of templates that we have implemented and in the given artifact or prototype and PRD is
> completely different there are so many UI inconsistency so please i want you to to go through the complete
> templates PRD and prototype and match it exactly

(Harshal Kotti, in chat, 1 Dec 2026.) The screens source is the prototype the book quotes
(`proto:src/template-new.js`, the Templates part of `prototype/src/modules.js`, `template-chat.js`), deployed at
https://clavia-ten.vercel.app/#templates, named in pm:request-2026-11-26-templates.md "this is the vercel link
which has the design for templates".

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.templates-list | part-3-templates | follows | toolbar, row, status, menus, empty and no-results states drawn differently | t.01 |
| screen.template-page | part-3-templates | follows | page frame, header, side tabs, sheet, placeholders drawn differently | t.02, t.03 |
| screen.template-page.version-band | part-3-templates | follows | band drawn differently | t.02 |
| screen.template-page.tab-activity | part-3-templates | follows | activity drawn as a plain list, not the timeline | t.02 |
| screen.template-page.hint | part-3-templates | follows | tip bar width and close drawn differently | t.03 |
| screen.template-page.share | part-3-templates | follows | share dialog not laid out as Playbook's | t.04 |
| screen.template-page.suggestion-mark | part-3-templates | follows | marks drawn in purple, not the redline look | t.04 |
| screen.template-page.edit-with-chat | part-3-templates | follows | button missing on server templates; quill icon | t.05 |
| screen.template-page.create-draft | part-3-templates | follows | Use Template sheet not paged, blanks unbracketed | t.06 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/templates/list/* | n/a | n/a | yes | the list page, toolbar, menus, dialogs |
| fe:clavia/templates/page/PageShell.tsx, header/*, SidePanel.tsx | n/a | n/a | yes | the template page frame, header and side panel |
| fe:clavia/templates/page/editor/*, fields/*, placeholders/* | n/a | n/a | yes | the sheet, the Fields tab, placeholder style |
| fe:clavia/templates/page/review/* | n/a | n/a | yes | comments, share, suggestion marks |
| fe:clavia/templates/use/* | n/a | n/a | yes | Use Template |
| fe:clavia/templates/chat/* | n/a | n/a | yes | create page, describe cards, upload and extract dialogs, Edit with Chat |

## 4. Claims
- t.01: the list's right-side icons ran group-by, columns, search; owner names were cut ("Hitansh Cha…"); the status icon sat 1.2px high; "+ Add" took a shared style.
- t.02: the template page showed a "Published · type · v1 ···" line (the prototype dropped it on 19 Nov), a "‹ Templates" link and upper-case "FIELDS (5) DETAILS ACTIVITY" labels in the side panel, no card frame, no ✕, no fold knob, no resizable side.
- t.03: the sheet was one card, not Letter pages; placeholders were full black with no letter-height band.
- t.04: the comments pane was ~480px and in the wrong column; quotes were purple and cut to one line; share was one screen.
- t.05: `EditWithChatButton` returned nothing for server templates because `can('edit-with-chat')` had no server right.
- t.06: the Use Template sheet was not paged and showed blanks without the template's brackets.

## 5. Why the book missed it
The book did not miss it: it names these screens and quotes the prototype for them. The code drew its own
versions. Code error. Where the book and the prototype disagree (icon order, tab counts, the Download label,
row ⋯ items, delete with a dialog), the code follows the book and the PR lists each for the PM.

## 6. Front-end behaviour brought back to the book (second pass)
| rule | was | now |
|---|---|---|
| legal-template.r.search-matches-name-type-owner-description-and-language | fast typing lost letters; "a", backspace, "a" wrote nothing | waits 300 ms, keeps every letter, writes each change |
| legal-template.r.an-added-filter-left-empty-goes, r.the-list-comes-back-as-it-was | closing a menu could overwrite the remembered list state | writes only a real change, from the newest state |
| legal-template-comment.reply.r.two-people-on-one-thread | a reply on a just-resolved thread was refused | the reply is added, the thread stays Resolved, "This thread was changed a moment ago." |
| legal-template.share.r.a-share-changes-only-the-list | a part-way invite kept everyone picked | the saved people leave the picked list |
| legal-intake-settings.set-template-edit-mode.r.word-mode-needs-sharepoint | a dropped SharePoint turned Word mode into Clavia mode (`who.ts` isWordMode) | Word mode follows the setting; content stays read only; Open in Word asks to sign in |
| legal-template.open-in-editor.r.with-no-sharepoint-open-in-word-asks-to-sign-in | Open in Word downloaded the file | asks to sign in to SharePoint, writes nothing |
| legal-template.fill-with-clavia.r.never-overwrites-a-typed-value-without-asking, r.says-what-it-filled-and-what-is-empty, r.a-precedents-effective-date-is-asked | fill overwrote typed values silently | says what it filled, asks before overwriting, asks for the date |
| legal-template.make-a-draft.r.the-typed-values-are-cleared | values stayed after Create Draft | cleared |
| publish.r.the-draft-as-it-stands-at-the-press | publish could miss typing not yet saved | flushes and waits for the save first |
| set-detail.r.read-only-details-take-no-change | the server read-only flag was not checked | checked |
| legal-template-field.add.r.who-may | a closing bracket made a field without the add check | checked |
| chat-turn.r.question-card-option-rows, r.question-card-keys, r.question-card-typing-answers-the-current-question | first option preselected; typed words ignored by the card | nothing preselected without a recommendation; keys 1–4 and Enter; typed words answer the card |
| chat-turn.r.a-failed-step-offers-try-again | a failed turn showed a toast | "Something went wrong. Nothing was changed." with Try again |
| start-extracting.r.renaming-a-file-changes-nothing | rename reached the run | rename stays in the dialog |
| edit-with-chat who_may (legal-admin, lawyer, requester) | button hidden on server templates; panel and engine used other checks | button, panel, box and engine use the same rights |

Backend owed (not built here): versions paging, Share server call, Word open/reclaim for server templates,
reading attached PDF/DOC, reply on a resolved thread on the server, the edit-mode setting on the server, the
column choice per person on the server, the delete-failed notice. Proof row
`proof.template-open-in-word-with-no-sharepoint-downloads-and-writes-nothing` still tests the removed download
fallback and needs rewriting through write-prd.
