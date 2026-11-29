// Area F — the one dialog Upload Templates and Extract from Signed Contracts share: a drop zone, Choose Files and
// Add From, the files listed by name (Rename and Remove each), an optional Context note, Cancel, and Upload N Files
// or Continue in Chat (feat.template-upload.scope.dialog, feat.template-extract.scope.dialog). Files are only
// listed here; they are read after the button, in the chat. Cancel or × keeps nothing.
import { useRef, useState, type DragEvent } from 'react'
import { toast } from 'sonner'
import PopMenu, { type MenuEntry } from '@/clavia/chat/PopMenu'
import { useTemplateStore } from '@/clavia/data/templateStore'
import ClaviaDialog, { CloseX } from '@/clavia/shared/ClaviaDialog'
import PickDialog from '@/clavia/shared/PickDialog'
import { REPOSITORY_SAMPLE, SOURCE_SAMPLE, checkChatFiles, type ChatFile } from '@/clavia/templates/api/chat'
import '@/clavia/templates/chat/chat.css'

export type FileDialogMode = 'upload' | 'extract'

const UP = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 15.5V4.5M7.5 9 12 4.5 16.5 9" />
    <path d="M4.5 14.5v3a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-3" />
  </svg>
)
const CHEV = (
  <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m7 10 5 5 5-5" />
  </svg>
)
const X = (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
    <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
  </svg>
)

const extOf = (name: string) => (/\.pdf$/i.test(name) ? 'PDF' : 'DOC')
const shown = (f: ChatFile) => f.label ?? f.name.replace(/\.[a-z0-9]{2,4}$/i, '')

/** A file row: the tile, the name (Rename, Upload only: it names the template made from it), Remove. */
function FileRow({ f, renamable, onRename, onRemove }: { f: ChatFile; renamable: boolean; onRename: (label: string) => void; onRemove: () => void }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(shown(f))
  const done = () => {
    setEditing(false)
    const v = draft.replace(/\s+/g, ' ').trim()
    if (v && v !== shown(f)) onRename(v)
    else setDraft(shown(f))
  }
  return (
    <div className="mx-rqf-item tc-f" role="listitem">
      <span className={`tc-tile is-${extOf(f.name).toLowerCase()}`} aria-hidden="true">
        {extOf(f.name)}
      </span>
      <span className="mx-rqf-pick-t">
        {editing ? (
          <input
            className="tc-nm-in"
            autoFocus
            aria-label="Name"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={done}
            onKeyDown={(e) => {
              if (e.key === 'Enter') done()
              if (e.key === 'Escape') {
                e.stopPropagation()
                setDraft(shown(f))
                setEditing(false)
              }
            }}
          />
        ) : renamable ? (
          <button className="mx-rqf-pick-n tc-nm" type="button" title="Rename" aria-label={`Rename ${shown(f)}`} onClick={() => setEditing(true)}>
            {shown(f)}
          </button>
        ) : (
          <span className="mx-rqf-pick-n">{shown(f)}</span>
        )}
        {f.source && f.source !== 'computer' && <span className="tc-f-src">{f.source === 'repository' ? 'From the Repository' : 'From SharePoint'}</span>}
      </span>
      <button className="mx-rqf-file-x" type="button" aria-label={`Remove ${f.name}`} title="Remove" onClick={onRemove}>
        {X}
      </button>
    </div>
  )
}

export default function FileDialog({ mode, initial = [], onClose, onGo }: { mode: FileDialogMode; initial?: File[]; onClose: () => void; onGo: (files: ChatFile[], note: string) => void }) {
  const up = mode === 'upload'
  const sharePoint = useTemplateStore((s) => s.settings.sharePointConnected)
  const [files, setFiles] = useState<ChatFile[]>(() => checkChatFiles([], initial.map((f) => ({ name: f.name, source: 'computer' as const, modified: f.lastModified }))).kept)
  const [note, setNote] = useState('')
  const [over, setOver] = useState(false)
  const [menu, setMenu] = useState<HTMLElement | null>(null)
  const [picker, setPicker] = useState<'repository' | 'sharepoint' | null>(null)
  const input = useRef<HTMLInputElement>(null)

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

  // PM: which connected sources Add From lists beyond the Repository and SharePoint (OneDrive, Google Drive,
  // iManage, DocuSign) — the app knows only the SharePoint connection today
  const sources: MenuEntry[] = [
    { label: 'Repository', icon: 'files', run: () => setPicker('repository') },
    ...(sharePoint ? [{ label: 'SharePoint', icon: 'files' as const, run: () => setPicker('sharepoint') }] : []),
  ]
  const n = files.length
  const go = up ? (n > 1 ? `Upload ${n} Files` : 'Upload') : 'Continue in Chat'

  return (
    <ClaviaDialog label={up ? 'Upload Templates' : 'Extract from Signed Contracts'} className={`tc-dlg${n ? ' has-files' : ''}`} onClose={onClose}>
      {(close) => (
        <div
          className="tc-dlg-in"
          onDragOver={(e) => {
            e.preventDefault()
            setOver(true)
          }}
          onDragLeave={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget as Node)) setOver(false)
          }}
          onDrop={onDrop}
        >
          <header className="pb-dlg-head tc-dlg-head">
            <h2 className="pb-dlg-t">{up ? 'Upload Templates' : 'Extract from Signed Contracts'}</h2>
            <CloseX onClick={close} />
          </header>
          {!n ? (
            <div
              className={`tc-zone${over ? ' is-over' : ''}`}
              role="button"
              tabIndex={0}
              onClick={() => input.current?.click()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  input.current?.click()
                }
              }}
            >
              <span className="tc-fan" aria-hidden="true">
                <span className="tc-page is-l">
                  <i />
                  <i />
                  <i />
                  <b className="is-pdf">PDF</b>
                </span>
                <span className="tc-page is-r">
                  <i />
                  <i />
                  <i />
                  <b>DOC</b>
                </span>
                <span className="tc-zone-ic">{UP}</span>
              </span>
              <span className="tc-zone-t">{up ? 'Drop your templates here' : 'Drop your signed contracts here'}</span>
              <span className="tc-acts">
                <button
                  className="btn"
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    input.current?.click()
                  }}
                >
                  Choose Files
                </button>
                <button
                  className="btn"
                  type="button"
                  aria-haspopup="menu"
                  onClick={(e) => {
                    e.stopPropagation()
                    setMenu(e.currentTarget)
                  }}
                >
                  Add From <span className="tc-c">{CHEV}</span>
                </button>
              </span>
            </div>
          ) : (
            <div className="tc-files">
              <div className="mx-rqf-list" role="list">
                {files.map((f, i) => (
                  <FileRow
                    key={f.name}
                    f={f}
                    // renaming a contract in Extract changes nothing, so it is not offered (feat.template-extract.scope.dialog)
                    renamable={up}
                    onRename={(label) => setFiles((all) => all.map((x, j) => (j === i ? { ...x, label } : x)))}
                    onRemove={() => setFiles((all) => all.filter((_, j) => j !== i))}
                  />
                ))}
              </div>
              <button className="mx-rqf-more" type="button" aria-haspopup="menu" onClick={(e) => setMenu(e.currentTarget)}>
                <span className="mx-rqf-more-ic" aria-hidden="true">
                  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                    <path d="M8 3.5v9M3.5 8h9" />
                  </svg>
                </span>
                Add
              </button>
            </div>
          )}
          <div className="tc-ctx">
            <label className="tc-ctx-l" htmlFor={`tc-ctx-${mode}`}>
              Context <span className="tc-ctx-o">Optional</span>
            </label>
            <textarea
              id={`tc-ctx-${mode}`}
              className="tc-ctx-in"
              rows={2}
              value={note}
              placeholder={up ? 'e.g. Keep governing law as a field' : 'e.g. Prefer our playbook where they differ'}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>
          <div className="tc-foot">
            <span className="tc-foot-l" />
            <button className="btn btn-quiet" type="button" onClick={close}>
              Cancel
            </button>
            <button
              className="btn btn--primary"
              type="button"
              disabled={!n}
              onClick={() => {
                onGo(files, note.trim())
                close()
              }}
            >
              {go}
            </button>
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
          {menu && (
            <PopMenu
              anchor={menu}
              onClose={() => setMenu(null)}
              items={n ? [{ label: 'From Computer', icon: 'upload', run: () => input.current?.click() }, { rule: true }, ...sources] : sources}
            />
          )}
          {picker && (
            <PickDialog
              title={picker === 'repository' ? 'From the Repository' : 'From SharePoint'}
              sub={up ? 'Choose templates' : 'Choose signed contracts'}
              action="Add"
              groups={[
                {
                  items:
                    picker === 'repository'
                      ? REPOSITORY_SAMPLE.map((d) => ({ id: d.id, label: d.name, sub: d.party }))
                      : SOURCE_SAMPLE[mode].map((name) => ({ id: name, label: name })),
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
      )}
    </ClaviaDialog>
  )
}
