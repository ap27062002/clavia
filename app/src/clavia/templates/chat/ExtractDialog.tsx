// Area F — the Extract from Signed Contracts dialog (feat.template-extract.scope.dialog,
// legal-template.start-extracting). Continue in Chat opens a new chat whose first message is the Context note,
// or "Build a template from this signed contract." with the contracts.
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { startExtracting } from '@/clavia/templates/api/chat'
import FileDialog from '@/clavia/templates/chat/FileDialog'
import { newTemplateChatId, runTurn, seedTemplateChat } from '@/clavia/templates/chat/templateChat'
import { can, viewerNow } from '@/clavia/templates/who'

export default function ExtractDialog({ files, onClose }: { files?: File[]; onClose: () => void }) {
  const navigate = useNavigate()
  return (
    <FileDialog
      mode="extract"
      initial={files}
      onClose={onClose}
      onGo={(picked, note) => {
        // a Non-legal person is refused even from a dialog already open (proof.extract-refused-from-the-open-dialog)
        if (!can('describe', undefined, viewerNow())) return void toast('You do not have permission to do this.')
        const id = newTemplateChatId()
        const text = note || (picked.length === 1 ? 'Build a template from this signed contract.' : `Build templates from these ${picked.length} signed contracts.`)
        seedTemplateChat(id, 'Extract templates', { role: 'user', text, files: picked.map((f) => ({ name: f.name })) })
        navigate(`/chat/${id}`)
        // a name changed in the dialog stays there: the templates are named from the contracts
        // (legal-template.start-extracting.r.renaming-a-file-changes-nothing)
        const contracts = picked.map(({ label: _shown, ...f }) => f)
        void runTurn(id, async () => (await startExtracting(contracts, note, { chatId: id })).turn)
      }}
    />
  )
}
