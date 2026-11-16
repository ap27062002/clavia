# Findings: part-9-settings

- **stale** F-2026-11-16-149970 · The header comment of app/src/clavia/settings/SettingsTabs.tsx still says Settings has six tabs and that nothing on it is saved yet, while General now saves and two tabs are gone (slice.lb-629-settings-general).
  - fe:clavia/settings/SettingsTabs.tsx, lines 1 to 3; settingsStore.ts says Usage and Memory were dropped (LB-629).
- **code-quality** F-2026-11-16-329320 · The automation Legal Intake | Save Profile (6afab75de73a62468def1807) is exported in backend/entities but nothing calls it: Legal Intake | Save Settings does the profile save. Either link it to a use or retire it (slice.lb-629-settings-general).
  - be:entities/WORKFLOW_DEFINITION/6afab75de73a62468def1807_0.json
- **privacy** F-2026-11-16-133123 · Settings › General now writes each person's full name, alias and free-text instructions onto the enterprise chat app's ai_agent_user_setting row, but the book has no keep or erase rule for it: q.ai-agent-user-setting-keep-and-erase is open (slice.lb-629-settings-general).
- **gap** F-2026-11-16-326608 · The Instructions for Clavia box says Clavia keeps the instructions in mind across all chats, but Clavia's chat reads neither the alias nor the instructions yet; q.ai-agent-user-setting-the-chat-reads-the-profile is open (slice.lb-629-settings-general).
  - be:docs/automations/legal-intake-save-settings.md says nothing reads alias or instructions in Legal Brain's chat yet.
- **access** F-2026-11-16-104861 · Legal Intake | Save Settings and the screen's isLegalAdmin decide who is a legal admin from team and role ids held in code, while Legal Intake | Update Field reads the settings row's legalAccess first. If a tenant sets legalAccess, the two can disagree about who may change the company name. Who counts as a legal admin is a permissions door for the PM (slice.lb-629-settings-general).
  - be:entities/WORKFLOW_DEFINITION/6afa18a6e8190f4d6232ac95_1.json; today.md d.04, h.01
- **book-error** F-2026-11-16-507193 · The book does not say whether leaving a profile box unchanged while it shows the fallback platform name saves that name, nor whether a failed read of the profile row counts as a missing row (proof review of feat.settings-app, slice.lb-629-settings-general).
