// The company's SharePoint in the three template Add menus — Describe's + menu, Upload's Add From
// and + Add, and Extract's Add From — as one hook: the row opens Microsoft's own picker on the
// company's one connection, with no connect dialog and no Settings jump for the person
// (legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection;
// screen.create-template-page.source, screen.upload-templates-dialog.add-from-item,
// screen.extract-contracts-dialog.add-from-item).
//
// While the connection is being read, and when its state could not be read, the row is drawn greyed
// with the chat's own "isn't available" words, as the Repository's Upload › Add from and the
// playbook Build with AI + menu already do
// (legal-template.describe-name-and-use-files.r.a-source-being-read-is-greyed, LB-1776); a
// connection known to be absent draws no row at all.
//
// The connection is read only while the menu is open (useSharePoint.ts), and the files come back as
// the flow's own files, marked `sharepoint`, so the list draws their source mark (FileDialog).
import { useState } from 'react'
import { SharePointPicker } from '@/clavia/chat/SharePointPicker'
import { useSharePoint } from '@/clavia/chat/useSharePoint'
import { SHAREPOINT_ROW_TEXT } from '@/data/sharePoint'
import { MAX_FILES } from '@/data/composerAttachments'
import type { PickedFile } from '@/clavia/templates/chat/repositoryFiles'
import type { SourceRow } from '@/clavia/templates/chat/marks'

export function useSharePointSource({
  enabled,
  attached,
  onPicked,
}: {
  /** the Add menu is open: nothing is read before it opens */
  enabled: boolean
  /** the files the flow already holds, so the pick's cap is what is left */
  attached: number
  onPicked: (files: PickedFile[]) => void
}) {
  const sp = useSharePoint(enabled)
  const [open, setOpen] = useState(false)
  // A connection that is not there is left out (legal-template.describe-name-and-use-files.r.each-file-source-is-one-company-connection);
  // while it is being read, and when its state could not be read, its row is drawn greyed with the
  // chat's own words, as the Repository's Upload › Add from and the playbook Build with AI + menu
  // already draw it (legal-template.describe-name-and-use-files.r.a-source-being-read-is-greyed, LB-1776).
  const connected = sp.row === 'add'
  // A closed menu draws nothing, so nothing is read before it opens (c.empty)
  const row: SourceRow | undefined = !enabled
    ? undefined
    : connected
      ? { label: 'SharePoint', run: () => setOpen(true) }
      : sp.row === 'loading' || sp.row === 'unavailable'
        ? { label: SHAREPOINT_ROW_TEXT.unavailable, why: SHAREPOINT_ROW_TEXT.unavailable, disabled: true, run: () => {} }
        : undefined
  return {
    /** the Add menu's SharePoint row, or undefined while the company has no connection to it */
    row,
    picker:
      connected && open && sp.baseUrl ? (
        <SharePointPicker
          baseUrl={sp.baseUrl}
          maximumCount={Math.max(MAX_FILES - attached, 0)}
          attachedCount={attached}
          getAccessToken={sp.refetchToken}
          onFiles={(files) => {
            setOpen(false)
            onPicked(files.map((f) => ({ name: f.name, source: 'sharepoint', modified: f.lastModified, file: f })))
          }}
          onClose={() => setOpen(false)}
        />
      ) : null,
  }
}
