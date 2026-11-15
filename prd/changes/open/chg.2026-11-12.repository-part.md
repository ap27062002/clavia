---
id: chg.2026-11-12.repository-part
kind: change
title: The Repository is written as part 6, replaces the Vault, and enters the rail now
status: open
---

# The Repository is written as part 6, replaces the Vault, and enters the rail now

## 1. Why
Hitansh Chandra, for the PM team, asked for the Repository (`prd-work/pm/request-2026-11-12-repository.md`):
the one place a company keeps its fully signed documents, with a list, a details page, four ways in,
download and delete. He answered in chat that it replaces today's Vault ("Replace Vault with
Repository") and that it goes in the menu now ("Yes, add it now"). That reverses LB-573
(`chg.2026-11-11.lb-573-sign-out-and-phase-menu`), which hid Vault for this phase, for this one item
only: Templates, Agents, Contracts and Projects stay hidden. The part keeps its fixed folder,
`part-6-vault`; its menu item and Atlas Area are now Repository. The plan is
`prd-work/plan-repository.md`.

Today the Vault is seed data in the browser, so nothing stored is lost. No code exists for the
Repository yet, so every action page is `ours: no-code-yet` and no part-6 rule is `today`.

## 2. Rows
The ids below are the ones the plan fixes, as amended by its §A, and the ones the writers' notes
and the fix rounds name: 450 added (4 things with 38 fields, 8 states, 11 conditions and 4
links; 16 actions; 36 rules, 32 examples, 3 screen text rows and 2 case rows the plan, the notes
or the fix rounds name; 12 ripple and part-way rows; 2 kinds lists with 4 and 8 kinds; 4 features
with 43 scope rows; 97 questions; 25 decisions; 8 actors; 1 conventions page with 2 rules; the screens page
with 10 screens and 79 controls), and 2 changed (`actor.requester`, `actor.link-guesser`).

Ids the plan named that never landed, so this note no longer names them: the template link
`legal-repository-document.l.type` and its two ripple rows (Type became a fixed list,
`dec.2026-11-12.type-is-one-of-seven-or-other`), `dec.2026-11-12.the-counterparty-list-is-the-names-in-use`
(replaced in substance by `dec.2026-11-12.the-counterparty-list-is-stored-names`), and
`screen.repository-connect-dialog` with its two controls (`dec.2026-11-12.one-company-connection`).
`timer.repository-retention` landed as `actor.repository-retention-timer`; actors.md keeps the old id
in `old_ids`.

Ids renamed or merged during the fix rounds, before this note was merged: each page keeps the old id
in its `old_ids`, and this note names only the live id. `legal-repository-document.r.an-old-upload-is-erased-a-day-after-it-is-added`
is now `legal-repository-document.r.a-newly-due-document-waits-a-day`;
`legal-repository-document.erase-after-retention.r.an-old-upload-waits-a-day` is now
`legal-repository-document.erase-after-retention.r.a-newly-due-document-waits-a-day`;
`legal-repository-document.set-terminated.r.termination-after-expiry-keeps-the-clock` merged into
`legal-repository-document.r.the-seven-years-start-at-the-documents-end`;
`legal-repository-import.r.an-added-row-keeps-its-place-until-the-list-reads-again` is now
`legal-repository-import.r.an-added-row-follows-the-filter-at-once`, with its example; and
`conv.messages.r.where-and-how-long-a-message-shows` is now `conv.messages.r.repository-messages-copy-intakes`.
Custom fields became a list inside the document row (`dec.2026-11-13.custom-fields-are-a-list-in-the-document`):
`legal-repository-field.f.document`, `.f.order` and `.l.document` left the page (its `old_ids` keep
them), with the three ripple rows on that link (add, delete, erase); the list is
`legal-repository-document.f.custom-fields`, and the custom fields go with the document row itself.

**Requests to other parts' owners. These are not changes this note makes**, so none of them is in
`changed`. Each owner carries its own row in its own change note.
1. **Part 1 (chat-screens-writer):** `screen.rail` on `screens/part-1-chat.md`. The rail should draw
   New Chat, Playbooks, Intake and Repository, with Repository for Legal roles only, and Vault gone
   (`dec.2026-11-12.repository-is-in-the-menu-now`, plan §10 request 1). Today that row still
   describes the Vault menu. Until part 1 carries it, the book's rail and this part disagree.
2. **Part 4 (Intake):** `legal-activity.legal-intake-update-field` now starts `legal-counterparty-name.add`
   whenever it saves a counterparty name. Only this part's `started_by` says so. Add one sentence on
   that page.
3. **Part 9 (Settings):** `legal-intake-settings.legal-intake-create-request` starts
   `legal-counterparty-name.add` with the submitted request's counterparty name. Add one sentence the
   same way. A chat draft's name joins only on submit, so `legal-request.legal-intake-update-draft`
   starts nothing.
4. **Part 2 (Playbooks) and part 4 (Intake documents):** the person named playbooks and Intake's
   documents as sources of the counterparty list. Neither has a counterparty field in this book, so
   the list reads nothing from them until one exists. When one of them gains a counterparty field,
   its write should start `legal-counterparty-name.add`. Hitansh Chandra agreed to this for now,
   when asked whether the list may read only Repository documents and Intake requests:
   pm:request-2026-11-12-repository.md "Yes, for now".
5. **Messages:** none. `conv.messages` now covers the Repository only and copies Intake's component,
   place and timing (`dec.2026-11-13.repository-messages-copy-intake`), so no other part's messages
   change.

**The retention rules in one place**, since several notes changed them:
`legal-repository-document.c.past-seven-years` holds when 7 years have passed since the document's
end. The end is the termination date for a document terminated while in force
(`legal-repository-document.f.terminated-while-in-force`); the day Renewal left Auto for an
auto-renewing document whose End date had passed; and otherwise the day it expired, the day after
its End date, also for an expired document terminated later. A changed End date re-works the clock
from the new expiry, except that a termination made in force stands
(`dec.2026-11-13.an-end-date-change-reworks-the-clock`). `legal-repository-document.c.past-retention` holds when
`c.past-seven-years` holds and `legal-repository-document.f.erase-not-before` is blank or has passed:
a document that an add or a person's edit made past its 7 years waits 24 hours from that moment.

| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document | added | part-6-vault/legal-repository-document/00-about.md | one signed document in the Repository |
| legal-repository-field | added | part-6-vault/legal-repository-field/00-about.md | one custom field the AI found in one document; an item in the document's list, not a row of its own |
| legal-repository-import | added | part-6-vault/legal-repository-import/00-about.md | an incoming file until its checks pass |
| legal-counterparty-name | added | part-6-vault/legal-counterparty-name/00-about.md | the stored counterparty list, one row per name, no link to any record |
| legal-repository-document.f.name | added | part-6-vault/legal-repository-document/00-about.md | the document's name; a duplicate gets " (1)", " (2)" |
| legal-repository-document.f.counterparty | added | part-6-vault/legal-repository-document/00-about.md | the counterparty's name, as text; blank when none was found |
| legal-repository-document.f.type | added | part-6-vault/legal-repository-document/00-about.md | choice: one of the eight kinds of kinds-legal-repository-type.md; never blank |
| legal-repository-document.f.terminated-on | added | part-6-vault/legal-repository-document/00-about.md | the day Terminated was set; blank when not terminated |
| legal-repository-document.f.end-date | added | part-6-vault/legal-repository-document/00-about.md | the End date; never moved forward |
| legal-repository-document.f.renewal | added | part-6-vault/legal-repository-document/00-about.md | choice: auto, manual, none; blank when not found |
| legal-repository-document.f.signed-date | added | part-6-vault/legal-repository-document/00-about.md | read from the document, or from DocuSign |
| legal-repository-document.f.last-updated | added | part-6-vault/legal-repository-document/00-about.md | moves to the latest timestamp on every field change, Terminated set or undone included |
| legal-repository-document.f.created-on | added | part-6-vault/legal-repository-document/00-about.md | when it entered the Repository; the default sort |
| legal-repository-document.f.source | added | part-6-vault/legal-repository-document/00-about.md | choice: device-upload, sharepoint, google-drive, clavia |
| legal-repository-document.f.file | added | part-6-vault/legal-repository-document/00-about.md | the stored signed file |
| legal-repository-document.f.file-format | added | part-6-vault/legal-repository-document/00-about.md | choice: pdf, doc, docx |
| legal-repository-document.f.envelope-id | added | part-6-vault/legal-repository-document/00-about.md | the DocuSign envelope id, Clavia source only; with envelope-document, the once-key |
| legal-repository-document.f.envelope-document | added | part-6-vault/legal-repository-document/00-about.md | which document of the envelope it is; with envelope-id, the once-key |
| legal-repository-document.f.erase-not-before | added | part-6-vault/legal-repository-document/00-about.md | 24 hours after an add or an edit made the document past its 7 years; the erase waits until then |
| legal-repository-document.f.auto-renewal-ended-on | added | part-6-vault/legal-repository-document/00-about.md | the day Renewal left Auto after the End date passed; its 7 years count from it |
| legal-repository-document.f.custom-fields | added | part-6-vault/legal-repository-document/00-about.md | the document's custom fields, a list inside its row; personal |
| legal-repository-document.f.terminated-while-in-force | added | part-6-vault/legal-repository-document/00-about.md | yes when Terminated was set while the document was in force; its 7 years then count from the termination date |
| legal-repository-document.f.status | added | part-6-vault/legal-repository-document/00-about.md | Active, Expired or Terminated, worked out when read, not stored |
| legal-repository-document.f.last-renewal | added | part-6-vault/legal-repository-document/00-about.md | "Auto-renewed on <date>" or blank, worked out when read |
| legal-repository-document.s.active | added | part-6-vault/legal-repository-document/00-about.md | status Active |
| legal-repository-document.s.expired | added | part-6-vault/legal-repository-document/00-about.md | status Expired |
| legal-repository-document.s.terminated | added | part-6-vault/legal-repository-document/00-about.md | status Terminated |
| legal-repository-document.s.past-retention | added | part-6-vault/legal-repository-document/00-about.md | part-way: due for the retention erase |
| legal-repository-document.c.may-use | added | part-6-vault/legal-repository-document/00-about.md | Legal Admin, Senior and Junior may do everything; Non-legal roles never see the Repository |
| legal-repository-document.c.is-expired | added | part-6-vault/legal-repository-document/00-about.md | End date has passed, Renewal is not Auto, and not Terminated |
| legal-repository-document.c.is-duplicate | added | part-6-vault/legal-repository-document/00-about.md | name, counterparty and type all equal another document's |
| legal-repository-document.c.has-no-end-date | added | part-6-vault/legal-repository-document/00-about.md | End date blank: End date and Renewal show blank, never Expired |
| legal-repository-document.c.past-retention | added | part-6-vault/legal-repository-document/00-about.md | legal-repository-document.c.past-seven-years holds, and legal-repository-document.f.erase-not-before is blank or has passed |
| legal-repository-document.c.past-seven-years | added | part-6-vault/legal-repository-document/00-about.md | 7 years have passed since the document's end, the 24 hours left aside |
| legal-repository-document.c.names-match | added, then removed by chg.2026-11-15.repository-counterparty-free-text | part-6-vault/legal-repository-document/00-about.md | two counterparty names approximately match |
| legal-repository-document.r.the-counterparty-list-is-the-names-in-use | added | part-6-vault/legal-repository-document/00-about.md | decided: the Counterparty dropdown offers the stored names of legal-counterparty-name |
| legal-repository-document.r.type-is-matched-once-at-50-percent | added | part-6-vault/legal-repository-document/00-about.md | decided: matched once at arrival; below 50% the type is Other |
| legal-repository-document.r.a-newly-due-document-waits-a-day | added | part-6-vault/legal-repository-document/00-about.md | decided: a document an add or a person's edit makes past its 7 years waits 24 hours from that moment |
| legal-repository-document.x.a-2015-lease-is-uploaded | added | part-6-vault/legal-repository-document/00-about.md | example: an old lease uploaded today goes a day later |
| legal-repository-document.r.the-seven-years-start-at-the-documents-end | added | part-6-vault/legal-repository-document/00-about.md | decided: the 7 years count from the day the document expired, the day after its End date; only a termination in force starts them from the termination |
| legal-repository-document.x.terminated-while-in-force | added | part-6-vault/legal-repository-document/00-about.md | example: terminated while in force, the 7 years start that day |
| legal-repository-document.x.terminated-after-it-expired | added | part-6-vault/legal-repository-document/00-about.md | example: terminated after it expired, the clock does not move |
| legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day | added | part-6-vault/legal-repository-document/00-about.md | decided: Renewal off Auto after the End date starts the 7 years that day |
| legal-repository-document.x.alpen-bank-switched-to-none | added | part-6-vault/legal-repository-document/00-about.md | example: an auto-renewing NDA switched to None |
| legal-repository-document.x.a-mistyped-end-date | added | part-6-vault/legal-repository-document/00-about.md | example: a mistyped End date waits 24 hours |
| legal-repository-document.r.cut-text-shows-in-full-on-hover | added | part-6-vault/legal-repository-document/00-about.md | decided: cut text shows in full on hover |
| legal-repository-document.x.a-long-name | added | part-6-vault/legal-repository-document/00-about.md | example: a long name |
| legal-repository-document.r.a-group-header-says-its-name-and-count | added | part-6-vault/legal-repository-document/00-about.md | decided: a group header says its name and count to a screen reader |
| legal-repository-document.x.a-screen-reader-on-a-group | added | part-6-vault/legal-repository-document/00-about.md | example: a screen reader on a group |
| legal-repository-document.r.status-and-source-show-their-icon | added | part-6-vault/legal-repository-document/00-about.md | decided: Status and Source show their icon |
| legal-repository-document.x.the-source-chip-icons | added | part-6-vault/legal-repository-document/00-about.md | example: the Source chip's icons |
| legal-repository-document.r.the-counterparty-dropdown-is-a-to-z | added | part-6-vault/legal-repository-document/00-about.md | unknown: the Counterparty dropdown's order |
| legal-repository-document.x.dropdown-order | added, then removed by chg.2026-11-15.repository-counterparty-free-text | part-6-vault/legal-repository-document/00-about.md | example: the dropdown's order |
| legal-repository-document.r.an-end-date-change-reworks-the-clock | added | part-6-vault/legal-repository-document/00-about.md | decided: an End date change re-works the 7 years from the new expiry |
| legal-repository-document.x.alpen-bank-gets-an-extension | added | part-6-vault/legal-repository-document/00-about.md | example: an extension moves the clock |
| legal-repository-document.x.a-terminated-msa-gets-a-new-end-date | added | part-6-vault/legal-repository-document/00-about.md | example: a terminated MSA gets a new End date; its termination clock stands |
| legal-repository-document.r.a-clavia-documents-signed-date | added | part-6-vault/legal-repository-document/00-about.md | unknown: a Clavia document's Signed date is DocuSign's completion date |
| legal-repository-document.x.e-201-has-no-printed-date | added | part-6-vault/legal-repository-document/00-about.md | example: a signed file with no printed date |
| legal-repository-document.r.a-document-has-its-own-address | added | part-6-vault/legal-repository-document/00-about.md | unknown: each document has its own address |
| legal-repository-document.x.a-shared-document-link | added | part-6-vault/legal-repository-document/00-about.md | example: a shared document link |
| legal-repository-document.l.envelope | added | part-6-vault/legal-repository-document/00-about.md | the DocuSign envelope; to: unknown |
| legal-repository-field.f.key | added | part-6-vault/legal-repository-field/00-about.md | the custom field's key |
| legal-repository-field.f.value | added | part-6-vault/legal-repository-field/00-about.md | its value, as read or as corrected |
| legal-repository-field.f.kind | added | part-6-vault/legal-repository-field/00-about.md | choice: text, date; picks the editor |
| legal-repository-field.f.source-passage | added | part-6-vault/legal-repository-field/00-about.md | the sentence the value was read from, for the highlight; personal |
| legal-repository-field.f.read-value | added | part-6-vault/legal-repository-field/00-about.md | the value as the extractor read it, kept after an edit; personal |
| legal-repository-field.r.custom-fields-are-a-list-in-the-document | added | part-6-vault/legal-repository-field/00-about.md | decided: custom fields are a list inside the document row |
| legal-repository-field.x.an-nda-holds-three-fields | added | part-6-vault/legal-repository-field/00-about.md | example: an NDA holds three custom fields |
| legal-repository-field.r.an-edited-value-highlights-only-while-close | added | part-6-vault/legal-repository-field/00-about.md | decided: an edited value highlights its passage only while it stays close to what was read |
| legal-repository-field.x.a-typo-fixed | added | part-6-vault/legal-repository-field/00-about.md | example: a typo fixed still highlights |
| legal-repository-field.x.notice-period-corrected-a-lot | added | part-6-vault/legal-repository-field/00-about.md | example: a value changed a lot highlights nothing |
| legal-repository-field.c.shown | added | part-6-vault/legal-repository-field/00-about.md | has a value, appears once, never repeats a Document Field |
| legal-repository-import.f.file-name | added | part-6-vault/legal-repository-import/00-about.md | the incoming file's name |
| legal-repository-import.f.source | added | part-6-vault/legal-repository-import/00-about.md | how it came in; the same choice as the document's source |
| legal-repository-import.f.batch | added | part-6-vault/legal-repository-import/00-about.md | the pick it came in; a grouping key, no row |
| legal-repository-import.f.file | added | part-6-vault/legal-repository-import/00-about.md | the file while in process |
| legal-repository-import.f.envelope-id | added | part-6-vault/legal-repository-import/00-about.md | the DocuSign envelope, Clavia only |
| legal-repository-import.f.step | added | part-6-vault/legal-repository-import/00-about.md | choice: reading, recognising-text, checking-signatures, checking-duplicates, matching, extracting |
| legal-repository-import.f.reason | added | part-6-vault/legal-repository-import/00-about.md | choice: not-signed, unreadable |
| legal-repository-import.f.state | added | part-6-vault/legal-repository-import/00-about.md | choice: in-process, added, not-added; picks what the row holds |
| legal-repository-import.f.document | added | part-6-vault/legal-repository-import/00-about.md | the document this import became |
| legal-repository-import.f.envelope-document | added | part-6-vault/legal-repository-import/00-about.md | which document of the envelope it brings in |
| legal-repository-import.f.started-by | added | part-6-vault/legal-repository-import/00-about.md | the person who uploaded or picked the file; personal |
| legal-repository-import.f.created-on | added | part-6-vault/legal-repository-import/00-about.md | when the file came in |
| legal-repository-import.s.in-process | added | part-6-vault/legal-repository-import/00-about.md | still being checked; shown as an In process row |
| legal-repository-import.s.added | added | part-6-vault/legal-repository-import/00-about.md | passed; it became a document |
| legal-repository-import.s.not-added | added | part-6-vault/legal-repository-import/00-about.md | refused; nothing of it is kept |
| legal-repository-import.s.mid-check | added | part-6-vault/legal-repository-import/00-about.md | part-way: its checks are running |
| legal-repository-import.c.accepted-type | added | part-6-vault/legal-repository-import/00-about.md | PDF, DOC or DOCX, a single file, never a folder |
| legal-repository-import.c.signed-by-all | added | part-6-vault/legal-repository-import/00-about.md | signed by every party that needs to sign |
| legal-repository-import.c.readable | added | part-6-vault/legal-repository-import/00-about.md | can be opened and read |
| legal-repository-import.l.document | added | part-6-vault/legal-repository-import/00-about.md | the document it became, set once Added; cascade on the document's delete |
| legal-repository-import.l.started-by | added | part-6-vault/legal-repository-import/00-about.md | the person who started it; n/a, a platform user |
| legal-repository-import.l.envelope | added | part-6-vault/legal-repository-import/00-about.md | the DocuSign envelope; to: unknown |
| legal-counterparty-name.f.name | added | part-6-vault/legal-counterparty-name/00-about.md | one counterparty name; no two approximately match; not personal |
| legal-counterparty-name.r.names-only-never-removed | added | part-6-vault/legal-counterparty-name/00-about.md | decided: names only, never removed |
| legal-counterparty-name.r.starts-with-every-name-in-use | added | part-6-vault/legal-counterparty-name/00-about.md | decided: starts with every name already on Repository documents and Intake requests; playbooks and Intake documents add none for now |
| legal-repository-document.add | added | part-6-vault/legal-repository-document/add.md | make the document from an import that passed |
| legal-repository-document.set-counterparty | added | part-6-vault/legal-repository-document/set-counterparty.md | pick the counterparty from the dropdown |
| legal-repository-document.set-type | added | part-6-vault/legal-repository-document/set-type.md | pick the type from the dropdown |
| legal-repository-document.set-terminated | added | part-6-vault/legal-repository-document/set-terminated.md | set Terminated, or undo it |
| legal-repository-document.set-end-date | added | part-6-vault/legal-repository-document/set-end-date.md | pick the End date on the calendar |
| legal-repository-document.set-renewal | added | part-6-vault/legal-repository-document/set-renewal.md | pick Auto, Manual or None |
| legal-repository-document.download | added | part-6-vault/legal-repository-document/download.md | download one document in its stored format |
| legal-repository-document.download-group | added | part-6-vault/legal-repository-document/download-group.md | download a whole group as one .zip |
| legal-repository-document.delete | added | part-6-vault/legal-repository-document/delete.md | delete a document, for good once Undo is off screen |
| legal-repository-document.erase-after-retention | added | part-6-vault/legal-repository-document/erase-after-retention.md | the retention timer erases a document past its 7 years |
| legal-repository-import.add-from-device | added | part-6-vault/legal-repository-import/add-from-device.md | Upload Files from the computer, one or many |
| legal-repository-import.add-from-connection | added | part-6-vault/legal-repository-import/add-from-connection.md | add from SharePoint or Google Drive through their pickers |
| legal-repository-import.add-signed-in-clavia | added | part-6-vault/legal-repository-import/add-signed-in-clavia.md | a fully signed DocuSign envelope from Intake lands, exactly once, learnt as Intake learns it |
| legal-repository-import.check | added | part-6-vault/legal-repository-import/check.md | signed by all, readable, accepted type; on a pass it starts the add |
| legal-repository-field.edit | added | part-6-vault/legal-repository-field/edit.md | correct one custom field's value |
| legal-counterparty-name.add | added | part-6-vault/legal-counterparty-name/add.md | puts a name in the list when no stored name approximately matches; started by the actions that save a counterparty name |
| legal-repository-document.erase-after-retention.r.erases-what-is-past-retention | added | part-6-vault/legal-repository-document/erase-after-retention.md | decided: erases every document past retention, with its fields, import and file |
| legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased | added | part-6-vault/legal-repository-document/erase-after-retention.md | decided: the condition is read at the run, never remembered |
| legal-repository-document.erase-after-retention.r.what-trace-an-erase-leaves | added | part-6-vault/legal-repository-document/erase-after-retention.md | decided: an erase leaves no record |
| legal-repository-document.erase-after-retention.r.how-often-it-runs | added | part-6-vault/legal-repository-document/erase-after-retention.md | unknown: how often the timer runs |
| legal-repository-document.erase-after-retention.r.a-newly-due-document-waits-a-day | added | part-6-vault/legal-repository-document/erase-after-retention.md | decided: a run leaves a document until its erase-not-before time has come |
| legal-repository-document.erase-after-retention.x.a-2015-nda-is-uploaded | added | part-6-vault/legal-repository-document/erase-after-retention.md | example: an old NDA uploaded today is erased by the second night's run |
| legal-repository-document.set-end-date.r.clear-empties-the-end-date | added | part-6-vault/legal-repository-document/set-end-date.md | decided: Clear makes the End date blank again |
| legal-repository-document.set-end-date.x.a-wrong-end-date-is-cleared | added | part-6-vault/legal-repository-document/set-end-date.md | example: a wrong End date is cleared |
| legal-repository-document.set-end-date.t.clear | added | part-6-vault/legal-repository-document/set-end-date.md | screen text: the Clear link |
| legal-repository-document.set-end-date.r.today-saves-today-as-intake-does | added | part-6-vault/legal-repository-document/set-end-date.md | decided: the Today link saves today, as Intake's date picker does |
| legal-repository-document.set-end-date.x.today-saves-today | added | part-6-vault/legal-repository-document/set-end-date.md | example: Today saves today |
| legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock | added | part-6-vault/legal-repository-document/set-end-date.md | decided: a changed End date re-works the 7 years from the new expiry |
| legal-repository-document.set-end-date.x.alpen-bank-gets-an-extension | added | part-6-vault/legal-repository-document/set-end-date.md | example: an extension saved |
| legal-repository-document.set-terminated.x.an-auto-renewing-dpa-is-terminated | added | part-6-vault/legal-repository-document/set-terminated.md | example: an auto-renewing DPA is terminated |
| legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does | added | part-6-vault/legal-repository-field/edit.md | decided: a custom date's Today link saves today, as Intake's date picker does |
| legal-repository-document.erase-after-retention~legal-repository-import.l.document | added | part-6-vault/legal-repository-document/erase-after-retention.md | cascade: the import is erased with the document |
| legal-repository-document.erase-after-retention~legal-repository-document.s.past-retention | added | part-6-vault/legal-repository-document/erase-after-retention.md | part-way, cascade: erased at the first run its erase-not-before allows |
| legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | added | part-6-vault/legal-repository-document/delete.md | decided: the delete takes the document row with its custom fields, the import and the file |
| legal-repository-document.delete.r.when-the-delete-is-made | added | part-6-vault/legal-repository-document/delete.md | unknown: the delete is made on the server, held from the press until the message goes |
| legal-repository-document.delete.x.raj-sees-it-while-anas-message-shows | added | part-6-vault/legal-repository-document/delete.md | example: another user sees the document while the message shows |
| legal-repository-document.delete.k.confirm-first | added | part-6-vault/legal-repository-document/delete.md | case: confirm first |
| legal-repository-document.delete~legal-repository-import.l.document | added | part-6-vault/legal-repository-document/delete.md | cascade: the import goes with the document |
| legal-repository-document.delete~legal-repository-document.s.past-retention | added | part-6-vault/legal-repository-document/delete.md | part-way, cascade: a document due for the erase is deleted now |
| legal-repository-document.set-end-date~legal-repository-document.s.past-retention | added | part-6-vault/legal-repository-document/set-end-date.md | part-way, clear: a later End date, or Clear, brings it back in force |
| legal-repository-document.set-renewal~legal-repository-document.s.past-retention | added | part-6-vault/legal-repository-document/set-renewal.md | part-way, clear: Renewal Auto brings it back in force |
| legal-repository-document.set-terminated~legal-repository-document.s.past-retention | added | part-6-vault/legal-repository-document/set-terminated.md | part-way, clear: undoing a termination so it reads Active stops the wait |
| legal-repository-document.add.r.every-stored-name-goes-to-the-name-list | added | part-6-vault/legal-repository-document/add.md | decided: every stored counterparty name goes to legal-counterparty-name.add, which decides the match |
| legal-repository-document.add.x.kestrel-reaches-the-name-list | added, then removed by chg.2026-11-15.repository-counterparty-free-text | part-6-vault/legal-repository-document/add.md | example: a read name reaches the name list |
| legal-repository-document.add.k.numeric-range | added | part-6-vault/legal-repository-document/add.md | case: numeric range |
| legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list | added | part-6-vault/legal-repository-document/set-counterparty.md | decided: every saved counterparty name goes to legal-counterparty-name.add |
| legal-repository-document.set-counterparty.x.a-typed-subsidiary-reaches-the-name-list | added, then removed by chg.2026-11-15.repository-counterparty-free-text | part-6-vault/legal-repository-document/set-counterparty.md | example: a typed name reaches the name list |
| legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored | added | part-6-vault/legal-counterparty-name/add.md | decided: a typed name is stored unless the same name, ignoring case and spaces, is; then the stored spelling is used |
| legal-counterparty-name.add.x.an-exact-name-is-typed | added, then removed by chg.2026-11-15.repository-counterparty-free-text | part-6-vault/legal-counterparty-name/add.md | example: an exact stored name is typed |
| legal-repository-import.r.an-added-row-follows-the-filter-at-once | added | part-6-vault/legal-repository-import/00-about.md | decided: a row that turns Added and no longer matches the filter leaves at once |
| legal-repository-import.x.added-under-an-expired-filter-leaves | added | part-6-vault/legal-repository-import/00-about.md | example: Added rows leave the Expired filter at once |
| legal-repository-import.r.signed-documents-are-fetched-like-intake | added | part-6-vault/legal-repository-import/00-about.md | decided: a signed envelope is learnt as Intake learns it, by Connect events and the hourly fetch |
| legal-repository-import.x.the-fetch-finds-it-signed | added | part-6-vault/legal-repository-import/00-about.md | example: the fetch finds an envelope signed |
| legal-repository-import.add-signed-in-clavia.r.a-signed-fetch-starts-the-checks | added | part-6-vault/legal-repository-import/add-signed-in-clavia.md | decided: a signed envelope, learnt by event or fetch, starts the checks |
| legal-repository-import.add-signed-in-clavia.r.how-a-fetch-knows-it-was-brought-in | added | part-6-vault/legal-repository-import/add-signed-in-clavia.md | unknown: how a repeated fetch knows the envelope was already brought in |
| legal-repository-import.add-signed-in-clavia.x.fetched-twice | added | part-6-vault/legal-repository-import/add-signed-in-clavia.md | example: one envelope fetched twice |
| legal-repository-import.add-signed-in-clavia.x.a-fetch-a-week-later | added | part-6-vault/legal-repository-import/add-signed-in-clavia.md | example: a fetch a week after a delete |
| legal-repository-import.add-signed-in-clavia.x.a-forged-call | added | part-6-vault/legal-repository-import/add-signed-in-clavia.md | example: a forged call |
| legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file | added | part-6-vault/legal-repository-import/add-from-device.md | decided: one file reads Uploading 1 file |
| legal-repository-import.add-from-device.x.one-file-only | added | part-6-vault/legal-repository-import/add-from-device.md | example: one file chosen |
| legal-repository-import.add-from-device.t.started-one | added | part-6-vault/legal-repository-import/add-from-device.md | screen text: the start message for one file |
| legal-repository-import.check.r.a-file-already-past-retention-is-added-with-a-warning | added | part-6-vault/legal-repository-import/check.md | decided: a file already past retention is added, with a warning on its line |
| legal-repository-import.check.x.an-nda-that-ended-in-2015 | added, then removed by chg.2026-11-15.repository-upload-corner | part-6-vault/legal-repository-import/check.md | example: an NDA that ended in 2015 |
| legal-repository-import.check.t.past-retention | added, then removed by chg.2026-11-15.repository-upload-corner | part-6-vault/legal-repository-import/check.md | screen text: the warning, after adding, that the file will be erased in 24 hours |
| legal-repository-document.add~legal-repository-document.l.envelope | added | part-6-vault/legal-repository-document/add.md | keep: a Clavia document keeps its envelope's id |
| legal-repository-import.add-from-device~legal-repository-import.l.started-by | added | part-6-vault/legal-repository-import/add-from-device.md | keep: each import names the person who chose the files |
| legal-repository-import.add-from-connection~legal-repository-import.l.started-by | added | part-6-vault/legal-repository-import/add-from-connection.md | keep: each import names the person who picked the files |
| legal-repository-import.add-signed-in-clavia~legal-repository-import.l.envelope | added | part-6-vault/legal-repository-import/add-signed-in-clavia.md | keep: the envelope and its request are not changed |
| legal-repository-import.check~legal-repository-import.l.document | added | part-6-vault/legal-repository-import/check.md | keep: the check sets the link once the add has made the document |
| kind.legal-repository-source | added | part-6-vault/kinds-legal-repository-source.md | the four sources a document arrives from |
| kind.legal-repository-source.device-upload | added | part-6-vault/kinds-legal-repository-source.md | Device upload; calls legal-repository-import.add-from-device |
| kind.legal-repository-source.sharepoint | added | part-6-vault/kinds-legal-repository-source.md | SharePoint; calls legal-repository-import.add-from-connection |
| kind.legal-repository-source.google-drive | added | part-6-vault/kinds-legal-repository-source.md | Google Drive; calls legal-repository-import.add-from-connection |
| kind.legal-repository-source.clavia | added | part-6-vault/kinds-legal-repository-source.md | Clavia; calls legal-repository-import.add-signed-in-clavia |
| kind.legal-repository-type | added | part-6-vault/kinds-legal-repository-type.md | the eight document types: seven fixed and Other |
| kind.legal-repository-type.mutual-nda | added | part-6-vault/kinds-legal-repository-type.md | Mutual NDA; a stored value, calls no action |
| kind.legal-repository-type.one-way-nda | added | part-6-vault/kinds-legal-repository-type.md | One-way NDA; a stored value, calls no action |
| kind.legal-repository-type.msa | added | part-6-vault/kinds-legal-repository-type.md | MSA; a stored value, calls no action |
| kind.legal-repository-type.dpa | added | part-6-vault/kinds-legal-repository-type.md | DPA; a stored value, calls no action |
| kind.legal-repository-type.sow | added | part-6-vault/kinds-legal-repository-type.md | SoW; a stored value, calls no action |
| kind.legal-repository-type.order-form | added | part-6-vault/kinds-legal-repository-type.md | Order Form; a stored value, calls no action |
| kind.legal-repository-type.notice-of-non-renewal | added | part-6-vault/kinds-legal-repository-type.md | Notice of Non-renewal; a stored value, calls no action |
| kind.legal-repository-type.other | added | part-6-vault/kinds-legal-repository-type.md | Other; below 50% confidence, or picked by hand; a stored value, calls no action |
| feat.repository-list | added | part-6-vault/feature-repository-list.md | Find a signed document; full depth |
| feat.repository-list.scope.menu-item | added | part-6-vault/feature-repository-list.md | in: the Repository item in the rail, for Legal roles only |
| feat.repository-list.scope.table | added | part-6-vault/feature-repository-list.md | in: columns, row content, open a row, the row menu |
| feat.repository-list.scope.count | added | part-6-vault/feature-repository-list.md | in: "All N", which clears filters only |
| feat.repository-list.scope.filters | added | part-6-vault/feature-repository-list.md | in: the five chips, values that exist, counts, multi-select, Clear filters |
| feat.repository-list.scope.end-date-range | added | part-6-vault/feature-repository-list.md | in: the End date windows and the custom range calendar |
| feat.repository-list.scope.group | added | part-6-vault/feature-repository-list.md | in: one level of grouping by Counterparty or Type |
| feat.repository-list.scope.search | added | part-6-vault/feature-repository-list.md | in: search over name, counterparty and type |
| feat.repository-list.scope.sort | added | part-6-vault/feature-repository-list.md | in: every heading sorts; newest Created on first; blanks last |
| feat.repository-list.scope.in-process-rows | added | part-6-vault/feature-repository-list.md | in: In process rows at the top, not openable, left out of counts and ZIPs |
| feat.repository-list.scope.same-as-intake | added | part-6-vault/feature-repository-list.md | in: loading, scrolling, address, search timing, loading and error states |
| feat.repository-list.scope.empty-states | added | part-6-vault/feature-repository-list.md | in: the two "nothing matches" states |
| feat.repository-list.scope.terminate-from-row-menu | added | part-6-vault/feature-repository-list.md | out: planned for later |
| feat.repository-list.scope.counterparty-parent-groups | added | part-6-vault/feature-repository-list.md | out: planned for later |
| feat.repository-add | added | part-6-vault/feature-repository-add.md | Add signed documents; full depth |
| feat.repository-add.scope.upload-files | added | part-6-vault/feature-repository-add.md | in: Upload Files from the computer, one or many |
| feat.repository-add.scope.add-from-drive | added | part-6-vault/feature-repository-add.md | in: Add from SharePoint or Google Drive, with each one's picker |
| feat.repository-add.scope.connect | added | part-6-vault/feature-repository-add.md | in: the Upload menu offers only the sources the platform has connected; no person connects one in the app |
| feat.repository-add.scope.signed-in-clavia | added | part-6-vault/feature-repository-add.md | in: a DocuSign envelope from Intake lands once every signer signed |
| feat.repository-add.scope.checks | added | part-6-vault/feature-repository-add.md | in: signed by all, readable, accepted type |
| feat.repository-add.scope.duplicates | added | part-6-vault/feature-repository-add.md | in: duplicates are added and numbered "Name (1)" |
| feat.repository-add.scope.progress | added | part-6-vault/feature-repository-add.md | in: "Uploading N files", per-file lines, the six steps, the result |
| feat.repository-add.scope.extraction | added | part-6-vault/feature-repository-add.md | in: name, counterparty, type, End date, Renewal, Signed date, custom fields |
| feat.repository-add.scope.ongoing-sync | added | part-6-vault/feature-repository-add.md | out: planned for later |
| feat.repository-add.scope.image-scans | added | part-6-vault/feature-repository-add.md | out: planned for later |
| feat.repository-details | added | part-6-vault/feature-repository-details.md | Read and correct one document; full depth |
| feat.repository-details.scope.layout | added | part-6-vault/feature-repository-details.md | in: two panes, the divider, open and close, Escape |
| feat.repository-details.scope.document-fields | added | part-6-vault/feature-repository-details.md | in: the nine Document Fields and their editors |
| feat.repository-details.scope.status | added | part-6-vault/feature-repository-details.md | in: Terminated set or undone by any Legal role |
| feat.repository-details.scope.custom-fields | added | part-6-vault/feature-repository-details.md | in: custom fields in document order; values edited |
| feat.repository-details.scope.highlight | added | part-6-vault/feature-repository-details.md | in: a custom field highlights its source passage |
| feat.repository-details.scope.viewer | added | part-6-vault/feature-repository-details.md | in: the signed file, read-only, exactly as it is |
| feat.repository-details.scope.switcher | added | part-6-vault/feature-repository-details.md | in: the document switcher with its search |
| feat.repository-details.scope.change-history | added | part-6-vault/feature-repository-details.md | out: planned for later |
| feat.repository-details.scope.related-documents | added | part-6-vault/feature-repository-details.md | out: planned for later |
| feat.repository-details.scope.cancelled-renewals-detected | added | part-6-vault/feature-repository-details.md | out: planned for later |
| feat.repository-details.scope.field-settings-screen | added | part-6-vault/feature-repository-details.md | out: planned for later |
| feat.repository-details.scope.manual-renewals | added | part-6-vault/feature-repository-details.md | out: planned for later |
| feat.repository-details.scope.add-remove-custom-fields | added | part-6-vault/feature-repository-details.md | out: not in this version, by the request |
| feat.repository-details.scope.type-settings | added | part-6-vault/feature-repository-details.md | out: the types are handled in settings later |
| feat.repository-details.scope.custom-field-edit-history | added | part-6-vault/feature-repository-details.md | out: custom field edits are tracked by the later activity feature |
| feat.repository-download-and-delete | added | part-6-vault/feature-repository-download-and-delete.md | Download and delete; full depth |
| feat.repository-download-and-delete.scope.download | added | part-6-vault/feature-repository-download-and-delete.md | in: one document, in its stored format |
| feat.repository-download-and-delete.scope.download-zip | added | part-6-vault/feature-repository-download-and-delete.md | in: a whole group as one .zip |
| feat.repository-download-and-delete.scope.delete | added | part-6-vault/feature-repository-download-and-delete.md | in: Delete with a confirm and Undo |
| feat.repository-download-and-delete.scope.retention-erase | added | part-6-vault/feature-repository-download-and-delete.md | in: a document is erased when its retention ends |
| feat.repository-download-and-delete.scope.erase-trace | added | part-6-vault/feature-repository-download-and-delete.md | out: a trace of an erased document, solved later |
| q.feat-repository-add-load-and-cost | added | part-6-vault/feature-repository-add.md | open, for engineering: load and cost of a bulk upload with no limit, every file read four ways |
| q.repository-depth | added | part-0-front/features.md | answered: "Full for all four" |
| q.legal-repository-document-delete-is-for-good | added | part-6-vault/legal-repository-document/delete.md | answered: one-way: gone for good once Undo is off screen |
| q.legal-repository-import-device-signature-evidence | added | part-6-vault/legal-repository-import/check.md | answered: one-way: a file with neither e-signature evidence nor signatures is not added |
| q.legal-repository-import-false-not-signed-override | added | part-6-vault/legal-repository-import/check.md | answered: one-way: no override |
| q.legal-repository-import-what-a-failed-file-keeps | added | part-6-vault/legal-repository-import/00-about.md | answered: one-way: nothing is kept of a file not added |
| q.legal-repository-document-terminated-can-be-undone | added | part-6-vault/legal-repository-document/set-terminated.md | answered: one-way: Terminated can be undone; Last updated moves |
| q.obj-lb-counterparty-is-the-company-wide-list | added | part-6-vault/legal-repository-document/00-about.md | answered: one-way: the list is the stored counterparty names |
| q.legal-repository-document-how-long-files-are-kept | added | part-6-vault/legal-repository-document/00-about.md | answered: one-way: 7 years after expiry, for now |
| q.legal-repository-document-where-files-are-stored | added | part-6-vault/legal-repository-document/00-about.md | open: one-way, for engineering: where the files are stored |
| q.legal-repository-document-retention-when-it-never-expires | added | part-6-vault/legal-repository-document/00-about.md | answered: one-way: when the 7 years start |
| q.legal-repository-import-connection-folder-failures | added | part-6-vault/legal-repository-import/add-from-connection.md | answered: what a picked folder's failing files show |
| q.legal-repository-document-switcher-lists-in-process | added | part-6-vault/legal-repository-document/00-about.md | answered: does the switcher list In process documents |
| q.legal-repository-document-counterparty-names-match | added | part-6-vault/legal-repository-document/00-about.md | answered: names that differ only by case or punctuation |
| q.legal-repository-document-counterparty-names-of-deleted-records | added | part-6-vault/legal-repository-document/00-about.md | answered: a name used only by a deleted record |
| q.legal-repository-document-counterparty-names-a-person-cannot-see | added | part-6-vault/legal-repository-document/00-about.md | answered: names from requests the person cannot open |
| q.legal-repository-document-type-is-a-template | added | part-6-vault/legal-repository-document/00-about.md | answered: one-way: one of seven fixed types or Other |
| q.legal-repository-import-is-its-own-record | added | part-6-vault/legal-repository-import/00-about.md | open: one-way, for engineering: an import is its own record |
| q.legal-repository-field-is-its-own-row | added | part-6-vault/legal-repository-field/00-about.md | answered: one-way: a list inside the document row |
| q.legal-repository-import-whose-connection | added | part-6-vault/legal-repository-import/add-from-connection.md | answered: one-way: one company connection |
| q.legal-repository-document-reads-are-gated | added | part-6-vault/legal-repository-document/00-about.md | open: one-way, for engineering: how Legal roles only is enforced |
| q.legal-repository-import-clavia-which-file | added | part-6-vault/legal-repository-import/add-signed-in-clavia.md | answered: one-way: one document per document in the envelope |
| q.legal-repository-import-clavia-skips-the-checks | added | part-6-vault/legal-repository-import/check.md | answered: does a Clavia-signed document run the signature check |
| q.legal-repository-import-clavia-after-delete | added | part-6-vault/legal-repository-import/add-signed-in-clavia.md | open: one-way, for engineering: a fetch or retry after the document was deleted |
| q.legal-repository-document-name-from-file-or-title | added | part-6-vault/legal-repository-document/add.md | answered: file name or title read from the document |
| q.legal-repository-import-progress-shape | added | part-6-vault/legal-repository-import/00-about.md | answered: the shape of the upload progress |
| q.legal-repository-import-leaving-mid-upload | added | part-6-vault/legal-repository-import/add-from-device.md | answered: the person leaves while files are still being sent |
| q.legal-repository-import-a-step-fails | added | part-6-vault/legal-repository-import/check.md | open, for engineering: a step fails or never answers |
| q.legal-repository-import-in-process-rows-under-filters-and-groups | added | part-6-vault/legal-repository-import/00-about.md | answered: In process rows under a filter, search or grouping |
| q.legal-repository-document-duplicates-in-one-batch | added | part-6-vault/legal-repository-document/add.md | answered: two duplicates in one batch |
| q.legal-repository-document-expiry-moves-last-updated | added | part-6-vault/legal-repository-document/00-about.md | answered: does expiring or auto-renewing move Last updated |
| q.legal-repository-document-expired-on-the-end-date | added | part-6-vault/legal-repository-document/00-about.md | answered: Active or Expired on the End date itself |
| q.legal-repository-document-last-renewal-after-many-terms | added | part-6-vault/legal-repository-document/00-about.md | answered: which date after several roll-overs |
| q.legal-repository-document-today-whose-clock | added | part-6-vault/legal-repository-document/00-about.md | answered: whose today the End date windows use |
| q.legal-repository-document-keeps-the-confidence | added | part-6-vault/legal-repository-document/add.md | answered: is the type match's confidence stored |
| q.legal-repository-field-today-link-saves | added | part-6-vault/legal-repository-field/edit.md | answered: does the calendar's Today link save |
| q.legal-repository-document-group-zip-follows-filters | added | part-6-vault/legal-repository-document/download-group.md | answered: does a group ZIP follow the filters |
| q.legal-repository-document-switcher-read-cap | added | part-6-vault/legal-repository-document/00-about.md | answered: how much the switcher reads |
| q.legal-repository-route-and-rail-place | added | part-6-vault/legal-repository-document/00-about.md | answered: route, old Vault links, rail place |
| q.legal-repository-no-ask-clavia | added | part-6-vault/legal-repository-document/00-about.md | answered: Vault's Ask Clavia goes |
| q.legal-repository-document-erase-leaves-a-trace | added | part-6-vault/legal-repository-document/erase-after-retention.md | answered: one-way: an erase leaves no record |
| q.legal-repository-document-two-people-at-once | added | part-6-vault/legal-repository-document/00-about.md | answered: two Legal users change one document at once |
| q.feat-repository-list-load-and-cost | added | part-6-vault/feature-repository-list.md | open, for engineering: load and cost of the list |
| q.feat-repository-details-load-and-cost | added | part-6-vault/feature-repository-details.md | open, for engineering: load and cost of the details page |
| q.feat-repository-download-and-delete-load-and-cost | added | part-6-vault/feature-repository-download-and-delete.md | open, for engineering: load and cost of downloads, ZIPs and deletes |
| q.legal-counterparty-name-a-persons-name | added | part-6-vault/legal-counterparty-name/00-about.md | answered: one-way: a person's name in the list is kept like any other |
| q.legal-counterparty-name-intake-offers-the-list | added | part-6-vault/legal-counterparty-name/00-about.md | answered: Intake's counterparty field does not offer the list |
| q.legal-counterparty-name-add-fails | added | part-6-vault/legal-counterparty-name/add.md | open, for engineering: storing a new name fails |
| q.legal-counterparty-name-add-from-a-draft | added | part-6-vault/legal-counterparty-name/add.md | answered: a chat draft's name joins on submit |
| q.legal-counterparty-name-add-spaces | added | part-6-vault/legal-counterparty-name/add.md | answered: spaces around a name |
| q.legal-counterparty-name-add-two-at-once | added | part-6-vault/legal-counterparty-name/add.md | open, for engineering: two near-matching names saved at once |
| q.legal-repository-document-a-gone-document-on-an-open-page | added | part-6-vault/legal-repository-document/delete.md | answered: an open page whose document is gone |
| q.legal-repository-document-a-hand-edit-puts-it-past-retention | added | part-6-vault/legal-repository-document/erase-after-retention.md | answered: one-way: warn before an edit makes a document due for the erase |
| q.legal-repository-document-add-is-all-or-nothing | added | part-6-vault/legal-repository-document/add.md | open, for engineering: the add stops part way |
| q.legal-repository-document-counterparty-dropdown-read-cap | added | part-6-vault/legal-repository-document/set-counterparty.md | open, for engineering: how many names the dropdown reads |
| q.legal-repository-document-counterparty-how-small-a-spelling-difference | added | part-6-vault/legal-repository-document/00-about.md | answered: how small a spelling difference matches |
| q.legal-repository-document-counterparty-names-kept-after-delete | added | part-6-vault/legal-repository-document/00-about.md | answered: one-way: names are stored, names only |
| q.legal-repository-document-counterparty-typed-blank | added | part-6-vault/legal-repository-document/00-about.md | answered: Save stays off until a name is entered |
| q.legal-repository-document-counterparty-typed-near-match | added | part-6-vault/legal-repository-document/00-about.md | answered: a typed name near one in the list |
| q.legal-repository-document-counterparty-what-approximate-means | added | part-6-vault/legal-repository-document/00-about.md | answered: what an approximate match is |
| q.legal-repository-document-delete-an-in-process-row | added | part-6-vault/legal-repository-document/delete.md | answered: Delete on an In process row |
| q.legal-repository-document-delete-stops-part-way | added | part-6-vault/legal-repository-document/delete.md | open, for engineering: a delete stops part way |
| q.legal-repository-document-delete-when-the-browser-is-cut-off | added | part-6-vault/legal-repository-document/delete.md | open: one-way, for engineering: a browser cut off while the message shows |
| q.legal-repository-document-delete-when-the-page-is-left | added | part-6-vault/legal-repository-document/delete.md | answered: leaving or closing the page sends the delete |
| q.legal-repository-document-duplicate-number-is-kept | added | part-6-vault/legal-repository-document/add.md | answered: a duplicate's number is kept |
| q.legal-repository-document-end-date-can-be-cleared | added | part-6-vault/legal-repository-document/set-end-date.md | answered: can an End date be cleared |
| q.legal-repository-document-erase-during-a-download | added | part-6-vault/legal-repository-document/erase-after-retention.md | open, for engineering: an erase during a download |
| q.legal-repository-document-erase-how-often | added | part-6-vault/legal-repository-document/erase-after-retention.md | open, for engineering: how often the retention timer runs |
| q.legal-repository-document-erase-stops-part-way | added | part-6-vault/legal-repository-document/erase-after-retention.md | open, for engineering: an erase run stops part way |
| q.legal-repository-document-keys-the-request-does-not-give | added | part-6-vault/legal-repository-document/00-about.md | answered: the keys the request does not give |
| q.legal-repository-document-nothing-to-download-yet | added | part-6-vault/legal-repository-document/download-group.md | answered: when Nothing to download yet shows |
| q.legal-repository-document-two-duplicates-at-the-same-moment | added | part-6-vault/legal-repository-document/add.md | open, for engineering: two duplicates checked in the same instant |
| q.legal-repository-document-zip-file-names | added | part-6-vault/legal-repository-document/download-group.md | answered: the .zip's name and same-named files in it |
| q.legal-repository-document-zip-reads-the-whole-group | added | part-6-vault/legal-repository-document/download-group.md | open, for engineering: how Download ZIP reads a large group |
| q.legal-repository-field-edit-document-gone | added | part-6-vault/legal-repository-field/edit.md | answered: a save after the document is gone |
| q.legal-repository-field-edit-half-saved | added | part-6-vault/legal-repository-field/edit.md | open, for engineering: the value saved without Last updated |
| q.legal-repository-field-edit-same-day | added | part-6-vault/legal-repository-field/edit.md | answered: picking the day a value already holds |
| q.legal-repository-field-edit-spaces | added | part-6-vault/legal-repository-field/edit.md | answered: spaces around a typed value |
| q.legal-repository-field-highlight-after-an-edit | added | part-6-vault/legal-repository-field/00-about.md | answered: what an edited field highlights |
| q.legal-repository-import-clavia-event-is-proven | added | part-6-vault/legal-repository-import/add-signed-in-clavia.md | open: one-way, for engineering: proving a DocuSign event is real |
| q.legal-repository-import-clavia-in-process-row | added | part-6-vault/legal-repository-import/00-about.md | answered: who sees a Clavia In process row |
| q.legal-repository-import-clavia-request-gone | added | part-6-vault/legal-repository-import/add-signed-in-clavia.md | open, for engineering: the request is gone when the envelope completes |
| q.legal-repository-import-connection-copy-fails | added | part-6-vault/legal-repository-import/add-from-connection.md | answered: a picked file cannot be copied in |
| q.legal-repository-import-second-batch-while-one-runs | added | part-6-vault/legal-repository-import/add-from-device.md | answered: a second batch while one runs |
| q.legal-repository-import-what-the-ai-keeps | added | part-6-vault/legal-repository-import/check.md | open: one-way, for engineering: what the outside AI programs keep |
| q.legal-repository-import-where-a-not-added-line-is-held | added | part-6-vault/legal-repository-import/00-about.md | open, for engineering: where a Not added line is held |
| q.conv-messages-position-and-timing | added | conventions/messages.md | answered: where a message shows and for how long |
| q.legal-repository-import-a-row-turns-added-under-a-filter | added | part-6-vault/legal-repository-import/00-about.md | answered: a row that turns Added under a filter |
| q.legal-repository-import-one-file-wording | added | part-6-vault/legal-repository-import/add-from-device.md | answered: the start message's wording for one file |
| q.legal-counterparty-name-add-what-exact-means | added | part-6-vault/legal-counterparty-name/add.md | answered: what counts as the very same name |
| q.legal-repository-document-counterparty-dropdown-order | added | part-6-vault/legal-repository-document/00-about.md | open: the Counterparty dropdown's order |
| q.legal-repository-document-counterparty-fuzzy-score | added | part-6-vault/legal-repository-document/00-about.md | open: one-way, for engineering: the similarity score that merges names |
| q.legal-repository-document-when-the-24-hours-start | added | part-6-vault/legal-repository-document/00-about.md | open: one-way, for engineering: when the 24 hours start |
| q.legal-repository-field-how-close-an-edit-is | added | part-6-vault/legal-repository-field/00-about.md | open, for engineering: how close an edited value must stay to highlight |
| q.legal-repository-import-clavia-repeat-fetch | added | part-6-vault/legal-repository-import/add-signed-in-clavia.md | open, for engineering: a repeated fetch of one envelope |
| q.legal-repository-document-a-clavia-documents-signed-date | added | part-6-vault/legal-repository-document/00-about.md | open, for engineering: a Clavia document's Signed date |
| q.legal-repository-document-its-own-address | added | part-6-vault/legal-repository-document/00-about.md | open, for engineering: does each document have its own address |
| dec.2026-11-12.repository-replaces-vault | added | decisions/dec.2026-11-12.repository-replaces-vault.md | the Repository replaces the Vault |
| dec.2026-11-12.repository-is-in-the-menu-now | added | decisions/dec.2026-11-12.repository-is-in-the-menu-now.md | the Repository is in the rail now; reverses LB-573 for this item only |
| dec.2026-11-12.no-end-date-shows-blank | added | decisions/dec.2026-11-12.no-end-date-shows-blank.md | a document with no End date of its own shows End date and Renewal blank |
| dec.2026-11-12.repository-depth | added | decisions/dec.2026-11-12.repository-depth.md | full depth for all four features |
| dec.2026-11-12.a-deleted-document-is-gone-for-good | added | decisions/dec.2026-11-12.a-deleted-document-is-gone-for-good.md | one-way: a delete is for good once Undo is off screen |
| dec.2026-11-12.only-signed-files-enter-with-no-override | added | decisions/dec.2026-11-12.only-signed-files-enter-with-no-override.md | one-way: only fully signed files enter, with no override |
| dec.2026-11-12.a-file-not-added-keeps-nothing | added | decisions/dec.2026-11-12.a-file-not-added-keeps-nothing.md | one-way: nothing is kept of a file not added |
| dec.2026-11-12.terminated-can-be-undone | added | decisions/dec.2026-11-12.terminated-can-be-undone.md | one-way: Terminated can be undone and moves Last updated |
| dec.2026-11-12.documents-are-kept-seven-years-after-expiry | added | decisions/dec.2026-11-12.documents-are-kept-seven-years-after-expiry.md | one-way: kept 7 years after expiry, for now |
| dec.2026-11-12.the-counterparty-list-is-stored-names | added | decisions/dec.2026-11-12.the-counterparty-list-is-stored-names.md | one-way: the counterparty list is stored, names only, never removed |
| dec.2026-11-12.retention-starts-at-the-documents-end | added | decisions/dec.2026-11-12.retention-starts-at-the-documents-end.md | one-way: when the 7 years start |
| dec.2026-11-12.type-is-one-of-seven-or-other | added | decisions/dec.2026-11-12.type-is-one-of-seven-or-other.md | one-way: Type is one of seven fixed types or Other |
| dec.2026-11-12.one-company-connection | added | decisions/dec.2026-11-12.one-company-connection.md | one-way: one company SharePoint and Google Drive connection, connected by the platform team |
| dec.2026-11-12.an-erase-leaves-no-trace | added | decisions/dec.2026-11-12.an-erase-leaves-no-trace.md | one-way: an erase leaves no record |
| dec.2026-11-12.one-repository-document-per-signed-document | added | decisions/dec.2026-11-12.one-repository-document-per-signed-document.md | one-way: one document per document in an envelope, unlinked |
| dec.2026-11-13.a-persons-counterparty-name-is-kept | added | decisions/dec.2026-11-13.a-persons-counterparty-name-is-kept.md | one-way: a person's name in the counterparty list is kept like any other |
| dec.2026-11-13.warn-before-an-edit-makes-it-due | added | decisions/dec.2026-11-13.warn-before-an-edit-makes-it-due.md | one-way: the save warns before an edit makes a document due for the erase |
| dec.2026-11-13.an-old-upload-is-erased-after-a-day | added | decisions/dec.2026-11-13.an-old-upload-is-erased-after-a-day.md | one-way: a document past retention on arrival is erased 24 hours after it is added; the warning shows after adding |
| dec.2026-11-13.termination-after-expiry-keeps-the-clock | added | decisions/dec.2026-11-13.termination-after-expiry-keeps-the-clock.md | one-way: terminating any expired document keeps its 7-year clock from the End date |
| dec.2026-11-13.renewal-none-starts-the-clock-that-day | added | decisions/dec.2026-11-13.renewal-none-starts-the-clock-that-day.md | one-way: Renewal off Auto after the End date starts the 7 years that day |
| dec.2026-11-13.every-newly-due-document-waits-a-day | added | decisions/dec.2026-11-13.every-newly-due-document-waits-a-day.md | one-way: every document an add or an edit makes due waits 24 hours |
| dec.2026-11-13.signed-documents-are-fetched-like-intake | added | decisions/dec.2026-11-13.signed-documents-are-fetched-like-intake.md | one-way: signed envelopes are learnt as Intake learns them |
| dec.2026-11-13.repository-messages-copy-intake | added | decisions/dec.2026-11-13.repository-messages-copy-intake.md | two-way: Repository messages copy Intake's |
| dec.2026-11-13.an-end-date-change-reworks-the-clock | added | decisions/dec.2026-11-13.an-end-date-change-reworks-the-clock.md | one-way: an End date change re-works the 7 years from the new expiry; a termination in force stands |
| dec.2026-11-13.custom-fields-are-a-list-in-the-document | added | decisions/dec.2026-11-13.custom-fields-are-a-list-in-the-document.md | one-way: custom fields are a list inside the document row, as the design prototype keeps them |
| actor.docusign-connect | added | part-0-front/actors.md | outside: DocuSign Connect events, with an hourly status fetch as the backstop; starts add-signed-in-clavia |
| actor.signature-check | added | part-0-front/actors.md | program: confirms every party that must sign has signed |
| actor.ocr | added | part-0-front/actors.md | program: recognises text in scans |
| actor.type-matcher | added | part-0-front/actors.md | agent: matches the closest type, set at 50% or more |
| actor.field-extractor | added | part-0-front/actors.md | agent: reads the fields; leaves one blank when not supported |
| actor.sharepoint-picker | added | part-0-front/actors.md | outside: Microsoft's own file picker |
| actor.google-drive-picker | added | part-0-front/actors.md | outside: Google's own file picker |
| actor.repository-retention-timer | added | part-0-front/actors.md | timer: starts erase-after-retention; written as an actor id because K13 reads `timer.` as an action id |
| conv.messages | added | conventions/messages.md | how a short message after an action shows; the Repository copies Intake |
| conv.messages.r.every-message-uses-the-one-message-area | added | conventions/messages.md | today: the app mounts one message area, and Intake uses it |
| conv.messages.r.repository-messages-copy-intakes | added | conventions/messages.md | decided: Repository messages use Intake's component, place and timing, Undo included |
| screen.repository-details.end-date-clear | added | screens/part-6-vault.md | the End date calendar's Clear link |
| book.screens-part-6-vault | added | screens/part-6-vault.md | the Repository's screens index |
| screen.repository-list | added | screens/part-6-vault.md | screen: the list |
| screen.repository-list.upload | added | screens/part-6-vault.md | opens the Upload menu |
| screen.repository-list.all | added | screens/part-6-vault.md | "All N"; clears filters only |
| screen.repository-list.filter-counterparty | added | screens/part-6-vault.md | the Counterparty chip |
| screen.repository-list.filter-type | added | screens/part-6-vault.md | the Type chip |
| screen.repository-list.filter-status | added | screens/part-6-vault.md | the Status chip |
| screen.repository-list.filter-end-date | added | screens/part-6-vault.md | the End date chip |
| screen.repository-list.filter-source | added | screens/part-6-vault.md | the Source chip |
| screen.repository-list.filter-option-tick | added | screens/part-6-vault.md | ticks a value in a chip's menu |
| screen.repository-list.filter-end-date-custom | added | screens/part-6-vault.md | Custom range… in the End date chip |
| screen.repository-list.clear-filters | added | screens/part-6-vault.md | Clear filters |
| screen.repository-list.group | added | screens/part-6-vault.md | the Group menu |
| screen.repository-list.group-counterparty | added | screens/part-6-vault.md | group by Counterparty |
| screen.repository-list.group-type | added | screens/part-6-vault.md | group by Type |
| screen.repository-list.group-remove | added | screens/part-6-vault.md | remove grouping |
| screen.repository-list.collapse-all | added | screens/part-6-vault.md | Collapse all or Expand all |
| screen.repository-list.search | added | screens/part-6-vault.md | search over name, counterparty and type |
| screen.repository-list.column-sort | added | screens/part-6-vault.md | a heading sorts |
| screen.repository-list.list-end | added | screens/part-6-vault.md | the next batch loads as you scroll |
| screen.repository-list.row-open | added | screens/part-6-vault.md | opens the details page |
| screen.repository-list.row-more | added | screens/part-6-vault.md | the row ⋯ menu |
| screen.repository-list.row-view-details | added | screens/part-6-vault.md | View details |
| screen.repository-list.row-download | added | screens/part-6-vault.md | Download |
| screen.repository-list.row-delete | added | screens/part-6-vault.md | Delete; opens the delete dialog |
| screen.repository-list.group-header | added | screens/part-6-vault.md | folds or opens a group |
| screen.repository-list.group-more | added | screens/part-6-vault.md | the group ⋯ menu |
| screen.repository-list.group-download-zip | added | screens/part-6-vault.md | Download ZIP of the group |
| screen.repository-list.empty-clear-filters | added | screens/part-6-vault.md | Clear filters in the nothing-matches state |
| screen.repository-upload-menu | added | screens/part-6-vault.md | screen: the Upload menu |
| screen.repository-upload-menu.upload-files | added | screens/part-6-vault.md | Upload Files from the computer |
| screen.repository-upload-menu.sharepoint | added | screens/part-6-vault.md | Add from SharePoint |
| screen.repository-upload-menu.google-drive | added | screens/part-6-vault.md | Add from Google Drive |
| screen.repository-sharepoint-picker | added | screens/part-6-vault.md | screen: Microsoft's picker |
| screen.repository-sharepoint-picker.confirm | added | screens/part-6-vault.md | confirms the picked files |
| screen.repository-sharepoint-picker.cancel | added | screens/part-6-vault.md | Cancel |
| screen.repository-google-drive-picker | added | screens/part-6-vault.md | screen: Google's picker |
| screen.repository-google-drive-picker.confirm | added | screens/part-6-vault.md | confirms the picked files |
| screen.repository-google-drive-picker.cancel | added | screens/part-6-vault.md | Cancel |
| screen.repository-end-date-calendar | added | screens/part-6-vault.md | screen: the custom range calendar |
| screen.repository-end-date-calendar.prev-month | added | screens/part-6-vault.md | previous month |
| screen.repository-end-date-calendar.next-month | added | screens/part-6-vault.md | next month |
| screen.repository-end-date-calendar.day | added | screens/part-6-vault.md | picks a day |
| screen.repository-end-date-calendar.back | added | screens/part-6-vault.md | back to the windows |
| screen.repository-end-date-calendar.apply | added | screens/part-6-vault.md | applies the range |
| screen.repository-upload-progress | added | screens/part-6-vault.md | screen: the upload progress |
| screen.repository-upload-progress.close | added | screens/part-6-vault.md | closes the progress |
| screen.repository-delete-dialog | added | screens/part-6-vault.md | screen: the delete dialog |
| screen.repository-delete-dialog.delete | added | screens/part-6-vault.md | Delete |
| screen.repository-delete-dialog.cancel | added | screens/part-6-vault.md | Cancel |
| screen.repository-toast | added | screens/part-6-vault.md | screen: the "<name> deleted." message |
| screen.repository-toast.undo | added | screens/part-6-vault.md | Undo; the delete is never sent |
| screen.repository-retention-warning | added | screens/part-6-vault.md | screen: the warning before an edit makes a document due for the erase |
| screen.repository-retention-warning.save | added | screens/part-6-vault.md | saves the change already picked |
| screen.repository-retention-warning.cancel | added | screens/part-6-vault.md | Cancel; saves nothing |
| screen.repository-details | added | screens/part-6-vault.md | screen: the details page |
| screen.repository-details.back | added | screens/part-6-vault.md | back to the list |
| screen.repository-details.close | added | screens/part-6-vault.md | closes the details page |
| screen.repository-details.escape | added | screens/part-6-vault.md | Escape (event: auto) |
| screen.repository-details.divider | added | screens/part-6-vault.md | the divider between the panes |
| screen.repository-details.counterparty | added | screens/part-6-vault.md | opens the Counterparty dropdown |
| screen.repository-details.counterparty-option | added | screens/part-6-vault.md | picks a counterparty |
| screen.repository-details.counterparty-input | added | screens/part-6-vault.md | a box to type a counterparty name, saved with Enter |
| screen.repository-details.type | added | screens/part-6-vault.md | opens the Type dropdown |
| screen.repository-details.type-option | added | screens/part-6-vault.md | picks a type |
| screen.repository-details.status | added | screens/part-6-vault.md | opens the Status dropdown |
| screen.repository-details.status-option | added | screens/part-6-vault.md | sets or undoes Terminated |
| screen.repository-details.end-date | added | screens/part-6-vault.md | opens the End date calendar |
| screen.repository-details.end-date-day | added | screens/part-6-vault.md | picks the End date |
| screen.repository-details.end-date-prev-month | added | screens/part-6-vault.md | previous month |
| screen.repository-details.end-date-next-month | added | screens/part-6-vault.md | next month |
| screen.repository-details.end-date-today | added | screens/part-6-vault.md | the End date calendar's Today link |
| screen.repository-details.renewal | added | screens/part-6-vault.md | opens the Renewal dropdown |
| screen.repository-details.renewal-option | added | screens/part-6-vault.md | picks Auto, Manual or None |
| screen.repository-details.custom-field | added | screens/part-6-vault.md | highlights its source passage |
| screen.repository-details.custom-text | added | screens/part-6-vault.md | opens a text field's editor |
| screen.repository-details.custom-text-input | added | screens/part-6-vault.md | types the new value |
| screen.repository-details.custom-text-save | added | screens/part-6-vault.md | saves the value |
| screen.repository-details.custom-text-cancel | added | screens/part-6-vault.md | cancels the edit |
| screen.repository-details.custom-date | added | screens/part-6-vault.md | opens a date field's calendar |
| screen.repository-details.custom-date-day | added | screens/part-6-vault.md | picks a day |
| screen.repository-details.custom-date-today | added | screens/part-6-vault.md | the Today link |
| screen.repository-details.custom-date-prev-month | added | screens/part-6-vault.md | previous month |
| screen.repository-details.custom-date-next-month | added | screens/part-6-vault.md | next month |
| screen.repository-details.switcher | added | screens/part-6-vault.md | opens the document switcher |
| screen.repository-details.switcher-search | added | screens/part-6-vault.md | searches the switcher |
| screen.repository-details.switcher-item | added | screens/part-6-vault.md | opens another document |
| screen.repository-details.download | added | screens/part-6-vault.md | Download |
| screen.repository-details.document | added | screens/part-6-vault.md | the signed file, read-only |
| actor.requester | changed | part-0-front/actors.md | one sentence: Non-legal roles do not see the Repository at all |
| actor.link-guesser | changed | part-0-front/actors.md | one sentence: a Non-legal person typing the Repository's address, or a crafted read |

**Rows this change also writes that are not in the lists below.** Their ids are the writers' own
choice, so the plan does not fix them, and naming a guess here would leave this note half-applied
for ever (K65): the screen cases (`screen.repository-*.k.*`), the rules, examples and screen text rows each page
names for itself (except those the fix rounds added, which are listed), the history and keep rows, the feature pages' journey steps and work rows
(`feat.repository-*.step.*`, `.work.*`), the glossary words, and the part's three journeys. Rows
with no id change too: the "Whole parts" paragraph on `part-0-front/features.md`, four rows of the
Features table and the "What it is not" row on `part-0-front/overview.md`, and the part-6 row on
`README.md`. The `obj-lb-counterparty` not-written row stays as it is ("No, leave it unwritten").
No history kinds page is written: an erase leaves no record (`dec.2026-11-12.an-erase-leaves-no-trace`).

**Nothing is removed in this note.** The old Vault's rows on part 1 (`screen.vault-page.ask-clavia`,
`screen.vault-file.ask-clavia`, and `chat-thread.start` and the rows that hang on them) still
describe the code. They go in part 1's own change note once the Vault code is removed (plan §10,
request 2; finding `f.vault-is-replaced-by-the-repository`).

## 3. New and changed rows in full

```change
id: chg.2026-11-12.repository-part
why: the PM team asks for the Repository, which replaces the Vault and enters the rail now, reversing LB-573 for this one item
decisions: [dec.2026-11-12.repository-replaces-vault, dec.2026-11-12.repository-is-in-the-menu-now, dec.2026-11-12.no-end-date-shows-blank, dec.2026-11-12.repository-depth, dec.2026-11-12.a-deleted-document-is-gone-for-good, dec.2026-11-12.only-signed-files-enter-with-no-override, dec.2026-11-12.a-file-not-added-keeps-nothing, dec.2026-11-12.terminated-can-be-undone, dec.2026-11-12.documents-are-kept-seven-years-after-expiry, dec.2026-11-12.the-counterparty-list-is-stored-names, dec.2026-11-12.retention-starts-at-the-documents-end, dec.2026-11-12.type-is-one-of-seven-or-other, dec.2026-11-12.one-company-connection, dec.2026-11-12.an-erase-leaves-no-trace, dec.2026-11-12.one-repository-document-per-signed-document, dec.2026-11-13.a-persons-counterparty-name-is-kept, dec.2026-11-13.warn-before-an-edit-makes-it-due, dec.2026-11-13.an-old-upload-is-erased-after-a-day, dec.2026-11-13.termination-after-expiry-keeps-the-clock, dec.2026-11-13.renewal-none-starts-the-clock-that-day, dec.2026-11-13.every-newly-due-document-waits-a-day, dec.2026-11-13.signed-documents-are-fetched-like-intake, dec.2026-11-13.repository-messages-copy-intake, dec.2026-11-13.an-end-date-change-reworks-the-clock, dec.2026-11-13.custom-fields-are-a-list-in-the-document]
added: [legal-repository-document, legal-repository-field, legal-repository-import, legal-counterparty-name, legal-repository-document.f.name, legal-repository-document.f.counterparty, legal-repository-document.f.type, legal-repository-document.f.terminated-on, legal-repository-document.f.end-date, legal-repository-document.f.renewal, legal-repository-document.f.signed-date, legal-repository-document.f.last-updated, legal-repository-document.f.created-on, legal-repository-document.f.source, legal-repository-document.f.file, legal-repository-document.f.file-format, legal-repository-document.f.envelope-id, legal-repository-document.f.envelope-document, legal-repository-document.f.erase-not-before, legal-repository-document.f.auto-renewal-ended-on, legal-repository-document.f.custom-fields, legal-repository-document.f.terminated-while-in-force, legal-repository-document.f.status, legal-repository-document.f.last-renewal, legal-repository-document.s.active, legal-repository-document.s.expired, legal-repository-document.s.terminated, legal-repository-document.s.past-retention, legal-repository-document.c.may-use, legal-repository-document.c.is-expired, legal-repository-document.c.is-duplicate, legal-repository-document.c.has-no-end-date, legal-repository-document.c.past-retention, legal-repository-document.c.past-seven-years, legal-repository-document.r.the-counterparty-list-is-the-names-in-use, legal-repository-document.r.type-is-matched-once-at-50-percent, legal-repository-document.r.a-newly-due-document-waits-a-day, legal-repository-document.x.a-2015-lease-is-uploaded, legal-repository-document.r.the-seven-years-start-at-the-documents-end, legal-repository-document.x.terminated-while-in-force, legal-repository-document.x.terminated-after-it-expired, legal-repository-document.r.renewal-off-auto-starts-the-clock-that-day, legal-repository-document.x.alpen-bank-switched-to-none, legal-repository-document.x.a-mistyped-end-date, legal-repository-document.r.cut-text-shows-in-full-on-hover, legal-repository-document.x.a-long-name, legal-repository-document.r.a-group-header-says-its-name-and-count, legal-repository-document.x.a-screen-reader-on-a-group, legal-repository-document.r.status-and-source-show-their-icon, legal-repository-document.x.the-source-chip-icons, legal-repository-document.r.the-counterparty-dropdown-is-a-to-z, legal-repository-document.r.an-end-date-change-reworks-the-clock, legal-repository-document.x.alpen-bank-gets-an-extension, legal-repository-document.x.a-terminated-msa-gets-a-new-end-date, legal-repository-document.r.a-clavia-documents-signed-date, legal-repository-document.x.e-201-has-no-printed-date, legal-repository-document.r.a-document-has-its-own-address, legal-repository-document.x.a-shared-document-link, legal-repository-document.l.envelope, legal-repository-field.f.key, legal-repository-field.f.value, legal-repository-field.f.kind, legal-repository-field.f.source-passage, legal-repository-field.f.read-value, legal-repository-field.r.custom-fields-are-a-list-in-the-document, legal-repository-field.x.an-nda-holds-three-fields, legal-repository-field.r.an-edited-value-highlights-only-while-close, legal-repository-field.x.a-typo-fixed, legal-repository-field.x.notice-period-corrected-a-lot, legal-repository-field.c.shown, legal-repository-import.f.file-name, legal-repository-import.f.source, legal-repository-import.f.batch, legal-repository-import.f.file, legal-repository-import.f.envelope-id, legal-repository-import.f.step, legal-repository-import.f.reason, legal-repository-import.f.state, legal-repository-import.f.document, legal-repository-import.f.envelope-document, legal-repository-import.f.started-by, legal-repository-import.f.created-on, legal-repository-import.s.in-process, legal-repository-import.s.added, legal-repository-import.s.not-added, legal-repository-import.s.mid-check, legal-repository-import.c.accepted-type, legal-repository-import.c.signed-by-all, legal-repository-import.c.readable, legal-repository-import.l.document, legal-repository-import.l.started-by, legal-repository-import.l.envelope, legal-counterparty-name.f.name, legal-counterparty-name.r.names-only-never-removed, legal-counterparty-name.r.starts-with-every-name-in-use, legal-repository-document.add, legal-repository-document.set-counterparty, legal-repository-document.set-type, legal-repository-document.set-terminated, legal-repository-document.set-end-date, legal-repository-document.set-renewal, legal-repository-document.download, legal-repository-document.download-group, legal-repository-document.delete, legal-repository-document.erase-after-retention, legal-repository-import.add-from-device, legal-repository-import.add-from-connection, legal-repository-import.add-signed-in-clavia, legal-repository-import.check, legal-repository-field.edit, legal-counterparty-name.add, legal-repository-document.erase-after-retention.r.erases-what-is-past-retention, legal-repository-document.erase-after-retention.r.a-document-back-in-force-is-not-erased, legal-repository-document.erase-after-retention.r.what-trace-an-erase-leaves, legal-repository-document.erase-after-retention.r.how-often-it-runs, legal-repository-document.erase-after-retention.r.a-newly-due-document-waits-a-day, legal-repository-document.erase-after-retention.x.a-2015-nda-is-uploaded, legal-repository-document.set-end-date.r.clear-empties-the-end-date, legal-repository-document.set-end-date.x.a-wrong-end-date-is-cleared, legal-repository-document.set-end-date.t.clear, legal-repository-document.set-end-date.r.today-saves-today-as-intake-does, legal-repository-document.set-end-date.x.today-saves-today, legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock, legal-repository-document.set-end-date.x.alpen-bank-gets-an-extension, legal-repository-document.set-terminated.x.an-auto-renewing-dpa-is-terminated, legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does, legal-repository-document.erase-after-retention~legal-repository-import.l.document, legal-repository-document.erase-after-retention~legal-repository-document.s.past-retention, legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file, legal-repository-document.delete.r.when-the-delete-is-made, legal-repository-document.delete.x.raj-sees-it-while-anas-message-shows, legal-repository-document.delete.k.confirm-first, legal-repository-document.delete~legal-repository-import.l.document, legal-repository-document.delete~legal-repository-document.s.past-retention, legal-repository-document.set-end-date~legal-repository-document.s.past-retention, legal-repository-document.set-renewal~legal-repository-document.s.past-retention, legal-repository-document.set-terminated~legal-repository-document.s.past-retention, legal-repository-document.add.r.every-stored-name-goes-to-the-name-list, legal-repository-document.add.k.numeric-range, legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list, legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored, legal-repository-import.r.an-added-row-follows-the-filter-at-once, legal-repository-import.x.added-under-an-expired-filter-leaves, legal-repository-import.r.signed-documents-are-fetched-like-intake, legal-repository-import.x.the-fetch-finds-it-signed, legal-repository-import.add-signed-in-clavia.r.a-signed-fetch-starts-the-checks, legal-repository-import.add-signed-in-clavia.r.how-a-fetch-knows-it-was-brought-in, legal-repository-import.add-signed-in-clavia.x.fetched-twice, legal-repository-import.add-signed-in-clavia.x.a-fetch-a-week-later, legal-repository-import.add-signed-in-clavia.x.a-forged-call, legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file, legal-repository-import.add-from-device.x.one-file-only, legal-repository-import.add-from-device.t.started-one, legal-repository-import.check.r.a-file-already-past-retention-is-added-with-a-warning, legal-repository-document.add~legal-repository-document.l.envelope, legal-repository-import.add-from-device~legal-repository-import.l.started-by, legal-repository-import.add-from-connection~legal-repository-import.l.started-by, legal-repository-import.add-signed-in-clavia~legal-repository-import.l.envelope, legal-repository-import.check~legal-repository-import.l.document, kind.legal-repository-source, kind.legal-repository-source.device-upload, kind.legal-repository-source.sharepoint, kind.legal-repository-source.google-drive, kind.legal-repository-source.clavia, kind.legal-repository-type, kind.legal-repository-type.mutual-nda, kind.legal-repository-type.one-way-nda, kind.legal-repository-type.msa, kind.legal-repository-type.dpa, kind.legal-repository-type.sow, kind.legal-repository-type.order-form, kind.legal-repository-type.notice-of-non-renewal, kind.legal-repository-type.other, feat.repository-list, feat.repository-list.scope.menu-item, feat.repository-list.scope.table, feat.repository-list.scope.count, feat.repository-list.scope.filters, feat.repository-list.scope.end-date-range, feat.repository-list.scope.group, feat.repository-list.scope.search, feat.repository-list.scope.sort, feat.repository-list.scope.in-process-rows, feat.repository-list.scope.same-as-intake, feat.repository-list.scope.empty-states, feat.repository-list.scope.terminate-from-row-menu, feat.repository-list.scope.counterparty-parent-groups, feat.repository-add, feat.repository-add.scope.upload-files, feat.repository-add.scope.add-from-drive, feat.repository-add.scope.connect, feat.repository-add.scope.signed-in-clavia, feat.repository-add.scope.checks, feat.repository-add.scope.duplicates, feat.repository-add.scope.progress, feat.repository-add.scope.extraction, feat.repository-add.scope.ongoing-sync, feat.repository-add.scope.image-scans, feat.repository-details, feat.repository-details.scope.layout, feat.repository-details.scope.document-fields, feat.repository-details.scope.status, feat.repository-details.scope.custom-fields, feat.repository-details.scope.highlight, feat.repository-details.scope.viewer, feat.repository-details.scope.switcher, feat.repository-details.scope.change-history, feat.repository-details.scope.related-documents, feat.repository-details.scope.cancelled-renewals-detected, feat.repository-details.scope.field-settings-screen, feat.repository-details.scope.manual-renewals, feat.repository-details.scope.add-remove-custom-fields, feat.repository-details.scope.type-settings, feat.repository-details.scope.custom-field-edit-history, feat.repository-download-and-delete, feat.repository-download-and-delete.scope.download, feat.repository-download-and-delete.scope.download-zip, feat.repository-download-and-delete.scope.delete, feat.repository-download-and-delete.scope.retention-erase, feat.repository-download-and-delete.scope.erase-trace, q.feat-repository-add-load-and-cost, q.repository-depth, q.legal-repository-document-delete-is-for-good, q.legal-repository-import-device-signature-evidence, q.legal-repository-import-false-not-signed-override, q.legal-repository-import-what-a-failed-file-keeps, q.legal-repository-document-terminated-can-be-undone, q.obj-lb-counterparty-is-the-company-wide-list, q.legal-repository-document-how-long-files-are-kept, q.legal-repository-document-where-files-are-stored, q.legal-repository-document-retention-when-it-never-expires, q.legal-repository-import-connection-folder-failures, q.legal-repository-document-switcher-lists-in-process, q.legal-repository-document-counterparty-names-match, q.legal-repository-document-counterparty-names-of-deleted-records, q.legal-repository-document-counterparty-names-a-person-cannot-see, q.legal-repository-document-type-is-a-template, q.legal-repository-import-is-its-own-record, q.legal-repository-field-is-its-own-row, q.legal-repository-import-whose-connection, q.legal-repository-document-reads-are-gated, q.legal-repository-import-clavia-which-file, q.legal-repository-import-clavia-skips-the-checks, q.legal-repository-import-clavia-after-delete, q.legal-repository-document-name-from-file-or-title, q.legal-repository-import-progress-shape, q.legal-repository-import-leaving-mid-upload, q.legal-repository-import-a-step-fails, q.legal-repository-import-in-process-rows-under-filters-and-groups, q.legal-repository-document-duplicates-in-one-batch, q.legal-repository-document-expiry-moves-last-updated, q.legal-repository-document-expired-on-the-end-date, q.legal-repository-document-last-renewal-after-many-terms, q.legal-repository-document-today-whose-clock, q.legal-repository-document-keeps-the-confidence, q.legal-repository-field-today-link-saves, q.legal-repository-document-group-zip-follows-filters, q.legal-repository-document-switcher-read-cap, q.legal-repository-route-and-rail-place, q.legal-repository-no-ask-clavia, q.legal-repository-document-erase-leaves-a-trace, q.legal-repository-document-two-people-at-once, q.feat-repository-list-load-and-cost, q.feat-repository-details-load-and-cost, q.feat-repository-download-and-delete-load-and-cost, q.legal-counterparty-name-a-persons-name, q.legal-counterparty-name-intake-offers-the-list, q.legal-counterparty-name-add-fails, q.legal-counterparty-name-add-from-a-draft, q.legal-counterparty-name-add-spaces, q.legal-counterparty-name-add-two-at-once, q.legal-repository-document-a-gone-document-on-an-open-page, q.legal-repository-document-a-hand-edit-puts-it-past-retention, q.legal-repository-document-add-is-all-or-nothing, q.legal-repository-document-counterparty-dropdown-read-cap, q.legal-repository-document-counterparty-how-small-a-spelling-difference, q.legal-repository-document-counterparty-names-kept-after-delete, q.legal-repository-document-counterparty-typed-blank, q.legal-repository-document-counterparty-typed-near-match, q.legal-repository-document-counterparty-what-approximate-means, q.legal-repository-document-delete-an-in-process-row, q.legal-repository-document-delete-stops-part-way, q.legal-repository-document-delete-when-the-browser-is-cut-off, q.legal-repository-document-delete-when-the-page-is-left, q.legal-repository-document-duplicate-number-is-kept, q.legal-repository-document-end-date-can-be-cleared, q.legal-repository-document-erase-during-a-download, q.legal-repository-document-erase-how-often, q.legal-repository-document-erase-stops-part-way, q.legal-repository-document-keys-the-request-does-not-give, q.legal-repository-document-nothing-to-download-yet, q.legal-repository-document-two-duplicates-at-the-same-moment, q.legal-repository-document-zip-file-names, q.legal-repository-document-zip-reads-the-whole-group, q.legal-repository-field-edit-document-gone, q.legal-repository-field-edit-half-saved, q.legal-repository-field-edit-same-day, q.legal-repository-field-edit-spaces, q.legal-repository-field-highlight-after-an-edit, q.legal-repository-import-clavia-event-is-proven, q.legal-repository-import-clavia-in-process-row, q.legal-repository-import-clavia-request-gone, q.legal-repository-import-connection-copy-fails, q.legal-repository-import-second-batch-while-one-runs, q.legal-repository-import-what-the-ai-keeps, q.legal-repository-import-where-a-not-added-line-is-held, q.conv-messages-position-and-timing, q.legal-repository-import-a-row-turns-added-under-a-filter, q.legal-repository-import-one-file-wording, q.legal-counterparty-name-add-what-exact-means, q.legal-repository-document-counterparty-dropdown-order, q.legal-repository-document-counterparty-fuzzy-score, q.legal-repository-document-when-the-24-hours-start, q.legal-repository-field-how-close-an-edit-is, q.legal-repository-import-clavia-repeat-fetch, q.legal-repository-document-a-clavia-documents-signed-date, q.legal-repository-document-its-own-address, dec.2026-11-12.repository-replaces-vault, dec.2026-11-12.repository-is-in-the-menu-now, dec.2026-11-12.no-end-date-shows-blank, dec.2026-11-12.repository-depth, dec.2026-11-12.a-deleted-document-is-gone-for-good, dec.2026-11-12.only-signed-files-enter-with-no-override, dec.2026-11-12.a-file-not-added-keeps-nothing, dec.2026-11-12.terminated-can-be-undone, dec.2026-11-12.documents-are-kept-seven-years-after-expiry, dec.2026-11-12.the-counterparty-list-is-stored-names, dec.2026-11-12.retention-starts-at-the-documents-end, dec.2026-11-12.type-is-one-of-seven-or-other, dec.2026-11-12.one-company-connection, dec.2026-11-12.an-erase-leaves-no-trace, dec.2026-11-12.one-repository-document-per-signed-document, dec.2026-11-13.a-persons-counterparty-name-is-kept, dec.2026-11-13.warn-before-an-edit-makes-it-due, dec.2026-11-13.an-old-upload-is-erased-after-a-day, dec.2026-11-13.termination-after-expiry-keeps-the-clock, dec.2026-11-13.renewal-none-starts-the-clock-that-day, dec.2026-11-13.every-newly-due-document-waits-a-day, dec.2026-11-13.signed-documents-are-fetched-like-intake, dec.2026-11-13.repository-messages-copy-intake, dec.2026-11-13.an-end-date-change-reworks-the-clock, dec.2026-11-13.custom-fields-are-a-list-in-the-document, actor.docusign-connect, actor.signature-check, actor.ocr, actor.type-matcher, actor.field-extractor, actor.sharepoint-picker, actor.google-drive-picker, actor.repository-retention-timer, conv.messages, conv.messages.r.every-message-uses-the-one-message-area, conv.messages.r.repository-messages-copy-intakes, screen.repository-details.end-date-clear, book.screens-part-6-vault, screen.repository-list, screen.repository-list.upload, screen.repository-list.all, screen.repository-list.filter-counterparty, screen.repository-list.filter-type, screen.repository-list.filter-status, screen.repository-list.filter-end-date, screen.repository-list.filter-source, screen.repository-list.filter-option-tick, screen.repository-list.filter-end-date-custom, screen.repository-list.clear-filters, screen.repository-list.group, screen.repository-list.group-counterparty, screen.repository-list.group-type, screen.repository-list.group-remove, screen.repository-list.collapse-all, screen.repository-list.search, screen.repository-list.column-sort, screen.repository-list.list-end, screen.repository-list.row-open, screen.repository-list.row-more, screen.repository-list.row-view-details, screen.repository-list.row-download, screen.repository-list.row-delete, screen.repository-list.group-header, screen.repository-list.group-more, screen.repository-list.group-download-zip, screen.repository-list.empty-clear-filters, screen.repository-upload-menu, screen.repository-upload-menu.upload-files, screen.repository-upload-menu.sharepoint, screen.repository-upload-menu.google-drive, screen.repository-sharepoint-picker, screen.repository-sharepoint-picker.confirm, screen.repository-sharepoint-picker.cancel, screen.repository-google-drive-picker, screen.repository-google-drive-picker.confirm, screen.repository-google-drive-picker.cancel, screen.repository-end-date-calendar, screen.repository-end-date-calendar.prev-month, screen.repository-end-date-calendar.next-month, screen.repository-end-date-calendar.day, screen.repository-end-date-calendar.back, screen.repository-end-date-calendar.apply, screen.repository-upload-progress, screen.repository-upload-progress.close, screen.repository-delete-dialog, screen.repository-delete-dialog.delete, screen.repository-delete-dialog.cancel, screen.repository-toast, screen.repository-toast.undo, screen.repository-retention-warning, screen.repository-retention-warning.save, screen.repository-retention-warning.cancel, screen.repository-details, screen.repository-details.back, screen.repository-details.close, screen.repository-details.escape, screen.repository-details.divider, screen.repository-details.counterparty, screen.repository-details.counterparty-option, screen.repository-details.counterparty-input, screen.repository-details.type, screen.repository-details.type-option, screen.repository-details.status, screen.repository-details.status-option, screen.repository-details.end-date, screen.repository-details.end-date-day, screen.repository-details.end-date-prev-month, screen.repository-details.end-date-next-month, screen.repository-details.end-date-today, screen.repository-details.renewal, screen.repository-details.renewal-option, screen.repository-details.custom-field, screen.repository-details.custom-text, screen.repository-details.custom-text-input, screen.repository-details.custom-text-save, screen.repository-details.custom-text-cancel, screen.repository-details.custom-date, screen.repository-details.custom-date-day, screen.repository-details.custom-date-today, screen.repository-details.custom-date-prev-month, screen.repository-details.custom-date-next-month, screen.repository-details.switcher, screen.repository-details.switcher-search, screen.repository-details.switcher-item, screen.repository-details.download, screen.repository-details.document]
changed: [actor.requester, actor.link-guesser]
removed: []
```

The rows are written in full on the pages named in section 2, by waves 1 to 3 of
`prd-work/plan-repository.md`. This note does not restate them.
