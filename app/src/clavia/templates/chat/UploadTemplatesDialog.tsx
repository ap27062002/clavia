// Area F — the Upload Templates dialog (feat.template-upload.scope.dialog, legal-template.start-uploading).
// Opened from New Template and by files dropped on the list. Upload opens a new chat with Clavia on the server
// (LB-1556): its first message is the Context note, or "Turn this into a template." with the files attached
// (legal-template.start-uploading.r.the-context-is-the-first-message). Clavia reads them and the blanks card follows.
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import FileDialog from '@/clavia/templates/chat/FileDialog'
import { filesToSend, firstText, serverChatId, type FirstMessage } from '@/clavia/templates/chat/serverChat'
import { can, viewerNow } from '@/clavia/templates/who'

export default function UploadTemplatesDialog({ files, onClose }: { files?: File[]; onClose: () => void }) {
  const navigate = useNavigate()
  return (
    <FileDialog
      mode="upload"
      initial={files}
      onClose={onClose}
      sources={false}
      onGo={(picked, note) => {
        // only Legal roles start it; the refusal is said and nothing opens (who_may)
        if (!can('describe', undefined, viewerNow())) return void toast('You do not have permission to do this.')
        const first: FirstMessage = { text: firstText('upload', note, picked.length), files: filesToSend('upload', picked) }
        navigate(`/chat/${serverChatId('upload')}`, { state: { first } })
      }}
    />
  )
}
