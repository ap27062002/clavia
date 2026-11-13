---
id: hard-parts.slice.lb-629-company-name
kind: hard-parts
slice: slice.lb-629-company-name
change: chg.2026-11-14.lb-629-company-name
status: done
skill_version: git:a264ba28 files:829bc25f
---
<!-- TEMPLATE for <book>-work/slices/slice.lb-629-company-name/hard-parts.md. The hard-part judge writes it.
     Section 1: one row per finder file. rows: how many rows the file has.
     Section 2: id hp.<slug>. found by: finder row ids (book.1, scale.2). Every finder row appears here once.
     becomes: one or more targets split by "; ". Each is a row id in cases.md, a q. id, "proof: <what to prove>", or "out of slice: <slice id>" (a risk left for later: the slice that will take it).
     Example: "label.delete~task.l.labels; proof: a label on task 501 is gone after the delete". check.py H05 checks each target.
     status: kept, or dropped (reason in becomes). Two finder rows of one fault go in one kept row's found by.
     (Older files may have a merged row, "same as hp.<id>" in becomes; H02 counts it with its kept row.)
     Section 3: every prompt, with the hard parts it led to, or "does not apply: <reason>". -->

# Hard parts: slice.lb-629-company-name

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | finders/book.md | 5 |
| code | the code of the touched actions, at the newest version | finders/code.md | 5 |
| reference | the reference product docs (the docs of the product this app copies, if any) | finders/reference.md | 0 |
| findings | the findings file of bugs already written down | finders/findings.md | 3 |
| scale | read limits and sizes in the code (limits.md) | finders/scale.md | 1 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.requester-view-reads-the-whole-settings-row | the requester view reads the whole `default` settings row to show one text column | before this change the requester view made no settings read; the data layer's storage read names no fields, so every requester's and stakeholder's browser now gets the legal access role ids, the mailbox, the signing setup and the routing rules. Everyone may already read the row (view rights to everyone, and the legal pages read it), so who may read it does not widen, but where it is sent does. Whether this read stands or a narrow gated read serves the name is a privacy door for a person | book.5, code.2, findings.1 | fe:data/intakeRecords.ts "filter: { operator: 'EQUAL', value: 'default' }" · be:entities/ENTITY_TYPE/legal_intake_settings_2.json "Who counts as legal on this tenant" · findings:findings.md "No read of a legal object asks who is reading" | feat.intake-requester-view.k.company-read-sends-the-whole-row; q.intake-requester-view-company-read | kept |
| hp.failed-settings-read-looks-like-no-name | a failed or refused settings read draws the quill alone, the same as an unset name | the branding row names the no-name and loading states and no error state (ready point 6); `useCompanyName` keeps only `data`, so a tester cannot tell an unset name from a failed read | book.2, code.1 | fe:data/intakeRecords.ts "const { data } = useIntakeSettings()" · feat.intake-requester-view.scope.branding | feat.intake-requester-view.k.settings-read-fails | kept |
| hp.name-arrives-after-the-page | the page draws before the settings read answers, so the name appears a moment after the header | the page waits only for the request and the session; the book row already chose this (while the read runs the quill stands alone), so no answer changes, but the brother of the "No messages yet" flash must be shown to hold as the book says | code.3, findings.2 | fe:clavia/intake/RequesterPortal.tsx "if (loading \|\| me.loading) {" · findings:findings.md "It waits only for the request and the session" | proof: while the settings read runs the header shows the quill alone and no placeholder name, and the stored name appears beside the quill once the read answers | kept |
| hp.publish-dialog-names-the-tenant-otherwise | the Publish dialog's "Everyone at <workspace>" takes the name from the signed-in session's `customer.name`, not from the settings row | the LB-629 answer says the stored row is the one source of the company name everywhere in the UI, so after this change one tenant can show two names. But the dialog's name is a different source for a different thing (the platform tenant behind the audience group, under obj-lb-playbook.set-audience.r.the-apps-settings-decide-the-choices), chg.md touches neither that rule nor the dialog, and nothing in it is written into a screen | book.4, code.4 | fe:clavia/playbooks/PublishPlaybookDialog.tsx "const workspace = me.workspace ?? ''" · fe:data/signedInUser.ts "the workspace's name" · pm:answers.md "everywhere in the UI" | out of slice: slice.playbook-publish-audience-company-name | kept |
| hp.company-set-by-hand-per-environment | the company is set by hand once per environment on a row nothing creates, with no check that it is set and no history row of its own | the hard-coded name is gone with no fallback; the `default` row is only seen live on UAT, so on QA or production a missing row or blank company shows the quill alone and nobody is told, and `Legal Intake \| DocuSign actions` (unchanged here) already finds our side's block only by signer name when the company is blank. The hand write leaves only the platform's own audit trail (the object is auditable) | findings.3, book.3, code.5 | findings:findings.md "Settings › Signing on UAT names nobody" · legal-intake-settings.history.none · be:entities/WORKFLOW_DEFINITION/6af2bb475a29e6a9be4f9408_7.json "String usOrg = str(st.company)" | legal-intake-settings.k.company-unset-on-an-environment; proof: on QA and on production the default settings row exists with its company set, and the requester view shows that name | kept |
| hp.who-edits-the-company-name | the PM's answer (an editor in Settings › General, later) and the LB-629 answer (no screen edits it; General drops the field) disagree | this change removes the very screen field the PM named as the future editor. The rule that carried her answer is withdrawn, but q.legal-request-signing-company-name stands answered the other way, and the new answer came from a developer in chat on a two-way question; a rule is decided only when a PM answer confirms it | book.1 | pm:answers.md "Settings › General, editable by legal admins" · legal-request.r.the-company-name-comes-from-settings-general · q.intake-requester-view-company-name | legal-intake-settings.k.who-edits-the-company; q.legal-intake-settings-company-editor | kept |
| hp.long-company-name | a long stored company name widens the header past a phone screen | the header used to hold a fixed 11-character name; it now draws a free stored text with no length limit in `.rqo-brand`, which does not cut its text | scale.1 | be:entities/ENTITY_TYPE/legal_intake_settings_2.json "Company name" · fe:clavia/clavia.css ".rqo-brand { display: inline-flex;" | feat.intake-requester-view.k.long-company-name; proof: with a 120-character company name on the row the header fits a 375 pixel wide screen and the signed-in person stays in view | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| How the data is stored | hp.requester-view-reads-the-whole-settings-row, hp.company-set-by-hand-per-environment, hp.long-company-name |
| Scale and read limits | hp.long-company-name; the change's own read is `limit: 1` on the unique `key`, and none of the 5 rows in limits.md is reached by it |
| Abuse | hp.requester-view-reads-the-whole-settings-row: a requester who calls the storage read directly already gets the row today (findings.1); the change makes the requester view send it unasked |
| Who may do it | hp.requester-view-reads-the-whole-settings-row, hp.who-edits-the-company-name |
| How it reaches people | hp.name-arrives-after-the-page, hp.failed-settings-read-looks-like-no-name, hp.long-company-name; the name sends nothing to anybody, and the DocuSign marks that read it are unchanged (hp.company-set-by-hand-per-environment) |
| Links to other things | hp.publish-dialog-names-the-tenant-otherwise, hp.company-set-by-hand-per-environment (the DocuSign actions automation reads the same column) |
| History that must survive a delete | does not apply: the change deletes nothing and writes no history; the company column is read, never written, by the code it touches |
| People part way through | does not apply: the name is read fresh on each open, and nobody is inside a run, wait or queue that holds it |
| Different behaviour per kind | does not apply: the requester view draws the same header for every request kind and every viewer (requester, stakeholder, legal previewing) |
| Two things at the same time | does not apply: the change only reads; the one write is the hand edit per environment, and a requester view open during it shows the old name until the next open, which is fine for a name set once |
| A trigger or timer that runs twice | does not apply: the change adds no trigger, timer or automation |
| Old data and the move to the new rule | hp.company-set-by-hand-per-environment: each environment's existing `default` row must carry its company before the hard-coded name goes; Settings › General's seed held no stored data, so nothing moves from it |
