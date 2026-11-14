---
finder: code
slice: slice.lb-768-sharing-from-settings
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | every caller of `SHARING`/`sharingOn`/`workspaceOffered`/`defaultAudience` must move together | a caller left on the old constant would read sharing differently from the rest of the app once Settings' switch is turned off | fe:data/sharingConfig.ts "export const sharingOn = (config: SharingConfig = SHARING) => config.enableArtifactSharing !== false" |
| code.2 | a key missing from the stored row must still read as on | Settings may hold `playbookSharing` with only some keys set, or none yet | fe:data/intakeRecords.ts "playbookSharing?: SharingConfig" |
| code.3 | the read must never flicker sharing off while it loads or fails | `useIntakeSettings` is a live read with a loading and an error state, unlike the old constant which was always present | fe:data/intakeRecords.ts "export function mergeSharingConfig(" |
| code.4 | `scopesOffered` and `workspaceOffered` are called inside render, not only inside a hook | a plain function at module scope cannot call `useSharingConfig()` itself; the config (or the boolean it derives) has to be threaded in as a parameter | fe:clavia/playbooks/PublishPlaybookDialog.tsx "const scopesOffered = (offered: boolean) => SCOPE_ORDER.filter((scope) => scope !== 'workspace' || offered)" |
