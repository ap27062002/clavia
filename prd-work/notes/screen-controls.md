# Intake screen controls

Every row below was checked against the file on disk. Line numbers are 1-indexed and the
quotes are copied from that line. Anything that could not be pinned to a line is in
"Could not verify" and is not in the table.

Two notes on scope, found while reading:

* The brief names `app/src/clavia/common.tsx`. That file does not exist. `StatusButton`
  and `AssigneeButton` live in **`app/src/clavia/intake/common.tsx`**, which is what the
  Intake screens import (`IntakeListScreen.tsx:38`, `RequestPage.tsx:39`).
* The list's search box and the row "More Actions" trigger are rendered by the shared
  `ListTable` in `app/src/clavia/shared/ListPage.tsx`. They are real controls on
  intake-list, so they are in the table, cited to the file that renders them.

## The table

| id | label | screen | file:line | quote | calls |
|---|---|---|---|---|---|
| screen.intake-list.intake-settings | "Intake settings" (aria-label) | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:327 | `aria-label="Intake settings" title="Intake Settings"` | navigates /settings/rules |
| screen.intake-list.new-request | "New Request" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:339 | `New Request` | no action: opens the two-ways menu below it |
| screen.intake-list.new-with-ai | "Submit with AI" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:218 | `n: 'Submit with AI', d: 'Say what you need` | navigates /chat/:threadId (`requestThread()`) |
| screen.intake-list.new-with-form | "Fill in a form" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:219 | `n: 'Fill in a form', d: 'Answer a few` | opens screen.request-form |
| screen.intake-list.view-picker | the current view's name, e.g. "Open" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:180 | `{VIEWS.find((v) => v.k === view)!.label}` | no action: opens the view menu |
| screen.intake-list.view-open | "Open" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:41 | `{ k: 'open', label: 'Open' },` | no action: sets the server view filter (button at :236) |
| screen.intake-list.view-unassigned | "Unassigned" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:42 | `{ k: 'unassigned', label: 'Unassigned' },` | no action: sets the server view filter (button at :236) |
| screen.intake-list.view-mine | "Assigned to Me" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:43 | `{ k: 'mine', label: 'Assigned to Me' },` | no action: sets the server view filter (button at :236) |
| screen.intake-list.view-following | "Following" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:44 | `{ k: 'following', label: 'Following' },` | no action: sets the server view filter (button at :236) |
| screen.intake-list.view-all | "All" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:45 | `{ k: 'all', label: 'All' },` | no action: sets the server view filter (button at :236) |
| screen.intake-list.filter-type | "Type" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:51 | `{ key: 'types', label: 'Type', options: REQUEST_TYPE_LABEL },` | no action: opens the Type filter menu (button at :187) |
| screen.intake-list.filter-source | "Source" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:52 | `{ key: 'sources', label: 'Source', options: SOURCE_LABEL },` | no action: opens the Source filter menu (button at :187) |
| screen.intake-list.filter-assigned-to | "Assigned to" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:197 | `{k === 'assignees' ? 'Assigned to'` | no action: opens the assignee filter menu |
| screen.intake-list.filter-submitted-by | "Submitted by" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:197 | `: 'Submitted by'}` | no action: opens the submitter filter menu |
| screen.intake-list.filter-option-tick | the option's own label, e.g. "NDA" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:253 | `role="menuitemcheckbox" aria-checked={on.includes(code)}` | no action: adds or removes one value from the server filter |
| screen.intake-list.clear-filters | "Clear filters" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:206 | `Clear filters` | no action: empties all four filter sets |
| screen.intake-list.search | "Search intake" (placeholder and aria-label) | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:351 | `searchPlaceholder="Search intake"` | no action: sends a server search after a 300 ms pause (input at ListPage.tsx:297) |
| screen.intake-list.prev-page | "Previous" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:314 | `Previous` | no action: reads the previous page |
| screen.intake-list.next-page | "Next" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:317 | `Next` | no action: reads the next page |
| screen.intake-list.row-open-link | the row itself (no text of its own) | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:354 | `rowHref={(r) => `/intake/${r.request_key}`}` | navigates /intake/:requestKey |
| screen.intake-list.row-more | "More Actions" (aria-label) | intake-list | app/src/clavia/shared/ListPage.tsx:379 | `aria-label="More Actions"` | no action: opens the row menu |
| screen.intake-list.row-open | "Open" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:370 | `{ label: 'Open', onSelect: () => navigate` | navigates /intake/:requestKey |
| screen.intake-list.row-mark-completed | "Mark as Completed" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:372 | `label: 'Mark as Completed', onSelect:` | LB \| intake.change_status |
| screen.intake-list.row-reopen | "Reopen" | intake-list | app/src/clavia/intake/IntakeListScreen.tsx:373 | `label: 'Reopen', onSelect: () => void move` | LB \| intake.change_status |
| screen.intake-list.status-button | the request's status, e.g. "In progress" | intake-list | app/src/clavia/intake/common.tsx:203 | `{labelOf(REQUEST_STATUS_LABEL, st)}` | no action: opens the status menu |
| screen.intake-list.status-option | "New", "In progress", "Waiting", "Done" | intake-list | app/src/clavia/intake/common.tsx:221 | `{labelOf(REQUEST_STATUS_LABEL, k)}` | LB \| intake.change_status |
| screen.intake-list.assignee-button | the assignee's name, or "Unassigned" | intake-list | app/src/clavia/intake/common.tsx:276 | `{name ?? 'Unassigned'}</span>` | no action: opens the assignee menu |
| screen.intake-list.assignee-reroute | "Run the routing rules again" | intake-list | app/src/clavia/intake/common.tsx:288 | `onSelect={() => void reroute(r)}>Run the routing rules again` | LB \| intake.route_request |
| screen.request-form.close | "Close" (aria-label) | request-form | app/src/clavia/intake/RequestForm.tsx:188 | `aria-label="Close" onClick={close}` | no action: closes the dialog |
| screen.request-form.title | "Request Title" | request-form | app/src/clavia/intake/RequestForm.tsx:194 | `<span className="mx-rqf-l">Request Title</span>` | no action: text field (input at :195) |
| screen.request-form.pick-templates | "Our templates" / "Add a template" | request-form | app/src/clavia/intake/RequestForm.tsx:222 | `{tpls.length ? 'Add a template' : 'Our templates'}` | no action: opens the template picker |
| screen.request-form.upload-their-paper | "Their paper" | request-form | app/src/clavia/intake/RequestForm.tsx:230 | `<b>Their paper</b>` | no action: opens the browser file chooser |
| screen.request-form.template-search | "Find a template…" (placeholder), "Find a template" (aria-label) | request-form | app/src/clavia/intake/RequestForm.tsx:65 | `placeholder="Find a template…" aria-label="Find a template"` | no action: filters the template list in the browser |
| screen.request-form.template-row | the template's name | request-form | app/src/clavia/intake/RequestForm.tsx:75 | `<span className="mx-rqf-pick-n">{t.name}</span>` | no action: ticks or unticks that template (button at :71) |
| screen.request-form.template-done | "Done" | request-form | app/src/clavia/intake/RequestForm.tsx:88 | `Done` | no action: closes the template picker |
| screen.request-form.remove-item | "Remove <name>" (aria-label) | request-form | app/src/clavia/intake/RequestForm.tsx:209 | `aria-label={`Remove ${it.n}`} onClick={it.x}` | no action: drops that template or file from the draft |
| screen.request-form.counterparty | "Counterparty Name" | request-form | app/src/clavia/intake/RequestForm.tsx:251 | `<span className="mx-rqf-l">Counterparty Name</span>` | no action: text field (input at :252) |
| screen.request-form.address | "Counterparty Address" | request-form | app/src/clavia/intake/RequestForm.tsx:256 | `Counterparty Address<span className="mx-rqf-hint">Optional</span>` | no action: text field (input at :258) |
| screen.request-form.cancel | "Cancel" | request-form | app/src/clavia/intake/RequestForm.tsx:263 | `Cancel` | no action: closes the dialog |
| screen.request-form.submit | "Submit Request" / "Submitting…" | request-form | app/src/clavia/intake/RequestForm.tsx:266 | `{isPending ? 'Submitting…' : 'Submit Request'}` | LB \| intake.create_request |
| screen.request-page.error-back | "Back to Intake" | request-page | app/src/clavia/intake/RequestPage.tsx:338 | `Back to Intake` | navigates /intake |
| screen.request-page.notfound-back | "Back to Intake" | request-page | app/src/clavia/intake/RequestPage.tsx:351 | `Back to Intake` | navigates /intake |
| screen.request-page.show-document | "Show the document" (aria-label) | request-page | app/src/clavia/intake/RequestPage.tsx:725 | `aria-label="Show the document" title="Show Document"` | no action: unhides the right-hand document pane |
| screen.request-page.back-to-intake | "Intake" | request-page | app/src/clavia/intake/RequestPage.tsx:737 | `Intake` | navigates /intake |
| screen.request-page.status-button | the request's status, e.g. "Waiting" | request-page | app/src/clavia/intake/RequestPage.tsx:740 | `<StatusButton r={r} index={index} className="rqp-stage" chev />` | no action: opens the status menu (options at common.tsx:221) |
| screen.request-page.more | "More" (aria-label) | request-page | app/src/clavia/intake/RequestPage.tsx:741 | `className="br-dots" type="button" aria-label="More"` | no action: opens the request menu |
| screen.request-page.more-reroute | "Run the routing rules again" | request-page | app/src/clavia/intake/RequestPage.tsx:871 | `label: 'Run the routing rules again', run:` | LB \| intake.route_request |
| screen.request-page.more-check | "Check what is missing" | request-page | app/src/clavia/intake/RequestPage.tsx:872 | `label: 'Check what is missing', run:` | LB \| intake.check_details |
| screen.request-page.more-requester-view | "Open requester view" | request-page | app/src/clavia/intake/RequestPage.tsx:873 | `label: 'Open requester view', run: () => navigate` | navigates /intake/:requestKey/requester |
| screen.request-page.more-copy-link | "Copy link" | request-page | app/src/clavia/intake/RequestPage.tsx:874 | `label: 'Copy link', run: () => navigator.clipboard` | no action: writes location.href to the clipboard and toasts "Link copied." |
| screen.request-page.assignee-button | the assignee's name, or "Unassigned" | request-page | app/src/clavia/intake/RequestPage.tsx:759 | `<AssigneeButton r={r} index={index} />` | no action: opens the assignee menu (re-route item at common.tsx:288) |
| screen.request-page.tab-overview | "Overview" | request-page | app/src/clavia/intake/RequestPage.tsx:75 | `['summary', 'Overview'],` | no action: switches the left-hand tab (button at :763) |
| screen.request-page.tab-documents | "Documents" | request-page | app/src/clavia/intake/RequestPage.tsx:76 | `['docs', 'Documents'],` | no action: switches the left-hand tab (button at :763) |
| screen.request-page.tab-details | "Details" | request-page | app/src/clavia/intake/RequestPage.tsx:77 | `['details', 'Details'],` | no action: switches the left-hand tab (button at :763) |
| screen.request-page.tab-deal-team | "Deal Team" | request-page | app/src/clavia/intake/RequestPage.tsx:78 | `['team', 'Deal Team'],` | no action: switches the left-hand tab (button at :763) |
| screen.request-page.tab-activity | "Activity" | request-page | app/src/clavia/intake/RequestPage.tsx:79 | `['activity', 'Activity'],` | no action: switches the left-hand tab (button at :763) |
| screen.request-page.ai-summary-toggle | "AI Summary" | request-page | app/src/clavia/intake/RequestPage.tsx:627 | `<span>AI Summary</span>` | no action: folds the AI summary open or shut (button at :626) |
| screen.request-page.check-again | "Check again" / "Checking…" | request-page | app/src/clavia/intake/RequestPage.tsx:542 | `{checking ? 'Checking…' : 'Check again'}` | LB \| intake.check_details |
| screen.request-page.docs-view-all | "View all" | request-page | app/src/clavia/intake/RequestPage.tsx:654 | `View all` | no action: switches to the Documents tab |
| screen.request-page.activity-view-all | "View all" | request-page | app/src/clavia/intake/RequestPage.tsx:667 | `View all` | no action: switches to the Activity tab |
| screen.request-page.details-documents-link | the count, e.g. "2 documents" | request-page | app/src/clavia/intake/RequestPage.tsx:520 | `{plural(docs.length, 'document')}` | no action: switches to the Documents tab |
| screen.request-page.upload-document | "Upload a document" | request-page | app/src/clavia/intake/RequestPage.tsx:698 | `Upload a document` | stub: "Uploading to a request comes with file storage, in a later phase." |
| screen.request-page.doc-row | the document's short title | request-page | app/src/clavia/intake/RequestPage.tsx:270 | `data-doc={d.id} onClick={onOpen}` | no action: shows that document in the right-hand pane |
| screen.request-page.doc-version-badge | "v<n>" | request-page | app/src/clavia/intake/RequestPage.tsx:276 | `<button className="rqp-dc-ver" type="button">v{d.versions.length}</button>` | no action: no handler of its own; the click bubbles to the row |
| screen.request-page.say-reply | "Reply to the requester" | request-page | app/src/clavia/intake/RequestPage.tsx:86 | `label: 'Reply to the requester',` | no action: picks what the composer will post (button at :574) |
| screen.request-page.say-comment | "Comment" | request-page | app/src/clavia/intake/RequestPage.tsx:92 | `label: 'Comment',` | no action: picks what the composer will post (button at :574) |
| screen.request-page.say-note | "Internal note" | request-page | app/src/clavia/intake/RequestPage.tsx:98 | `label: 'Internal note',` | no action: picks what the composer will post (button at :574) |
| screen.request-page.say-box | the chosen kind's placeholder, e.g. "Write a reply the requester will see…" | request-page | app/src/clavia/intake/RequestPage.tsx:588 | `placeholder={SAY_KINDS.find((k) => k.k === sayKind)!.placeholder}` | LB \| intake.post_activity (Enter without Shift, :592) |
| screen.request-page.say-send | "Send the reply" / "Post it" (aria-label) | request-page | app/src/clavia/intake/RequestPage.tsx:602 | `aria-label={sayKind === 'reply' ? 'Send the reply' : 'Post it'}` | LB \| intake.post_activity |
| screen.request-page.ask-clavia | "Ask about <request key>" (placeholder) | request-page | app/src/clavia/intake/RequestPage.tsx:779 | `placeholder={`Ask about ${r.request_key}`}` | navigates /chat/:threadId on Enter |
| screen.request-page.doc-switcher | the open document's short title | request-page | app/src/clavia/intake/RequestPage.tsx:792 | `className="rqp-docsw" type="button" onClick` | no action: opens the document list menu |
| screen.request-page.doc-menu-item | "<title> · v<n>" | request-page | app/src/clavia/intake/RequestPage.tsx:855 | `label: `${shortTitle(d, cpName)} · v${d.versions.length}`` | no action: shows that document in the pane |
| screen.request-page.version-switcher | "v<n>" | request-page | app/src/clavia/intake/RequestPage.tsx:799 | `v{at + 1}` | no action: opens the version list menu |
| screen.request-page.version-menu-item | "v<n> · <name> · <who>, <when>" | request-page | app/src/clavia/intake/RequestPage.tsx:862 | `label: `v${i + 1} · ${v.name} · ${v.by}` | no action: shows that version in the pane |
| screen.request-page.download | "Download" (aria-label) | request-page | app/src/clavia/intake/RequestPage.tsx:806 | `aria-label="Download" title="Download"` | stub: downloads a text blob of the stored paragraphs, then toasts `“<file name>” is downloading` |
| screen.request-page.email-outlook | "Email with Outlook" (aria-label) | request-page | app/src/clavia/intake/RequestPage.tsx:812 | `aria-label="Email with Outlook" title="Email with Outlook"` | stub: "Sending from Outlook comes with the connector, in a later phase." |
| screen.request-page.open-in-word | "Open in Word" | request-page | app/src/clavia/intake/RequestPage.tsx:818 | `<span className="rqp-tool-t">Open in Word</span>` | stub: calls the same `download(doc, ver)` text blob; Word is never opened |
| screen.request-page.hide-document | "Hide the document" (aria-label) | request-page | app/src/clavia/intake/RequestPage.tsx:820 | `aria-label="Hide the document" title="Hide Document"` | no action: hides the right-hand document pane |
| screen.request-page.back-to-latest | "Back to v<n>" | request-page | app/src/clavia/intake/RequestPage.tsx:833 | `Back to v{latestI + 1}` | no action: returns the pane to the newest version |
| screen.requester-portal.exit | "Exit requester view" | requester-portal | app/src/clavia/intake/RequesterPortal.tsx:109 | `Exit requester view` | navigates /intake/:requestKey |
| screen.requester-portal.answer-box | "Your answer" (placeholder and aria-label) | requester-portal | app/src/clavia/intake/RequesterPortal.tsx:152 | `placeholder="Your answer" aria-label="Your answer"` | no action: text area; Enter does not send |
| screen.requester-portal.send-answer | "Send Answer" / "Sending…" | requester-portal | app/src/clavia/intake/RequesterPortal.tsx:156 | `{isPending ? 'Sending…' : 'Send Answer'}` | LB \| intake.post_activity (kind `reply`, :91) |
| screen.request-artifact.submit | "Submit Request" | request-artifact | app/src/clavia/intake/RequestArtifact.tsx:37 | `{st.done ? `Open ${st.done}` : 'Submit Request'}` | no action: sends the words "Submit the request" into the chat thread (:30); the chat turn is what calls create_request |
| screen.request-artifact.open-request | "Open <request key>" | request-artifact | app/src/clavia/intake/RequestArtifact.tsx:30 | `st.done ? navigate(`/intake/${st.done}`)` | navigates /intake/:requestKey |

## 1. Stubs

Four controls look like product and are not.

| control | file:line | what it really does |
|---|---|---|
| "Upload a document" | RequestPage.tsx:694 | toast only. Exact text: `Uploading to a request comes with file storage, in a later phase.` |
| "Email with Outlook" | RequestPage.tsx:812 | toast only. Exact text: `Sending from Outlook comes with the connector, in a later phase.` |
| "Download" | RequestPage.tsx:806 → `download()` at :421–431 | joins the version's stored paragraphs with `\n\n`, wraps them in a `text/plain` Blob and clicks a synthetic `<a>`. The file is plain text named `v.file ?? \`${titleOf(d)}.txt\``, not the Word document the row shows. Then toasts `“${a.download}” is downloading` (:430). |
| "Open in Word" | RequestPage.tsx:816 | same `download(doc, ver)` call as Download — a text blob. Word is never invoked and there is no round trip. |

The document version badge inside a document row (RequestPage.tsx:276) is a `<button>` with
no `onClick` at all. It is not a stub so much as decoration: the click falls through to the
row and opens the document.

## 2. Dead code

`compare.ts` and `CompareDialog.tsx` are both dead. Nothing in `app/src` imports either.

```
$ grep -rn "CompareDialog" app/src
app/src/clavia/intake/CompareDialog.tsx:19:export default function CompareDialog({

$ grep -rn "intake/compare" app/src
(no matches)

$ grep -rn "from './compare'" app/src
(no matches)

$ grep -rn "Comparison\b" app/src | grep -v "clavia/intake/compare.ts"
app/src/data/bindings.ts:155: * Comparison builders, so no call site has to spell the name: the platform calls them
app/src/clavia/data/intake.ts:1114:            "name": "Comparison",
app/src/clavia/data/intake.ts:2514:            "name": "Comparison",
app/src/clavia/data/intake.ts:3993:            "name": "Comparison",
app/src/clavia/data/intake.ts:5261:            "name": "Comparison",
```

The only hit on `CompareDialog` is its own declaration, and the `Comparison` hits are a
prose comment in `bindings.ts` plus four JSON field names in a seeded data file — none of
them is an import of `compare.ts`. `CompareDialog.tsx` does not even import `compare.ts`;
its only imports are `useState`, `IntakeDocument`, and `ClaviaDialog`
(`CompareDialog.tsx:4–6`). So neither file reaches a screen, and the controls inside
`CompareDialog.tsx` (including its "Cancel" at :116) are deliberately left out of the
table.

Everything else in scope is live: `RequestArtifact.tsx` is imported by
`app/src/clavia/artifact/ArtifactPanel.tsx:24` and mounted at :640 and :650;
`RequesterPortal.tsx` is routed at `app/src/App.tsx:48`.

A note on `app/src/clavia/screens/RequestsScreen.tsx`: it is live and routed
(`App.tsx:63`, `/requests/*`), but it is **not** Intake. It mounts
`clavia/requests/RequestsListScreen`, `NewRequestPage` and `RequestDetailPage` — the
Contracts module, which kept the old `Requests` route name (the comment at `App.tsx:62`
says so). The Intake routes are `App.tsx:54` (`/intake` → `IntakeListScreen`),
`App.tsx:55` (`/intake/:requestId` → `RequestPage`) and `App.tsx:48`
(`/intake/:requestId/requester` → `RequesterPortal`, outside the `Shell`, so no nav rail).
No control from `RequestsScreen.tsx` is in the table.

## 3. Controls the PM described

| described | verdict | evidence |
|---|---|---|
| A Follow control | **absent.** There is a *Following* view that filters on a stored `followed` flag, but no control anywhere sets it. | `IntakeListScreen.tsx:44` (the view), `intakeRecords.ts:66` (`followed?: boolean`), `intakeRecords.ts:455` (the filter reads it). `grep -rni "follow" app/src/clavia/intake app/src/data/intakeActions.ts` returns no button, no write, no automation input. |
| A Delete control | **absent.** No delete, archive or cancel of a request on any Intake screen. | `grep -rni "delete\|remove\|archive" app/src/clavia/intake` hits only `removeEventListener` (IntakeListScreen.tsx:76–77, RequestForm.tsx:53), `a.remove()` on the synthetic download anchor (RequestPage.tsx:428), `del` nodes in dead `compare.ts:35`, and `aria-label={\`Remove ${it.n}\`}` on the request form's draft-item X (RequestForm.tsx:209) — which removes a chosen template or file from an unsubmitted form, not a request. |
| A Cancelled status option | **absent.** The status set is exactly four. | `common.tsx:45` `REQUEST_STATUSES: RequestStatus[] = ['new', 'progress', 'waiting', 'done']`; `intakeRecords.ts:242–247` `REQUEST_STATUS_LABEL` = New / In progress / Waiting / Done. The `change_status` wrapper's type is the same four (`intakeActions.ts:292`). |
| An assignee picker that searches people | **absent.** `AssigneeButton` shows who has it and offers one item — re-route. There is no person list and no search. | `common.tsx:261–291`; the file's own header says so at `common.tsx:11–13` ("There is no assign-to-a-person automation, so the assignee is shown, not picked"). The only item is `common.tsx:288` "Run the routing rules again". The *filter* at `IntakeListScreen.tsx:290` does list legal members, but it narrows the list and has no search box. |
| A "Needs My Approval" view | **absent.** The five views are Open / Unassigned / Assigned to Me / Following / All. | `IntakeListScreen.tsx:41–45`; `RequestView` is typed to those five at `intakeRecords.ts:418`. `grep -rni "approval\|approve" app/src/clavia/intake` hits only the template count string "approved, ready to fill" (`RequestForm.tsx:223`). |
| A Due filter | **absent.** Due is a column and part of the server sort, never a filter. | The filter keys are exactly four: `IntakeListScreen.tsx:49` `type FilterKey = 'types' \| 'sources' \| 'assignees' \| 'submitters'`. Due appears as a column at `IntakeListScreen.tsx:172`. |
| "Add a stakeholder" | **absent.** The CSS class `rqp-addsh` survives from the reference, but the button it is on reads "Upload a document" and toasts. | `RequestPage.tsx:694` (`className="rqp-addsh"`, the toast) and `:698` (the label "Upload a document"). The Deal Team tab (`RequestPage.tsx:703–716`) lists the assignee and the submitter and has no control at all. |
| A multi-step progress tracker in the requester portal | **absent as described.** There is an `<ol>` of steps with exactly one `<li>` — the current stage, and only when a stage is stored. No past or future steps, nothing clickable. | `RequesterPortal.tsx:132–139`: `{r.stage && (<ol className="rqo-steps"><li className="rqo-step is-now">…` — one hardcoded item rendering `labelOf(REQUEST_STAGE_LABEL, r.stage)`. |
| @mentions in the comment box | **absent.** | The composer is a plain `<textarea>` with one `onChange` and one `onKeyDown` (`RequestPage.tsx:585–597`). `grep -rni "mention" app/src/clavia/intake` returns nothing. |
| Editable fields in the AI request preview | **absent.** Every field in `RequestArtifact` is read-only markup. | The one row renderer, `RequestArtifact.tsx:76–84`, emits `<span className="rqd-l">` / `<span className="rqd-v">`. The file contains exactly one `<button>` — `SubmitButton` at `RequestArtifact.tsx:25` — and no `input`, `textarea` or `contentEditable`. Changes to the draft come from the conversation, through `useDraftStore` (`draftStore.ts:31` `patch`). |

## 4. Could not verify

* **Chat-side controls that submit a request.** `screen.request-artifact.submit` sends the
  string `'Submit the request'` into the thread (`RequestArtifact.tsx:30`). Which turn of
  the chat then calls `LB | intake.create_request`, and whether it always does, is in the
  chat store and `ArtifactPanel`, outside the scope I was given. The row records what the
  button itself does and no more.
* **`screen.intake-list.new-with-ai`'s destination id.** The route is
  `/chat/${requestThread()}` (`IntakeListScreen.tsx:218`); `requestThread()` is a chat-store
  function, so the thread id is created at click time and there is no fixed route to quote.
* **Keyboard-only affordances.** The filter and view popovers close on Escape
  (`IntakeListScreen.tsx:71`) and the list rows open on Enter (`ListPage.tsx:363`). These
  are behaviours of a container, not controls with a label, so they are not rows.
* **Sortable column headers.** `ListTable` renders a header as a sort button only when the
  column declares `sortValue` (`ListPage.tsx:328`). None of Intake's nine columns does
  (`IntakeListScreen.tsx:150–174`), so no sort control exists on this screen — but I am
  stating an absence from the column definitions, not quoting a control.

## Counts

* **Total controls: 84.**
* By screen: intake-list **28**, request-page **39**, request-form **12**,
  requester-portal **3**, request-artifact **2**.
* **Call an automation: 11.** `change_status` ×3 (intake-list row Mark as Completed, row
  Reopen, status menu option), `route_request` ×2 (intake-list assignee menu, request-page
  More menu), `check_details` ×2 (request-page More menu, "Check again"),
  `post_activity` ×3 (request-page composer Enter, request-page send button,
  requester-portal "Send Answer"), `create_request` ×1 (request-form "Submit Request").
* **Stubs: 4** (Upload a document, Email with Outlook, Download, Open in Word).
* The two remaining automations in the module, `LB | intake.create_request` from chat and
  `LB | playbook.import_from_eb`, are not reachable from any Intake screen control: the
  first goes through the conversation, the second belongs to Playbooks.
* Of the 84, **11** navigate to another route and **1** opens another screen
  (`screen.request-form`). The remaining 68 change what is on screen or what is read back
  from the server.
