---
id: feat.repository-details
kind: feature
title: Read and correct one document
part: part-6-vault
depth: full
status: draft
actors: [actor.lawyer, actor.legal-admin]
load: [target.repository-details-load]
cost: [cost.repository-details-open, cost.repository-details-save]
---

# Read and correct one document

## 1. Job
When I open a signed document, I want to read it exactly as it was signed beside its key fields, correct a field the AI read wrong, and mark it terminated when it ends early, so I can rely on those fields when I filter the list and plan renewals.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.repository-details.scope.layout | in | the details page opens in place of the list with the rail kept; two panes with a divider a person drags; back to the list by the back link, the close button or Escape, with the list as it was | a person reads a field and its document side by side | pm:request-2026-11-12-repository.md "It replaces the list in the main area; the navigation stays." |
| feat.repository-details.scope.document-fields | in | the seven Document Fields in a fixed order, with Request above Source on a Clavia document. Type and End date are edited by a dropdown or a calendar that saves at once; Renewal is only a custom field (dec.2026-11-18.renewal-is-only-a-custom-field); Counterparty lists the document's names as free text, each edited in a small box with Cancel and Save, removed with its ×; an empty Counterparty reads "Set", and its box sets the one name, with no "Add counterparty" (dec.2026-11-17.one-counterparty-name-by-hand) | the AI can read a field wrong, and a Legal user puts it right | pm:request-2026-11-12-repository.md "Picking another value closes the list, saves at once" · pm:request-2026-11-15-repository-counterparty-free-text.md "lets make it free form" |
| feat.repository-details.scope.status | in | an Editor of the document, its owner or a Legal Admin, sets Status by hand to any of Active, Expired or Terminated from the one dropdown, with no inline Undo; Terminated ends the document that day; a hand-picked Active or Expired is stored and wins over the worked-out status until a person picks again or confirms the warning an End date or Renewal edit shows; every pick moves Last updated | a contract ended early must not read as Active (dec.2026-11-12.terminated-can-be-undone), and Expired must be settable by hand like the other two (Atlas LB-871, dec.2026-11-17.a-hand-set-status-wins) | pm:request-2026-11-12-repository.md "from the Status field on the details page." · pm:request-2026-11-12-repository.md "Yes, it should update to the latest timestamp" · pm:request-2026-11-16-repository-qa.md "the dropdown has all three statuses (Active, Expired, Terminated), and any of them can be set by hand. No Undo link next to the status." · pm:answers.md "Yes manual update always wins" |
| feat.repository-details.scope.custom-fields | in | the custom fields the AI found, in document order, only those with a value; their values are edited, as text or as a date, and cleared: a text value by saving an emptied box, a date by its calendar's Clear, as End date's; a cleared field still shows, blank | each contract holds the terms that matter for it, and no fixed list fits them all | pm:request-2026-11-12-repository.md "Only pairs with a value are shown." |
| feat.repository-details.scope.highlight | in | clicking a custom field highlights the passage it was read from and scrolls to it | a person checks the AI's reading against the words signed | pm:request-2026-11-12-repository.md "The highlight stays until another custom field is clicked or the page is left." |
| feat.repository-details.scope.viewer | in | the signed file itself, every page as it is, read-only | the signed copy is the record, so nothing may change it | pm:request-2026-11-12-repository.md "Scanned files show as the scanned images." |
| feat.repository-details.scope.switcher | in | a switcher in the document pane's header lists every added document, 25 at a time, with a search, and opens another in place | a person goes through several documents of one deal without going back to the list | pm:request-2026-11-12-repository.md "25 at a time as it scrolls, search on the server" · pm:request-2026-11-12-repository.md "No, only added documents" |
| feat.repository-details.scope.change-history | out | a history of who changed which field, from what, to what, and when | planned for later; Last updated is the only trace in this version | pm:request-2026-11-12-repository.md "on each document: who changed what, from what, to what, when." |
| feat.repository-details.scope.custom-field-edit-history | out | a record of each edit to a custom field's value: who changed it, from what, to what | planned for later, with the activity feature being built; an edited value only decides whether its passage is still highlighted | pm:request-2026-11-12-repository.md "We would be tracking these field edits using the activity feature being built later" |
| feat.repository-details.scope.related-documents | out | linking amendments, order forms and notices to their main agreement | planned for later; so a document with no End date of its own shows blanks (dec.2026-11-12.no-end-date-shows-blank) | pm:request-2026-11-12-repository.md "linking amendments, order forms and notices to their main agreement" |
| feat.repository-details.scope.cancelled-renewals-detected | out | noticing by itself that a notice of non-renewal cancels an agreement's auto-renewal | planned for later; Renewal is only a custom field, and no longer decides the status or the 7 years (dec.2026-11-18.renewal-is-only-a-custom-field) | pm:request-2026-11-12-repository.md "once a notice can be linked to its agreement" |
| feat.repository-details.scope.field-settings-screen | out | a settings screen that picks which custom fields apply to each type | planned for later | pm:request-2026-11-12-repository.md "that decides which custom fields (and maybe document fields) apply to each document type" |
| feat.repository-details.scope.manual-renewals | out | recording a manual renewal, and correcting an assumed auto-renewal that was cancelled | planned for later; Last renewal is gone (dec.2026-11-18.renewal-is-only-a-custom-field) | pm:request-2026-11-12-repository.md "and correcting an assumed auto-renewal that was in fact cancelled" |
| feat.repository-details.scope.add-remove-custom-fields | out | adding or removing a custom field | not in this version, by the request | pm:request-2026-11-12-repository.md "In this version people cannot add or remove custom fields." |
| feat.repository-details.scope.type-settings | out | setting the list of types in settings | the seven types and Other are fixed for now (dec.2026-11-12.type-is-one-of-seven-or-other) | pm:request-2026-11-12-repository.md "Later we will handle this via settings." |
| feat.repository-details.scope.notice-period-field | out | a fixed Notice period field with its own last-day-to-give-notice field and filter | kept as a custom field for now; a last-day-to-give-notice field comes later (Atlas LB-786) | pm:request-2026-11-14-repository-hitansh-answers.md "A" |
| feat.repository-details.scope.reminders | out | reminding anyone before a document's End date or renewal | out for now, written down on purpose; covered later by a feature called Obligation (Atlas LB-787) | pm:request-2026-11-14-repository-hitansh-answers.md "A: nothing here for now. Reminders before an End date or renewal will be covered by a future feature called Obligation." |
| feat.repository-details.scope.replace-file | out | replacing a document's file while keeping the fields people already corrected | not for now; Legal deletes the document, uploads the new file and corrects the fields again (Atlas LB-790) | pm:request-2026-11-14-repository-hitansh-answers.md "A" |
| feat.repository-details.scope.start-date-field | out | a fixed Start date field | no new fixed field; the AI reads a start date as a custom field when the document gives one (Atlas LB-791) | pm:request-2026-11-14-repository-hitansh-answers.md "No new fixed field. The AI reads a start date as a custom field when the document gives one." |
| feat.repository-details.scope.signing-entity-field | out | a fixed field for which of our own companies signed | not for now; the AI may read it as a custom field (Atlas LB-792) | pm:request-2026-11-14-repository-hitansh-answers.md "A" |
| feat.repository-details.scope.contract-value-field | out | contract value kept as an amount and a currency | text in a custom field for now, looked at again with the question on filters (Atlas LB-794) | pm:request-2026-11-14-repository-hitansh-answers.md "A" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.repository-details.step.open | open a document from the list | screen.repository-list.row-open | n/a: it opens screen.repository-details and writes nothing |
| feat.repository-details.step.counterparty | correct a counterparty name and save it | screen.repository-details.counterparty-name-save | legal-repository-document.set-counterparty |
| feat.repository-details.step.counterparty-set | set the counterparty of a document that has none | screen.repository-details.counterparty-set | n/a: it opens an empty box and writes nothing; its Save is the save step above |
| feat.repository-details.step.counterparty-remove | take a counterparty name off | screen.repository-details.counterparty-remove | legal-repository-document.set-counterparty |
| feat.repository-details.step.type | pick the type | screen.repository-details.type-option | legal-repository-document.set-type |
| feat.repository-details.step.status | set Status by hand, to Active, Expired or Terminated | screen.repository-details.status-option | legal-repository-document.set-terminated |
| feat.repository-details.step.end-date | pick the End date on the calendar | screen.repository-details.end-date-day | legal-repository-document.set-end-date |
| feat.repository-details.step.custom-text | correct a custom text value and save it | screen.repository-details.custom-text-save | legal-repository-field.edit |
| feat.repository-details.step.custom-date | pick a day for a custom date | screen.repository-details.custom-date-day | legal-repository-field.edit |
| feat.repository-details.step.highlight | click a custom field to see the passage it came from | screen.repository-details.custom-field | n/a: it highlights the passage and writes nothing |
| feat.repository-details.step.switch | open another document from the switcher | screen.repository-details.switcher-item | n/a: it opens that document's details page and writes nothing |
| feat.repository-details.step.back | go back to the list | screen.repository-details.back | n/a: it shows the list as it was and writes nothing |

## 4. Work with no screen
None: since 2026-11-15 no name list is kept behind the Counterparty field (dec.2026-11-15.counterparty-is-free-text-on-each-document), so nothing on this page runs without a person.

## 5. Targets
| target | why it matters here |
|---|---|
| target.repository-details-load | the details page carries its expected use with no open or save refused or queued for load: 20 people at once, 1000 page opens and 300 saves a day; the cost of one open and one save is cost.repository-details-open and cost.repository-details-save (dec.2026-11-14.repository-details-load-and-cost) |

## 6. Slices
None: no slice is written yet for part-6-vault.

## 7. Questions about scope
Depth: full, by [dec.2026-11-12.repository-depth](../decisions/dec.2026-11-12.repository-depth.md) (q.repository-depth on [features.md](../part-0-front/features.md)). What is still asked about one field or another sits on the action page that saves it.

```question
id: q.feat-repository-details-load-and-cost
blocks: [feat.repository-details]
ask: How many Legal users have a details page open at once, how many field changes are saved a day, and what may one open or one save cost? Opening a page reads one document, its custom fields and its file; a save writes one field and Last updated, and calls no AI. The person handed these numbers to the developers, answering Dev team on the card pm:request-2026-11-12-repository.md "Expected load and cost for the Repository list, adding files, the details page, and download and delete:".
options: [20 people at once, 1000 page opens and 300 saves a day, an open or a save under 0.1 cent; 100 people at once, 10000 page opens and 3000 saves a day, an open or a save under 0.5 cent]
recommended: 20 people at once, 1000 page opens and 300 saves a day, an open or a save under 0.1 cent
default_if_no_answer: 20 people at once, 1000 page opens and 300 saves a day, an open or a save under 0.1 cent
door: two-way
level: main
who: [engineering]
status: answered
answer: 20 people at once, 1000 page opens and 300 saves a day, an open or a save under 0.1 cent — pm:answers.md "20 people at once, 1000 page opens and 300 saves a day, an open or a save under 0.1 cent". dec.2026-11-14.repository-details-load-and-cost carries it
```
