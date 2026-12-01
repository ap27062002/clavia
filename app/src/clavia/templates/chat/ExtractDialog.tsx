// Area F — the Extract from Signed Contracts dialog (feat.template-extract.scope.dialog,
// legal-template.start-extracting). Continue in Chat opens a new chat with Clavia on the server (LB-1556): its first
// message is the Context note, or "Build a template from this signed contract." with the contracts attached.
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import FileDialog from '@/clavia/templates/chat/FileDialog'
import { filesToSend, firstText, serverChatId, type FirstMessage } from '@/clavia/templates/chat/serverChat'
import { can, viewerNow } from '@/clavia/templates/who'

export default function ExtractDialog({ files, onClose }: { files?: File[]; onClose: () => void }) {
  const navigate = useNavigate()
  return (
    <FileDialog
      mode="extract"
      initial={files}
      onClose={onClose}
      sources={false}
      onGo={(picked, note) => {
        // a Non-legal person is refused even from a dialog already open (proof.extract-refused-from-the-open-dialog)
        if (!can('describe', undefined, viewerNow())) return void toast('You do not have permission to do this.')
        // a name changed in the dialog stays there: the templates are named from the contracts
        // (legal-template.start-extracting.r.renaming-a-file-changes-nothing)
        const first: FirstMessage = { text: firstText('extract', note, picked.length), files: filesToSend('extract', picked) }
        navigate(`/chat/${serverChatId('extract')}`, { state: { first } })
      }}
    />
  )
}
