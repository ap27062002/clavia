// Area F — New Template → Describe a template: the Create New Template page, its ask box and + menu; Send
// opens a new chat with Clavia on the server (LB-1556) whose first message is exactly what was typed, with the files
// attached (feat.template-describe.scope.entry, legal-template.start-describing). Route /templates/new.
// The box takes PDF, DOC and DOCX only, refused at once with the book's words; Send is off while it is empty.
import { useRef, useState, type DragEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import PopMenu from '@/clavia/chat/PopMenu'
import { ClaviaQuill } from '@/clavia/Quill'
import { checkChatFiles, type ChatFile } from '@/clavia/templates/api/chat'
import { FileChip, PLUS_19, SEND_16, sourceMenu } from '@/clavia/templates/chat/marks'
import { filesToSend, serverChatId, type FirstMessage } from '@/clavia/templates/chat/serverChat'
import { can, useViewer } from '@/clavia/templates/who'
import '@/clavia/templates/chat/chat.css'

const CHEV = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 3.5L5.5 8l4.5 4.5" />
  </svg>
)
/** How many chips show before "+N more". */
const CHIPS = 4

export default function CreateNewTemplatePage() {
  const viewer = useViewer()
  const navigate = useNavigate()
  const [text, setText] = useState('')
  const [files, setFiles] = useState<ChatFile[]>([])
  const [allChips, setAllChips] = useState(false)
  const [menu, setMenu] = useState<HTMLElement | null>(null)
  const [over, setOver] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  if (!can('describe', undefined, viewer)) return <Navigate to="/templates" replace />

  const add = (adding: ChatFile[]) =>
    setFiles((have) => {
      const r = checkChatFiles(have, adding)
      for (const m of r.messages) toast(m)
      return [...have, ...r.kept]
    })
  const fromComputer = (list: FileList | null | undefined) => add([...(list ?? [])].map((f) => ({ name: f.name, source: 'computer', modified: f.lastModified, file: f })))
  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setOver(false)
    fromComputer(e.dataTransfer?.files)
  }

  const ready = !!text.trim() || files.length > 0
  const send = () => {
    if (!ready) return
    const ask = text.trim()
    // files alone: the file is the ask (proof.describe-files-only-send-is-off-then-the-file-is-the-ask)
    // PM: the words for several files sent with no description ("Draft a template from these N files.")
    const first: FirstMessage = {
      text: ask || (files.length === 1 ? `Draft a template from ${files[0]!.name}.` : `Draft a template from these ${files.length} files.`),
      files: filesToSend('describe', files),
    }
    navigate(`/chat/${serverChatId('describe')}`, { state: { first } })
  }

  // the + menu: Upload files, as the prototype's composer draws it (a paper clip)
  // (legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection). The Repository and the
  // connected apps are left out while Clavia's chat is on the server (LB-1556): their pickers list sample documents
  // only, and the server reads only a file attached in the chat.
  const items = sourceMenu({ upload: { label: 'Upload files', run: () => input.current?.click() }, repository: () => undefined, rule: false }).filter((e) => 'label' in e && e.label === 'Upload files')
  const chips = allChips || files.length <= CHIPS + 1 ? files : files.slice(0, CHIPS)

  return (
    <div className="home tc-create">
      <button className="pb-create-back" type="button" onClick={() => navigate('/templates')}>
        <span className="pb-create-back-ar">{CHEV}</span>
        Templates
      </button>
      <div className="home-head">
        <ClaviaQuill tone="paper" className="home-glyph" state="greet" then="idle" />
        <h1 className="display">Create New Template</h1>
      </div>
      <div className="askwrap">
        <div
          className={`ask tc-create-ask${files.length ? ' hasmode' : ''}${over ? ' is-over' : ''}`}
          onDragOver={(e) => {
            e.preventDefault()
            setOver(true)
          }}
          onDragLeave={() => setOver(false)}
          onDrop={onDrop}
        >
          {files.length > 0 && (
            <div className="modebar">
              {chips.map((f) => (
                <FileChip key={f.name} name={f.name} onRemove={() => setFiles((all) => all.filter((x) => x.name !== f.name))} />
              ))}
              {chips.length < files.length && (
                <button className="modechip tc-chip-more" type="button" onClick={() => setAllChips(true)}>
                  +{files.length - chips.length} more
                </button>
              )}
            </div>
          )}
          <textarea
            aria-label="Create New Template"
            placeholder="Describe the document you want a template for, or add one of your own"
            rows={2}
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
              <button className="iconbtn" type="button" aria-label="Add" aria-haspopup="menu" onClick={(e) => setMenu(e.currentTarget)}>
                {PLUS_19}
              </button>
            </span>
            <button className="send" type="button" aria-label="Send" disabled={!ready} onClick={send}>
              {SEND_16}
            </button>
          </div>
        </div>
        <div className="tc-create-status" aria-hidden="true" />
      </div>
      <input
        ref={input}
        type="file"
        multiple
        hidden
        accept=".pdf,.doc,.docx"
        onChange={(e) => {
          fromComputer(e.target.files)
          e.target.value = ''
        }}
      />
      {menu && <PopMenu anchor={menu} align="start" items={items} onClose={() => setMenu(null)} />}
    </div>
  )
}
