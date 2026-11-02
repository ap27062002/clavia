// The app's own settings for sharing a playbook, as the enterprise chat keeps them: in the
// app's configuration, not on a screen anyone edits. There they sit on the chat's
// publishArtifact add-on, from its global config (enableArtifactSharing, the shared
// publishDefaultScope) and a workspace group set on the block (workspaceUserGroupId). This
// app keeps its configuration in its code and build, so they are here, one copy for the app.
//
//   * enableArtifactSharing — off, nobody publishes: the Publish button is gone, and the
//     Playbooks list drops its All / Yours / Shared with you tabs and shows only your own.
//     On unless it says false.
//   * publishDefaultScope — the audience a first publish starts on. Restricted unless it
//     says workspace, and only when "Everyone at …" is offered.
//   * workspaceUserGroupId — the group "Everyone at …" reaches. "Everyone at …" is offered
//     only when one is set.

import type { Audience } from './playbookAccess'

export interface SharingConfig {
  enableArtifactSharing?: boolean
  publishDefaultScope?: Audience
  workspaceUserGroupId?: string
}

/**
 * Everyone signed in to this app, which is what the workspace audience reaches today: the
 * screens let anyone signed in see a playbook published to the workspace (`canSee`). There is
 * no platform group behind it yet; one comes with the platform enforcing who sees what.
 */
export const ALL_APP_USERS = 'all-app-users'

/** This deploy's settings: sharing on, "Everyone at …" offered, and a first publish starts on
 *  it (LB-208: the publish dialog opens on "Everyone at {{company}}"). */
export const SHARING: SharingConfig = {
  enableArtifactSharing: true,
  publishDefaultScope: 'workspace',
  workspaceUserGroupId: ALL_APP_USERS,
}

/** Is sharing on? Only an explicit false turns it off. */
export const sharingOn = (config: SharingConfig = SHARING) => config.enableArtifactSharing !== false

/** Is "Everyone at …" offered? Only with a workspace group. */
export const workspaceOffered = (config: SharingConfig = SHARING) => Boolean(config.workspaceUserGroupId)

/** The audience a first publish starts on. */
export const defaultAudience = (config: SharingConfig = SHARING): Audience =>
  config.publishDefaultScope === 'workspace' && workspaceOffered(config) ? 'workspace' : 'restricted'
