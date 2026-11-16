// The Repository's "Add from" SharePoint picker (legal-repository-import.add-from-connection,
// feat.repository-add.scope.add-from-drive): the one company connection the platform team set
// up, with no sign-in step for the person (dec.2026-11-12.one-company-connection). Reuses the
// chat composer's Microsoft file picker (LB-478, SharePointPicker.tsx) for the picker's own
// protocol, mode "all" so a folder can be picked too, with the Repository's own reading of what
// a folder brings in (repositorySharePoint.ts) in place of the chat's attachment checks.
import { useCallback } from 'react'
import { SharePointPicker } from '@/clavia/chat/SharePointPicker'
import { pickRepositoryFiles } from '@/data/repositorySharePoint'
import { downloadFile, fetchFolderChildren, fetchPickedItem, type PickedItem } from '@/data/sharePoint'

// no count limit is set for this pick in the book (feat.repository-add.scope.add-from-drive);
// the picker still wants a number, so a generous placeholder stands in until one is decided
// (book gap: see the PR's "book rows to carry in")
export const SHAREPOINT_PICK_MAX = 500

export function RepositorySharePointPicker({
  baseUrl,
  getAccessToken,
  onPicked,
  onClose,
}: {
  baseUrl: string
  getAccessToken: () => Promise<string | undefined>
  /** the files this pick takes in, how many other items were skipped, and the names that could
   *  not be copied in (Not added · Could not be read) */
  onPicked: (files: File[], skipped: number, failed: string[]) => void
  onClose: () => void
}) {
  const pickItems = useCallback(
    (items: PickedItem[], token: string, signal: AbortSignal) =>
      pickRepositoryFiles(items, token, signal, { fetchItem: fetchPickedItem, fetchChildren: fetchFolderChildren, download: downloadFile }),
    [],
  )
  return (
    <SharePointPicker
      baseUrl={baseUrl}
      maximumCount={SHAREPOINT_PICK_MAX}
      attachedCount={0}
      mode="all"
      pickItems={pickItems}
      getAccessToken={getAccessToken}
      onFiles={onPicked}
      onClose={onClose}
    />
  )
}
