// New Chat: Clavia's home is the greeting and the ask box, nothing under them
// (app.js register('home')). Sending starts a conversation and opens it.
import { useNavigate } from 'react-router-dom'
import { ClaviaQuill } from '@/clavia/Quill'
import Composer from '@/clavia/chat/Composer'
import { useChatStore } from '@/clavia/chat/chatStore'

export default function HomeScreen() {
  const start = useChatStore((s) => s.start)
  const navigate = useNavigate()
  return (
    <div className="home">
      <div className="home-head">
        <ClaviaQuill tone="paper" className="home-glyph" state="greet" then="idle" />
        <h1 className="display">How can I help you today?</h1>
      </div>
      <div className="askwrap">
        <Composer
          ariaLabel="Ask anything"
          placeholder="Ask anything, or hand over a piece of work…"
          onSend={(text) => {
            void navigate(`/chat/${start(text)}`)
          }}
        />
      </div>
    </div>
  )
}
