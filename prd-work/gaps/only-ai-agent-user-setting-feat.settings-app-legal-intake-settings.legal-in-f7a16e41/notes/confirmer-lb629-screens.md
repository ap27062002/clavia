# confirmer-lb629-screens

List: todo/screens.json (3 rows). Confirmed 0, dropped 3, added 0.

## Rows
- missing-screen-control:screen.settings.general-language: dropped. The book marks the row gone (2026-11-16, LB-629); GeneralTab draws only Profile and Workspace, no Preferences section. Wording-only lead.
- missing-screen-control:screen.settings.general-workspace-name: dropped. The book marks the box gone; Workspace holds only the Company name row. Wording-only lead.
- rule-differs:screen.settings.where-actions-sit: dropped. Every kept control sits where screen.settings and its control rows say (SettingsModal.tsx, SettingsTabs.tsx, settingsStore.ts). The places for App language, Workspace name, Usage, Memory, Chrome and Desktop in the row's target text come from control rows the book marks gone; the code draws none of them.

## Handler read (General boxes, onBlur save)
- Success is not shown before the answer: useSavedBox clears the draft only in the save's then; a refusal throws through unwrap and shows under the box (SettingsTabs.tsx useSavedBox, data/saveSettings.ts, data/userProfile.ts).
- Leaving a box again while its save runs sends the same value a second time (no pending flag). Same value, so nothing a person would see; not raised as a gap.

## Book work / tool note
- find.py builds the where-actions-sit target from every control row, gone rows included, without their "gone" mark. That made the row look like it claims the gone controls are placed. A tool point for scan-gaps, not a book error.

## Ids not placed
- none
