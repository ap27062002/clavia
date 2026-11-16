---
slice: slice.lb-863-waiting-tab
bug: bug.waiting-tab-about-blank
finder: by-screen
angle: by screen
kind_of_miss: a control opens a new tab or waits on a slow call, and the book never says what the person sees while it waits or when it fails
---

My words first: a button sends the person somewhere outside (a new tab, a picker, a connect page, a file) only after a call answers, and its screen row says where they end up but not what they see in between or when the call fails.

| place | why it may be the same miss |
|---|---|
| screen.request-document-artifact.open-in-word | the same Open in Word (legal-document.open-in-editor) in Clavia's document panel; the row says only "the panel's header", nothing on the new tab's wait or a failed SharePoint `op: "open"`, and chg.2026-11-16.lb-863-waiting-tab changes only the request page's row |
| screen.request-document-artifact.email-outlook | Email with Outlook from the panel leads to the same Outlook draft (legal-email.create) as the request page, but the row says nothing about a waiting tab or a failed draft; the change note fixes only screen.request-page.email-review-open-in-outlook |
| screen.templates-list.open-in-word | "Open in Word" on a template (legal-template.open-in-editor) opens Word for the web after a call; the row says only "one template's own screen", nothing on the wait, the tab or a failure |
| screen.playbook-create-screen.add-from-sharepoint | opens Microsoft's file picker, or Connect SharePoint opens "the platform's connect popup"; silent on what shows while the picker or popup loads, a blocked popup, a cancelled or failed connect, and files that fail to attach |
| screen.settings.connectors-connect | "opens the platform's connect page for SharePoint" (new tab or popup); silent on what the person sees while it loads, when it is blocked or fails, and how the row learns it is Connected |
| screen.repository-upload-menu.sharepoint | opens screen.repository-sharepoint-picker, Microsoft's picker, an outside page; the row says nothing on its loading state or a picker that fails to open |
| screen.repository-sharepoint-picker.confirm | Microsoft's confirm starts legal-repository-import.add-from-connection, a slow fetch of the picked files; the row ("ours: Microsoft's picker") is silent on the wait and a failed fetch |
| screen.repository-upload-menu.google-drive | the same as SharePoint for Google's picker: silent on loading and on a picker that does not open |
| screen.repository-google-drive-picker.confirm | Google's confirm starts the same import call; silent on the wait and a failed fetch |
| screen.request-page.download | Download may wait on the newest Word file being made (legal-document.download, "Updating to the latest edits…" elsewhere); the row says only "the toolbar of the document pane", nothing on a busy state or a failed download |
| screen.request-document-artifact.download | the same Download in Clavia's panel; the row says only "the panel's header", silent on the wait and a failure |
| screen.request-page.doc-menu-download-certificate | fetches DocuSign's certificate and "says it is downloading", but never what shows when the fetch fails |
| screen.repository-list.row-download | Download of a stored file (legal-repository-document.download); the row ("the row menu, third item") is silent on the wait and a failed download |
| screen.repository-details.download | the same Download from the document pane's header; silent on the wait and a failure |
| screen.repository-list.group-download-zip | Download ZIP builds one .zip of every document in a group, a slow call; the row says nothing on progress, a long wait or a failure part way |
| screen.playbooks-list-screen.download | "builds a Word file of the playbook in the browser"; silent on what the person sees while it builds and when it fails |
| screen.settings.get-app-add-in | saves clavia-word-add-in.xml; the row covers the not-https case only, not a build or save that fails |
| screen.request-page.version-compare | opens the compare dialog that runs `Legal Document \| Compare`, a slow call whose action page is owed; nothing on the wait or a failed compare |
| screen.request-page.reconnect-editor | Check again runs a check against SharePoint; the row says both buttons are off while it runs, but not what the person sees when the check fails or the connection is still expired |
