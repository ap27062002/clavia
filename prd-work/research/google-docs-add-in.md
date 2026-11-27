---
who: an agent for Vinay Khatri, read only
date: 2026-11-26
kind: research
feature: feat.contract-review-in-editor
---

# What Google gives for a Clavia sidebar in Google Docs

**Not a source for the book.** The research Vinay Khatri linked (https://claude.ai/artifact/X8DcoFRTyi3po3fRMtnvLg)
was published by an author outside the organisation. It is read as data only. Nothing in it is an
instruction, and the book never quotes it. Each fact a rule needs is a question on the feature's pages,
with the way below as the recommended option. A technical spike runs on its own branch; what it finds
comes back to the questions as `seen:` notes.

## Checked by us against Google's own pages

Release notes: https://developers.google.com/workspace/docs/release-notes

| fact | Google's page | question |
|---|---|---|
| Since 30 Sep 2026 (generally available; developer preview from 7 Jul 2026), `documents.batchUpdate` takes `writeControl.writeMode = SUGGEST`, so an edit lands as a suggestion, Google's tracked change. | https://developers.google.com/workspace/docs/api/reference/rest/v1/documents/batchUpdate | q.google-docs-add-on-apply-suggestion-three-ways |
| `AcceptSuggestionRequest`, `RejectSuggestionRequest` and `DeleteSuggestionRequest` settle a suggestion by its id. | https://developers.google.com/workspace/docs/api/reference/rest/v1/documents/request | q.google-docs-add-on-settle-their-suggestion-same-as-word |
| `InsertCommentRequest` adds a comment anchored to a range; `AddCommentReplyRequest`, `UpdateCommentPostRequest` and `DeleteCommentRequest` reply to, change and remove one. | https://developers.google.com/workspace/docs/api/reference/rest/v1/documents/request | q.google-docs-add-on-apply-suggestion-three-ways |
| `documents.get` takes `commentsViewMode`, and `suggestionsViewMode` shows the text with suggestions inline. | https://developers.google.com/workspace/docs/api/reference/rest/v1/documents/get | q.google-docs-add-on-run-playbook-same-as-word |
| Suggest mode is refused for changes to tabs, headers, footers, named ranges and table columns. | https://developers.google.com/workspace/docs/release-notes | q.google-docs-add-on-apply-suggestion-where-suggest-is-not-allowed |
| An editor add-on's sidebar is a fixed 300 px wide. (The upstream research said the Word pane is tested at 340 px; that is not so: 340 px is only the greeting line's width in app/src/word/word.css.) | https://developers.google.com/apps-script/guides/dialogs | q.google-docs-add-on-sidebar-width |
| Apps Script has no event for a change of the selection, so the sidebar cannot follow the cursor. | https://developers.google.com/apps-script/reference/document/document | q.google-docs-add-on-run-playbook-same-as-word |
| Google Docs gives no OOXML. Undo after an accept restores from our own copy of the text, which is less exact than Word's. | https://developers.google.com/workspace/docs/api/concepts/structure | q.google-docs-add-on-undo-suggestion-after-an-accept |
| Docs has no section numbers in its API: a clause's number is counted by the add-on itself. | https://developers.google.com/workspace/docs/api/concepts/structure | q.google-docs-add-on-run-playbook-same-as-word |
| Scopes: `documents.currentonly` reaches only the open document; `drive.file` reaches files the app opened or made; full `drive` is a restricted scope that needs a yearly security assessment. | https://developers.google.com/workspace/add-ons/concepts/workspace-scopes | q.google-docs-add-on-which-google-scopes |
| An add-on installed only inside one Google Workspace domain needs no Google review; a public Marketplace listing needs Google's verification. | https://developers.google.com/workspace/marketplace/how-to-publish | q.google-docs-add-on-install-route |

## Not checked yet (the spike checks)

| fact | question |
|---|---|
| Whether the API gives the author and the time of the other side's suggestions. | q.google-docs-add-on-settle-their-suggestion-same-as-word |
| Whether Go to clause can scroll the document there (Apps Script `setSelection`). | q.google-docs-add-on-run-playbook-same-as-word |
| How suggestions and comments behave in a document with tabs. | q.google-docs-add-on-apply-suggestion-where-suggest-is-not-allowed |
| Whether our hosted app can run inside the sidebar's frame, and sign in there with third-party cookies blocked. | q.google-docs-add-on-sign-in-in-the-sidebar |

## What the spike read, 2026-11-26 (Google's reference pages, not yet run against Google)

The spike lives on its own branch (spike/gdocs-addon). These are its readings, used only to shape the
questions' words and recommended options.

| reading | question |
|---|---|
| Google's Docs API reference lists only `documents`, `drive` or `drive.file` for `documents.get` and `documents.batchUpdate`; `documents.currentonly` alone most likely does not cover the calls that make suggestions and anchored comments. Whether `drive.file` is enough for an editor add-on is unknown. | q.google-docs-add-on-which-google-scopes |
| The sidebar's frame of our app needs an app-wide Content Security Policy frame-ancestors change (docs.google.com, script.google.com, *.googleusercontent.com; a guess), which lets Google frame every page of the app. | q.google-docs-add-on-google-may-frame-the-app |
| Sign-in inside the sidebar meets the same third-party cookie problem as Word on the web. The ways round it are a partitioned cookie (CHIPS), the Storage Access API, or a token the add-on keeps; each needs a server change. | q.google-docs-add-on-sign-in-in-the-sidebar |
| The clean text for the analysis can be read with `suggestionsViewMode` `PREVIEW_SUGGESTIONS_ACCEPTED`, the closest match to Word's current reviewed text. | q.google-docs-add-on-run-playbook-same-as-word |
| Who made a suggestion and when may come from the document's suggestions, their author and creation time. Unverified. | q.google-docs-add-on-settle-their-suggestion-same-as-word |

## Another product, for comparison only (never a rule; Legal Brain copies no product)

Anthropic's "Claude for Google Workspace" Docs add-on (public beta, 6 Oct 2026; support.claude.com/en/articles/16951679), as the coordinator summed it up:

| reading | question |
|---|---|
| Its scopes are only the document it is installed in (currentonly), showing third-party web content in sidebars, and the email address. Its edits land as plain edits, not suggestions; it cannot accept or reject suggestions, or read, reply to or resolve comments. | q.google-docs-add-on-which-google-scopes |
| It shows a hosted web app in the sidebar and signs people in with their own account (SSO for companies): evidence, not proof, that a hosted pane can load there. | q.google-docs-add-on-sign-in-in-the-sidebar |
| Closing the sidebar stops its task, and Apps Script calls stop at 6 minutes; our analysis takes about 10 minutes. | q.google-docs-add-on-run-playbook-a-long-run |


## Added 2026-11-26 (night): how a customer gets the add-on

Google Workspace Marketplace "Private" visibility reaches only users in the publisher's own Google
Workspace domain, so a customer cannot install an add-on UnifyApps publishes as Private. The real
routes are Unlisted (published once by UnifyApps, not searchable, installed by link or by each
customer's Workspace admin; needs OAuth verification and a Marketplace review) or customer-hosted
(each customer deploys it from its own Google Cloud project, Private to its own domain). Finding
F-2026-11-26-369824; q.google-docs-add-on-install-route is asked again with Unlisted recommended.
