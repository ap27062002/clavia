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
        // `lg` is the layout that can open the canvas beside the thread. That is not
        // decoration: `Legal Intake | Update Draft` pushes the draft request into the
        // canvas through `Trigger Preview Interface (Canvas)` with
        // `previewDetails.canvas.type: "legal_request_draft"`. On `sm` there is no canvas,
        // so the form-beside-the-chat the agent's instructions promise never appears.
        size="lg"
        // Scoped to the copilot's own root, so it never changes the host app's scheme.
        colorScheme="system"
        placeholder="Tell legal what you need…"
        // The agent's own framing, in its own terms — it asks one question at a time and
        // nothing reaches legal until the person submits.
        welcomeText="Describe what you need from legal in your own words. I'll work out the request, look the counterparty up, and ask about anything missing. Nothing reaches legal until you submit."
        // OFF until Doc API is reachable. Attaching a file leads the agent to
        // `add_document`, which calls `Legal Document | Add` → `Legal Document | Doc API`
        // → `POST /api/doc`, and orbit does not serve that route (LB-76). The call comes
        // back `ok: false` and no document row is written, so offering the control would
        // promise something that cannot work yet.
        allowAttachments={false}
        // OFF because one of the actions is dead. Per-message actions include Retry, and
        // `retry_response_automation` is EMPTY on this tenant's `AI_AGENT` copilot config
        // — there is no automation to call. Copy and feedback would work
        // (`feedbackAutomation` is populated); turn this on once Retry can be hidden on
        // its own, or once the config gains the automation.
        showMessageActions={false}
        className="h-full min-h-0"
      />
    </div>
  )
}
