import { useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { useTemplateStore } from '@/clavia/data/templateStore'
import TemplateDocument from '@/clavia/templates/TemplateDocument'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { ArrowLeft, FileUp } from 'lucide-react'
import { toast } from 'sonner'

// Scripted sentence reading, ported from mxReadDeal: only what the sentence
// really says is filled, from a handful of common deal shapes.
function readSentence(text: string): Record<string, string> {
  const got: Record<string, string> = {}
  const who = /\b(?:with|for)\s+([A-Z][\w&'.-]*(?:\s+(?:[A-Z][\w&'.-]*|Ltd|Limited|Inc\.?|LLC|plc|GmbH|Corp\.?))*)/.exec(text)
  if (who) got.counterparty = who[1].trim()
  const lawMap: [RegExp, string][] = [
    [/\benglish|england|uk\b/i, 'England and Wales'],
    [/\bdelaware\b/i, 'Delaware'],
    [/\bcalifornia\b/i, 'California'],
  ]
  const lawHit = lawMap.find(([re]) => re.test(text))
  if (lawHit) got.governing_law = lawHit[1]
  const term = /\b(\d+|one|two|three|four|five)[\s-]*(years?|months?)\b/i.exec(text)
  if (term) got.term_years = `${term[1]} ${term[2].replace(/s$/, '')}${/^1$|^one$/i.test(term[1]) ? '' : 's'}`
  const seats = /\b(\d[\d,]*)\s*seats?\b/i.exec(text)
  if (seats) got.seats = seats[1]
  const fee = /([£$€]\s?[\d,]+(?:k|m)?)/i.exec(text)
  if (fee) got.annual_fee = fee[1].replace(/\s/g, '')
  const purpose = /\b(?:to|for)\s+((?:evaluat|explor|discuss|assess|pilot)\w*\b[^,.;]*)/i.exec(text)
  if (purpose) got.purpose = purpose[1]
  return got
}

export default function TemplateUsePage() {
  const { templateId } = useParams()
  const template = useTemplateStore((s) => s.templates.find((t) => t.id === templateId))
  const [values, setValues] = useState<Record<string, string>>({})
  const [sentence, setSentence] = useState('')

  if (!template) return <Navigate to="/templates" replace />

  const filled = template.fields.filter((f) => values[f.key]?.trim()).length

  const fillFromSentence = () => {
    if (!sentence.trim()) return
    const got = readSentence(sentence)
    const next = { ...values }
    let any = false
    for (const f of template.fields) {
      if (got[f.key] && !next[f.key]) {
        next[f.key] = got[f.key]
        any = true
      }
    }
    setValues(next)
    if (!any) toast('Nothing in that sentence matched a field')
  }

  return (
    <div className="flex h-full flex-col">
      <header className="flex items-center justify-between gap-4 border-b border-[var(--cv-line)] px-6 py-3">
        <div className="flex items-center gap-3">
          <Link to="/templates" className="text-[var(--cv-text-soft)] hover:text-[var(--cv-text)]">
            <ArrowLeft size={16} />
          </Link>
          <span className="text-base font-medium text-[var(--cv-text)]">{template.name}</span>
          <span className="text-xs text-[var(--cv-text-soft)]">
            {template.fields.length ? `${filled} of ${template.fields.length} filled` : ''} · Use
          </span>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Open in Word</Button>
          <Button onClick={() => toast('Draft created')}>Create Draft</Button>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <div className="min-w-0 flex-1 overflow-y-auto bg-white">
          <TemplateDocument template={template} values={values} />
        </div>
        <aside className="w-80 flex-none overflow-y-auto border-l border-[var(--cv-line)] bg-[var(--cv-panel)] p-4">
          <h3 className="mb-2 text-xs font-semibold tracking-wide text-[var(--cv-text-soft)] uppercase">
            Describe the deal
          </h3>
          <Textarea
            rows={3}
            placeholder="e.g. with Northwind Ltd, English law, three years, 450 seats"
            value={sentence}
            onChange={(e) => setSentence(e.target.value)}
          />
          <Button size="sm" className="mt-2 w-full" onClick={fillFromSentence}>
            Fill fields
          </Button>

          <div className="mt-5 flex items-center gap-2 text-xs text-[var(--cv-text-soft)]">
            <FileUp size={13} /> Or pick a document to fill from, Vault-style
          </div>
          <Button variant="outline" size="sm" className="mt-2 w-full">
            Choose a document…
          </Button>

          <h3 className="mt-6 mb-2 text-xs font-semibold tracking-wide text-[var(--cv-text-soft)] uppercase">Fields</h3>
          <div className="flex flex-col gap-2">
            {template.fields.map((f) => (
              <label key={f.key} className="block">
                <span className="mb-1 block text-xs font-medium text-[var(--cv-text-soft)]">{f.label}</span>
                <input
                  className="w-full rounded-md border border-[var(--cv-line)] bg-white px-2 py-1.5 text-[13px]"
                  placeholder={f.hint}
                  value={values[f.key] ?? ''}
                  onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                />
              </label>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
