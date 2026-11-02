import type { CopilotProps } from '@unifyapps/app-builder-sdk/copilot'
// Which agent answers in every Clavia chat, and the copilot props that keep it working on
// this tenant. A plain module, so data code and tests can import it without the copilot.

/**
 * Which agent answers, everywhere in the app.
 *
 * An id, not a name. Unprefixed is correct even though the prop is documented as an
 * `e_ai_agent` id — the platform's own `node_debugging_co_pilot_config` carries
 * `aiAgentId: "node_debugging_agent"` the same way.
 */
export const CLAVIA_AGENT_ID = 'clavia_agent'

/*
 * The copilot props every Clavia chat uses, each load-bearing:
 *   size="lg"                  the wider layout, which can open the canvas beside the chat
 *   colorScheme="light"        NOT `system` — a dark-mode machine paints white text on white
 *   allowAttachments={false}   the COPILOT's own composer: attaching there led the agent to the
 *                              Doc API orbit does not serve. Every chat now hides that composer
 *                              and sends through ours (CopilotDock), whose + menu attaches files
 *                              and folders; that path works: a .docx attached in Build with AI
 *                              (PR #246's build, 2 Nov) was read by the agent (its 3-year term,
 *                              30 days, England & Wales) and built into a playbook, with no Doc
 *                              API call. So this stays false and only the copilot's composer
 *                              is affected.
 *   showMessageActions={false} Retry is dead on this tenant's AI_AGENT copilot config
 * AssistantScreen's notes say why in full.
 */
export const CLAVIA_COPILOT = { size: 'lg', colorScheme: 'light', allowAttachments: false, showMessageActions: false } as const

/**
 * The tag New Chat's copilot puts on every conversation it starts (`chatSource`). The
 * platform's case list reads one tag at a time, and a read with no tag answers only the
 * untagged conversations (a playbook's), so the lists of the person's conversations read
 * this tag as well (data/chatCase.ts).
 */
export const NEW_CHAT_SOURCE = 'new_chat'

/**
 * Copy, like and dislike under each reply, as the enterprise chat and the Word add-in's copilot
 * have them (LB-229, LB-274). Retry stays off: `showMessageActions` turns these on, and the
 * copilot's own Retry is the action left out (see CLAVIA_COPILOT for why).
 */
export const CLAVIA_REPLY_ACTIONS: CopilotProps['addOns'] = {
  responseActions: {
    actions: [
      { enabled: true, id: 'copy', type: 'copy' },
      { enabled: true, id: 'like', type: 'like' },
      { enabled: true, id: 'dislike', type: 'dislike' },
      { enabled: false, id: 'voiceOutput', type: 'voiceOutput' },
      { enabled: false, id: 'citations', type: 'citations' },
      { enabled: false, id: 'exportToDocs', type: 'exportToDocs' },
    ],
    appearance: { justifyContent: 'flex-start' },
  },
}
