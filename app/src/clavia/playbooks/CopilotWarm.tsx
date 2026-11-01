// The playbook chat, got ready before it is asked for. The SDK copilot reads its agent, its
// tools, the agent settings and the person's preferences the first time a CopilotProvider
// mounts, which is seconds on a cold page; after that it answers from its cache. Mounted
// out of sight on the Playbooks list, it does that reading there, and loads the chat's own
// code too, so Edit with Chat or a row opens the chat ready to type in (measured: 5.0s to a
// usable composer without it, 2.5s with it). No chat is mounted, so nothing is sent and no
// conversation is made.
import { CopilotProvider } from '@unifyapps/app-builder-sdk/copilot'
import { CLAVIA_AGENT_ID, CLAVIA_COPILOT } from '@/clavia/assistant/agent'

void import('@/clavia/playbooks/PlaybookAgentThread')

export default function CopilotWarm() {
  return (
    <div hidden aria-hidden="true">
      <CopilotProvider agentId={CLAVIA_AGENT_ID} {...CLAVIA_COPILOT} size="sm" chatSource="playbook">
        {null}
      </CopilotProvider>
    </div>
  )
}
