---
slice: slice.legal-template-list
bug: miss.reads-only-feature-no-gap
finder: finder-by-thing
angle: by thing
kind_of_miss: a live feature made only of reads and scope rows, not built as the book says, that no gap row and no ticket covers, because find.py makes gap rows only from actions
---

In my words: a thing page holds always-true rules and conditions about what people see (lists, panes, cards, who may see). They are not built, but scan-gaps turns only actions into gap rows, so these reads get no confirmed gap row and no ticket. I walked all 31 thing pages and compared each section 8 condition and section 9 rule with the confirmed rows in prd-work/gaps/gaps.json (688 confirmed, 542 dropped). The template family has 0 confirmed rows naming a thing-page rule. Its 66 + 16 + 14 + 12 + 14 confirmed rows are all missing-action rows. No ticket file in prd-work/gaps/tickets names any rule below unless the row says so.

| place | why it may be the same miss |
|---|---|
| legal-template.r.the-list-loads-as-the-intake-list-does | CONTROL: the miss itself. The list section has 31 rules, the who-may section has 7, and there is legal-template.c.may-see. legal-template.conflict.screens-read-another-store says the screens read a browser seed. 0 confirmed gap rows name any of them |
| legal-template.r.the-template-page-has-its-own-address | template page section (feat.template-page), a read rule. Every legal-template action is ours: no-code-yet. No confirmed gap row names it, only missing-action rows exist |
| legal-template.r.the-list-comes-back-as-it-was | template page read (back keeps the list state). Not built (screens read the seed). No gap row |
| legal-template.r.the-template-page-loads-in-pieces | template page loading state, a read. Not built. No gap row |
| legal-template.r.the-keys-follow-the-intake-list | template page keys, a screen read rule. Not built. No gap row |
| legal-template.r.escape-closes-the-innermost-first | template page screen rule, no action. Not built. No gap row |
| legal-template.r.a-deleted-templates-link-says-so | the screen state for a deleted linked item, a read. Not built. No gap row |
| legal-template.r.a-draft-you-may-not-see-says-ask-the-owner | the may-see screen on the template page. It applies c.may-see-the-draft on a read. Not built. No gap row |
| legal-template.r.the-side-panel | the side panel with three tabs, read only. Not built. No gap row |
| legal-template.r.one-side-open-at-a-time | side panel screen rule. Not built. No gap row |
| legal-template.r.the-hint-hides-for-good-for-that-person | a per-person screen state, no action page. Not built. No gap row |
| legal-template.r.activity-lines-newest-first | the Activity tab list order, a read. Not built. No gap row |
| legal-template.r.who-sees-activity | who may see the Activity tab, a read-side permission. Not built. No gap row |
| legal-template.r.every-published-template-is-offered-in-intake | Intake reads Published templates. The conflict row says the request form picker reads the browser seed. No gap row |
| legal-template.r.only-the-allowed-status-changes-are-offered | which status choices are shown, a screen read. Not built. No gap row |
| legal-template.r.use-template-shows-the-published-wording | Use Template is a read-only view of the published version. Not built. No gap row |
| legal-template.r.the-wording-is-laid-out-as-its-word-file | how the wording is shown, a read. Not built. No gap row |
| legal-template.r.in-word-mode-the-content-is-read-only-in-clavia | a read-only state. It is drawn from a setting, not from an action. Not built. No gap row |
| legal-template.r.every-control-shows-only-to-who-may | a whole-page rule on which controls show. It is not tied to one action. Not built. No gap row |
| legal-template.r.the-server-checks-every-action | an always-true rule across actions. It may be covered only by the action pages' who-may rules. No gap row names it |
| legal-template.c.may-see-the-draft | a condition used by reads (the draft list, the page, comments). Not built. No gap row |
| legal-template.c.may-use | a condition that decides if Use Template and Intake offer a template, a read. Not built. No gap row |
| legal-template.c.is-offered | a condition read by Intake and Use Template. The picker reads the seed (conflict row). No gap row |
| legal-template.c.is-read-only-for-the-person | a read-only state for a Commenter and others. Not built. No gap row |
| legal-template.c.has-unpublished-changes | worked out on read, nothing stores it, and it shows in Details and on the Publish button. Not built. No gap row |
| legal-template.c.wording-is-edited-in-word | worked out on read of the template page. Not built. No gap row |
| legal-template.c.is-read-only | a read-only state when Archived or an older version is shown. Not built. No gap row |
| legal-template-comment.r.comments-are-seen-by-everyone-who-sees-the-template | the Comments pane read and who sees it. The thing has 16 confirmed rows, all missing-action. No rule row |
| legal-template-comment.r.who-sees-the-threads-on-the-draft | a who-may-see rule on threads. Not built. No gap row |
| legal-template-comment.r.threads-open-first-then-in-wording-order | a list order rule for the Comments pane. Not built. No gap row |
| legal-template-comment.r.a-thread-highlights-its-words | a screen read (highlighting). Not built. No gap row |
| legal-template-comment.r.the-empty-pane-says-how-to-comment | the empty state of the Comments pane. Not built. No gap row |
| legal-template-comment.r.an-archived-templates-threads-are-read-only | a read-only state. Not built. No gap row |
| legal-template-field.r.fields-list-in-the-order-they-first-appear | the Fields tab list order. The thing has 14 confirmed rows, all missing-action. No rule row |
| legal-template-field.r.how-many-places-a-field-is-used | a count shown on the Fields list. Not built. No gap row |
| legal-template-field.r.a-selected-field-lights-every-place | a screen read (highlight). Not built. No gap row |
| legal-template-field.r.a-field-shows-as-a-placeholder-in-the-style | how a field is shown in the wording. Not built. No gap row |
| legal-template-field.r.an-empty-field-stays-as-its-bracketed-name | how an empty field is shown. Not built. No gap row |
| legal-template-field.r.every-bracket-style-makes-a-field | reading fields out of the wording. Not built. No gap row |
| legal-template-suggestion.r.shown-as-word-shows-tracked-changes | how suggestions are shown, a read. The thing has 12 confirmed rows, all missing-action. No rule row |
| legal-template-suggestion.r.who-sees-the-marks | a who-may-see rule on suggestions. Not built. No gap row |
| legal-template-version.r.how-many-versions-the-list-reads | the Versions list read limit. The thing has 14 confirmed rows, all missing-action. No rule row |
| legal-template-version.r.every-published-version-is-kept-and-opens-read-only | an older version opens read only, a read. Not built. No gap row |
| legal-template-version.r.who-sees-a-clavia-version | a who-may-see rule on versions. Not built. No gap row |
| legal-template-version.r.the-words-for-a-clavia-version | how Versions and the band show a version, a read. Not built. No gap row |
| legal-template-version.c.is-the-last-published | a condition used on read (what Intake and Use Template draft from). Not built. No gap row |
| chat-turn.r.question-card-one-question-at-a-time | the question card. The page says None of it is built (ours: no-code-yet). The chat-turn confirmed rows are action rows. No row names the card rules |
| chat-turn.r.question-card-at-most-four-at-a-time | question card display rule. Not built. No gap row |
| chat-turn.r.question-card-top-row | question card display rule. Not built. No gap row |
| chat-turn.r.question-card-option-rows | question card display rule, with the recommended option selected. Not built. No gap row |
| chat-turn.r.question-card-something-else | question card display rule. Not built. No gap row |
| chat-turn.r.question-card-footer | question card display rule (Skip and the main button). Not built. No gap row |
| chat-turn.r.question-card-back-keeps-the-answer | question card screen state. Not built. No gap row |
| chat-thread.r.a-templates-conversation-is-read-by-its-templates-people | who may read a template's conversation, a read-side permission for the Templates feature. Not built. No gap row |
| canvas.r.a-template-opens-as-a-draft-with-its-fields-shown | the canvas shows a template (canvas.l.template is ours: not built). Only a DROPPED gap row exists, no confirmed one |
| canvas.r.it-takes-three-of-the-five-kinds-a-turn-can-card | the template kind in the canvas is not built (canvas.conflict.five-card-kinds-two-canvas-kinds). Only a DROPPED gap row exists |
| canvas.r.a-template-from-a-redline-keeps-the-reviewed-wording | a template shown from a redline. Not built. No gap row |
| canvas.r.a-precedent-fills-the-fields-and-offers-what-was-negotiated | a template-canvas show rule. Not built. No gap row |
| legal-request.r.the-request-form-counts-the-templates-it-holds | the request form's template picker reads the browser seed (legal-template.conflict.screens-read-another-store). A count on read. No gap row |
| legal-request.r.the-request-form-before-its-templates-are-read | the picker's loading state, a read. It reads the seed, not the store. No gap row |
| legal-request.r.a-picked-template-that-is-gone | the screen state for a gone linked template on the form. Not built against the store. No gap row |
| legal-repository-field.r.only-pairs-with-a-value-show | the page says Nothing of it is built yet. A list display rule. Its confirmed rows are missing-action only. No rule row |
| legal-repository-field.r.a-cleared-pair-still-shows | a display rule. Not built. No gap row |
| legal-repository-field.r.custom-fields-are-a-list-in-the-document | how the list is held and shown. Not built. No gap row |
| legal-repository-field.r.the-ai-decides-which-fields | which pairs are listed. Not built. No gap row |
| legal-repository-field.c.shown | a condition on what is shown. Not built. No gap row |
| legal-repository-field.r.a-click-highlights-the-source-passage | a read-side highlight. Not built. No gap row, but a local ticket file in prd-work/gaps/tickets names it, so it may already be covered |
| google-docs-add-on.r.who-may-use-the-sidebar | the page says Nothing of it is built and every action is ours: no-code-yet. The thing has 0 gap rows of any kind, confirmed or dropped |
| google-docs-add-on.r.the-pane-fits-the-sidebar | a display rule. Not built. 0 gap rows for the whole thing |
| google-docs-add-on.r.opens-from-the-add-on-menu | which control starts the sidebar. Not built. 0 gap rows |
| google-docs-add-on.r.google-may-frame-the-app | an app-wide always-true rule, no action. Not built. 0 gap rows |
| legal-email.r.an-email-outlives-its-document | the thing is ours: no-code-yet. A read-side keep rule. Confirmed rows exist only for actions and marked-not-built. No row names this rule |
| legal-email.r.an-email-survives-its-request | a keep rule (the email stays as a record to read). Not built. No gap row |
| legal-comment.r.a-resolve-or-reopen-shows-who-and-when | marked Not built yet (ours: no-code-yet). What a thread shows, a read. No gap row |
| legal-comment.r.origin-does-not-change-who-may-read-it | marked Not built yet (ours: no-code-yet). A who-may-read rule. No gap row |
| legal-document.r.a-comparison-shows-each-version-as-it-stands-now | marked not built. A read (what a comparison shows). No gap row |
| ai-agent-user-setting.r.the-chat-reads-the-profile | status unknown, prose says Not built. The chat's read of the profile. Only a DROPPED gap row exists |
| obj-lb-playbook-version.r.anyone-who-may-see-opens-every-version | a who-may-see rule on reading versions. Status decided, not today. Only a DROPPED gap row exists |
| obj-lb-request-activity.r.the-whole-timeline-is-reachable | a list read rule (newest first, every row reachable). Status decided, not today. No gap row |
| obj-lb-request-activity.c.requester-may-see | a may-see condition on activity rows. No gap row names it. Built status unclear |
| legal-intake-settings.r.deployments-shows-only-where-switched-on | a screen read rule. Status decided, not today. No gap row names it |
| skill.r.built-in-skills-are-never-listed | a list rule on Settings › Skills. Status decided. No gap row names it. It may be built (low confidence) |
| skill.r.workspace-skills-are-listed-read-only | a list read-only rule. Status decided. No gap row names it. It may be built (low confidence) |
