---
slice: slice.lb-768-sharing-from-settings
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop LB-768
made_at: 2026-11-15T00:00:00Z
status: draft
slice_kind: bug
book_change: chg.2026-11-15.lb-768-sharing-from-settings
---

# Today: the app reads its own copy of the sharing switch instead of Settings

## 1. The ask
> Atlas LB-768 (Pranshu Lakhotia to Sujal Aggarwal): "The app should read the sharing switch from
> Settings (`playbookSharing`) instead of its own copy in `app/src/data/sharingConfig.ts`, so one
> switch turns sharing off for the screens and the agent together. Both are on today, so nothing
> differs yet." The backend side (QA, 15 Nov, not in this repo's `backend/` export): the settings
> object `legal_intake_settings` gets a new field `playbookSharing`, holding the app's three
> sharing keys; a missing value counts as on. `Clavia | Read playbooks` v6 and `Ask Clavia | Get
> playbook by name` v2 already read it.

The build ran beside this step (the screens, on this branch), so the claims below read the code
on this branch, which is the fix.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:obj-lb-playbook.c.sharing-is-on.screens-read-only-code | rule-differs | obj-lb-playbook.c.sharing-is-on | the screens read only the fixed copy in `app/src/data/sharingConfig.ts`; the agent's own tools already moved to the Settings row on QA (Atlas LB-768, Pranshu Lakhotia, 15 Nov) |

Seeds given to find_touched.py: obj-lb-playbook.c.sharing-is-on.

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| obj-lb-playbook | part-2-playbooks/obj-lb-playbook/00-about.md | not touched | thing of the seed; LB-768 changes only where the sharing switch is read | n/a: not touched |
| obj-lb-playbook.c.sharing-is-on | part-2-playbooks/obj-lb-playbook/00-about.md | changes | its text and source named only the fixed code copy; the setting is now read live from Settings, by the screens and (already, on QA) by the agent | t.01, t.02, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/sharingConfig.ts | n/a | n/a | yes | `SHARING`'s own defaults, and `sharingOn`/`workspaceOffered`/`defaultAudience`, each already taking an optional `SharingConfig` to merge against — unchanged by this fix, now fed a live config instead of always the constant |
| fe:data/intakeRecords.ts | n/a | n/a | yes | added by reader: `LegalIntakeSettingsRow.playbookSharing`, `mergeSharingConfig` (the merge, pulled out so it is unit-testable) and `useSharingConfig()` (the one hook every screen now calls) |
| fe:clavia/playbooks/PlaybooksListScreen.tsx | n/a | n/a | yes | added by reader: the list's "only your own while sharing is off" filter now reads `sharingOn(useSharingConfig())` |
| fe:clavia/artifact/viewers/PlaybookArtifact.tsx | n/a | n/a | yes | added by reader: the canvas header's Publish button, same change |
| fe:clavia/playbooks/PublishPlaybookDialog.tsx | n/a | n/a | yes | added by reader: the first publish's default audience and the "Everyone at …" offer in Who can view this?, both now fed the live config |
| fe:clavia/playbooks/playbookRowDialogs.tsx | n/a | n/a | yes | added by reader: Share's "Everyone at …" option, same change |
| fe:review/session/usePlaybookLibrary.ts | n/a | n/a | yes | added by reader: the review pane's own playbook list, same change |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The app's sharing switch is read from the intake settings row's `playbookSharing`, merged over `sharingConfig.ts`'s own defaults, through one hook (`useSharingConfig`) every screen calls. | obj-lb-playbook.c.sharing-is-on | fe:data/intakeRecords.ts "export function useSharingConfig(): SharingConfig {" | no |
| t.02 | A key the stored row does not hold counts as on, the same defaults `SHARING` already names; and while the read is loading, has failed, or the row holds no `playbookSharing` at all, those same defaults stand in whole, so sharing never flickers off for a read that has not landed. | obj-lb-playbook.c.sharing-is-on | fe:data/intakeRecords.ts "export function mergeSharingConfig(" | no |
| t.03 | Every screen that reads the sharing switch (the Playbooks list, the canvas Publish button, Publish Playbook's audience and scope offer, Share's "Everyone at …" option, and the review pane's own list) calls the one hook, not the fixed constant. | obj-lb-playbook.c.sharing-is-on | fe:clavia/playbooks/PlaybooksListScreen.tsx "const sharing = sharingOn(useSharingConfig())" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | inventory json_id_paths for obj-lb-playbook and legal_intake_settings; grep for playbookSharing | 0 |
| used-by | grep -rn "sharingConfig\|SHARING\\b\|sharingOn\|workspaceOffered\|defaultAudience\|SharingConfig" app/src found 8 files, every one a direct import of sharingConfig.ts/intakeRecords.ts (listed in section 3), so none is a hidden link | 0 |
| history | no history row for a setting read; grep for "playbookSharing" against kind.*history pages found none | 0 |
| timer | no timer reads a sharing setting; grep for "timer" beside "sharing" found none | 0 |
| shared-code | sharingOn/workspaceOffered/defaultAudience already took an optional config; the fix passes the live one through rather than duplicating them, so no shared-code hazard | 0 |
| copy | grep for "sharingConfig\|playbookSharing" outside app/src and prd-work (test fixtures, scripts) found none | 0 |

### Found
(none — every caller in "used-by" is a direct import, listed in section 3 above, not a hidden link)

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | obj-lb-playbook.c.sharing-is-on | "a setting in the app's code, not a stored record" | read live from Settings (`legal_intake_settings.playbookSharing`), by the screens and by the agent's tools alike | wrong-fact |
| d.02 | t.02 | obj-lb-playbook.c.sharing-is-on | says nothing about a missing key, or about the read loading or failing | a missing key counts as on (SHARING's own defaults); those same defaults stand in whole while the read is loading or has failed | missing-in-book |
| d.03 | t.03 | obj-lb-playbook.c.sharing-is-on | says nothing about how the screens read the switch | every screen calls the one hook `useSharingConfig()`, not the fixed constant | missing-in-book |

## 7. Already true?
Answer: no
- The condition's text and source (t.01, t.02, t.03) still described only `sharingConfig.ts`'s fixed copy before this change; the book row must change to say the setting is read live from Settings, by both the screens and the agent (d.01).

## 8. Open points for decide-cases
(none — a text-only condition update: no stored field shape changes here (the field itself was
added on the backend, outside this slice), no send to a real person, no one-way door. `SHARING`'s
defaults stand in while the Settings read loads or fails, so sharing never flickers off mid-read;
both sides read the same keys with the same missing-means-on rule, so nothing differs today, as
the ticket says.)
