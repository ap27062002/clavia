// A vault (the reference's vaultPage, vaultReview, fileLook): its files, and a
// Review table — one row a document, one column a question. Files can be
// added (they are read as they arrive), looked at, asked about and removed.
import { useRef, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useChatStore } from '@/clavia/chat/chatStore'
import PopMenu from '@/clavia/chat/PopMenu'
import { pbUid, pbWhen } from '@/clavia/data/playbookStore'
import { useVaultStore } from '@/clavia/data/vaultStore'
import type { Vault, VaultFile } from '@/clavia/data/vaults'
import { NavIcon, ClipGlyph } from '@/clavia/icons'
import ClaviaDialog, { CloseX } from '@/clavia/shared/ClaviaDialog'
import DetailPage from '@/clavia/shared/DetailPage'
import { ListTable, type ListColumn } from '@/clavia/shared/ListPage'
import { OwnerCell, Tile, extOf } from '@/clavia/shared/cells'
import { useSignedInName } from '@/data/signedInName'
import { SOURCE } from '@/clavia/vault/VaultListScreen'

const plural = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`
const kindOf = (name: string) =>
  /\.msg$|^(re|fw):|email|notes|memo|letter/i.test(name) ? 'Correspondence' : /order/i.test(name) ? 'Order form' : /addend|dpa/i.test(name) ? 'Addendum' : 'Agreement'

/** Ask Clavia about a vault or one of its files: a conversation that starts from it. */
function useAsk() {
  const start = useChatStore((s) => s.start)
  const navigate = useNavigate()
  return (v: Vault, f?: VaultFile) => {
    const question = f ? `What does ${f.name} say, and what should I watch for?` : `Summarise what is in the ${v.name} vault.`
    // Asking the same thing again goes back to that conversation. History lists only the
    // agent's conversations now, so this ask is the way back into one made here.
    const asked = useChatStore.getState().threads.find((t) => t.id.startsWith('live-') && t.messages[0]?.role === 'user' && t.messages[0].text === question)
    navigate(`/chat/${asked ? asked.id : start(question)}`)
  }
}

function QuickLook({ v, f, onClose }: { v: Vault; f: VaultFile; onClose: () => void }) {
  const ask = useAsk()
  return (
    <ClaviaDialog label={f.name} className="mx-look" onClose={onClose}>
      {(close) => (
        <>
          <header className="mx-look-head">
            <Tile kind="file" ext={extOf(f.name)} />
            <div className="mx-look-id">
              <h2 className="pb-dlg-t">{f.name.replace(/\.[a-z0-9]+$/i, '')}</h2>
              <span className="mx-look-meta">{[f.kind, f.size, `Added by ${f.by}`, pbWhen(f.added)].filter(Boolean).join(' · ')}</span>
            </div>
            <CloseX onClick={close} />
          </header>
          {f.summary && <p className="mx-look-sum">{f.summary}</p>}
          {f.facts && (
            <dl className="mx-facts">
              {Object.entries(f.facts).flatMap(([k, val]) => [<dt key={`t${k}`}>{k.replace(/_/g, ' ')}</dt>, <dd key={`d${k}`}>{val}</dd>])}
            </dl>
          )}
          <footer className="pb-confirm-foot">
            <button className="pb-btn" type="button" onClick={close}>
              Close
            </button>
            <button
              className="btn btn--primary mx-look-ask"
              type="button"
              autoFocus
              onClick={() => {
                close()
                ask(v, f)
              }}
            >
              Ask Clavia
            </button>
          </footer>
        </>
      )}
    </ClaviaDialog>
  )
}

/* ── Review: one row a document, one column a question ── */
function Review({ v, q, onLook }: { v: Vault; q: string; onLook: (f: VaultFile) => void }) {
  const read = v.files.filter((f) => f.facts)
  // the columns a vault starts with are the terms most of its documents state
  const [cols, setCols] = useState(() => {
    const n: Record<string, number> = {}
    for (const f of read) for (const k of Object.keys(f.facts!)) n[k] = (n[k] ?? 0) + 1
    return Object.keys(n)
      .sort((a, b) => n[b]! - n[a]!)
      .slice(0, 4)
      .map((k) => ({ id: pbUid('col'), label: k.replace(/_/g, ' ') }))
  })
  const [fresh, setFresh] = useState<string | null>(null)
  const [asking, setAsking] = useState(false)
  const [menu, setMenu] = useState<HTMLElement | null>(null)

  /* the answer, for one file: the term whose name shares a word with the question */
  const answer = (f: VaultFile, label: string) => {
    if (!f.facts) return null
    const words = label.toLowerCase().split(/[^a-z]+/).filter((w) => w.length > 3)
    const keys = Object.keys(f.facts)
    const hit = keys.find((k) => k.replace(/_/g, ' ').toLowerCase() === label.toLowerCase()) ?? keys.find((k) => words.some((w) => k.toLowerCase().includes(w.slice(0, 5))))
    return hit ? f.facts[hit]! : null
  }
  const addCol = (label: string) => {
    const t = label.trim().replace(/\?+$/, '')
    if (!t) return
    const c = { id: pbUid('col'), label: t[0]!.toUpperCase() + t.slice(1) }
    setCols((cs) => [...cs, c])
    setFresh(c.id)
  }
  const have = new Set(cols.map((c) => c.label.toLowerCase()))
  const more = [...new Set(read.flatMap((f) => Object.keys(f.facts!)))]
    .map((k) => k.replace(/_/g, ' '))
    .filter((k) => !have.has(k.toLowerCase()))
    .slice(0, 6)
  const files = v.files.filter((f) => !q || `${f.name} ${Object.values(f.facts ?? {}).join(' ')}`.toLowerCase().includes(q))

  return (
    <div className="mx-rev-scroll">
      <div
        className="mx-rev"
        style={{ '--mx-rev-cols': `minmax(230px, 1.5fr) repeat(${cols.length}, minmax(132px, 1fr)) 44px`, '--mx-rev-n': cols.length } as React.CSSProperties}
      >
        <div className="mx-rev-tr mx-rev-head">
          <span className="mx-rev-th">Document</span>
          {cols.map((c) => (
            <span key={c.id} className="mx-rev-th">
              <span className="mx-rev-th-t">{c.label}</span>
              <button className="mx-rev-x" type="button" aria-label="Remove column" title="Remove Column" onClick={() => setCols((cs) => cs.filter((x) => x !== c))}>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
                </svg>
              </button>
            </span>
          ))}
          <span className="mx-rev-th mx-rev-th-add">
            <button
              className="mx-rev-add"
              type="button"
              aria-label="Add column"
              title="Add Column"
              aria-haspopup="menu"
              onClick={(e) => {
                e.stopPropagation()
                setMenu(e.currentTarget)
              }}
            >
              <NavIcon name="plus" className="ico ico-14" />
            </button>
          </span>
        </div>
        {/* the question is typed where the column will be */}
        {asking && (
          <div className="mx-rev-ask">
            <input
              className="mx-rev-q"
              placeholder="What do you want to know?"
              aria-label="Column question"
              autoFocus
              onKeyDown={(e) => {
                e.stopPropagation()
                if (e.key === 'Enter') {
                  addCol(e.currentTarget.value)
                  setAsking(false)
                }
                if (e.key === 'Escape') setAsking(false)
              }}
              onBlur={() => setTimeout(() => setAsking(false), 120)}
            />
          </div>
        )}
        {files.map((f, i) => (
          <div key={f.id} className="mx-rev-tr mx-rev-row" onClick={() => onLook(f)}>
            <span className="mx-rev-td mx-rev-doc">
              <Tile kind="file" ext={extOf(f.name)} />
              <span className="pb-row-name">{f.name}</span>
            </span>
            {cols.map((c) => (
              <Cell key={c.id} value={answer(f, c.label)} delay={fresh === c.id ? 500 + i * 190 : 0} />
            ))}
            <span className="mx-rev-td" />
          </div>
        ))}
        {!files.length && <div className="pb-empty">{q ? 'Nothing matches that search.' : 'Add files and Clavia will read them into this table.'}</div>}
      </div>
      {menu && (
        <PopMenu
          anchor={menu}
          onClose={() => setMenu(null)}
          items={[{ label: 'Ask a Question…', run: () => setAsking(true) }, ...(more.length ? [{ rule: true as const }] : []), ...more.map((k) => ({ label: k, run: () => addCol(k) }))]}
        />
      )}
    </div>
  )
}

/** A new column is answered down the page, one file after another. */
function Cell({ value, delay }: { value: string | null; delay: number }) {
  const [reading, setReading] = useState(delay > 0)
  const t = useRef<ReturnType<typeof setTimeout>>(undefined)
  if (reading && !t.current) t.current = setTimeout(() => setReading(false), delay)
  return (
    <span className={`mx-rev-td${value ? '' : ' is-none'}${reading ? ' is-reading' : delay ? ' is-read' : ''}`}>{reading ? '' : (value ?? '—')}</span>
  )
}

export default function VaultPage() {
  const { vaultId } = useParams()
  const v = useVaultStore((s) => s.vaults.find((x) => x.id === vaultId))
  const update = useVaultStore((s) => s.update)
  const restoreFile = useVaultStore((s) => s.restoreFile)
  const ask = useAsk()
  const me = useSignedInName()
  const [look, setLook] = useState<VaultFile | null>(null)
  const [addMenu, setAddMenu] = useState<HTMLElement | null>(null)
  const picker = useRef<HTMLInputElement>(null)
  const [over, setOver] = useState(0)

  if (!v) return <Navigate to="/vault" replace />

  /* new files arrive at the top, are read, and then say how long they are */
  const addFiles = (names: string[]) => {
    const fresh: VaultFile[] = names.map((name) => ({ id: pbUid('f'), name, kind: kindOf(name), size: 'Reading…', by: me, added: new Date().toISOString(), summary: '', facts: null }))
    update(v.id, (x) => x.files.unshift(...fresh))
    fresh.forEach((f, i) =>
      setTimeout(() => {
        const ext = extOf(f.name)
        update(v.id, (x) => {
          const y = x.files.find((z) => z.id === f.id)
          if (!y) return
          y.size = ext === 'xls' ? '2 sheets' : ext === 'msg' ? '1 message' : `${6 + Math.floor(Math.random() * 22)} pages`
          y.summary = 'Read just now. Ask Clavia about it, or add a column in Review to pull a term out of it.'
        })
      }, 1100 + i * 420),
    )
  }
  const removeFile = (f: VaultFile) => {
    const at = v.files.findIndex((x) => x.id === f.id)
    update(v.id, (x) => void (x.files = x.files.filter((y) => y.id !== f.id)))
    toast(`Removed “${f.name}”`, { action: { label: 'Undo', onClick: () => restoreFile(v.id, at, f) } })
  }
  const fromSource = (src: string) => toast(`Choosing files from ${src} comes with the connector, in a later phase.`)

  const columns: ListColumn<VaultFile>[] = [
    { key: 'name', label: 'Name', cellClass: 'pb-td-name', render: (f) => (<><Tile kind="file" ext={extOf(f.name)} /><span className="pb-row-name">{f.name}</span></>), sortValue: (f) => f.name.toLowerCase() },
    { key: 'kind', label: 'Type', render: (f) => f.kind, sortValue: (f) => f.kind },
    { key: 'size', label: 'Length', render: (f) => <span className={`mx-size${f.size === 'Reading…' ? ' is-reading' : ''}`}>{f.size}</span>, sortValue: (f) => parseInt(f.size) || 0 },
    { key: 'by', label: 'Added by', cellClass: 'pb-td-owner', render: (f) => <OwnerCell name={f.by} />, sortValue: (f) => f.by },
    { key: 'added', label: 'Added', cellClass: 'pb-td-when', render: (f) => pbWhen(f.added), sortValue: (f) => f.added },
  ]

  const drop = (e: React.DragEvent) => {
    if (!e.dataTransfer?.files.length) return
    e.preventDefault()
    setOver(0)
    addFiles([...e.dataTransfer.files].map((f) => f.name))
  }

  return (
    <div
      onDragEnter={(e) => e.dataTransfer?.types.includes('Files') && (e.preventDefault(), setOver((n) => n + 1))}
      onDragOver={(e) => e.dataTransfer?.types.includes('Files') && e.preventDefault()}
      onDragLeave={() => setOver((n) => Math.max(0, n - 1))}
      onDrop={drop}
      className={over ? 'is-over' : undefined}
      style={{ display: 'contents' }}
    >
      <DetailPage
        back="Vault"
        backTo="/vault"
        tile={<Tile kind="vault" />}
        name={v.name}
        placeholder="Untitled vault"
        onName={(name) => update(v.id, (x) => void (x.name = name))}
        description={v.description}
        onDescription={(d) => update(v.id, (x) => void (x.description = d))}
        sub={
          <>
            <span className="mx-src">
              <span className="mx-src-ic">{SOURCE[v.source].logo ? <img className="ic ic-brand" src={SOURCE[v.source].logo} alt="" /> : <ClipGlyph />}</span>
              {SOURCE[v.source].name}
            </span>
            {v.where && <span className="mx-dot">{v.where}</span>}
            <span className="mx-dot">{plural(v.files.length, 'file')}</span>
          </>
        }
        actions={
          <>
            <button
              className="btn"
              type="button"
              aria-haspopup="menu"
              onClick={(e) => {
                e.stopPropagation()
                setAddMenu(e.currentTarget)
              }}
            >
              <NavIcon name="plus" className="ico ico-14" />
              Add Files
            </button>
            <button className="btn btn--primary" type="button" onClick={() => ask(v)}>
              Ask Clavia
            </button>
          </>
        }
      >
        <input ref={picker} type="file" multiple hidden onChange={(e) => (e.target.files?.length && addFiles([...e.target.files].map((f) => f.name)), (e.target.value = ''))} />
        {/* an empty vault is an invitation, not a table with nothing in it */}
        {!v.files.length && (
          <button className="mx-dd" type="button" onClick={(e) => setAddMenu(e.currentTarget)}>
            <span className="mx-dd-ic">
              <ClipGlyph />
            </span>
            <span className="mx-dd-t">Drop files here</span>
            <span className="mx-dd-s">or choose where to add them from</span>
          </button>
        )}
        {v.files.length > 0 && (
          <ListTable
            label="Files"
            allLabel="Files"
            items={v.files}
            getId={(f) => f.id}
            columns={columns}
            tabs={[]}
            bodyTabs={[{ key: 'review', label: 'Review', body: (q) => <Review v={v} q={q} onLook={setLook} /> }]}
            cols="minmax(232px, 2.2fr) minmax(104px, 1fr) minmax(84px, 1fr) minmax(140px, 1fr) minmax(112px, 1fr) 32px"
            searchPlaceholder="Search files"
            searchText={(f) => [f.name, f.kind, f.by, f.summary, ...Object.values(f.facts ?? {})].join(' ')}
            defaultSort={{ key: 'added', dir: -1 }}
            onOpen={setLook}
            emptyLabel=""
            rowMenu={() => [
              { label: 'Quick Look', onSelect: setLook },
              { label: 'Ask Clavia', onSelect: (f) => ask(v, f) },
              { label: 'Remove', onSelect: removeFile, danger: true, separator: true },
            ]}
          />
        )}
        <div className="mx-over" aria-hidden="true">
          <span>Drop to add to this vault</span>
        </div>
      </DetailPage>
      {look && <QuickLook v={v} f={look} onClose={() => setLook(null)} />}
      {addMenu && (
        <PopMenu
          anchor={addMenu}
          onClose={() => setAddMenu(null)}
          items={[
            { label: 'Upload Files', run: () => picker.current?.click() },
            { rule: true },
            ...Object.entries(SOURCE)
              .filter(([k]) => k !== 'upload')
              .map(([, s]) => ({ label: s.name, run: () => fromSource(s.name) })),
          ]}
        />
      )}
    </div>
  )
}
