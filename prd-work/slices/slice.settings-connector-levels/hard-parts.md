---
id: hard-parts.slice.settings-connector-levels
kind: hard-parts
slice: slice.settings-connector-levels
change: chg.2026-11-16.settings-connector-levels
status: done
---

# Hard parts: slice.settings-connector-levels

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| book | the book pages of the touched things and actions | n/a: the pages were written in this PR; their cases are in cases.md | 0 |
| code | the code of the touched screens, at the newest version | finders/code.md | 5 |
| reference | the reference product docs | n/a: Legal Brain copies no product | 0 |
| findings | the findings file of bugs already written down | n/a: no finding names the connector levels | 0 |
| scale | read limits and sizes | n/a: one status read and one token read per menu open | 0 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.org-token | the organization's token without naming a connection | a named id lets any browser ask for any connection | code.1 | fe:clavia/shared/useSharePointToken.ts | c.06, c.07; proof: proof.repository-sharepoint-picks-through-the-organization-connection | kept |
| hp.org-status | the organization's SharePoint state | the browser's lookup sees only the person's own | code.2 | fe:data/organizationConnections.ts | c.04, c.06; proof: proof.chat-connect-sharepoint-opens-settings-on-the-sharepoint-row | kept |
| hp.no-second-connection | a failed lookup must never offer Connect | a click could make a second Outlook connection | code.3 | fe:data/connectors.ts | c.05; proof: proof.connectors-ana-connects-her-own-outlook | kept |
| hp.disabled-tooltip | a disabled button shows no tooltip by itself | the PM's answer is a tooltip | code.4 | fe:clavia/shared/Tip.tsx | c.08; proof: proof.email-outlook-is-off-until-roger-connects-his-own | kept |
| hp.gone-between | the connection goes away while the modal is open | the locked automation's words cannot change | code.5 | fe:data/ownConnection.ts | c.03, c.09; proof: proof.email-outlook-draft-goes-to-roger-own-mailbox | kept |
