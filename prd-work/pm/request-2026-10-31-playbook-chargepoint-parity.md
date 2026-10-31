---
who: Harshal Kotti
date: 2026-10-31
kind: request
part: part-2-playbooks
source: said in chat, after the Publish dialog and delete dialog changes
---

# Request: playbooks in complete parity with ChargePoint, mostly share and publish

The words, as given.

> match the publish behaviour same as chargepount, why kept different

> If you go through the transparent playbook, you can observe that we do not provide support to edit link. Not completely sure, but I think we do not provide support. And here also I want to do keep similar thing. And also I want to be completely same as ChargePoint popper.

> make the delete state everywhere like 2nd image

> Currently, I think that the first of all, the sharing feature check if it is completely aligned with the charge point share or not. Match the exact behavior. Also publish behavior should be exact match. Once this is done, check if the edit with chat feature is working correctly or not. Then check whether complete publish is working correctly or not. All the drop-down options wherever they appear work correctly or not. Versioning correctly or not. Also the data structure and automations followed are of same pattern. Check this all thoroughly for playbooks. Also owner, I think means do the complete parity and mostly related to share and publish. It should be in complete parity with respect to charge point. Don't wait for my input, go on continuously doing this.

## What "ChargePoint" means here

ChargePoint's enterprise chat: its front end in the `www` repo
(`packages/blocks/src/Copilot/components/CopilotPreview/CopilotCanvas/component/PublishArtifact/`
and the canvas around it) and its automations, studied in
`prd-work/research/chargepoint-playbooks-a-to-z.md`.

## Note on the link

ChargePoint's source lets the link be edited until the first publish and locks it after
(`ArtifactUrlField.tsx`, `readOnly` only once published). The request above asks for
ChargePoint's behaviour, so the link stays editable until the first publish.
