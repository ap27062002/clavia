import { useNavigate } from 'react-router-dom'
import { usePlaybookStore } from '@/clavia/data/playbookStore'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { ClaviaQuill } from '@/clavia/Quill'
import { CURRENT_USER } from '@/clavia/shared/Face'
import { Copy, PenLine } from 'lucide-react'

export default function NewPlaybookDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const add = usePlaybookStore((s) => s.add)
  const navigate = useNavigate()

  const makeBlank = () => {
    const id = `pb-${Date.now()}`
    add({
      id,
      name: 'Untitled playbook',
      status: 'draft',
      owner: CURRENT_USER,
      updated: new Date().toISOString(),
      version: 1,
      description: '',
      clauses: [],
    })
    onOpenChange(false)
    navigate(`/playbooks/${id}`)
  }

  const ways = [
    { key: 'ai', icon: <ClaviaQuill tone="paper" size={18} />, name: 'Build with AI', desc: 'Describe the kind of agreement, and Clavia drafts starting positions and fallbacks.', run: makeBlank },
    { key: 'template', icon: <Copy size={18} />, name: 'Choose from template', desc: 'Start from one of Clavia’s own playbooks and adjust it.', run: makeBlank },
    { key: 'blank', icon: <PenLine size={18} />, name: 'Build manually', desc: 'An empty playbook. Add sections and clauses yourself.', run: makeBlank },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>New Playbook</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-2">
          {ways.map((w) => (
            <button
              key={w.key}
              type="button"
              onClick={w.run}
              className="flex items-start gap-3 rounded-lg border border-[var(--cv-line)] p-3 text-left hover:bg-[var(--cv-panel)]"
            >
              <span className="mt-0.5 flex-none text-[var(--cv-text-soft)]">{w.icon}</span>
              <span>
                <span className="block text-sm font-medium text-[var(--cv-text)]">{w.name}</span>
                <span className="block text-xs text-[var(--cv-text-soft)]">{w.desc}</span>
              </span>
            </button>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
