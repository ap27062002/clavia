---
slice: slice.request-form-documents-row
bug: bug.request-form-row-written-only-empty
finder: finder-step-lb566
angle: by step kind
kind_of_miss: a screens row describes a control only as it is with nothing chosen
---

| place | why it may be the same miss |
|---|---|
| screen.publish-playbook-dialog.add-people | Picking people: the row's words are only "Add people", but the words go once someone is picked and chips with a +n stand there: fe:clavia/playbooks/PublishPlaybookDialog.tsx "placeholder={picked.length ? undefined : 'Add people'}". |
| screen.share-playbook-dialog.invite | Picking people: the row says only "Invite, after Invite people" at the foot of the step, and nothing on the field once a person is a chip: fe:clavia/playbooks/playbookRowDialogs.tsx "placeholder={chips ? '' : 'Invite people'}". |
| screen.request-page.add-stakeholder | Picking a person: the row covers the first press and the everybody-is-on-it case, but not whether the picker stays open or shuts after a pick, or where it stands as the Deal Team list above it grows, the same picker-follows-its-control risk as the bug. |
| screen.request-page.send-signature-send | Adding a document or a signer: the only row for the dialog names Add document and + Signer as fixed parts, but Add document goes once none are left and + Signer is off while one is being added: fe:clavia/intake/SendForSignatureDialog.tsx "{free.length > 0 ? (" and "disabled={editing != null}". |
| screen.request-page.upload-document | Uploading a file: the row places the control at "the bottom of the Documents tab" with its busy words only, and does not say whether it stands the same with no document and with a list above it. |
| screen.request-page.email-outlook | Ticking attachments: the row opens the modal and the next rows are Review, Back and Cancel; no row says what the Subject and Attach fields become once a document is ticked, though the Subject starts on the placeholder "Tick a document to attach" and Attach counts the ticks: fe:clavia/intake/EmailWithOutlook.tsx "Attach<span className=". |
| screen.playbook-create-screen.add-from-sharepoint | Picking files: the row ends at "attaches the picked files to the box" and does not say how the box or this menu item stands once files are attached, though the picker is told how many are: fe:clavia/chat/Composer.tsx "attachedCount={files.files.length}". |
| screen.playbook-create-screen.ask | Uploading sample contracts: the row gives only the empty ask box's words and where it is, with nothing on the box once files are listed in it. |
| screen.composer.upload-file | Uploading a file: the row is a stub with no chooser, while the same composer has a real file pick for the playbook ask box (fe:clavia/chat/Composer.tsx "const pickFiles = () => {"), and no composer row says what stands there once a file is attached. |
| screen.composer.cascade-pick | Picking from a cascade: the row says "adds one chip and shuts the menu", written for the first pick only; nothing on a second pick of the same name or how that row looks once its chip is set. |
| screen.playbook-view.empty-add-clause | Adding a clause: the row's place is only "the empty sheet", and it does not name what stands in its place after the first clause, as screen.request-form.pick-templates now names screen.request-form.add-more. |
| screen.playbook-view.empty-add-section | Adding a section: the same as screen.playbook-view.empty-add-clause: written only for "the empty sheet", with no word on what replaces it once a section exists. |
