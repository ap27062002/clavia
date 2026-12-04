---
id: dec.2026-11-16.the-add-in-card-downloads-the-add-in-file
kind: decision
title: The Add-In card's Download saves the add-in file for this app, and anyone signed in may press it
status: agreed
---

# The Add-In card's Download saves the add-in file for this app, and anyone signed in may press it

> **Replaced in part on 2026-12-02 by [dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin](dec.2026-12-02.get-app-installs-and-word-is-also-a-plugin.md).**

## 1. Question
What does the button on the Add-In card of Settings › Get App & Extension do, and who may press it?
Until 2026-11-16 it read Install and did nothing. Who may act is a one-way door.

## 2. Choice

```decision
id: dec.2026-11-16.the-add-in-card-downloads-the-add-in-file
slice: slice.settings-add-in-download
question: What does the Add-In card's button do, and who may press it?
options: [it reads Download and saves the add-in's Office manifest for this app; anyone signed in may press it | it reads Download and only a legal admin may press it | it stays Install and does nothing]
chosen: it reads Download and saves the add-in's Office manifest for this app; anyone signed in may press it
reason: the person's answer, pm:answers.md "anyone signed in may download the add-in file from the Add-In card". His words were to make the install button a download button that gets an XML file pointing to the extension; asked who may press it, he picked Anyone signed in himself, pm:answers.md "Who may press it is his own pick"
door: one-way
decided_by: person: Harshal Kotti, 2026-11-16
date: 2026-11-16
answers: [q.office-add-in-who-may-download]
cases: []
row_answer: n/a: no ripple row is answered; the rows are rules
reference: pm:answers.md "anyone signed in may download the add-in file from the Add-In card"
reference_option: it reads Download and saves the add-in's Office manifest for this app; anyone signed in may press it
door_tests:
- stored data: no, nothing is stored
- people part way: no, a person who installed the add-in keeps it; a newer file has the same Id and replaces it
- deletes data: no
- sends to real people: no, the file goes only to the presser's own computer
- money: no
- law or privacy: no, the file holds only public addresses and the add-in's Id
- permissions: yes, anyone signed in may press Download
changes: [office-add-in.download-file.r.anyone-signed-in-downloads, office-add-in.download-file.r.the-file-points-at-this-app, office-add-in.download-file.t.download]
rule_text:
- office-add-in.download-file.r.anyone-signed-in-downloads: **When** anyone signed in opens Settings › Get App & Extension, **the system shall** show Download on the Add-In card and let them press it; the file holds nothing that needs a server's check.
may_change_if: the PM keeps Get App & Extension to legal admins when q.settings-app-who-may-change-each-tab is answered
```

## 3. Why
Harshal Kotti asked on 2026-11-16 (prd-work/pm/request-2026-11-16-addin-download.md) that the
Install button become a Download button that gets the XML file pointing to the add-in. The file is
the Office manifest `app/scripts/word-manifest.mjs` already printed for one deployment; the app now
makes it for its own address. The file name, `clavia-word-add-in.xml`, was picked by the agent.
Asked on 2026-11-16 who may press Download, Harshal Kotti chose "Anyone signed in" himself, so the
who-may half rests on his own pick (decision review rv1.01, closed).
This answers the one button only; the tab as a whole is still q.settings-app-who-may-change-each-tab.
