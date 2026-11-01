// A project (the reference's projectPage, projectChat): what it is about, a box
// to ask about it, and everything it gathers — its chats, and the vaults,
// playbooks and contracts it points at — as one list.
import { useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import { toast } from 'sonner'
import { useChatStore } from '@/clavia/chat/chatStore'
import Composer from '@/clavia/chat/Composer'
import PopMenu from '@/clavia/chat/PopMenu'
import { titleFor } from '@/clavia/chat/planner'
import type { Thread } from '@/clavia/chat/types'
import { useArtifactStore } from '@/clavia/artifact/artifactStore'
import { playbookArtifact } from '@/clavia/artifact/getArtifactState'
import { pbUid, pbWhen } from '@/clavia/data/pbFormat'
import { useProjectStore } from '@/clavia/data/projectStore'
import type { Project, ProjectChat } from '@/clavia/data/projects'
import { CONTRACT_STATUS_LABEL, labelOf, useContracts } from '@/data'
import { useAllPlaybooks, usePlaybookClauseCounts } from '@/data/playbooks'
import { useVaultStore } from '@/clavia/data/vaultStore'
import { NavIcon } from '@/clavia/icons'
import DetailPage from '@/clavia/shared/DetailPage'
import { Face } from '@/clavia/shared/Face'
import { ListTable, type ListColumn } from '@/clavia/shared/ListPage'
import PickDialog from '@/clavia/shared/PickDialog'
import { Tile } from '@/clavia/shared/cells'
import { useSignedInName } from '@/data/signedInName'
import { StatusMenu } from '@/clavia/projects/ProjectsListScreen'
import { playbookChoices, projectPlaybookItems } from '@/clavia/projects/projectPlaybooks'

type ItemType = 'chat' | 'vault' | 'playbook' | 'request'
interface Item {
  id: string
  type: ItemType
  name: string
  about: string
  updated: string
  ref: string
}
const TYPE: Record<ItemType, string> = { chat: 'Chat', vault: 'Vault', playbook: 'Playbook', request: 'Contract' }
const KEY = { chat: 'chats', vault: 'vaults', playbook: 'playbooks', request: 'requests' } as const
const plural = (n: number, one: string) => `${n} ${n === 1 ? one : `${one}s`}`
// the project seed names contracts by their key (REQ-149), which is OBJ_lb_contract's handle
const iso = (epoch: number | undefined) => (typeof epoch === 'number' ? new Date(epoch).toISOString() : '')

/** A chat in a project, opened as a conversation that read the project's own material. */
function projectThread(p: Project, c: ProjectChat, names: string[]): Thread {
  return {
    id: `proj-ses-${p.id}-${c.id}`,
    title: c.title,
    meta: 'now',
    messages: [
      { role: 'user', text: c.q },
      {
        role: 'bot',
        steps: [{ source: 'project', query: `Read ${p.name || 'the project'}`, count: names.length ? plural(names.length, 'source') : 'nothing attached yet' }],
        text:
          c.a ||
          (names.length
            ? `I read this against what the project holds — ${names.join(', ')}.\n\nThere is no model behind this yet, so I cannot answer a new question for real. The earlier chats in this project show what an answer looks like.`
            : 'This project has nothing attached yet. Add a vault or a playbook to it, and I will answer from what they hold.'),
      },
    ],
  }
}

export default function ProjectPage() {
  const { projectId } = useParams()
  const p = useProjectStore((s) => s.projects.find((x) => x.id === projectId))
  const update = useProjectStore((s) => s.update)
  const vaults = useVaultStore((s) => s.vaults)
  // contracts (LB-40) and playbooks (LB-49) are read live, playbooks by key; the project itself and its vaults are still the prototype's
  const { playbooks } = useAllPlaybooks()
  const { contracts } = useContracts()
  const seed = useChatStore((s) => s.seed)
  const openArtifact = useArtifactStore((s) => s.openArtifact)
  const navigate = useNavigate()
  const me = useSignedInName()
  const [addMenu, setAddMenu] = useState<HTMLElement | null>(null)
  const [picking, setPicking] = useState<'vaults' | 'playbooks' | 'requests' | null>(null)
  // clauses are counted for what is on screen: the project's own, or every playbook while the picker is open
  const { counts } = usePlaybookClauseCounts(picking === 'playbooks' ? playbooks.map((b) => b.playbook_key) : (p?.playbooks ?? []))

  if (!p) return <Navigate to="/projects" replace />

  /* everything in the project as one list: what it is, a line about it, when it last moved */
  const items: Item[] = [
    ...p.chats.map((c) => ({ id: `chat:${c.id}`, type: 'chat' as const, name: c.title, about: `${c.by.split(' ')[0]} asked`, updated: c.when, ref: c.id })),
    ...p.vaults.flatMap((id) => vaults.filter((v) => v.id === id).map((v) => ({ id: `vault:${id}`, type: 'vault' as const, name: v.name, about: plural(v.files.length, 'file'), updated: v.updated, ref: id }))),
    ...projectPlaybookItems(p.playbooks, playbooks, counts),
    ...p.requests.flatMap((id) => contracts.filter((c) => c.contract_key === id).map((c) => ({ id: `req:${id}`, type: 'request' as const, name: c.title ?? id, about: labelOf(CONTRACT_STATUS_LABEL, c.status), updated: iso(c.updated_at ?? c.created_at), ref: id }))),
  ]
  const names = [...p.vaults.map((id) => vaults.find((v) => v.id === id)?.name), ...p.playbooks.map((id) => playbooks.find((b) => b.playbook_key === id)?.name)].filter(Boolean) as string[]

  const openChat = (c: ProjectChat) => navigate(`/chat/${seed(projectThread(p, c, names))}`)
  const open = (it: Item) => {
    if (it.type === 'chat') return openChat(p.chats.find((c) => c.id === it.ref)!)
    if (it.type === 'vault') return navigate(`/vault/${it.ref}`)
    if (it.type === 'request') return navigate(`/requests/${it.ref}`)
    navigate(`/playbooks/${it.ref}`)
    openArtifact(playbookArtifact(it.ref), { route: `/playbooks/${it.ref}`, full: true, fromList: true })
  }
  /* a chat lives in the project; the others are only pointed at, and stay where they are */
  const removeItem = (it: Item) => {
    const before = structuredClone(p)
    update(p.id, (x) => {
      if (it.type === 'chat') x.chats = x.chats.filter((c) => c.id !== it.ref)
      else x[KEY[it.type]] = x[KEY[it.type]].filter((id) => id !== it.ref)
    })
    toast(`${it.type === 'chat' ? 'Deleted' : 'Removed'} “${it.name}”`, {
      action: { label: 'Undo', onClick: () => update(p.id, (x) => Object.assign(x, before)) },
    })
  }
  const pickFrom = (what: 'vaults' | 'playbooks' | 'requests') =>
    (what === 'vaults'
      ? vaults.map((v) => ({ id: v.id, label: v.name || 'Untitled vault', sub: plural(v.files.length, 'file') }))
      : what === 'playbooks'
        ? playbookChoices(playbooks, counts)
        : contracts.map((c) => ({ id: c.contract_key, label: c.title ?? c.contract_key, sub: c.contract_key }))
    ).filter((x) => !p[what].includes(x.id))

  const columns: ListColumn<Item>[] = [
    {
      key: 'name',
      label: 'Name',
      cellClass: 'pb-td-name',
      render: (it) => (
        <>
          {it.type === 'playbook' ? <span className="pb-doc-ic" aria-hidden="true" /> : <Tile kind={it.type === 'request' ? 'req' : it.type} />}
          <span className="pb-row-name">{it.name || 'Untitled'}</span>
        </>
      ),
      sortValue: (it) => it.name.toLowerCase(),
    },
    { key: 'type', label: 'Type', render: (it) => TYPE[it.type], sortValue: (it) => it.type },
    { key: 'about', label: 'Detail', render: (it) => it.about, sortValue: (it) => it.about },
    { key: 'updated', label: 'Last updated', cellClass: 'pb-td-when', render: (it) => pbWhen(it.updated), sortValue: (it) => it.updated },
  ]

  return (
    <DetailPage
      back="Projects"
      backTo="/projects"
      tile={<Tile kind="proj" />}
      name={p.name}
      placeholder="Untitled project"
      onName={(name) => update(p.id, (x) => void (x.name = name))}
      description={p.description}
      onDescription={(d) => update(p.id, (x) => void (x.description = d))}
      sub={
        <>
          <StatusMenu p={p} />
          <span className="mx-dot">{p.kind}</span>
          <span className="mx-dot mx-sub-p">
            <Face name={p.lead} className="pb-av" />
            {p.lead}
          </span>
        </>
      }
      actions={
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
          Add
        </button>
      }
    >
      {/* the ask box: the composer, already holding the project */}
      <Composer
        className="mx-proj-ask"
        noModel
        rows={1}
        ariaLabel="Ask about this project"
        placeholder="Ask about this project"
        onSend={(text) => {
          const c: ProjectChat = { id: pbUid('c'), title: titleFor(text), by: me, when: new Date().toISOString(), q: text, a: '' }
          update(p.id, (x) => x.chats.unshift(c))
          openChat(c)
        }}
      />
      {items.length ? (
        <ListTable
          label="Items"
          items={items}
          getId={(it) => it.id}
          columns={columns}
          tabs={(['chat', 'vault', 'playbook', 'request'] as ItemType[]).map((k) => ({ key: k, label: `${TYPE[k]}s`, match: (it: Item) => it.type === k }))}
          cols="minmax(300px, 2.2fr) minmax(100px, 1fr) minmax(140px, 1fr) minmax(110px, 1fr) 36px"
          searchPlaceholder="Search items"
          searchText={(it) => `${it.name} ${TYPE[it.type]} ${it.about}`}
          defaultSort={{ key: 'updated', dir: -1 }}
          onOpen={open}
          emptyLabel=""
          rowMenu={(it) => [
            { label: 'Open', onSelect: open },
            { label: it.type === 'chat' ? 'Delete' : 'Remove from Project', danger: it.type === 'chat', separator: true, onSelect: removeItem },
          ]}
        />
      ) : (
        <p className="mx-proj-none">Nothing in this project yet. Ask something above, or add a vault, a playbook or a contract.</p>
      )}
      {addMenu && (
        <PopMenu
          anchor={addMenu}
          onClose={() => setAddMenu(null)}
          items={[
            { label: 'Vault', run: () => setPicking('vaults') },
            { label: 'Playbook', run: () => setPicking('playbooks') },
            { label: 'Contract', run: () => setPicking('requests') },
          ]}
        />
      )}
      {picking && (
        <PickDialog
          title={`Add ${{ vaults: 'a Vault', playbooks: 'a Playbook', requests: 'a Contract' }[picking]}`}
          sub={p.name || 'Untitled project'}
          groups={[{ items: pickFrom(picking) }]}
          onClose={() => setPicking(null)}
          onDone={(ids) => update(p.id, (x) => x[picking].push(...ids))}
        />
      )}
    </DetailPage>
  )
}

