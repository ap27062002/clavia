---
id: dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin
kind: decision
title: Get App & Extension installs the Slack app, Teams app and Word add-in for each person, and Word is also an admin plugin
status: agreed
---

# Get App & Extension installs the Slack app, Teams app and Word add-in for each person, and Word is also an admin plugin

## 1. Question
Do Install and Remove on Get App & Extension for the Slack app, Teams app and Word add-in, and Word as an admin plugin, win over Word's Download (Harshal Kotti, 2026-11-16)? And what does Install do for the Slack and Teams apps?

## 2. Choice

```decision
id: dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin
question: Do Install and Remove on Get App & Extension for the Slack app, Teams app and Word add-in, and Word as an admin plugin, win over Word's Download (Harshal Kotti, 2026-11-16)? And what does Install do for the Slack and Teams apps?
options: [Install and Remove for every signed-in person, the file to upload to Slack or Teams or the Word manifest, and Word also a legal admin's plugin | keep Download for Word only]
chosen: Install and Remove for every signed-in person, the file to upload to Slack or Teams or the Word manifest, and Word also a legal admin's plugin
reason: pm:request-2026-12-02-settings-plugins.md "keep word add-in for both non admin and admin"
door: one-way
decided_by: Nishtha Sharma
date: 2026-12-02
answers: []
changes: [ai-agent-user-setting.install-app.r.three-apps, ai-agent-user-setting.install-app.r.install-gives-the-file, ai-agent-user-setting.install-app.r.remove, ai-agent-user-setting.install-app.r.from-a-setup-flow, legal-plugin.set-up-word.r.three-steps, legal-plugin.set-up-word.r.never-disconnected, office-add-in.download-file.r.anyone-signed-in-downloads, ai-agent-user-setting.f.installed-apps]
replaces: [dec.2026-11-16.the-add-in-card-downloads-the-add-in-file]
may_change_if: Slack or Teams installs come only from their stores
```

## 3. Why
Asked one by one, she wrote her own words: keep the Word add-in for admins and others alike. Asked
what Install does for the Slack and Teams apps, she wrote that it gives the app file they upload to
Slack or Teams (pm:request-2026-12-02-settings-plugins.md "it install our app which they need to upload on slack and teams").
The Word card's Download (dec.2026-11-16.the-add-in-card-downloads-the-add-in-file) becomes Install,
giving the same manifest. Each person's install mark is stored, so it is one-way. Which file the
Slack and Teams apps are is q.ai-agent-user-setting-the-slack-and-teams-app-files.
