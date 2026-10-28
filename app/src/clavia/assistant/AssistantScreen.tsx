// Submit with AI — the Clavia Intake agent, mounted as the platform's own copilot.
//
// This is not a chat we build. `<Copilot>` is the same block the platform renders in its
// own copilot surfaces: streaming replies, thought pills, the rendered message blocks, the
// composer, and the canvas beside the thread. We supply the agent id and the copy.
//
// WHY THIS WORKS AT ALL. There is no bespoke chat API. Every chat operation is one
// `executeWorkflowNode` call against the callables app, and which automation implements
// each operation is configuration on the tenant — the `co_pilot_config` record
// `ai_agent_co_pilot_config` (type `AI_AGENT`). It is present on orbit with both gating
// operations populated (`create_case_automation`, `fetch_conversation_automation`), which
// is what makes `isConfigured` true. Without that record the composer would render dead.
//
// The agent needs no DEPLOYMENT for this route. `deployments: []` on Clavia Intake only
// means it is absent from the platform's copilot nav and from Slack; the callables route
// reaches it from `agentId` alone. The platform's own node-debugging agent is wired the
// same way, with zero deployments.
//
// WHAT THIS SCREEN DELIBERATELY DOES NOT DO. It is the NEW-request half of the agent's
// job only. The agent also answers questions about an existing request, but it learns
// WHICH request from `runtimeContext.legalRequestId`, and neither `<Copilot>` nor
// `useCopilotChat` can send that. Scoping a chat to a request means creating the case
// ourselves through `create_case_automation` (which does accept `runtimeContext`) and
// passing the resulting id in as `chatId`. That is its own piece of work; until then,
// pointing this screen at a request would give the agent no idea what was being asked
// about, which is worse than not offering it.

import { Copilot } from '@unifyapps/app-builder-sdk/copilot'
// The copilot block ships its own stylesheet. Without this import the chat mounts
// unstyled — it is a separate export, not bundled into the component.
import '@unifyapps/app-builder-sdk/copilot.css'

// NO `welcomeText` below. The prop exists on `CopilotConfigProps` and `<Copilot>` ignores
// it — verified in a browser, the string never reaches the DOM. What renders above an empty
// thread is the agent's own name and description from the tenant ("Clavia Intake" / "The
// agent behind the Intake page: Submit with AI and the Ask box on a request"). So the
// greeting is edited on the AGENT, not here; passing it would be a dead prop that reads
// like working copy.

/**
 * Which agent answers.
 *
 * An id, not a name: the display name is "Clavia Intake". Unprefixed is correct even
 * though the prop is documented as an `e_ai_agent` id — the platform's own
 * `node_debugging_co_pilot_config` carries `aiAgentId: "node_debugging_agent"` the same
 * way.
 */
const AGENT_ID = 'legal_intake_agent'

export default function AssistantScreen() {
  return (
    // The copilot fills its container, so the container is what gives it a height.
    // `min-h-0` matters inside the Shell's flex column: without it the thread cannot
    // scroll and the composer is pushed off the bottom.
    <div className="flex h-full min-h-0 flex-col">
      <Copilot
        agentId={AGENT_ID}
        // The wider layout, which suits drafting a request over a narrow panel.
        //
        // It does NOT currently give us the draft beside the thread, though the agent
        // tries. `Legal Intake | Update Draft` fires and pushes a canvas with
        // `previewDetails.canvas.type: "legal_request_draft"` — and the SDK DISCARDS it.
        // Its canvas resolver is a closed switch over `Interface | Iframe | PDFViewer |
        // SheetViewer | MarkdownViewer | JsonViewer | Email | FlowDiagram | DocViewer |
        // Playbook`; anything else hits `default: console.error('Unhandled canvas
        // payload'), null`. Verified in a browser: the payload arrives complete, carrying
        // the draft's `entityId` and its `missing` list, and is thrown away.
        //
        // The form-beside-the-chat therefore needs Update Draft to push a SUPPORTED type
        // — `Interface`, pointing at a page that renders the draft. That automation is
        // ours (LB-68), so it is our change to make, but it is not this screen's.
        size="lg"
        // LIGHT, not `system`, and the reason is a trap worth knowing. `system` on a
        // dark-mode machine resolves to dark, the copilot root gets `ua-variables-dark`,
        // and it then paints dark TEXT tokens without a dark BACKGROUND. Clavia is a
        // hard-light app (`body` background `oklch(1 0 0)`), so every agent word came out
        // `rgba(255,255,255,0.98)` on `rgb(255,255,255)` — contrast 1:1, an apparently
        // empty chat. Pin it to the app's own scheme; revisit if Clavia gains a dark mode.
        colorScheme="light"
        placeholder="Tell legal what you need…"
        // OFF until Doc API is reachable. Attaching a file leads the agent to
        // `add_document`, which calls `Legal Document | Add` → `Legal Document | Doc API`
        // → `POST /api/doc`, and orbit does not serve that route (LB-76). The call comes
        // back `ok: false` and no document row is written, so offering the control would
        // promise something that cannot work yet.
        allowAttachments={false}
        // OFF because one of the actions is dead: per-message actions include Retry, and
        // `retry_response_automation` is EMPTY on this tenant's `AI_AGENT` copilot config,
        // so there is no automation to call. Copy and feedback would work
        // (`feedbackAutomation` is populated).
        //
        // It only half-works, and the half it misses is harmless. Verified in a browser:
        // this suppresses the AGENT-side action row, but hovering the user's own message
        // still surfaces Copy and Edit. Both of those are client-side, so nothing dead is
        // reachable — but do not read this prop as "no actions anywhere".
        showMessageActions={false}
        className="h-full min-h-0"
      />
    </div>
  )
}
