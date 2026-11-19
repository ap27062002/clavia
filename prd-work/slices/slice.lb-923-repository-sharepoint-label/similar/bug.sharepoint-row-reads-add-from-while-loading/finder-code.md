---
slice: slice.lb-923-repository-sharepoint-label
bug: bug.sharepoint-row-reads-add-from-while-loading
finder: finder-code
angle: by code
kind_of_miss: a control's words in a loading or in-between state differ from the book row's words for that control, so the label jumps once the state settles
---

| place | why it may be the same miss |
|---|---|
| screen.settings.skills-add | book names the control "+ Add Skill" and no busy words; fe:clavia/settings/SkillsTab.tsx "{uploading ? 'Adding…' : 'Add Skill'}" swaps the label while an upload runs. |
| screen.repository-upload-menu.sharepoint | the row's non-loading, non-add states still take the chat's words: fe:clavia/repository/RepositoryListScreen.tsx "SHAREPOINT_ROW_TEXT[sp.row]" as label for 'misconfigured' ("SharePoint connection is misconfigured"), while the book row names only "SharePoint" and the greyed "SharePoint isn’t available"; the label differs between states. |
| screen.playbook-create-screen.add-from-sharepoint | the chat's "+" menu row reads the shared constant for every state: fe:clavia/chat/Composer.tsx "{SHAREPOINT_ROW_TEXT[sp.row]}"; its loading words ("Add from SharePoint") equal the settled "Add from SharePoint", but the book names no loading words, so a future change to the constant would jump it. |
| screen.request-page.upload-document | the Documents tab control reads "Upload a document" settled; a second control in the same file takes another label while busy: fe:clavia/intake/RequestPage.tsx "name: upload.isUploading ? 'Uploading…' : addingDoc ? 'Adding…' : 'Add another document'" (book names the busy words only for the first control). |
| screen.request-form.submit | busy words are in the book (Uploading…, Submitting…); fe:clavia/intake/RequestForm.tsx "{isPending ? 'Submitting…' : upload.isUploading ? 'Uploading…' : 'Submit Request'}" checks the order of states (a pending submit over an upload); worth confirming the words match the row in each state. |
| screen.settings.skills-create-submit | busy words in the book are "Creating…"; fe:clavia/settings/SkillsTab.tsx "{busy ? 'Creating…' : 'Create skill'}" matches, listed because the same file's Add Skill (above) does not. |
| screen.settings.skills-editor-save | book says "Saving… while it saves"; fe:clavia/settings/SkillsTab.tsx "{busy ? 'Saving…' : 'Save'}" matches; listed to confirm the in-between word against the row. |
| screen.publish-playbook-dialog.publish-changes-publish | book: "Publish, Publish Changes, Publishing… while it runs"; fe:clavia/playbooks/PublishPlaybookDialog.tsx "{busy ? 'Publishing…' : published ? 'Publish Changes' : 'Publish'}" matches; listed to confirm in-between word. |
| screen.requester-portal.send-answer | book: "Send Answer, and Sending… while it runs"; fe:clavia/intake/RequesterPortal.tsx "{isPending ? 'Sending…' : 'Send Answer'}" matches; listed to confirm. |
| screen.requester-portal.line-reply | book: "Send Reply (Sending… while it runs)"; fe:clavia/intake/RequesterPortal.tsx "{msgGate.busy ? 'Sending…' : 'Send Reply'}" matches; listed to confirm. |
