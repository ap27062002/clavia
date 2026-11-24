// New Contract.
//
// IT WRITES A REAL ROW NOW. It used to `add()` into a local zustand store with a random
// `RQ-###` id, while the Contracts list reads `OBJ_lb_contract` live — so the contract you
// had just made was never in the list, and the page it navigated to could not find it
// either. Nothing said so; the row simply was not there.
//
// It creates the row directly rather than through an automation because no automation makes
// a bare contract: `contract.open_from_request` makes one FROM a request, and the review
// automations write to one that exists. See `useCreateContract`.
import { useState } from 'react'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'
import {
  CONTRACT_TYPE_LABEL,
  failureMessage,
  newContractKey,
  useCreateContract,
  type ContractRow,
} from '@/data'
import { REQUEST_TYPES, type RequestType } from '@/clavia/data/requests'
import { ClaviaQuill } from '@/clavia/Quill'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

type ChatMsg = { from: 'you' | 'clavia'; text: string }

export default function NewRequestPage() {
  const createContract = useCreateContract()
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  const [mode, setMode] = useState<'chat' | 'form'>('chat')
  const [text, setText] = useState('')
  const [messages, setMessages] = useState<ChatMsg[]>([
    { from: 'clavia', text: 'Tell me what you need, in your own words — a contract to review, an NDA, or a question for legal.' },
  ])

  const [form, setForm] = useState({
    title: '',
    type: 'Contract review' as RequestType,
    counterparty: '',
    detail: '',
  })

  /**
   * The screen speaks in LABELS ("Contract review"); the object stores CODES
   * (`contract_review`), and `type` is a required enum, so a label would be refused. The
   * label map is the one the rest of the app reads contracts through, inverted here rather
   * than written out a second time where the two could drift.
   */
  const codeFor = (label: RequestType) =>
    (Object.entries(CONTRACT_TYPE_LABEL).find(([, l]) => l === label)?.[0] ?? 'contract_review')

  const createFromText = async (detail: string, title: string, type: RequestType) => {
    if (busy) return
    setBusy(true)
    const key = newContractKey()
    try {
      const created = await createContract({
        contract_key: key,
        title,
        type: codeFor(type),
        status: 'new',
        created_at: Date.now(),
        updated_at: Date.now(),
        // five working days, as the seeded rows carry — the routing rules do not run on a
        // contract, so nothing else would set one
        due: Date.now() + 5 * 864e5,
        counterparty: form.counterparty || undefined,
        detail,
      } satisfies Partial<ContractRow> as Record<string, unknown>)
      // the route is keyed by `contract_key`, which is the object's primary key — not the
      // record id the create handed back
      navigate(`/requests/${created?.contract_key ?? key}`)
    } catch (failure) {
      toast.error(failureMessage(failure, 'This contract could not be created.'))
    } finally {
      setBusy(false)
    }
  }

  const send = () => {
    if (!text.trim()) return
    const mine = text.trim()
    setMessages((m) => [...m, { from: 'you', text: mine }])
    setText('')
    setTimeout(() => {
      const title = mine.length > 60 ? mine.slice(0, 57) + '…' : mine
      setMessages((m) => [...m, { from: 'clavia', text: `Got it. This is a new request: “${title}”. Opening it now.` }])
      setTimeout(() => void createFromText(mine, title, 'Contract review'), 700)
    }, 500)
  }

  return (
    <div className="mx-auto flex h-full max-w-2xl flex-col px-8 py-6">
      <div className="mb-4 flex items-center justify-between">
        <h1 className="cv-serif text-xl text-[var(--cv-text)]">New Request</h1>
        <div className="flex gap-1">
          <button
            type="button"
            onClick={() => setMode('chat')}
            className={`rounded-md px-3 py-1.5 text-[13px] ${mode === 'chat' ? 'bg-[var(--cv-panel)] font-medium' : 'text-[var(--cv-text-soft)]'}`}
          >
            Describe it
          </button>
          <button
            type="button"
            onClick={() => setMode('form')}
            className={`rounded-md px-3 py-1.5 text-[13px] ${mode === 'form' ? 'bg-[var(--cv-panel)] font-medium' : 'text-[var(--cv-text-soft)]'}`}
          >
            Fill a form
          </button>
        </div>
      </div>

      {mode === 'chat' ? (
        <div className="flex flex-1 flex-col">
          <div className="flex-1 space-y-3 overflow-y-auto">
            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.from === 'you' ? 'justify-end' : ''}`}>
                {m.from === 'clavia' && <ClaviaQuill tone="paper" size={18} className="mt-1 flex-none" />}
                <div
                  className={`max-w-md rounded-lg px-3 py-2 text-sm ${
                    m.from === 'you' ? 'bg-[var(--cv-accent)]/15 text-[var(--cv-text)]' : 'bg-[var(--cv-panel)] text-[var(--cv-text)]'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex gap-2">
            <Textarea
              rows={2}
              placeholder="e.g. Birch Labs sent their NDA for the pilot, can legal take a look?"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault()
                  send()
                }
              }}
            />
            <Button onClick={send}>Send</Button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-[var(--cv-text-soft)]">Title</span>
            <Input value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-[var(--cv-text-soft)]">Type</span>
            <Select value={form.type} onValueChange={(v) => setForm((f) => ({ ...f, type: v as RequestType }))}>
              <SelectTrigger className="w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {REQUEST_TYPES.map((t) => (
                  <SelectItem key={t} value={t}>
                    {t}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-[var(--cv-text-soft)]">Counterparty</span>
            <Input value={form.counterparty} onChange={(e) => setForm((f) => ({ ...f, counterparty: e.target.value }))} />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-xs font-medium text-[var(--cv-text-soft)]">What do you need?</span>
            <Textarea rows={3} value={form.detail} onChange={(e) => setForm((f) => ({ ...f, detail: e.target.value }))} />
          </label>
          <Button
            onClick={() => void createFromText(form.detail || form.title, form.title || form.detail, form.type)}
            disabled={busy || (!form.title && !form.detail)}
          >
            Create Request
          </Button>
        </div>
      )}
    </div>
  )
}
