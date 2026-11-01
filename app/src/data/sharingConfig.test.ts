import { describe, expect, it } from 'vitest'

import { ALL_APP_USERS, SHARING, defaultAudience, sharingOn, workspaceOffered } from './sharingConfig'

describe("the app's sharing settings", () => {
  it('this deploy shares, offers everyone at the workspace, and starts a first publish on it', () => {
    expect(sharingOn()).toBe(true)
    expect(defaultAudience()).toBe('workspace')
    expect(workspaceOffered()).toBe(true)
    expect(SHARING.workspaceUserGroupId).toBe(ALL_APP_USERS)
  })
  it('is on unless it says false', () => {
    expect(sharingOn({})).toBe(true)
    expect(sharingOn({ enableArtifactSharing: false })).toBe(false)
  })
  it('offers everyone at the workspace only with a workspace group', () => {
    expect(workspaceOffered({})).toBe(false)
    expect(workspaceOffered({ workspaceUserGroupId: 'g1' })).toBe(true)
  })
  it('starts restricted unless the workspace is the default and offered', () => {
    expect(defaultAudience({})).toBe('restricted')
    expect(defaultAudience({ publishDefaultScope: 'workspace' })).toBe('restricted')
    expect(defaultAudience({ publishDefaultScope: 'workspace', workspaceUserGroupId: 'g1' })).toBe('workspace')
  })
})
