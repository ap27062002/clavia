// Area F — the one dialog Upload Templates and Extract from Signed Contracts share: a drop zone, Choose Files and
// Add From, the files listed by name (Rename and Remove each), an optional Context note, Cancel, and Upload N Files
// or Continue in Chat (feat.template-upload.scope.dialog, feat.template-extract.scope.dialog). Files are only
// listed here; they are read after the button, in the chat. Cancel or × keeps nothing.
// Add From offers the Repository, to Legal roles, with the composer's own picker (LB-1678, repositoryFiles.ts); the
// connected apps are not offered until each has a real picker (only the sources the company has connected are offered,
// legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection).
import { useContext, useEffect, useRef, useState, type DragEvent } from 'react'
import { toast } from 'sonner'
import PopMenu from '@/clavia/chat/PopMenu'
import ClaviaDialog, { DialogEscapeOwner } from '@/clavia/shared/ClaviaDialog'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import RepositoryPicker from '@/clavia/chat/RepositoryPicker'
import { checkChatFiles, type ChatFile } from '@/clavia/templates/api/chat'
import { CLOSE_15, FileTile, REPOSITORY_MARK, sourceMenu } from '@/clavia/templates/chat/marks'
import { useRepositoryFiles, type PickedFile } from '@/clavia/templates/chat/repositoryFiles'
import { useSharePointSource } from '@/clavia/templates/chat/useSharePointSource'
import { MAX_FILES } from '@/data/composerAttachments'
import sharepointLogo from '@/clavia/icons/brand/sharepoint.svg'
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

const shown = (f: ChatFile) => f.label ?? f.name.replace(/\.[a-z0-9]{2,4}$/i, '')

/** A file row: the tile, the name (Rename: in Upload it names the template made from it), Remove. */
function FileRow({ f, renamable, onRename, onRemove }: { f: ChatFile; renamable: boolean; onRename: (label: string) => void; onRemove: () => void }) {
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(shown(f))
  const box = useRef<HTMLInputElement>(null)
  // while the name is being edited, Escape is the box's: it puts the old name back and the dialog stays open
  // (legal-template-field.rename.r.enter-keeps-escape-puts-back; LB-1331 standard keys: Escape closes without a change)
  const dialog = useContext(DialogEscapeOwner)
  // a click on the name selects all of it, so typing replaces it (template-new.js fileRow edit: selectNodeContents)
  useEffect(() => {
    if (editing) box.current?.select()
  }, [editing])
  const done = () => {
    setEditing(false)
    const v = draft.replace(/\s+/g, ' ').trim()
    if (v && v !== shown(f)) onRename(v)
    else setDraft(shown(f))
  }
  return (
    <div className="mx-rqf-item tc-f" role="listitem">
      {/* the tile says DOC or PDF; a file from the Repository or an app carries its mark at the tile's corner */}
      <FileTile name={f.name}>
        {f.source && f.source !== 'computer' && (
          <span className="tc-tile-src" title={f.source === 'repository' ? 'From the Repository' : 'From SharePoint'}>
            {f.source === 'repository' ? REPOSITORY_MARK : <img src={sharepointLogo} alt="" />}
          </span>
        )}
      </FileTile>
      <span className="mx-rqf-pick-t">
        {editing ? (
          <input
            ref={box}
            className="mx-rqf-pick-n tc-nm-in"
            autoFocus
            aria-label="Name"
            data-own-escape={dialog ?? undefined}
            // the box hugs the name, as the prototype's editable name does (template-new.css .tpn-nm)
            size={Math.max(draft.length, 1)}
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
          <Tooltip delayDuration={240}>
            <TooltipTrigger asChild>
              <button className="mx-rqf-pick-n tc-nm" type="button" aria-label={`Rename ${shown(f)}`} onClick={() => setEditing(true)}>
                {shown(f)}
              </button>
            </TooltipTrigger>
            {/* the prototype's "Rename" tip (template-new.js fileRow, data-tip) */}
            <TooltipContent side="top" sideOffset={8} className="cv-tip cv-tip--full">
              Rename
            </TooltipContent>
          </Tooltip>
        ) : (
          <span className="mx-rqf-pick-n">{shown(f)}</span>
        )}
      </span>
      <button className="mx-rqf-file-x" type="button" aria-label={`Remove ${f.name}`} title="Remove" onClick={onRemove}>
        {X}
      </button>
    </div>
  )
}

export default function FileDialog({
  mode,
  initial = [],
  onClose,
  onGo,
  repository = false,
}: {
  mode: FileDialogMode
  initial?: File[]
  onClose: () => void
  /** Continue: the files still there (a Repository document deleted meanwhile is left out, with why) and the note */
  onGo: (files: PickedFile[], note: string) => void
  /** Add From's Repository (Legal roles only, legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection) */
  repository?: boolean
}) {
  const up = mode === 'upload'
  // files dropped on the list come in checked like any other: the refused ones are said (legal-template.start-uploading.r.only-pdf-doc-docx)
  const [first] = useState(() => checkChatFiles([], initial.map((f): ChatFile => ({ name: f.name, source: 'computer', modified: f.lastModified, file: f }))))
  const [files, setFiles] = useState<PickedFile[]>(first.kept)
  useEffect(() => {
    for (const m of first.messages) toast(m)
  }, [first])
  const [note, setNote] = useState('')
  const [over, setOver] = useState(false)
  const [menu, setMenu] = useState<HTMLElement | null>(null)
  const [picker, setPicker] = useState(false)
  // Repository documents being copied up, then Continue's check: the button waits for both
  const [copying, setCopying] = useState(0)
  const [going, setGoing] = useState(false)
  const repo = useRepositoryFiles()
  const input = useRef<HTMLInputElement>(null)

  const add = (adding: PickedFile[]) =>
    setFiles((have) => {
      const r = checkChatFiles(have, adding)
      for (const m of r.messages) toast(m)
      return [...have, ...r.kept]
    })
  // SharePoint, on the company's one connection, only while it is there; read while the Add menu is open
  // (legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection)
  const sharePoint = useSharePointSource({ enabled: menu !== null, attached: files.length, onPicked: add })
  const fromComputer = (list: FileList | null | undefined) => add([...(list ?? [])].map((f) => ({ name: f.name, source: 'computer', modified: f.lastModified, file: f })))
  const onDrop = (e: DragEvent) => {
    e.preventDefault()
    setOver(false)
    fromComputer(e.dataTransfer?.files)
  }

  const fromRepository = async (docIds: string[]) => {
    setCopying(docIds.length)
    try {
      add(await repo.pick(docIds))
    } finally {
      setCopying(0)
    }
  }
  const continueWith = async (close: () => void) => {
    setGoing(true)
    const kept = await repo.stillThere(files)
    setGoing(false)
    // every file was a Repository document gone meanwhile: the dialog stays, without them
    if (!kept.length) return setFiles(kept)
    onGo(kept, note.trim())
    close()
  }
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
            <button className="tc-dlg-x" type="button" aria-label="Close" title="Close" onClick={close}>
              {CLOSE_15}
            </button>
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
                {repository && (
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
                )}
              </span>
            </div>
          ) : (
            <div className="tc-files">
              <div className="mx-rqf-list" role="list">
                {files.map((f, i) => (
                  <FileRow
                    key={f.name}
                    f={f}
                    // a rename names the template in Upload; in Extract it stays only in this list
                    // (legal-template.start-uploading.r.a-renamed-file-names-its-template, legal-template.start-extracting.r.renaming-a-file-changes-nothing)
                    renamable
                    onRename={(label) => setFiles((all) => all.map((x, j) => (j === i ? { ...x, label } : x)))}
                    onRemove={() => setFiles((all) => all.filter((_, j) => j !== i))}
                  />
                ))}
              </div>
              <button
                className="mx-rqf-more"
                type="button"
                aria-haspopup={repository ? 'menu' : undefined}
                onClick={(e) => (repository ? setMenu(e.currentTarget) : input.current?.click())}
              >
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
              placeholder={up ? 'e.g. Keep governing law as a field' : 'e.g. Keep the most recent wording where they differ'}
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
              disabled={!n || copying > 0 || going}
              aria-busy={copying > 0 || going || undefined}
              onClick={() => void continueWith(close)}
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
              align={n ? 'start' : 'end'}
              // Add From in the zone: the Repository, a line, the apps; Add under the list: From Computer, a line, the rest
              items={
                n
                  ? sourceMenu({ upload: { label: 'From Computer', run: () => input.current?.click() }, repository: () => setPicker(true), sharePoint: sharePoint.row, rule: 'after-upload' })
                  : sourceMenu({ repository: () => setPicker(true), sharePoint: sharePoint.row, rule: 'after-repository' })
              }
            />
          )}
          {picker && <RepositoryPicker maximumCount={Math.max(MAX_FILES - n, 0)} onConfirm={(ids) => void fromRepository(ids)} onClose={() => setPicker(false)} />}
          {sharePoint.picker}
        </div>
      )}
    </ClaviaDialog>
  )
}
