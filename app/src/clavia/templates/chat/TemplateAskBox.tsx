// Area F — the ask box under a template's conversation: what to change, and Add (+, screen.composer.add) to
// attach a file whose wording is used ("use the termination clause from this":
// legal-template.edit-with-chat-answer-other-asks.r.ask-use-a-files-wording). PDF, DOC and DOCX only, refused when
// added with the book's words (legal-template.describe-name-and-use-files.r.only-pdf-doc-docx). The file goes with
// the message as a chip; Send is off while the box holds neither words nor a file. While Clavia's reply runs, Send
// is off and Enter sends nothing: the words wait in the box, and Send comes on again when the reply ends
// (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box). Nothing is posted and no line is shown.
import { useRef, useState } from 'react'
import { toast } from 'sonner'
import { checkChatFiles, type ChatFile } from '@/clavia/templates/api/chat'
import { askSendOn } from '@/clavia/templates/chat/chatKeys'
import '@/clavia/templates/chat/chat.css'

const PLUS = (
  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="M12 5v14M5 12h14" />
  </svg>
)
const SEND = (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M8 13V3.5M3.5 8 8 3.5 12.5 8" />
  </svg>
)
const X = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
  </svg>
)

export default function TemplateAskBox({ busy, onSend }: { busy: boolean; onSend: (text: string, files: ChatFile[]) => boolean | void }) {
  const [text, setText] = useState('')
  const [files, setFiles] = useState<ChatFile[]>([])
  const input = useRef<HTMLInputElement>(null)
  const ready = askSendOn(text, files.length, busy)

  const add = (list: FileList | null | undefined) =>
    setFiles((have) => {
      const r = checkChatFiles(have, [...(list ?? [])].map((f): ChatFile => ({ name: f.name, source: 'computer', modified: f.lastModified })))
      for (const m of r.messages) toast(m)
      return [...have, ...r.kept]
    })
  const send = () => {
    if (!ready) return
    if (onSend(text.trim(), files) === false) return
    setText('')
    setFiles([])
  }

  return (
    <div className="ask ask-mini tc-ask tc-ask-chat">
      {files.length > 0 && (
        <div className="tc-chips">
          {files.map((f) => (
            <span key={f.name} className="tc-chip" title={f.name}>
              <span className={`tc-tile is-${/\.pdf$/i.test(f.name) ? 'pdf' : 'doc'}`} aria-hidden="true">
                {/\.pdf$/i.test(f.name) ? 'PDF' : 'DOC'}
              </span>
              <span className="tc-chip-n">{f.name}</span>
              <button className="tc-chip-x" type="button" aria-label={`Remove ${f.name}`} onClick={() => setFiles((all) => all.filter((x) => x.name !== f.name))}>
                {X}
              </button>
            </span>
          ))}
        </div>
      )}
      <textarea
        aria-label="Write a message"
        placeholder="Write a message…"
        rows={1}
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
          {/* Add: the + with no label, its tooltip "Add" (screen.composer.add) */}
          <button className="iconbtn" type="button" aria-label="Add" title="Add" onClick={() => input.current?.click()}>
            {PLUS}
          </button>
        </span>
        <span className="pb-grow" />
        <button className="tc-send" type="button" aria-label="Send" title="Send" disabled={!ready} onClick={send}>
          {SEND}
        </button>
      </div>
      <input
        ref={input}
        type="file"
        multiple
        hidden
        accept=".pdf,.doc,.docx"
        onChange={(e) => {
          add(e.target.files)
          e.target.value = ''
        }}
      />
    </div>
  )
}
