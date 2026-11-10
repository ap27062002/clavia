---
slice: slice.request-form-documents-row
bug: bug.request-form-row-written-only-empty
finder: finder-screen-lb566
angle: by screen
kind_of_miss: a screens row describes a control only as it is with nothing chosen
---

| place | why it may be the same miss |
|---|---|
| screen.request-page.send-signature-send | The Send for signature dialog's Documents box and signer levels are only words inside the footer's row: "each document with its version, and Add document" and "+ Signer" have no row of their own, so nothing says where they stand, or that Add document goes once none is left: fe:clavia/intake/SendForSignatureDialog.tsx "{free.length > 0 ? (" |
| screen.request-page.email-compose-review | The Email with Outlook modal's Compose step holds an Attach list and recipients, but only its Review button has a row ("≥ 1 recipient, ≥ 1 attachment"); no row writes those lists with none or with some, though the code changes with the count: fe:clavia/intake/EmailWithOutlook.tsx "{`${items.length} of ${docs.length}`}" |
| screen.publish-playbook-dialog.add-people | The row says only "Add people" in "the Restricted panel", the words of the empty field; once people are picked those words go and chips stand there: fe:clavia/playbooks/PublishPlaybookDialog.tsx "placeholder={picked.length ? undefined : 'Add people'}" |
| screen.share-playbook-dialog.invite | The row says "Invite, after Invite people", the words of the empty field; nothing says what the invite step shows once people are chosen: fe:clavia/playbooks/playbookRowDialogs.tsx "placeholder={chips ? '' : 'Invite people'}" |
| screen.request-page.add-stakeholder | The row places it at "the foot of the Deal Team tab" and covers everybody being on the team, but does not say where the control and its picker stand as the list grows, the same place the form's picker ran off the screen: fe:clavia/intake/RequestPage.tsx "<span>Add a stakeholder</span>" |
| screen.request-page.upload-document | The row says one place, "the bottom of the Documents tab", for both states; the empty tab has its own words pointing at it, which the row does not write: fe:clavia/intake/RequestPage.tsx "Upload the first one below." |
| screen.composer.plus | The row says only "bottom left of the box" and "Add (the aria-label)"; it is silent on the box once files or chips are on it, and the code has other words and a held state: fe:clavia/chat/Composer.tsx "aria-label={cp ? 'Add attachments' : 'Add'}" and "disabled={cp && files.isUploading}" |
| screen.composer.cascade-pick | The row says a pick "adds one chip and shuts the menu", which is the first pick; nothing says what the cascade shows for a skill, agent or project already on the chip row, or what picking it again does. |
| screen.playbook-create-screen.ask | The row writes the ask box by its empty placeholder, "Upload sample contracts and define what kind of playbook you want"; nothing says what the box shows once sample contracts are attached, though its send takes them: fe:clavia/playbooks/PlaybookCreateScreen.tsx "extra?.attachments?.length" |
| screen.playbook-create-screen.add-from-sharepoint | The row says it "attaches the picked files to the box" and covers each connection state, but not the + menu or the picker when files are already attached, nor where the attached files stand. |
| screen.playbook-view.add-fallback | The row writes the full end ("gone at four") and one place, "under a clause's cards", but not a clause with no fallback yet against one with some, while the sheet's own add controls do get an empty pair (screen.playbook-view.empty-add-clause). |
| screen.request-form.template-row | Same form, same picker: the row says "ticks or unticks that template", but nothing says the picker, reopened from screen.request-form.add-template with templates already listed, opens with those ticked; the LB-566 change wrote the add controls and left the picker's rows as they are from empty. |
