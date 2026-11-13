---
slice: slice.lb-769-share-copy-link-place
bug: bug.share-copy-link-place-from-handler-quote
finder: finder-quote-lb769
angle: by source quote
kind_of_miss: a screens row's where cell names a place (header, foot, toolbar, menu) that none of its source quotes shows.
---

| place | why it may be the same miss |
|---|---|
| screen.request-artifact.submit | where says the bottom of the preview panel, the quote is only the button's label; the code draws Submit in the panel's header actions: fe:clavia/artifact/viewers/RequestDraftArtifact.tsx "<SubmitButton draftId={draftId} threadId={`rq-ses-${draftId}`} />" inside "<div className=\"deck-top-actions\">", and fe:clavia/intake/RequestArtifact.tsx "The Submit button the panel's header carries." |
| screen.template-page.create-draft | where (part-1-chat row) says the foot of one template's page, the quote is only the click handler; the code puts it in the bar above the document: fe:clavia/templates/TemplatePage.tsx "<div className=\"mx-tpl-bar\">" before "<div className=\"mx-tpl-doc\" ref={docScroll}>" |
| screen.request-page.status-button | where says the header, beside the title; the quote is only the element; the code puts it in the top row with the kebab, above the title, not beside it: fe:clavia/intake/RequestPage.tsx "<div className=\"br-top-r\">" holds "<StatusButton r={r} className=\"rqp-stage\" chev />", and the title comes after: "<h1 className=\"br-title rqp-title\">" |
| screen.rename-playbook-dialog.cancel | where says the foot of the dialog, on the left; the quote is only the word Cancel; the foot is right-aligned, so Cancel sits at the right beside Rename: fe:clavia/clavia.css ".pb-confirm-foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px; }" |
| screen.rename-chat.cancel | where says the foot of the dialog, on the left; the quote is only the word Cancel; the dialog uses the same right-aligned foot: fe:clavia/chat/RenameChatDialog.tsx "<footer className=\"pb-confirm-foot\">" and fe:clavia/clavia.css ".pb-confirm-foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 18px; }" |
| screen.delete-chat.cancel | where says the foot of the question, on the left; the quote shows only a button start; ClaviaConfirm's foot is right-aligned: fe:clavia/shared/ClaviaConfirm.tsx "<footer className=\"pb-confirm-foot\">" with justify-content flex-end in clavia.css |
| screen.confirm-delete-playbook.cancel | where says the question's foot, on the left; the quote is only Cancel in ClaviaConfirm, whose foot puts both buttons at the right: fe:clavia/shared/ClaviaConfirm.tsx "<footer className=\"pb-confirm-foot\">" |
| screen.confirm-delete-section.cancel | where says the question's foot, on the left; the quote is only the onClose handler; the same ClaviaConfirm foot is right-aligned: fe:clavia/playbooks/PlaybookView.tsx "onClose={() => setConfirmSec(null)}" |
| screen.confirm-delete-clause.cancel | where says the question's foot, on the left; the quote is only the onClose handler; the same ClaviaConfirm foot is right-aligned: fe:clavia/playbooks/PlaybookView.tsx "onClose={() => setConfirmCl(null)}" |
| screen.request-page.show-document | maybe: where says the header; the quote is only the label; the button sits in its own absolutely placed box at the top right of the left pane, outside the header row: fe:clavia/intake/RequestPage.tsx "<div className=\"br-panes rqp-panes\">" before "<div className=\"br-top\">" |
| screen.playbook-view.fold | maybe: where names the sheet's bar too, but the quote is only one clause's fold handler; the bar's control is a separate Collapse All button: fe:clavia/playbooks/PlaybookView.tsx "className=\"pbv-add pbv-fold-all\"" |
| screen.playbook-view.fallback-remove | maybe, matches by luck: where says each fallback card's corner, the quote is only the splice handler; the button is at the end of the card's head row: fe:clavia/playbooks/PlaybookView.tsx "<div className=\"pbv-pos-head\">" then "pbv-icon pbv-pos-del" |
| screen.playbooks-list-screen.new-playbook | maybe, matches by luck: where says the page's header, top right, the quote is only the role check; the place comes from ListPage: fe:clavia/shared/ListPage.tsx "<header className=\"lib-head pb-head\">" |
| screen.playbook-create-screen.back | maybe, matches by luck: where says top left, the quote is only the navigate handler; the place is set in CSS: fe:clavia/clavia.css "position: absolute; top: 18px; left: 22px;" |
| screen.playbook-details-page.home | maybe, matches by luck: where says top left of the link page, the quote is only onClick={doClose}; the button sits in fe:clavia/artifact/viewers/PlaybookArtifact.tsx "<div className=\"deck-top-lead\">" |
| screen.canvas.back | maybe, matches by luck: the same onClick={doClose} quote stands for top left of a playbook canvas; fe:clavia/artifact/viewers/PlaybookArtifact.tsx "<div className=\"deck-top-lead\">" |
| screen.playbook-artifact.publish | maybe, matches by luck: where says the header, the quote is only the condition; it sits in fe:clavia/artifact/viewers/PlaybookArtifact.tsx "<div className=\"deck-top-actions\">" |
| screen.playbook-artifact.name | maybe, matches by luck: where says the header, the quote is only the NameField element; it sits in fe:clavia/artifact/viewers/PlaybookArtifact.tsx "<div className=\"deck-title\">" |
| screen.share-playbook-dialog.back | maybe, matches by luck: where says the invite step's header, the quote is only onClick={resetCompose}; fe:clavia/playbooks/playbookRowDialogs.tsx "<header className=\"sh-head\">" |
| screen.share-playbook-dialog.close | maybe, matches by luck: where says the dialog's header, the quote is only onClick={close}; closeBtn sits in fe:clavia/playbooks/playbookRowDialogs.tsx "<div className=\"sh-head-act\">{closeBtn(close)}</div>" |
| screen.share-playbook-dialog.invite | maybe, matches by luck: where says the foot of the invite step, the quote is only the handler; fe:clavia/playbooks/playbookRowDialogs.tsx "<span className=\"sh-foot-end\">" |
| screen.publish-playbook-dialog.publish-changes-publish | maybe, matches by luck: where says the foot, the quote is only the handler; fe:clavia/playbooks/PublishPlaybookDialog.tsx "<footer className={`sh-foot pbp-foot" |
| screen.rename-playbook-dialog.rename | maybe, matches by luck: where says the foot, on the right; the quote is only the handler; fe:clavia/playbooks/playbookRowDialogs.tsx "<footer className=\"pb-confirm-foot\">" |
| screen.playbook-view.search | maybe, matches by luck: where says the sheet's bar, the quote is only onChange; fe:clavia/playbooks/PlaybookView.tsx "<div className={`pbv-bar" |
| screen.playbook-chat.composer | maybe: where says the foot of the chat, the quote is only the placeholder text and shows no place |
| screen.composer | maybe: where says docked at the foot of screen.thread-screen, the quote is only the function name; fe:clavia/chat/Composer.tsx "export default function Composer(" shows no place |
| screen.composer.send | maybe, matches by luck: where says bottom right of the box, the quote is only disabled={!canSend; fe:clavia/chat/Composer.tsx "<div className=\"askbar\">" holds plus, model and send |
| screen.composer.plus | maybe, matches by luck: where says bottom left of the box, the quote is only the toggle handler setPlusOpen((o) => !o) |
| screen.composer.model | maybe, matches by luck: where says bottom of the box, left of send, the quote is only the model name expression |
| screen.title | maybe, matches by luck: where says top left of the thread header, the quote is only the function name; fe:clavia/chat/ThreadScreen.tsx "<header className=\"thread-head\">" then the Title element |
| screen.title.menu | maybe, matches by luck: where says top left of the header, the quote is only the class name thread-title |
| screen.thread-screen.cost | maybe: where says the header, right of the name, the quote is only the tooltip text; a presence box sits between: fe:clavia/chat/ThreadScreen.tsx "<div className=\"presence\" />" |
| screen.thread-screen.comment | maybe, matches by luck: where says the header beside Share, the quote is only aria-pressed={open} |
| screen.thread-screen.share | maybe, matches by luck: where says the header, the quote is only the dialog open line; fe:clavia/chat/ThreadScreen.tsx "<div className=\"thread-share\">" |
| screen.thread-screen.artifact-shortcut | maybe, matches by luck: where says the header, the quote is only the handler; fe:clavia/chat/ThreadScreen.tsx "<div className=\"thread-arts\">" |
| screen.thread-screen.more | maybe, matches by luck: where says the kebab at the top right, the quote is only "onClick={(e) => {" which shows nothing |
| screen.rename-chat.update | maybe, matches by luck: where says the foot, on the right, the quote is only the handler |
| screen.rename-chat.close | maybe, matches by luck: where says top right, the quote is only the CloseX element; fe:clavia/chat/RenameChatDialog.tsx "<header className=\"rn-dlg-head\">" |
| screen.delete-chat.confirm | maybe, matches by luck: where says the foot, on the right, the quote is only the remove call |
| screen.rail.collapse | maybe, matches by luck: where says top right of the rail, the quote is only the aria-label; fe:clavia/Shell.tsx "<div className=\"rail-head\"" |
| screen.rail.account | maybe, matches by luck: where says the very foot of the rail, the quote is only onClick={menu.toggle} |
| screen.rail.history-chevron | maybe: where says beside See All at the end of the header row, the quote is only aria-hidden= |
| screen.canvas.close | maybe, matches by luck: where says the canvas header, the quote is only onClick={close}>; fe:clavia/artifact/viewers/RequestDraftArtifact.tsx "<div className=\"deck-top-actions\">" |
| screen.canvas.full-screen | maybe, matches by luck: where says the canvas header, the quote is only the expand handler |
| screen.request-page.more | maybe, matches by luck: where says the kebab at the top right, the quote is only the word More; fe:clavia/intake/RequestPage.tsx "<div className=\"br-top-r\">" |
| screen.request-page.doc-switcher | maybe, matches by luck: where says the toolbar of the document pane, the quote is only setMenu; fe:clavia/intake/RequestPage.tsx "<header className=\"rqp-bar\">" |
| screen.request-page.version-switcher | maybe, matches by luck: where says the toolbar of the document pane, the quote is only the version label expression |
| screen.request-page.download | maybe, matches by luck: where says the toolbar of the document pane, the quote is only the handler |
| screen.request-page.hide-document | maybe, matches by luck: where says the toolbar of the document pane, the quote is only the label Close the document |
| screen.request-page.ask-clavia | maybe, matches by luck: where says the chat box at the bottom, the quote is the placeholder; fe:clavia/intake/RequestPage.tsx "<div className=\"rqp-dock\"" |
| screen.request-page.upload-document | maybe: where says the bottom of the Documents tab, the quotes are a label and a call; neither shows the place |
| screen.request-form.close | maybe, matches by luck: where says top right, the quote is only the word Close; fe:clavia/intake/RequestForm.tsx "<header className=\"mx-rqf-head\">" |
| screen.request-form.cancel | maybe, matches by luck: where says bottom of the dialog, the quote is only the word Cancel; fe:clavia/intake/RequestForm.tsx "<footer className=\"mx-rqf-foot\">" |
| screen.request-form.template-done | maybe, matches by luck: where says bottom of the template picker, the quote is only the word Done; fe:clavia/intake/RequestForm.tsx "<div className=\"mx-tpk-foot\">" |
| screen.request-page.email-review-back | maybe, matches by luck: where says the footer of the Review step, the quote is only the setStage handler |
| screen.request-document-artifact.download | maybe, matches by luck: where says the panel's header, the quote is only the handler; fe:clavia/artifact/viewers/RequestDocumentArtifact.tsx "<header className=\"deck-top\">" |
| screen.request-document-artifact.open-in-word | maybe, matches by luck: where says the panel's header, the quote is only the handler |
| screen.request-document-artifact.full-screen | maybe, matches by luck: where says the panel's header, the quote is only the aria-label |
| screen.request-document-artifact.close | maybe, matches by luck: where says the panel's header, the quote is only onClick={close} |
| screen.request-document-artifact.open-request | maybe: where says the panel's header and a button under a removed document's line, the quote is only the href builder in fe:data/proposeEdit.ts and shows no place |
| screen.request-document-artifact.show-changes | maybe: where says the editor's own toolbar, the quote is only a useState line |
| screen.intake-list.new-request | maybe, matches by luck: where says top right of the list, the quote is only the label New Request |
| screen.intake-list.view-picker | maybe: where says top left of the list, the quotes are the label expression and Count; it sits in the toolbar box: fe:clavia/intake/IntakeListScreen.tsx "const toolbar = (" |
| screen.templates-list.new-template | maybe, matches by luck: where says top right, the quote is only the label New Template |
| screen.request-doc-playbook.apply | maybe, target: where says the foot of a suggestion card, the quote is only the label Apply as tracked change |
| screen.request-doc-ask.send | maybe, target: where says the foot of the Ask Clavia tab, the quote is only the prototype's placeholder |
| screen.web-review.finish-review | maybe, target: where says the screen's header, the quote is only the PM's words Finish review. |
| screen.repository-list.all | maybe, ours: where says the toolbar, first on the left, the PM quote is only about the count and shows no toolbar |
| screen.repository-list.filter-counterparty | maybe, ours: where says the toolbar, the PM quote Five chips, in this order shows the order but not the toolbar |
| screen.repository-list.clear-filters | maybe, ours: where says the toolbar, after the chips, the PM quote shows only when it appears |
| screen.repository-list.list-end | maybe, ours: where says the bottom of the table, the PM quote is how it loads and scrolls |
| screen.repository-list.row-view-details | maybe, ours: where says the row menu, first item, the PM quote opens the details page shows no menu |
| screen.repository-list.row-delete | maybe, ours: where says the row menu, last item after a divider, the PM quote shows only the confirmation |
| screen.repository-upload-progress.close | maybe, ours: where says the card's corner, the PM quote Close hides it, imports go on shows no corner |
| screen.repository-details.switcher | maybe, ours: where says the document pane's header, on the left, the PM quote opens a switcher with a shows no place |
| screen.repository-details.download | maybe, ours: where says the document pane's header, before the close, the PM quote is only what download does |
