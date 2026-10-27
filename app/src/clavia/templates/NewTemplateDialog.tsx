import { useNavigate } from 'react-router-dom'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { ClaviaQuill } from '@/clavia/Quill'
import { FileUp, FilePlus2 } from 'lucide-react'

export default function NewTemplateDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
}) {
  const add = useTemplateStore((s) => s.add)
  const navigate = useNavigate()

  const makeBlank = () => {
    const id = `tpl-${Date.now()}`
    add({
      id,
      name: 'Untitled template',
      kind: 'Agreement',
      status: 'draft',
      owner: 'You',
      updated: new Date().toISOString(),
      used: 0,
      version: 1,
      description: '',
      fields: [],
      body: [{ h: '' }, { p: '' }],
    })
    onOpenChange(false)
    navigate(`/templates/${id}`)
  }

  const ways = [
    {
      key: 'ai',
      icon: <ClaviaQuill tone="paper" size={18} />,
      name: 'Build with AI',
      desc: 'Describe the document, and Clavia drafts it with its blanks named.',
      run: makeBlank,
    },
    {
      key: 'upload',
      icon: <FileUp size={18} />,
      name: 'From a document',
      desc: 'Upload one of your own agreements, and its terms become the blanks.',
      run: makeBlank,
    },
    {
      key: 'blank',
      icon: <FilePlus2 size={18} />,
      name: 'Start blank',
      desc: 'An empty page. Write it, and mark the blanks yourself.',
      run: makeBlank,
    },
  ]

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>New Template</DialogTitle>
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
