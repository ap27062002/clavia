// Area F — New Template → Describe a template: the Create New Template page, its ask box and + menu; Send
// opens a new chat with Clavia on the server (LB-1556) whose first message is exactly what was typed, with the files
// attached (feat.template-describe.scope.entry, legal-template.start-describing). Route /templates/new.
// The box takes PDF, DOC and DOCX only, refused at once with the book's words; Send is off while it is empty.
import { useRef, useState, type DragEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import PopMenu from '@/clavia/chat/PopMenu'
import RepositoryPicker from '@/clavia/chat/RepositoryPicker'
import { ClaviaQuill } from '@/clavia/Quill'
import { checkChatFiles } from '@/clavia/templates/api/chat'
import { FileChip, PLUS_19, SEND_16, sourceMenu } from '@/clavia/templates/chat/marks'
import { useRepositoryFiles, type PickedFile } from '@/clavia/templates/chat/repositoryFiles'
import { useSharePointSource } from '@/clavia/templates/chat/useSharePointSource'
import { firstMessageOf, serverChatId } from '@/clavia/templates/chat/serverChat'
import { MAX_FILES } from '@/data/composerAttachments'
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
  const [files, setFiles] = useState<PickedFile[]>([])
  const [allChips, setAllChips] = useState(false)
  const [menu, setMenu] = useState<HTMLElement | null>(null)
  const [over, setOver] = useState(false)
  const [picker, setPicker] = useState(false)
  // Repository documents being copied up, then Send's check that they are still there: Send waits for both
  const [busy, setBusy] = useState(false)
  const repo = useRepositoryFiles()
  const input = useRef<HTMLInputElement>(null)

  const add = (adding: PickedFile[]) =>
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

  const ready = (!!text.trim() || files.length > 0) && !busy
  const send = async () => {
    if (!ready) return
    const ask = text.trim()
    // a Repository document deleted since it was added is left out, with why (LB-1678)
    setBusy(true)
    const kept = await repo.stillThere(files)
    setBusy(false)
    if (kept.length < files.length) setFiles(kept)
    if (!ask && !kept.length) return
    // files alone: the file is the ask (proof.describe-files-only-send-is-off-then-the-file-is-the-ask)
    // PM: the words for several files sent with no description ("Draft a template from these N files.")
    const words = ask || (kept.length === 1 ? `Draft a template from ${kept[0]!.name}.` : `Draft a template from these ${kept.length} files.`)
    navigate(`/chat/${serverChatId('describe')}`, { state: { first: firstMessageOf('describe', kept, words) } })
  }
  const fromRepository = async (docIds: string[]) => {
    setBusy(true)
    try {
      add(await repo.pick(docIds))
    } finally {
      setBusy(false)
    }
  }

  // the + menu: Upload files, as the prototype's composer draws it (a paper clip), then the Repository, with the
  // composer's own picker (LB-1678), then SharePoint, on the company's one connection, only while it is there
  // (legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection). The page is for Legal
  // roles only, as the Repository is; the other apps are not offered until each has a real picker.
  const sharePoint = useSharePointSource({ enabled: menu !== null, attached: files.length, onPicked: add })
  const items = sourceMenu({ upload: { label: 'Upload files', run: () => input.current?.click() }, repository: () => setPicker(true), sharePoint: sharePoint.row, rule: false })
  const chips = allChips || files.length <= CHIPS + 1 ? files : files.slice(0, CHIPS)

  // the page is for Legal roles only (legal-template.start-describing.r.who-may); the guard sits after
  // every hook so the hooks their own rows and the ticket's SharePoint row need are always called
  if (!can('describe', undefined, viewer)) return <Navigate to="/templates" replace />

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
                void send()
              }
            }}
          />
          <div className="askbar">
            <span className="plus">
              <button className="iconbtn" type="button" aria-label="Add" aria-haspopup="menu" onClick={(e) => setMenu(e.currentTarget)}>
                {PLUS_19}
              </button>
            </span>
            <button className="send" type="button" aria-label="Send" disabled={!ready} aria-busy={busy || undefined} onClick={() => void send()}>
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
      {picker && <RepositoryPicker maximumCount={Math.max(MAX_FILES - files.length, 0)} onConfirm={(ids) => void fromRepository(ids)} onClose={() => setPicker(false)} />}
      {sharePoint.picker}
    </div>
  )
}
