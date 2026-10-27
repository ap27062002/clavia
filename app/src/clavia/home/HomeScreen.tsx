// New Chat: Clavia's home is the greeting and the ask box, nothing under them
// (app.js register('home')). The composer and threads arrive with the chat port.
import { useState } from 'react'
import { toast } from 'sonner'
import { ClaviaQuill } from '@/clavia/Quill'
import { SendArrow } from '@/clavia/icons'

const soon = () => toast('Attachments and model choice arrive with chat, in the next phase of the Clavia port.')

export default function HomeScreen() {
  const [text, setText] = useState('')
  const send = () => {
    if (!text.trim()) return
    toast('Chat arrives in the next phase of the Clavia port.')
    setText('')
  }
  return (
    <div className="home">
      <div className="home-head">
        <ClaviaQuill tone="paper" className="home-glyph" state="greet" then="idle" />
        <h1 className="display">How can I help you today?</h1>
      </div>
      <div className="askwrap">
        <div className="ask">
          <textarea
            rows={2}
            aria-label="Ask anything"
            placeholder="Ask anything, or hand over a piece of work…"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                send()
              }
            }}
          />
          <div className="askbar">
            <span className="plus">
              <button className="iconbtn" type="button" aria-label="Add" onClick={soon}>
                <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </button>
            </span>
            <span className="srcchips" />
            <div className="mdl">
              <button className="mdlbtn" type="button" onClick={soon}>
                <span className="mdlname">Auto</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
            </div>
            <button className="send" type="button" aria-label="Send" disabled={!text.trim()} onClick={send}>
              <SendArrow />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
