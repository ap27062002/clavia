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
import { FileChip, PLUS_19, SEND_16 } from '@/clavia/templates/chat/marks'
import '@/clavia/templates/chat/chat.css'

export default function TemplateAskBox({ busy, onSend, placeholder }: { busy: boolean; onSend: (text: string, files: ChatFile[]) => boolean | void; placeholder?: string }) {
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
    // while Clavia is still working nothing is sent: the words stay, and Send comes back on when the reply ends
    // (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box; askSendOn holds busy)
    if (!ready) return
    if (onSend(text.trim(), files) === false) return
    setText('')
    setFiles([])
  }

  return (
    <div className={`ask ask-mini tc-ask-chat${files.length ? ' hasmode' : ''}`}>
      {files.length > 0 && (
        <div className="modebar">
          {files.map((f) => (
            <FileChip key={f.name} name={f.name} onRemove={() => setFiles((all) => all.filter((x) => x.name !== f.name))} />
          ))}
        </div>
      )}
      <textarea
        aria-label="Write a message"
        placeholder={placeholder ?? 'Write a message…'}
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
            {PLUS_19}
          </button>
        </span>
        <button className="send" type="button" aria-label="Send message" title="Send message" disabled={!ready} onClick={send}>
          {SEND_16}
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
