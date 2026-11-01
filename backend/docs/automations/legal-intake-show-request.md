---
nebula: 3
slug: "legal-intake-show-request"
name: "Legal Intake | Show Request"
summary: "Callable automation that works out the Submit with AI request card, stores it on the request as legal_request.view, keeps the request's INTAKE canvas artifact, posts the card into the chat once, and on every later change sends intake_changed_<artifactId> on MQTT, both bare (platform chat) and to the Legal Brain app."
entities: [{"kind":"automation","name":"Legal Intake | Show Request"},{"kind":"object","name":"Legal | Request"},{"kind":"object","name":"Legal | Intake settings"},{"kind":"object","name":"Legal | Template"}]
planIds: []
updatedAt: "2026-11-01T08:00:00.000Z"
---
Automation id `6ae4fdc7b8d22b2196987ba9`, saved version 6, deployed (deployedVersion 4) on 2026-11-01. Linked to the Legal Brain solution on 2026-11-01 (linked-asset row `e_6ae6f3fc417713780e468e25`).

## What it does

Runs after every `Legal Intake | Update Draft` and again on Submit. It works out the whole request card (status line, title, summary, the rows the request type shows with where each value came from, the one thing that holds a submit back, the button) and stores it as `legal_request.view` (`schemaVersion: 1`). It keeps one `e_artifact_detail` of type `INTAKE` per request, pointing at the request row by id and version. The agent's first change posts that card into the chat; each later change sends the MQTT event `intake_changed_<artifactId>` instead.

## The MQTT event (changed 2026-11-01)

The event is sent twice, with the same payload `{artifactId, requestId, entityVersion, currentVersion, state}`:

| Send | applicationId | Who hears it |
|---|---|---|
| `Tell the open card to re-read` | none | the platform chat's `intake_viewer` canvas |
| the second send | `app-7d0745e1e831` | the Legal Brain app: the card beside `/assistant` (`useMqttSubscribe` in `app/src/clavia/assistant/useChatDraft.ts`) |

The SDK's `useMqttSubscribe` joins the app's own id to the topic (`<appId>_<topic>`), so a send with no `applicationId` never reaches the app. Both sends `onError: CONTINUE`: a lost event costs only freshness, and the app also reads the draft when each reply ends.

## Verified 2026-11-01

A live Submit with AI chat on orbit: the event arrived in the app 0.2 s before the card showed the change (Priority, Deal), and again on Submit (`state: submitted`), when the button became `Open RQ-1416`.
