// The live half of Build with AI: the Clavia agent, sent the brief typed on the create
// page as its first message. Its own module so the copilot loads only once a brief is sent.
import { useCallback, useRef, useState } from 'react'
import { CopilotChat, CopilotProvider } from '@unifyapps/app-builder-sdk/copilot'
import '@unifyapps/app-builder-sdk/copilot.css'
import { CLAVIA_AGENT_ID, CLAVIA_COPILOT } from '@/clavia/assistant/agent'
import { AskOnce, ClaviaAvatars } from '@/clavia/assistant/AskAboutRequest'

export default function PlaybookCreateChat({ brief }: { brief: string }) {
  const host = useRef<HTMLDivElement>(null)
  const [started, setStarted] = useState(false)
  const onStarted = useCallback(() => setStarted(true), [])
  const onChat = useCallback(() => {}, [])
  return (
    <div ref={host} className="lb-ask-chat h-full min-h-0">
      <ClaviaAvatars root={host} />
      {/* hidden until the brief has gone, so the copilot's empty welcome never flashes */}
      <div className="h-full min-h-0" style={{ visibility: started ? 'visible' : 'hidden' }}>
        <CopilotProvider
          agentId={CLAVIA_AGENT_ID}
          runtimeContext={{ intent: 'create_playbook' }}
          chatSource="playbook_new"
          {...CLAVIA_COPILOT}
          className="h-full min-h-0"
        >
          <AskOnce question={brief} host={host} onStarted={onStarted} onChat={onChat} />
          <CopilotChat />
        </CopilotProvider>
      </div>
    </div>
  )
}
