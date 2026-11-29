// Area F — the Upload Templates dialog (feat.template-upload.scope.dialog, legal-template.start-uploading).
// Opened from New Template and by files dropped on the list. Upload opens a new chat: its first message is the
// Context note, or "Turn this into a template." with the files (legal-template.start-uploading.r.the-context-is-the-first-message).
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { startUploading } from '@/clavia/templates/api/chat'
import FileDialog from '@/clavia/templates/chat/FileDialog'
import { newTemplateChatId, runTurn, seedTemplateChat } from '@/clavia/templates/chat/templateChat'
import { can, viewerNow } from '@/clavia/templates/who'

export default function UploadTemplatesDialog({ files, onClose }: { files?: File[]; onClose: () => void }) {
  const navigate = useNavigate()
  return (
    <FileDialog
      mode="upload"
      initial={files}
      onClose={onClose}
      onGo={(picked, note) => {
        // only Legal roles start it; the refusal is said and nothing opens (who_may)
        if (!can('describe', undefined, viewerNow())) return void toast('You do not have permission to do this.')
        const id = newTemplateChatId()
        const text = note || (picked.length === 1 ? 'Turn this into a template.' : `Turn these ${picked.length} documents into templates.`)
        seedTemplateChat(id, 'Upload templates', { role: 'user', text, files: picked.map((f) => ({ name: f.label ?? f.name })) })
        navigate(`/chat/${id}`)
        void runTurn(id, async () => (await startUploading(picked, note, { chatId: id })).turn)
      }}
    />
  )
}
