// A Repository row's ⋯ menu (screen.repository-list.row-more): View details, Share, Download, a
// divider, Delete, in the prototype's order (proto:src/repository.js "label: 'Share', icon: 'share',
// run: () => rpShare(d)"). Share and Delete are for the document's Editors only, its owner and Legal
// Admins (legal-repository-document.share.r.only-the-owner-and-legal-admin-share,
// legal-repository-document.r.viewer-and-editor); a Viewer gets View details and Download.
import type { MenuEntry } from '@/clavia/chat/PopMenu'
import type { RepositoryRow } from '@/data/repository'

export interface RowMenuActions {
  onOpen: (r: RepositoryRow) => void
  onShare: (r: RepositoryRow) => void
  onDownload: (r: RepositoryRow) => void
  onDeleteRequest: (r: RepositoryRow) => void
}

export function rowMenuItems(r: RepositoryRow, a: RowMenuActions): MenuEntry[] {
  return [
    { label: 'View details', icon: 'files', run: () => a.onOpen(r) },
    ...(r.canShare ? [{ label: 'Share', icon: 'share', run: () => a.onShare(r) } as const] : []),
    // legal-repository-document.download, screen.repository-list.row-download
    { label: 'Download', icon: 'download', run: () => a.onDownload(r) },
    // legal-repository-document.delete, screen.repository-delete-dialog.delete
    ...(r.canEdit ? [{ rule: true } as const, { label: 'Delete', icon: 'trash', danger: true, run: () => a.onDeleteRequest(r) } as const] : []),
  ]
}
