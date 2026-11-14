---
id: bugs.obj-lb-playbook-agent-tools
slice: slice.lb-768-sharing-from-settings
---

# Bugs found during slice.lb-768-sharing-from-settings

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.lb-768-sharing-condition-named-only-code | S1 | The condition obj-lb-playbook.c.sharing-is-on said the sharing setting was "a setting in the app's code, not a stored record", with sources naming only `sharingConfig.ts`. Atlas LB-768's backend change (Pranshu Lakhotia, QA, 15 Nov) moved the agent's own reads of the setting to `legal_intake_settings.playbookSharing`, and asked that the screens move the same way, but no change note updated the condition when that backend move landed, so the book kept describing only the old, code-only source. | fe:data/sharingConfig.ts "export const SHARING: SharingConfig = {" | book | write-prd K67: nothing in the line re-opens a condition page when a sibling ticket moves where a setting it names actually lives | chg.2026-11-15.lb-768-sharing-from-settings | proof.playbook-sharing-reads-settings-not-code |


## Similar misses hunted
Searched the book for every other row whose source names a fixed code constant that a later
backend or Settings change could move without the book noticing: grep for `SHARING\b`,
`workspaceOffered`, `defaultAudience` and `sharingConfig.ts` across `prd/` found three more hits
beside the row fixed above — `feat.playbooks-list.scope.tabs` ("the tabs … are hidden while
sharing is off", quoting `SHARING`) and `obj-lb-playbook.set-audience`'s sources (quoting
`defaultAudience` and `SHARING`). Both quote lines of `sharingConfig.ts` that this change leaves
untouched (the constant and the function signature still read exactly as quoted; only their
callers now pass a live config), and neither claims the setting lives only in code the way the
fixed condition did, so neither is a brother of this miss — no change needed there. No other
condition in `part-2-playbooks` sources a fixed app-code constant as its sole source of truth the
way this one did; the pattern (a setting that starts as a code constant, then gains a
Settings-backed copy) has not recurred elsewhere in this book as of 2026-11-15.
