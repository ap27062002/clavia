// Vault: sets of files kept together — uploaded here, or connected from a
// document system. The list page; VaultPage is a vault's own.
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'
import type { Vault, VaultSource } from '@/clavia/data/vaults'
import { useVaultStore } from '@/clavia/data/vaultStore'
import { pbUid } from '@/clavia/data/playbookStore'
import { useSignedInName } from '@/data/signedInName'
import ListPage, { type ListColumn, type ListTab } from '@/clavia/shared/ListPage'
import { NameCell, OwnerCell, fmtDay } from '@/clavia/shared/cells'
import { ClipGlyph } from '@/clavia/icons'
import imanage from '@/clavia/icons/brand/imanage.svg'
import sharepoint from '@/clavia/icons/brand/sharepoint.svg'
import box from '@/clavia/icons/brand/box.svg'
import drive from '@/clavia/icons/brand/drive.svg'

export const SOURCE: Record<VaultSource, { name: string; logo?: string }> = {
  upload: { name: 'Uploaded' },
  imanage: { name: 'iManage', logo: imanage },
  sharepoint: { name: 'SharePoint', logo: sharepoint },
  box: { name: 'Box', logo: box },
  drive: { name: 'Google Drive', logo: drive },
}

const columns: ListColumn<Vault>[] = [
  { key: 'name', label: 'Name', cellClass: 'pb-td-name', render: (v) => <NameCell name={v.name || 'Untitled vault'} tile="vault" />, sortValue: (v) => v.name.toLowerCase() },
  {
    key: 'source',
    label: 'Source',
    render: (v) => (
      <span className="mx-src">
        <span className="mx-src-ic">{SOURCE[v.source].logo ? <img className="ic ic-brand" src={SOURCE[v.source].logo} alt="" /> : <ClipGlyph />}</span>
        {SOURCE[v.source].name}
      </span>
    ),
    sortValue: (v) => SOURCE[v.source].name,
  },
  { key: 'files', label: 'Files', num: true, render: (v) => v.files.length, sortValue: (v) => v.files.length },
  { key: 'owner', label: 'Owner', cellClass: 'pb-td-owner', render: (v) => <OwnerCell name={v.owner} />, sortValue: (v) => v.owner },
  { key: 'updated', label: 'Last updated', cellClass: 'pb-td-when', render: (v) => fmtDay(v.updated), sortValue: (v) => v.updated },
]

const tabs: ListTab<Vault>[] = [
  { key: 'upload', label: 'Uploaded', match: (v) => v.source === 'upload' },
  { key: 'linked', label: 'Connected', match: (v) => v.source !== 'upload' },
]

export default function VaultListScreen() {
  const vaults = useVaultStore((s) => s.vaults)
  const add = useVaultStore((s) => s.add)
  const remove = useVaultStore((s) => s.remove)
  const navigate = useNavigate()
  const me = useSignedInName()
  // a new vault is a page with its name waiting to be typed, not a form
  const create = () => {
    const id = pbUid('vault')
    add({ id, name: '', source: 'upload', owner: me, updated: new Date().toISOString(), description: '', files: [] })
    navigate(`/vault/${id}`)
  }
  return (
    <ListPage
      module
      title="Vault"
      newLabel="New Vault"
      onNew={create}
      items={vaults}
      getId={(v) => v.id}
      columns={columns}
      tabs={tabs}
      cols="minmax(220px, 2.2fr) minmax(112px, 1fr) minmax(64px, 1fr) minmax(140px, 1fr) minmax(112px, 1fr) 32px"
      searchPlaceholder="Search vaults"
      searchText={(v) => [v.name, v.description, v.owner, SOURCE[v.source].name].join(' ')}
      defaultSort={{ key: 'updated', dir: -1 }}
      emptyLabel="No vaults yet."
      rowHref={(v) => `/vault/${v.id}`}
      rowMenu={() => [
        { label: 'Open', onSelect: (v) => navigate(`/vault/${v.id}`) },
        {
          label: 'Delete',
          danger: true,
          separator: true,
          onSelect: (v) => {
            remove(v.id)
            toast(`Deleted “${v.name || 'Untitled vault'}”`, { action: { label: 'Undo', onClick: () => add(v) } })
          },
        },
      ]}
    />
  )
}
