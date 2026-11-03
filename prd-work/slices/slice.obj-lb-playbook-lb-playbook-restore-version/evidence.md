---
slice: slice.obj-lb-playbook-lb-playbook-restore-version
kind: evidence
run: 2026-11-03, local dev server (branch fix/lb-303-304-307-playbook-menu-follows-backend) against orbit UAT, restore_version v5 live
---

# Evidence: Restore version in the title menu

Only the read-only rows were run, on Sujal's QA playbook "QA LB-293 renamed"
(eb-qa-lb-293-stale-tab, v2 published). Pressing Restore version would rewrite that playbook's
draft, and making a fresh playbook with two versions means publishing it to everyone at Orbit;
neither was done without a yes. The press, the guard and the words are unit-tested
(playbookTitleMenu.test.ts); the refusal text is the automation's own, shown through
`failureMessage` as every other playbook call does.

| row | address | expected | seen | result | attachment |
|---|---|---|---|---|---|
| sr.rv-hidden-on-newest | /playbooks/eb-qa-lb-293-stale-tab | Versions is there; no Restore version | menu: Rename, Versions, Clone, Archive, Delete | pass | |
| sr.rv-shown-on-older | /playbooks/eb-qa-lb-293-stale-tab | Restore version sits right after Versions | after opening v1 (band Viewing v1 · read-only): Versions, Restore version, Clone, Archive, Delete | pass | |
| sr.rv-press | /playbooks/<2 versions> | Restored v1 into the draft. Publish to make it live. | not pressed (see above); unit test restoredVersionWords | not run | |
| sr.rv-once | /playbooks/<2 versions> | Restoring… | not pressed; unit test oneAtATime | not run | |
| sr.rv-hidden-archived | /playbooks/<archived, 2 versions> | no Restore version | unit test titleMenuItems (archived + viewingOld) | not run | |
| sr.rv-refused | /playbooks/<2 versions> | Restore it to a draft first. Nothing was written. | not run | not run | |
| sr.rv-kept-cited | /playbooks/<cited clause> | Kept because a review cites it: <clause title>. | unit test restoredVersionWords with kept_cited | not run | |
