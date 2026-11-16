---
slice: slice.lb-863-waiting-tab
bug: bug.waiting-tab-about-blank
finder: by-step-kind
angle: by step kind
kind_of_miss: a control opens a new tab or waits on a slow call, and the book never says what the person sees while it waits or when it fails
---

In my own words: a step hands off to an outside service (DocuSign, SharePoint/Word, Outlook, a platform
connect page, a file picker) or runs a long server job (a .zip, a Word copy, an AI answer), and the book
says only where the person ends up, never what is on screen while the call runs or after it fails half way.

Walked: every action page in prd/part-*/ whose step kind is a handoff, open in an editor, connect, picker,
download/export, AI generate or run a review; and the screen rows that start them.

| place | why it may be the same miss |
|---|---|
| legal-request.r.the-send-hands-the-documents-to-docusign | the rule says the app "shall take the person to DocuSign's own prepare-and-send page" and has cases [outside] only; the change note fixed the screen row, the rule itself still names no wait state and no failure |
| legal-request.x.the-handoff-opens-docusigns-page | the example of the handoff shows only the happy landing on DocuSign; no example of the 9 to 40 s wait or a handoff that fails |
| legal-request.r.a-send-shows-the-working-card | the working card describes the old in-dialog send (Preparing, Placing fields, Sending to every signer); it does not say how it fits the handoff, where the wait is in a new tab |
| legal-email.create.r.the-handoff-opens-a-draft-in-outlook | "open a draft in Outlook" with cases [outside]; no word on the wait while Graph makes the draft and uploads attachments |
| legal-email.create.r.a-failed-handoff-leaves-no-orphan-draft | says keep the modal open with an inline error, but never says what becomes of the new tab already opened at the press |
| legal-email.create.r.a-second-handoff-at-once-is-refused | a handoff "in flight" is named, but not what either the modal or the tab shows while it is in flight |
| legal-email.create.t.open-in-outlook | the plain-words test says "opens it in a new tab" and checks no waiting or failed state |
| screen.request-document-artifact.email-outlook | the same Outlook handoff from the artifact panel header; its row names no wait or failure (the change note touched only screen.request-page.email-review-open-in-outlook) |
| screen.request-document-artifact.open-in-word | a sibling Open in Word in the artifact panel, calling legal-document.open-in-editor; the change note did not touch it, and its row says nothing of the tab or the wait |
| legal-document.open-in-editor.t.menu-item | the test says "opens the document's one SharePoint file in a new tab" with no waiting page or failure check |
| legal-document.open-in-editor~kind.legal-document-editor.sharepoint | the step-kind row answers "n/a: not a wait state ... taken straight into the opened file, in a new tab", the exact assumption the bug disproved |
| legal-document.open-in-editor.r.a-documents-file-is-made-once | the first open makes the request folder and the file (the slow path), yet no rule says what shows meanwhile |
| legal-document.open-in-editor.k.call-fails | the call-fails case points only at the folder-rollback question, not at what the person sees when the open fails |
| legal-document.open-in-editor.r.no-editor-connected-falls-back-to-download | the fallback switches a new-tab open into a download; no word on what the already-open tab does then |
| legal-template.open-in-editor~kind.legal-template-editor.sharepoint | the template twin of the same row: "n/a: not a wait state", opens "in a new tab with nothing left pending" |
| legal-template.open-in-editor.r.a-templates-file-is-made-once | makes the library folder and file on first open, a slow SharePoint call, with no wait or failure screen |
| legal-template.open-in-editor.k.call-fails | as for documents, call-fails only asks about rolling back the folder |
| screen.templates-list.open-in-word | the template Open in Word row says only "Open in Word"; no tab, no wait, no failure words |
| legal-document.download.r.one-copy-at-a-time | while the Word copy (with threads) is made, the control is held, but the book gives no words for the wait |
| legal-repository-document.download.r.the-stored-file-under-the-documents-name | says only "Downloading <name>"; cases [] with no failure (file gone, storage error) |
| legal-repository-document.download-group.r.the-zip-reads-the-whole-group | the .zip is built on the server for any number of documents; the list stays usable, but nothing says what shows while it builds or if the build fails |
| screen.repository-list.group-download-zip | its row names no busy state and no failure for the server-built .zip |
| legal-repository-import.add-from-connection.r.the-picker-opens-on-the-company-connection | opens Microsoft's or Google's picker "already signed in"; no word on the wait for the token or a picker that will not open |
| screen.settings.connectors-connect | "opens the platform's connect page for SharePoint"; nothing on the wait, the return, or a connect that fails |
| screen.playbook-create-screen.add-from-sharepoint | Connect SharePoint "opens the platform's connect popup" and Add from SharePoint opens Microsoft's picker; no wait, return or failure state |
| feat.settings-app.step.connect-my-sharepoint | the journey step jumps from press Connect to "the row then reads Connected"; the wait and a failed connect are not in it |
| legal-request.r.one-company-docusign-account-connected-by-admins | admins connect DocuSign (an OAuth handoff); the book never says what the connect shows while it runs or when it fails |
| obj-lb-document-version.finish-review.r.the-docx-comes-from-a-saved-version | waits on the Doc API to make the .docx (cases [outside]); no wait or failure words |
| obj-lb-document-version.finish-review.r.finish-saves-a-new-version | Finish review saves a new version, cases []; no busy state or failure |
| legal-document.refine-suggestion.r.edit-with-ai-rewrites-the-card | an AI call: the failure words are set ("Edit with AI did not work. Try again."), but not what the card shows while Clavia writes |
| legal-document.propose-edits-by-chat.r.the-request-editor-opens-beside-the-chat | opens the request's editor beside the chat (cases [outside]); no word on the wait or an editor that does not load |
