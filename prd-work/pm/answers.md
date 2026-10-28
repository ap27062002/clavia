# Answers from the product team

Copy a question's answer line from questions.md into the table, then fill in who, date and answer.

| question | who | date | answer |
|---|---|---|---|
| q.obj-lb-request-history-personal | Apoorva Ankit | 2026-10-28 | keep every name until the keeping period ends, then erase the names and the composed routing sentence while leaving the rest of each row readable |
| q.obj-lb-request-delete-is-really-a-delete | Apoorva Ankit | 2026-10-28 | take the request, its thread, its documents and their versions away for good at once, refuse the delete while a contract opened from it exists, and keep the number reserved so it is never handed out again |
| q.intake-stakeholder-store | Apoorva Ankit | 2026-10-28 | a new record, one row per person per request, carrying the part they play, which is the same record that stores a follower |
| q.obj-lb-request-follow-per-person | Apoorva Ankit | 2026-10-28 | a new record, one row per person per request, the same record that stores a stakeholder, with the part they play in a column |
| q.intake-due-date-winner | Apoorva Ankit | 2026-10-28 | the date asked for wins, and a phrase like next week is resolved to a definite working day when the request is submitted, but the matched routing rule's working days are a floor, so a requester may ask for more time than the rule gives and never for less |
| q.obj-lb-request-reopen-a-done-request | Apoorva Ankit | 2026-10-28 | no: Done is the end, and Reopen is taken off the row menu |
| q.obj-lb-request-routed-status | Apoorva Ankit | 2026-10-28 | routing leaves the status alone and Clavia moves it itself when it starts work; on a request a lawyer handles, where Clavia never starts, the assignee moves it by hand with the status control |
| q.obj-lb-request-cancelled-stored | Apoorva Ankit | 2026-10-28 | add it, and allow it from New, In progress and Waiting but not from Done |
| q.obj-lb-request-waiting-side-without-waiting | Apoorva Ankit | 2026-10-28 | refuse a side unless the same move puts the status into Waiting, or the status is already Waiting |
| q.obj-lb-request-change-status-same-time | Apoorva Ankit | 2026-10-28 | the second run reads the request again just before it writes and refuses when the status has moved under it |
| q.obj-lb-request-route-same-time | Apoorva Ankit | 2026-10-28 | a second run on a request that is already triaged refuses unless somebody asks for it again on purpose, so the second entry never arises |
| q.obj-lb-request-create-half-done | Apoorva Ankit | 2026-10-28 | undo everything and tell the person the submission failed |
| q.obj-lb-request-check-clears-the-list | Apoorva Ankit | 2026-10-28 | leave the stored list alone when nothing could be checked, and say on screen that nothing was checked |
| q.obj-lb-request-stage-moves-one-way | Apoorva Ankit | 2026-10-28 | guard it like the status: a stage may move to the next rung, or back one rung, and the last rung of a ladder is final; and any move backwards, of a stage or of a status, warns the person first that they are moving it back |
| q.obj-lb-request-stakeholder-may-read | Apoorva Ankit | 2026-10-28 | read and post on the requester-visible layer only, as freely as the person who asked, and never see a comment or an internal note |
| q.obj-lb-request-counterparty-enforced | Apoorva Ankit | 2026-10-28 | any of the five may be left empty, but a key that is stored must point at a row that exists or the write is refused; so a their-paper request with no template, an unmatched counterparty kept as plain text, a request with no deal and a request nobody owns yet all still save |
| q.obj-lb-request-route-value-threshold-unreadable | Apoorva Ankit | 2026-10-28 | at both, because a rule saved before the builder was tightened would still run |
| q.obj-lb-request-thread-line-on-leaving-waiting | Apoorva Ankit | 2026-10-28 | say both, as two entries: one for the status move and one saying who is no longer being waited on |
| q.obj-lb-request-due-source-when-the-floor-wins | Apoorva Ankit | 2026-10-29 | the source records the requester, because they did answer and their date was only overridden by the floor, so the missing-details check stops asking for a date they have already given |
| q.intake-keep-years | Apoorva Ankit | 2026-10-29 | a request and its activity thread are kept for ever and nothing sweeps them away, and what is masked once the request is done is the free text only, the words a requester typed and the bodies of messages; the name of a member stays, because a member is staff acting in their job, so the name a status row holds and the name composed into the routing sentence both stay for ever. This changes dec.2026-10-28.history-keeps-a-name-until-erasure, which had every name erased at the end of a keeping period |
| q.obj-lb-request-delete-code-soft-deletes | Apoorva Ankit | 2026-10-29 | the decision stands and the code is wrong: Delete takes the request, its thread, its documents and their versions away for good, so the Undo goes and the soft-delete flag is not what Delete means. This is a gap for the developers to close, not a change to dec.2026-10-28.delete-is-a-hard-delete |
| q.obj-lb-request-person-rows-are-arrays | Apoorva Ankit | 2026-10-29 | the code is right and the two decisions change: a follower and a deal-team member are held as lists on the request itself, not as rows of a record of their own, so dec.2026-10-28.follower-is-a-person-row and dec.2026-10-28.stakeholder-is-a-person-row are both replaced; a hard delete then takes both lists with the request, because they are fields of it |
