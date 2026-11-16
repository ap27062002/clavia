# confirmer-lb629-settings — part-9-settings

7 candidates: 0 confirmed, 7 dropped. 1 row added (confirmed). No one-way-door, money, law or privacy rows.

## Book work
- **Inventory id vs book ids.** The inventory names one action, `legal-intake-settings.legal-intake-save-settings`
  (`Legal Intake | Save Settings` v1, 6afa18a6e8190f4d6232ac95), and the book writes it as two pages:
  `ai-agent-user-setting.save-profile-field` and `legal-intake-settings.save-company`. Both missing-action
  rows came from this shifted id, not from missing code. The inventory's `started_from` lists only
  `screen.general-tab.on-change` (the Instructions textarea); the book's controls are
  `screen.settings.general-full-name`, `-call-me`, `-instructions` and `-company-name`. Either the inventory
  maker learns the book's split, or the book's features.md row keeps saying why, so find.py stops making these rows.
- **An orphan automation writes the same record.** The inventory has `ai-agent-user-setting.legal-intake-save-profile`:
  `Legal Intake | Save Profile` (6afab75de73a62468def1807, v0), writes `ai_agent_user_setting`, `started_from: []`.
  Nothing in app/src calls it; the save goes through Save Settings. The book has no page or features.md row for it.
  Decide: archive it on orbit and drop its export, or list it in features.md as not-written with a reason.
- **"Platform username" vs display name.** ai-agent-user-setting.r.a-blank-name-shows-the-platform-name and its
  example say the fallback is the platform *username* (benokafor). The code falls back to `me.name`
  (signedInUser.ts reads `data?.user?.name`), which is the platform display name. The book's words may need to say
  "platform name"; not confirmed as a code gap because the enterprise chat app's fetchProfile is cited as the model
  and no PM answer says username rather than name.
- `unwrap` (fe:data/callable.ts) treats an answer with no `success` field as success. Not a row here (no
  not-ok-answer row on my list); the screens agent may want it.

## Added row
- `rule-differs:ai-agent-user-setting.save-profile-field.r.a-failed-save-says-so`: useSavedBox has no pending
  state; the first save's `setDraft(null)` wipes a change typed while it ran, and a failed second save then loses
  the typed text. Same hook drives the Company name box (feature feat.settings-app.scope.the-company-name-lands-here);
  kept under feat.settings-app.scope.general because one slice takes one feature, and one fix of the hook fixes both.

## Ids I could not place
None.
