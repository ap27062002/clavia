---
slice: slice.legal-intake-settings-channel-deploy
kind: today-check
checker: today-checker-channel-deploy
made_at: 2026-11-23T18:40:00Z
status: done
skill_version: git:746d10f06 files:882d9a07
---

# Today check: connecting Slack and Gmail from Deployments, after a turn-off and with two admins at once

Sample from `check.py --sample`: t.01, t.02, t.03, t.04, t.05, t.06, t.07, t.08, t.09 (9 of 9 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | channelDeploy.ts line 439, first step of connectChannel (used by runConnect for both Slack and Gmail); the modal's liveInCache and its fresh findLiveDeployment before the popup or token save are earlier browser reads of the same kind, so every guard is in the browser; a non-404 status error still blocks |
| t.02 | yes | yes | yes | findDeployments line 358 is searchEntities from the SDK in the browser session, filtered on aiAgentId clavia_agent, limit 100; its own comment says a Legal Admin sees only their own records |
| t.03 | yes | yes | yes | round 3: grep of backend/ and app/src for ai_agent_deployment finds exactly the two readers t.03 now names (Channel Sender v17, Post To Channel v3, both highest on disk); each has one get_record_by_id n_dep and no create, update or deploy step, so nothing after the browser read holds a second deploy back. Nuance, not blocking t.03: Post To Channel takes the id from the thread map's deploymentId first, then the conversation's triggerDeploymentId, and posts over the thread map's connectionId first, the record's only for an older map (n_plan), so the used-by row's 'a resumed record answers over its old connection' is true only for older thread maps |
| t.04 | yes | yes | yes | CONNECT_FAILED_TEXT.exists line 406 gives "Clavia is already deployed to ${c.label}. Turn it off first."; thrown at line 440 and shown by runConnect's catch and refuseExisting |
| t.05 | yes | yes | yes | DeploymentsModal.tsx line 497 in onSwitch: no view.deployment and view.off set calls turnOn, which only calls resumeChannel and updates the cache; no connection or deploy (resumeChannel can still refuse when another live record shows up) |
| t.06 | yes | yes | yes | lines 753-756 set tokens = !!record for deployed or off; Step 3 at line 799 gets no onEdit and reopened is typed 1, 2 or 4 only; also, with view.off the Slack switch is off and no steps show at all |
| t.07 | yes | yes | yes | resumeChannel lines 527-535: live check, setDeployed(record, true) on the same record id, unpauseAutomation(record.automationId), status read; no createTokenConnection, deployAutomation or createEntity |
| t.08 | yes | yes | yes | line 582 is the only call of connectInPopup; with view.off set, Connect calls turnOn(turnedOff) and the Google popup never opens |
| t.09 | yes | yes | yes | connectChannel lines 442-475: testConnection, deployAutomation, createEntity(buildDeploymentRecord) whose properties hold aiAgentId, connectionId and triggerAutomationId, then unpauseAutomation; a failed save deletes the automation |
