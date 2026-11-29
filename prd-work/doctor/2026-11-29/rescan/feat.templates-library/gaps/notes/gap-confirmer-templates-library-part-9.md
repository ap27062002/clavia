# gap-confirmer-templates-library-part-9

All 5 rows confirmed: legal-intake-settings.set-template-edit-mode is `ours: no-code-yet` and its rules are `decided`, so the missing code is a code gap (gap-confirmer "A control the target marks ours: no-code-yet whose rule is decided").

Evidence read:
- fe:clavia/settings/settingsStore.ts: SETTINGS_TABS has general, connectors, skills, get-app only; no Templates tab.
- be:entities/ENTITY_TYPE/legal_intake_settings_24.json: no template edit mode field among the settings row's fields.
- be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_3.json (Legal Intake | Save Settings v3): saves company, fullName, alias, instructions only.
- fe:clavia/templates/TemplatePage.tsx: wording always contentEditable; Open in Word (toWord) always downloads a local .doc; no mode read.

## Rows added
None. The two main rules of the page (r.a-legal-admin-picks-the-mode, r.only-a-legal-admin) had no candidate of their own; they are covered by the action row missing-action:legal-intake-settings.set-template-edit-mode, so no extra row was made.

## Severity choices
- r.someone-is-editing-when-it-is-switched set to part-way: the rule is about people part way through (open Word sessions, people typing) when the mode switches.
- the rest normal. No one-way-door row.

## Gaps of other parts (for the part-3-templates agent)
- fe:clavia/templates/TemplatePage.tsx "Open in Word" button runs toWord, which downloads a local .doc file ("is downloading for Word"). The book's Clavia-mode default says the header offers Download in place of Open in Word (legal-template.open-in-editor.r.open-in-word-follows-the-edit-mode). The label promises Word editing while the effect is a download. Check against part-3 legal-template.open-in-editor rows.

## Book work
- The feature row feat.templates-library.scope.edit-in-word-or-in-clavia lives in part-3-templates, while the action lives in part-9-settings; fine, but noted.
- Screen text row legal-intake-settings.set-template-edit-mode.t.connect-sharepoint-first is marked `match: no` while the action is no-code-yet; the other row says `n/a: no code yet`. One of the two marks is likely stale.

## Ids not placed
None.
