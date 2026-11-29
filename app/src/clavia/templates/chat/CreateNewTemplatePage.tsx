// Area F — New Template → Describe a template: the Create New Template page, its ask box and + menu; Send
// opens a new chat whose first message is exactly what was typed, with the files as chips
// (feat.template-describe.scope.entry, legal-template.start-describing). Route /templates/new.
// The box takes PDF, DOC and DOCX only, refused at once with the book's words; Send is off while it is empty.
import { useRef, useState, type DragEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import { ClaviaQuill } from '@/clavia/Quill'
import { useTemplateStore } from '@/clavia/data/templateStore'
import PickDialog from '@/clavia/shared/PickDialog'
import { REPOSITORY_SAMPLE, SOURCE_SAMPLE, checkChatFiles, startDescribing, type ChatFile } from '@/clavia/templates/api/chat'
import { newTemplateChatId, runTurn, seedTemplateChat } from '@/clavia/templates/chat/templateChat'
import { can, useViewer } from '@/clavia/templates/who'
import '@/clavia/playbooks/playbook-create.css'
import '@/clavia/templates/chat/chat.css'

const CHEV = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M10 3.5L5.5 8l4.5 4.5" />
  </svg>
)
const PLUS = (
  <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
    <path d="M8 3v10M3 8h10" />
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
/** How many chips show before "+N more". */
const CHIPS = 4

export default function CreateNewTemplatePage() {
  const viewer = useViewer()
  const navigate = useNavigate()
  const sharePoint = useTemplateStore((s) => s.settings.sharePointConnected)
  const [text, setText] = useState('')
  const [files, setFiles] = useState<ChatFile[]>([])
  const [allChips, setAllChips] = useState(false)
  const [menu, setMenu] = useState<HTMLElement | null>(null)
  const [picker, setPicker] = useState<'repository' | 'sharepoint' | null>(null)
  const [over, setOver] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  if (!can('describe', undefined, viewer)) return <Navigate to="/templates" replace />

  const add = (adding: ChatFile[]) =>
    setFiles((have) => {
      const r = checkChatFiles(have, adding)
      for (const m of r.messages) toast(m)
      return [...have, ...r.kept]
    })
  const fromComputer = (list: FileList | null | undefined) => add([...(list ?? [])].map((f) => ({ name: f.name, source: 'computer', modified: f.lastModified })))
  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setOver(false)
    fromComputer(e.dataTransfer?.files)
  }

  const ready = !!text.trim() || files.length > 0
  const send = () => {
    if (!ready) return
    const ask = text.trim()
    const id = newTemplateChatId()
    // files alone: the file is the ask (proof.describe-files-only-send-is-off-then-the-file-is-the-ask)
    // PM: the words for several files sent with no description ("Draft a template from these N files.")
    const first = ask || (files.length === 1 ? `Draft a template from ${files[0]!.name}.` : `Draft a template from these ${files.length} files.`)
    seedTemplateChat(id, 'New template', { role: 'user', text: first, files: files.map((f) => ({ name: f.name })) })
    const sent = files
    navigate(`/chat/${id}`)
    void runTurn(id, async () => (await startDescribing(ask, sent, { chatId: id })).turn)
  }

  // the + menu: Upload files, then the Repository, then the company's connected sources
  // (legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection)
  // PM: only the SharePoint connection is known to the app; OneDrive, Google Drive, iManage, Dropbox and Box wait for theirs
  const items: MenuEntry[] = [
    { label: 'Upload files', icon: 'upload', run: () => input.current?.click() },
    { rule: true },
    { label: 'Repository', icon: 'files', run: () => setPicker('repository') },
    ...(sharePoint ? [{ label: 'SharePoint', icon: 'files' as const, run: () => setPicker('sharepoint') }] : []),
  ]
  const chips = allChips || files.length <= CHIPS + 1 ? files : files.slice(0, CHIPS)

  return (
    <div className="home pb-create tc-create">
      <button className="pb-create-back" type="button" onClick={() => navigate('/templates')}>
        <span className="pb-create-back-ar">{CHEV}</span>
        Templates
      </button>
      <div className="home-head">
        <ClaviaQuill tone="paper" className="home-glyph" state="greet" then="idle" />
        <h1 className="display">
          Create a new <em>Template</em>
        </h1>
        <p className="pb-create-sub">Describe the document you want a template for, or add one of your own</p>
      </div>
      <div className="askwrap">
        <div
          className={`ask pb-create-ask tc-ask${over ? ' is-over' : ''}`}
          onDragOver={(e) => {
            e.preventDefault()
            setOver(true)
          }}
          onDragLeave={() => setOver(false)}
          onDrop={onDrop}
        >
          {files.length > 0 && (
            <div className="tc-chips">
              {chips.map((f) => (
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
              {chips.length < files.length && (
                <button className="tc-chip tc-chip-more" type="button" onClick={() => setAllChips(true)}>
                  +{files.length - chips.length} more
                </button>
              )}
            </div>
          )}
          <textarea
            aria-label="Describe the template"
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
              <button className="iconbtn" type="button" aria-label="Add files" aria-haspopup="menu" title="Add files" onClick={(e) => setMenu(e.currentTarget)}>
                {PLUS}
              </button>
            </span>
            <span className="pb-grow" />
            <button className="tc-send" type="button" aria-label="Send" title="Send" disabled={!ready} onClick={send}>
              {SEND}
            </button>
          </div>
        </div>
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
      {menu && <PopMenu anchor={menu} items={items} onClose={() => setMenu(null)} />}
      {picker && (
        <PickDialog
          title={picker === 'repository' ? 'From the Repository' : 'From SharePoint'}
          sub="Choose documents to start from"
          action="Add"
          groups={[
            {
              items: picker === 'repository' ? REPOSITORY_SAMPLE.map((d) => ({ id: d.id, label: d.name, sub: d.party })) : SOURCE_SAMPLE.describe.map((name) => ({ id: name, label: name })),
            },
          ]}
          onDone={(ids) =>
            add(
              picker === 'repository'
                ? ids.map((id) => ({ name: REPOSITORY_SAMPLE.find((d) => d.id === id)!.name, source: 'repository' as const, repositoryId: id }))
                : ids.map((name) => ({ name, source: 'sharepoint' as const })),
            )
          }
          onClose={() => setPicker(null)}
        />
      )}
    </div>
  )
}
