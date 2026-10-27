// Vault: sets of files kept together — uploaded here, or connected from a
// document system. The list page; a vault's own page comes in a later phase.
import { toast } from 'sonner'
import { SEED_VAULTS, type Vault, type VaultSource } from '@/clavia/data/vaults'
import ListPage, { type ListColumn, type ListTab } from '@/clavia/shared/ListPage'
import { NameCell, OwnerCell, fmtDay } from '@/clavia/shared/cells'
import { ClipGlyph } from '@/clavia/icons'
import imanage from '@/assets/clavia/brand/imanage.svg'
import sharepoint from '@/assets/clavia/brand/sharepoint.svg'
import box from '@/assets/clavia/brand/box.svg'
import drive from '@/assets/clavia/brand/drive.svg'

const SOURCE: Record<VaultSource, { name: string; logo?: string }> = {
  upload: { name: 'Uploaded' },
  imanage: { name: 'iManage', logo: imanage },
  sharepoint: { name: 'SharePoint', logo: sharepoint },
  box: { name: 'Box', logo: box },
  drive: { name: 'Google Drive', logo: drive },
}

const columns: ListColumn<Vault>[] = [
  { key: 'name', label: 'Name', cellClass: 'pb-td-name', render: (v) => <NameCell name={v.name} tile="vault" />, sortValue: (v) => v.name.toLowerCase() },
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

const soon = () => toast('Opening a vault arrives in the next phase of the Clavia port.')

export default function VaultListScreen() {
  return (
    <ListPage
      module
      title="Vault"
      newLabel="New Vault"
      onNew={soon}
      items={SEED_VAULTS}
      getId={(v) => v.id}
      columns={columns}
      tabs={tabs}
      cols="minmax(220px, 2.2fr) minmax(112px, 1fr) minmax(64px, 1fr) minmax(140px, 1fr) minmax(112px, 1fr) 32px"
      searchPlaceholder="Search vaults"
      searchText={(v) => [v.name, v.description, v.owner, SOURCE[v.source].name].join(' ')}
      defaultSort={{ key: 'updated', dir: -1 }}
      emptyLabel="No vaults yet."
      rowMenu={() => [{ label: 'Open', onSelect: soon }]}
    />
  )
}
