---
id: bugs.legal-intake-settings-channel-deploy
slice: slice.legal-intake-settings-channel-deploy
skill_version: git:746d10f06 files:882d9a07
---

# Bugs found during slice.legal-intake-settings-channel-deploy

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.two-deploys-at-once | scan-gaps | the one-per-channel guard is a read in the browser before the deploy, so two admins or two tabs connecting at the same moment both deploy and leave two listeners | fe:data/channelDeploy.ts "const existing = await findLiveDeployment(channel)" | code | book is right: legal-intake-settings.connect-slack.r.one-deployment-per-channel | n/a | n/a |
| bug.slack-off-no-new-tokens | scan-gaps | once Slack is turned off, its switch only resumes the old record and connection, and the token step cannot be re-opened, so new tokens cannot be connected | fe:clavia/settings/DeploymentsModal.tsx "void turnOn(view.off)" | code | book is right: legal-intake-settings.connect-slack.r.connect-deploys-clavia-to-the-workspace | n/a | n/a |
| bug.gmail-off-no-sign-in | scan-gaps | once Gmail is disconnected, Connect only resumes the old record and never opens the Google sign-in, so another mailbox cannot be connected | fe:clavia/settings/DeploymentsModal.tsx "turnedOff ? void turnOn(turnedOff) : connectInPopup('gmail')" | code | book is right: legal-intake-settings.connect-gmail-mailbox.r.connect-deploys-clavia-to-the-mailbox | n/a | n/a |
