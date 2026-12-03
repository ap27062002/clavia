// Settings › Skills (feat.settings-app.scope.skills), drawn as the enterprise chat app's Skills
// tab: the list with Last Updated and Author, a search, Add Skill (upload a .md, or write one by
// hand), the skill editor with SKILL.md, and Delete with a confirm. The rows are Clavia's skills
// on the platform's e_skill_ai_agent object (@/data/skills); `Legal Intake | Skills` saves them
// and decides who may: anyone signed in adds one, only its author changes or deletes it.
import { useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import Ring, { RingWords } from '@/clavia/shared/Ring'
import ClaviaDialog, { DialogEscapeOwner } from '@/clavia/shared/ClaviaDialog'
import { useFocusTrap } from '@/clavia/shared/useFocusTrap'
import { Markdown } from '@/clavia/chat/Markdown'
import { failureMessage } from '@/data/callable'
import {
  hasDescriptionLine,
  matchesSkill,
  parseSkillMarkdown,
  skillFromFile,
  updatedAgo,
  useSkillAction,
  useSkills,
  type Skill,
} from '@/data/skills'
import './skills.css'

// A save or delete whose call never landed rejects with the browser's own words ("Failed to fetch"):
// the dialog shows its own sentence instead (skill.edit-skill / skill.delete-skill, LB-1241, LB-1242)
const skillFailure = (e: unknown, fallback: string) => (e instanceof TypeError ? fallback : failureMessage(e, fallback))

const Svg = ({ d, box = 24, width = 1.5 }: { d: string; box?: number; width?: number }) => (
  <svg viewBox={`0 0 ${box} ${box}`} fill="none" stroke="currentColor" strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
)

const I = {
  help: 'M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3m.08 4h.01M22 12c0 5.523-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2s10 4.477 10 10',
  search: 'm17.5 17.5-3.625-3.625m1.958-4.708a6.667 6.667 0 1 1-13.333 0 6.667 6.667 0 0 1 13.333 0',
  plus: 'M12 5v14m-7-7h14',
  dots: 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2m0-7a1 1 0 1 0 0-2 1 1 0 0 0 0 2m0 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2',
  dotsH: 'M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2m7 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2M5 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2',
  pencil: 'M2.876 18.116c.046-.414.069-.62.131-.814a2 2 0 0 1 .234-.485c.111-.17.259-.317.553-.611L17 3a2.828 2.828 0 1 1 4 4L7.794 20.206c-.294.294-.442.442-.611.553a2 2 0 0 1-.485.233c-.193.063-.4.086-.814.132L2.5 21.5z',
  trash: 'M9 3h6M3 6h18m-2 0-.701 10.52c-.105 1.578-.158 2.367-.499 2.965a3 3 0 0 1-1.298 1.215c-.62.3-1.41.3-2.993.3h-3.018c-1.582 0-2.373 0-2.993-.3A3 3 0 0 1 6.2 19.485c-.34-.598-.393-1.387-.499-2.966L5 6',
  upload: 'M21 15v1.2c0 1.68 0 2.52-.327 3.162a3 3 0 0 1-1.311 1.311C18.72 21 17.88 21 16.2 21H7.8c-1.68 0-2.52 0-3.162-.327a3 3 0 0 1-1.311-1.311C3 18.72 3 17.88 3 16.2V15m14-7-5-5m0 0L7 8m5-5v12',
  person: 'M20 21c0-1.396 0-2.093-.172-2.661a4 4 0 0 0-2.667-2.667c-.568-.172-1.265-.172-2.661-.172h-5c-1.396 0-2.093 0-2.661.172a4 4 0 0 0-2.667 2.667C4 18.907 4 19.604 4 21M16.5 7.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0',
  monitor: 'M8 21h8m-4-4v4m-5.2-4h10.4c1.68 0 2.52 0 3.162-.327a3 3 0 0 0 1.311-1.311C22 14.72 22 13.88 22 12.2V7.8c0-1.68 0-2.52-.327-3.162a3 3 0 0 0-1.311-1.311C19.72 3 18.88 3 17.2 3H6.8c-1.68 0-2.52 0-3.162.327a3 3 0 0 0-1.311 1.311C2 5.28 2 6.12 2 7.8v4.4c0 1.68 0 2.52.327 3.162a3 3 0 0 0 1.311 1.311C4.28 17 5.12 17 6.8 17',
  close: 'M18 6 6 18M6 6l12 12',
  back: 'm15 18-6-6 6-6',
  chevron: 'm9 18 6-6-6-6',
  file: 'M14 2.27V6.4c0 .56 0 .84.109 1.054a1 1 0 0 0 .437.437C14.76 8 15.04 8 15.6 8h4.13M20 9.988V17.2c0 1.68 0 2.52-.327 3.162a3 3 0 0 1-1.311 1.311C17.72 22 16.88 22 15.2 22H8.8c-1.68 0-2.52 0-3.162-.327a3 3 0 0 1-1.311-1.311C4 19.72 4 18.88 4 17.2V6.8c0-1.68 0-2.52.327-3.162a3 3 0 0 1 1.311-1.311C6.28 2 7.12 2 8.8 2h3.212c.733 0 1.1 0 1.446.083q.459.11.857.358c.303.186.562.445 1.08.963l3.2 3.2c.519.519.778.778.964 1.08q.247.4.358.857c.083.346.083.712.083 1.446',
  folder: 'm13 7-1.116-2.231c-.32-.642-.481-.963-.72-1.198a2 2 0 0 0-.748-.462C10.1 3 9.74 3 9.022 3H5.2c-1.12 0-1.68 0-2.108.218a2 2 0 0 0-.874.874C2 4.52 2 5.08 2 6.2V7m0 0h15.2c1.68 0 2.52 0 3.162.327a3 3 0 0 1 1.311 1.311C22 9.28 22 10.12 22 11.8v4.4c0 1.68 0 2.52-.327 3.162a3 3 0 0 1-1.311 1.311C19.72 21 18.88 21 17.2 21H6.8c-1.68 0-2.52 0-3.162-.327a3 3 0 0 1-1.311-1.311C2 18.72 2 17.88 2 16.2z',
  eye: 'M2.42 12.713c-.136-.215-.204-.323-.242-.49a1.2 1.2 0 0 1 0-.446c.038-.167.106-.274.242-.49C3.546 9.505 6.895 5 12 5s8.455 4.505 9.58 6.287c.137.215.205.323.243.49.029.125.029.322 0 .446-.038.167-.106.274-.242.49C20.455 14.495 17.105 19 12 19s-8.455-4.505-9.58-6.287M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
  code: 'm16 18 6-6-6-6M8 6l-6 6 6 6',
}

const NAME_MAX = 100
const DESCRIPTION_MAX = 1024
// the count shows only once the text is close to its limit (skill.create-skill.r.length-limits): a line from
// the first keystroke reads as a score on a short name
const NAME_COUNT_FROM = 90
const DESCRIPTION_COUNT_FROM = 920
const NAME_PLACEHOLDER = 'e.g. Lead Qualifier'
const DESCRIPTION_PLACEHOLDER =
  'Describe what this skill does and when it should be used.\n\nFor example: Qualifies inbound leads against the ICP and routes high-priority leads to the right sales representative.\n\nUse when a new lead is created or when a user asks to qualify, prioritize, or route a lead.'
const NOT_YET = 'Uploading a .zip or .skill file is not available yet. Upload a .md file, or create the skill by hand.'

/** "100 of 100" once the text nears its limit, else nothing: the box stops at the limit, so the count is
 *  the only thing that says so (skill.create-skill.r.length-limits, LB-1379). */
const countLine = (value: string, from: number, max: number) => (value.length >= from ? `${value.length} of ${max}` : null)

/** While one of the tab's own dialogs is up, Escape is that dialog's, not the Settings modal's. */
function HoldSettingsEscape() {
  const owner = useContext(DialogEscapeOwner)
  return owner ? <span hidden data-own-escape={owner} /> : null
}

/** A small menu that closes on a click outside or Escape. */
function Menu({ onClose, className, children }: { onClose: () => void; className: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const owner = useContext(DialogEscapeOwner)
  useEffect(() => {
    // the menu takes the focus on its first item, and gives it back to what opened it when it closes
    const node = ref.current
    const opener = document.activeElement as HTMLElement | null
    node?.querySelector<HTMLElement>('[role="menuitem"]')?.focus()
    return () => {
      if (opener && document.contains(opener) && node?.contains(document.activeElement)) opener.focus()
    }
  }, [])
  useEffect(() => {
    const down = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && onClose()
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('mousedown', down)
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('mousedown', down)
      document.removeEventListener('keydown', key)
    }
  }, [onClose])
  return (
    <div ref={ref} className={`sk-menu ${className}`} role="menu" data-own-escape={owner ?? undefined}>
      {children}
    </div>
  )
}

function Author({ mine }: { mine: boolean }) {
  return mine ? (
    <span className="sk-badge sk-badge--you">
      <Svg d={I.person} />
      You
    </span>
  ) : (
    <span className="sk-badge">
      <Svg d={I.monitor} />
      Admin
    </span>
  )
}

/** The dialog that names a new skill: "Create a skill". */
function CreateSkillDialog({
  initial,
  onClose,
  onCreated,
}: {
  initial?: { name: string; description: string; body: string }
  onClose: () => void
  onCreated: (id: string) => void
}) {
  const act = useSkillAction()
  const sending = useRef(false)
  // a window opened from Settings is portaled outside the Settings window's own box, so it takes
  // its own Tab trap or the Settings window answers its Tab (LB-1408, the standard window keys of LB-1331)
  const box = useRef<HTMLFormElement>(null)
  useFocusTrap(box)
  const [name, setName] = useState(initial?.name ?? '')
  const [description, setDescription] = useState(initial?.description ?? '')
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState<string | null>(null)
  const ready = name.trim() !== '' && description.trim() !== '' && !busy
  const nameCount = countLine(name, NAME_COUNT_FROM, NAME_MAX)
  const descriptionCount = countLine(description, DESCRIPTION_COUNT_FROM, DESCRIPTION_MAX)
  const create = async (close: () => void) => {
    // a second press (or Enter) while the first create runs sends nothing
    if (sending.current) return
    sending.current = true
    setBusy(true)
    setFailed(null)
    try {
      const id = await act({ op: 'create', name: name.trim(), description: description.trim(), body: initial?.body ?? '' })
      onCreated(id)
      setBusy(false)
      close()
    } catch (e) {
      sending.current = false
      setBusy(false)
      setFailed(skillFailure(e, 'The skill was not saved. Try again.'))
    }
  }
  return (
    <ClaviaDialog label="Create a skill" className="sk-dlg sk-create" dimClassName="sm-dim" busy={busy} onClose={onClose}>
      {(close) => (
        <form
          ref={box}
          onSubmit={(e) => {
            e.preventDefault()
            if (ready) void create(close)
          }}
        >
          <header className="sk-create-h">
            <div>
              <h2>Create a skill</h2>
              <p className="sm-sub">Give your skill a name and help agents understand when to use it.</p>
            </div>
            <button type="button" className="sm-x" aria-label="Close" onClick={close}>
              <Svg d={I.close} width={2} />
            </button>
          </header>
          <div className="sk-create-b">
            <div className="sk-field">
              <label htmlFor="sk-name">
                Skill name<span className="sk-req" aria-hidden="true">*</span>
              </label>
              {/* the dialog opens to name the skill, so the first box takes the focus */}
              {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
              <input
                id="sk-name"
                autoFocus
                required
                aria-required="true"
                value={name}
                maxLength={NAME_MAX}
                placeholder={NAME_PLACEHOLDER}
                aria-describedby={nameCount ? 'sk-name-count' : undefined}
                onChange={(e) => setName(e.target.value)}
              />
              {nameCount && (
                <span className="sk-count" id="sk-name-count">
                  {nameCount}
                </span>
              )}
            </div>
            <div className="sk-field">
              <label htmlFor="sk-description">
                Description<span className="sk-req" aria-hidden="true">*</span>
              </label>
              <textarea
                id="sk-description"
                required
                aria-required="true"
                value={description}
                maxLength={DESCRIPTION_MAX}
                rows={7}
                placeholder={DESCRIPTION_PLACEHOLDER}
                aria-describedby={descriptionCount ? 'sk-description-count' : undefined}
                onChange={(e) => setDescription(e.target.value)}
              />
              {descriptionCount && (
                <span className="sk-count" id="sk-description-count">
                  {descriptionCount}
                </span>
              )}
            </div>
            {failed && (
              <p className="sm-error" role="alert">
                {failed}
              </p>
            )}
          </div>
          <footer className="sk-foot">
            <button type="button" className="sm-btn" onClick={close} disabled={busy}>
              Cancel
            </button>
            <button type="submit" className="sm-primary sm-primary--sm" disabled={!ready}>
              {busy ? 'Creating…' : 'Create skill'}
            </button>
          </footer>
        </form>
      )}
    </ClaviaDialog>
  )
}

/** The skill editor: Files on the left, SKILL.md on the right with a preview and a code view. */
function SkillEditor({ skill, onClose }: { skill: Skill; onClose: () => void }) {
  const act = useSkillAction()
  // portaled outside the Settings window's own box, so it takes its own Tab trap (LB-1408)
  const box = useRef<HTMLDivElement>(null)
  useFocusTrap(box)
  const [draft, setDraft] = useState(skill.markdown)
  const [view, setView] = useState<'preview' | 'code'>('preview')
  const [open, setOpen] = useState<Record<string, boolean>>({})
  const [menu, setMenu] = useState(false)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const changed = draft !== skill.markdown
  const parsed = useMemo(() => parseSkillMarkdown(draft), [draft])
  const title = parsed.name || skill.name

  const save = async (close: () => void) => {
    // an emptied description line is a mistake, not "no change" (skill.edit-skill.r.save-rewrites-the-skill)
    if (hasDescriptionLine(draft) && !parsed.description.trim()) {
      setFailed('A skill needs a description. Nothing was saved.')
      return
    }
    setBusy(true)
    setFailed(null)
    try {
      await act({
        op: 'update',
        skillId: skill.id,
        name: parsed.name || skill.name,
        description: parsed.description || skill.description,
        body: parsed.body,
      })
      setBusy(false)
      close()
    } catch (e) {
      setBusy(false)
      setFailed(skillFailure(e, 'The skill was not saved. Try again.'))
    }
  }

  return (
    <ClaviaDialog label={skill.name} className="sk-dlg sk-editor" dimClassName="sm-dim" busy={busy} onClose={onClose}>
      {(close) => (
        <div ref={box} className="sk-ed-trap">
          <header className="sk-ed-h">
            <button type="button" className="sm-x" aria-label="Back to skills" onClick={close}>
              <Svg d={I.back} width={2} />
            </button>
            <h2 className="sk-ed-t" title={title}>
              {title}
            </h2>
            <button type="button" className="sm-x" aria-label="Close" onClick={close}>
              <Svg d={I.close} width={2} />
            </button>
          </header>
          <div className="sk-ed-b">
            <aside className="sk-files" aria-label="Files">
              <div className="sk-files-h">
                <span>Files</span>
                <button type="button" className="sm-x" aria-label="Add a file" title="Adding files is not available yet" disabled>
                  <Svg d={I.plus} />
                </button>
              </div>
              <ul>
                <li>
                  <button type="button" className="sk-file is-on" aria-current="true">
                    <Svg d={I.file} />
                    SKILL.md
                  </button>
                </li>
                {['assets', 'references', 'scripts'].map((f) => (
                  <li key={f}>
                    <button type="button" className="sk-file" aria-expanded={!!open[f]} onClick={() => setOpen((o) => ({ ...o, [f]: !o[f] }))}>
                      <span className={`sk-chev${open[f] ? ' is-open' : ''}`}>
                        <Svg d={I.chevron} width={2} />
                      </span>
                      <Svg d={I.folder} />
                      {f}
                    </button>
                    {open[f] && <p className="sk-empty-folder">No files</p>}
                  </li>
                ))}
              </ul>
            </aside>
            <section className="sk-pane">
              <div className="sk-pane-h">
                <span className="sk-pane-n">SKILL.md</span>
                <div className="sk-pane-acts">
                  <div className="sk-rel">
                    <button type="button" className="sm-x" aria-label="More" aria-haspopup="menu" aria-expanded={menu} onClick={() => setMenu((m) => !m)}>
                      <Svg d={I.dotsH} width={2} />
                    </button>
                    {menu && (
                      <Menu className="sk-menu--file" onClose={() => setMenu(false)}>
                        <button
                          type="button"
                          role="menuitem"
                          onClick={() => {
                            void navigator.clipboard?.writeText(draft).then(() => setCopied(true))
                            setMenu(false)
                          }}
                        >
                          Copy contents
                        </button>
                      </Menu>
                    )}
                  </div>
                  <div className="sk-toggle" role="group" aria-label="View">
                    <button type="button" aria-label="Preview" aria-pressed={view === 'preview'} className={view === 'preview' ? 'is-on' : ''} onClick={() => setView('preview')}>
                      <Svg d={I.eye} />
                    </button>
                    <button type="button" aria-label="Code" aria-pressed={view === 'code'} className={view === 'code' ? 'is-on' : ''} onClick={() => setView('code')}>
                      <Svg d={I.code} width={2} />
                    </button>
                  </div>
                </div>
              </div>
              {view === 'code' ? (
                <textarea
                  className="sk-code"
                  aria-label="SKILL.md"
                  spellCheck={false}
                  value={draft}
                  readOnly={!skill.mine}
                  onChange={(e) => setDraft(e.target.value)}
                />
              ) : (
                <div className="sk-preview">
                  {(parsed.name || parsed.description) && (
                    <dl className="sk-front">
                      <dt>name</dt>
                      <dd>{parsed.name}</dd>
                      <dt>description</dt>
                      <dd>{parsed.description}</dd>
                    </dl>
                  )}
                  <Markdown text={parsed.body} />
                </div>
              )}
              {copied && <p className="sk-note">Copied.</p>}
              {failed && (
                <p className="sm-error sk-ed-err" role="alert">
                  {failed}
                </p>
              )}
            </section>
          </div>
          <footer className="sk-foot sk-ed-foot">
            <button type="button" className="sm-btn" onClick={close} disabled={busy}>
              Cancel
            </button>
            {skill.mine && (
              <button type="button" className="sm-primary sm-primary--sm" disabled={!changed || busy} onClick={() => void save(close)}>
                {busy ? 'Saving…' : 'Save'}
              </button>
            )}
          </footer>
        </div>
      )}
    </ClaviaDialog>
  )
}

function DeleteSkillDialog({ skill, onClose }: { skill: Skill; onClose: () => void }) {
  const act = useSkillAction()
  // portaled outside the Settings window's own box, so it takes its own Tab trap (LB-1408)
  const box = useRef<HTMLDivElement>(null)
  useFocusTrap(box)
  const [busy, setBusy] = useState(false)
  const [failed, setFailed] = useState<string | null>(null)
  const remove = async (close: () => void) => {
    setBusy(true)
    setFailed(null)
    try {
      await act({ op: 'delete', skillId: skill.id })
      setBusy(false)
      close()
    } catch (e) {
      setBusy(false)
      setFailed(skillFailure(e, 'The skill was not deleted. Try again.'))
    }
  }
  return (
    <ClaviaDialog label="Delete Skill" role="alertdialog" className="sk-dlg sk-confirm" dimClassName="sm-dim" busy={busy} onClose={onClose}>
      {(close) => (
        <div ref={box} className="sk-confirm-trap">
          <div className="sk-confirm-b">
            <h2>Delete Skill</h2>
            <p>Are you sure you want to delete this skill?</p>
            {failed && (
              <p className="sm-error" role="alert">
                {failed}
              </p>
            )}
          </div>
          <footer className="sk-foot">
            <button type="button" className="sm-btn" onClick={close} disabled={busy}>
              Cancel
            </button>
            <button type="button" className="sk-danger" disabled={busy} onClick={() => void remove(close)}>
              {busy ? 'Deleting…' : 'Delete'}
            </button>
          </footer>
        </div>
      )}
    </ClaviaDialog>
  )
}

type Open =
  | { kind: 'create'; initial?: { name: string; description: string; body: string } }
  | { kind: 'edit'; skill: Skill }
  /** a skill just created: its editor opens on the row the server stored, once the list holds it */
  | { kind: 'opening'; id: string }
  | { kind: 'delete'; skill: Skill }
  | null

export function SkillsTab() {
  const { skills, loading, error } = useSkills()
  const act = useSkillAction()
  const [query, setQuery] = useState('')
  const [searching, setSearching] = useState(false)
  // while the search box holds words and has the focus, Escape is the box's (it empties it), not the Settings modal's
  const [searchFocused, setSearchFocused] = useState(false)
  const escapeOwner = useContext(DialogEscapeOwner)
  const [addMenu, setAddMenu] = useState(false)
  const [rowMenu, setRowMenu] = useState<string | null>(null)
  const [dialog, setDialog] = useState<Open>(null)
  const [uploadNote, setUploadNote] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const file = useRef<HTMLInputElement>(null)
  const shown = useMemo(() => skills.filter((s) => matchesSkill(s, query)), [skills, query])
  const opening = dialog?.kind === 'opening' ? skills.find((s) => s.id === dialog.id) : undefined

  const upload = async (f: File) => {
    setUploadNote(null)
    if (!/\.md$/i.test(f.name)) return setUploadNote(NOT_YET)
    const found = skillFromFile(f.name, await f.text())
    // a file that does not say both its name and when to use it opens Create a skill to finish it
    if (!found.name || !found.description) return setDialog({ kind: 'create', initial: found })
    setUploading(true)
    try {
      const id = await act({ op: 'create', ...found })
      setUploading(false)
      setDialog({ kind: 'opening', id })
    } catch (e) {
      setUploading(false)
      setUploadNote(failureMessage(e, 'The skill was not saved. Try again.'))
    }
  }

  return (
    <div className="sm-skills">
      {dialog && <HoldSettingsEscape />}
      <div className="sm-skills-h">
        <div className="sm-head-t">
          <div className="sm-title">
            <h2>Skills</h2>
            <span className="sm-count">{loading ? <Ring label="Counting…" /> : skills.length}</span>
            <span className="sm-help">
              <Svg d={I.help} />
            </span>
          </div>
          <p className="sm-sub sk-ellipsis">Reusable instructions that teach us how you work — added by you or shared by your workspace.</p>
        </div>
        <div className="sm-skills-acts">
          {searching ? (
            <div className="sm-in sk-search" data-own-escape={query && searchFocused ? (escapeOwner ?? undefined) : undefined}>
              <Svg box={20} d={I.search} />
              {/* the box opens because the person asked to search, so it takes the focus */}
              {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
              <input
                autoFocus
                type="search"
                aria-label="Search skills"
                placeholder="Search skills"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => (setSearchFocused(false), !query && setSearching(false))}
                onKeyDown={(e) => {
                  if (e.key === 'Escape' && query) {
                    e.stopPropagation()
                    setQuery('')
                  }
                }}
              />
            </div>
          ) : (
            <button type="button" className="sm-x" aria-label="Search skills" onClick={() => setSearching(true)}>
              <Svg box={20} d={I.search} />
            </button>
          )}
          <div className="sk-rel">
            <button type="button" className="sm-primary" aria-haspopup="menu" aria-expanded={addMenu} disabled={uploading} onClick={() => (setUploadNote(null), setAddMenu((m) => !m))}>
              <Svg d={I.plus} />
              {uploading ? 'Adding…' : 'Add Skill'}
            </button>
            {addMenu && (
              <Menu className="sk-menu--add" onClose={() => setAddMenu(false)}>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setAddMenu(false)
                    file.current?.click()
                  }}
                >
                  <Svg d={I.upload} />
                  <span>
                    <b>Upload Skill</b>
                    <small>Add .md, .zip, or .skill file</small>
                  </span>
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setAddMenu(false)
                    setDialog({ kind: 'create' })
                  }}
                >
                  <Svg d={I.pencil} />
                  <span>
                    <b>Create Skill Manually</b>
                    <small>Write it from scratch</small>
                  </span>
                </button>
              </Menu>
            )}
            <input
              ref={file}
              type="file"
              hidden
              accept=".md,.zip,.skill"
              onChange={(e) => {
                const f = e.target.files?.[0]
                e.target.value = ''
                if (f) void upload(f)
              }}
            />
          </div>
        </div>
      </div>
      {uploadNote && (
        <p className="sm-error" role="alert">
          {uploadNote}
        </p>
      )}
      <div className="sm-table">
        <table>
          <thead>
            <tr>
              <th>Skill</th>
              <th>Last Updated</th>
              <th>Author</th>
              <th aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="sm-table-empty">
                  <RingWords label="Loading skills…" />
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={4} className="sm-table-empty sm-error" role="alert">
                  The skills could not be loaded. Close Settings and open it again.
                </td>
              </tr>
            ) : shown.length === 0 ? (
              <tr>
                <td colSpan={4} className="sm-table-empty">
                  {query ? 'No skills match your search' : 'No skills yet'}
                </td>
              </tr>
            ) : (
              shown.map((s) => (
                <tr key={s.id} className="sk-row" onClick={() => setDialog({ kind: 'edit', skill: s })}>
                  <td>
                    <button type="button" className="sk-name" title={s.description} onClick={(e) => (e.stopPropagation(), setDialog({ kind: 'edit', skill: s }))}>
                      {s.name}
                    </button>
                  </td>
                  <td className="sk-when">{updatedAgo(s.updatedAt)}</td>
                  <td>
                    <Author mine={s.mine} />
                  </td>
                  <td className="sk-acts" onClick={(e) => e.stopPropagation()}>
                    {s.mine && (
                      <div className="sk-rel">
                        <button
                          type="button"
                          className="sm-x"
                          aria-label={`Actions for ${s.name}`}
                          aria-haspopup="menu"
                          aria-expanded={rowMenu === s.id}
                          onClick={() => setRowMenu((m) => (m === s.id ? null : s.id))}
                        >
                          <Svg d={I.dots} width={2} />
                        </button>
                        {rowMenu === s.id && (
                          <Menu className="sk-menu--row" onClose={() => setRowMenu(null)}>
                            <button
                              type="button"
                              role="menuitem"
                              onClick={() => {
                                setRowMenu(null)
                                setDialog({ kind: 'edit', skill: s })
                              }}
                            >
                              <Svg d={I.pencil} />
                              Edit
                            </button>
                            <button
                              type="button"
                              role="menuitem"
                              className="is-danger"
                              onClick={() => {
                                setRowMenu(null)
                                setDialog({ kind: 'delete', skill: s })
                              }}
                            >
                              <Svg d={I.trash} />
                              Delete
                            </button>
                          </Menu>
                        )}
                      </div>
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {dialog?.kind === 'create' && (
        <CreateSkillDialog initial={dialog.initial} onClose={() => setDialog(null)} onCreated={(id) => setTimeout(() => setDialog({ kind: 'opening', id }), 160)} />
      )}
      {dialog?.kind === 'opening' && opening && <SkillEditor key={opening.id} skill={opening} onClose={() => setDialog(null)} />}
      {dialog?.kind === 'edit' && <SkillEditor key={dialog.skill.id} skill={dialog.skill} onClose={() => setDialog(null)} />}
      {dialog?.kind === 'delete' && <DeleteSkillDialog skill={dialog.skill} onClose={() => setDialog(null)} />}
    </div>
  )
}
