---
id: cases.lb-629-company-name
kind: cases
slice: slice.lb-629-company-name
change: chg.2026-11-14.lb-629-company-name
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Cases: slice.lb-629-company-name

## 1. What changes
LB-629, the company name from the tenant's own stored row, not written into a screen

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|

## 3. Ripple rows
None: no touched action has a link to answer.

## 4. Part-way rows
None: no touched action is on a thing that people part way through reach.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: no history rule names a touched action, and no trigger listens to what it writes.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| feat.intake-requester-view.k.company-read-sends-the-whole-row | other | legal-intake-settings.f.company | none | keep | hp.requester-view-reads-the-whole-settings-row: answered by q.intake-requester-view-company-read — the requester view reads the whole `default` settings row as built; every signed-in person may already read that row and the legal pages read it, so who may read it does not change, and the complete settings will be read by later work. Decided: dec.2026-11-14.the-requester-view-reads-the-whole-settings-row. | q.intake-requester-view-company-read | one-way | fe:data/intakeRecords.ts "filter: { operator: 'EQUAL', value: 'default' }" |
| feat.intake-requester-view.k.settings-read-fails | other | feat.intake-requester-view.scope.branding | none | keep | hp.failed-settings-read-looks-like-no-name: after the change a failed settings read leaves the page and the request as they are and draws the quill alone, the same as the no-name state of feat.intake-requester-view.scope.branding, because the name is a label beside the quill and no part of the request hangs on it; no error text is shown for it | none | two-way | fe:data/intakeRecords.ts "const { data } = useIntakeSettings()" |
| legal-intake-settings.k.company-unset-on-an-environment | other | legal-intake-settings.f.company | none | keep | hp.company-set-by-hand-per-environment: after the change an environment with no `default` row or a blank company draws the quill alone and no made-up name, as feat.intake-requester-view.scope.branding says; the change adds no fallback and no warning, and the proof that QA and production carry the name covers the hand step | none | two-way | fe:data/intakeRecords.ts "row.company.trim() : ''" |
| legal-intake-settings.k.who-edits-the-company | other | legal-intake-settings.f.company | none | keep | hp.who-edits-the-company-name: after the change the company stays only on the intake settings row, set once per environment, and Settings › General no longer draws a field that never saved; q.legal-intake-settings-company-editor is answered this way by Harshal Kotti, with an editor in General left as a later feature. Decided: dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it. | q.legal-intake-settings-company-editor | two-way | see q.intake-requester-view-company-name |
| feat.intake-requester-view.k.long-company-name | other | feat.intake-requester-view.scope.branding | none | keep | hp.long-company-name: the stored name is kept whole on the row, and the header cuts it to one line with an ellipsis so it fits a 375 pixel wide screen beside Exit requester view; the proof of feat.intake-requester-view.scope.branding checks it | none | two-way | fe:clavia/clavia.css ".rqo-brand > span:not(.rqo-q) { overflow: hidden; text-overflow: ellipsis;" |

## 8. Questions

```question
id: q.intake-requester-view-company-read
blocks: [feat.intake-requester-view.k.company-read-sends-the-whole-row]
ask: LB-629 makes the requester view show the company name from the intake settings row. The app's data layer can only read a whole row, never one column, so every requester and stakeholder who opens their request now receives the whole settings row in their browser, to show one name. That row holds who counts as legal (role ids), the Outlook mailbox, the signing setup and the routing rules that name members. Today every signed-in person may already read that row (it is open to everyone, and the legal pages read it), so this does not widen who may read it, but it does send it to every requester on every open. Should the requester view read the row this way, or should the name come from a narrow read that answers only the company?
options: [a narrow gated read that answers only the company name, so the requester's browser never gets the rest of the settings row (recommended); the requester view reads the whole settings row as built, because everyone may already read it; the requester view shows no company name, only the quill, until a narrow read exists]
recommended: a narrow gated read that answers only the company name, so the requester's browser never gets the rest of the settings row
default_if_no_answer: the requester view shows no company name, only the quill, until a narrow read exists
level: main
door: one-way
who: Harshal Kotti, for Atlas LB-629
status: answered
answer: the requester view reads the whole settings row as built, because everyone may already read it (dec.2026-11-14.the-requester-view-reads-the-whole-settings-row)
```

```question
id: q.legal-intake-settings-company-editor
blocks: [legal-intake-settings.k.who-edits-the-company]
ask: On 2026-11-03 you said the company name is edited in Settings › General by legal admins, as a later step that does not block v1. For LB-629 the company name now comes from the intake settings row, set once per environment by the team, and General no longer shows a company field (it never saved one: it showed a seed from the browser). Does that hold for now, with an editor in Settings › General left as a later feature of its own?
options: [yes: set once per environment by the team, no screen edits it now, and an editor in Settings › General is a later feature of its own (recommended); keep a company field in Settings › General now, editable by legal admins and saved to the intake settings row]
recommended: yes: set once per environment by the team, no screen edits it now, and an editor in Settings › General is a later feature of its own
default_if_no_answer: yes: set once per environment by the team, no screen edits it now, and an editor in Settings › General is a later feature of its own
level: main
door: two-way
who: Harshal Kotti, for Atlas LB-629
status: answered
answer: yes: set once per environment by the team, no screen edits it now, and an editor in Settings › General is a later feature of its own (dec.2026-11-14.the-company-name-is-set-per-environment-and-no-screen-edits-it)
```
