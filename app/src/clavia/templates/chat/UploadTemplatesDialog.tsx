// Area F — the Upload Templates dialog (feat.template-upload.scope.dialog, legal-template.start-uploading).
// Opened from New Template and by files dropped on the list. Upload opens a new chat with Clavia on the server
// (LB-1556): its first message is the Context note, or "Turn this into a template." with the files attached
// (legal-template.start-uploading.r.the-context-is-the-first-message). Clavia reads them and the blanks card follows.
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import FileDialog from '@/clavia/templates/chat/FileDialog'
import { firstMessageOf, firstText, serverChatId } from '@/clavia/templates/chat/serverChat'
import { can, useViewer, viewerNow } from '@/clavia/templates/who'

export default function UploadTemplatesDialog({ files, onClose }: { files?: File[]; onClose: () => void }) {
  const navigate = useNavigate()
  // Add From's Repository is offered to Legal roles only (each-file-source-is-one-company-connection, LB-1678)
  const legal = can('describe', undefined, useViewer())
  return (
    <FileDialog
      mode="upload"
      initial={files}
      onClose={onClose}
      repository={legal}
      onGo={(picked, note) => {
        // only Legal roles start it; the refusal is said and nothing opens (who_may)
        if (!can('describe', undefined, viewerNow())) return void toast('You do not have permission to do this.')
        const first = firstMessageOf('upload', picked, firstText('upload', note, picked.length))
        navigate(`/chat/${serverChatId('upload')}`, { state: { first } })
      }}
    />
  )
}
