import { useState } from 'react'
import { SEED_RULES, HANDLE_LABEL } from '@/clavia/data/settings'
import PageHeader from '@/clavia/settings/PageHeader'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'

export default function RoutingRulesPage() {
  const [rules, setRules] = useState(SEED_RULES)

  return (
    <div>
      <PageHeader
        title="Routing rules"
        line="When a request comes in, from any channel, the first rule that fits decides who has it, how far Clavia goes on its own, and when it’s due."
        action={<Button variant="outline">New Rule</Button>}
      />
      <div className="px-8 py-6">
        <div className="divide-y divide-[var(--cv-line)] rounded-lg border border-[var(--cv-line)]">
          {rules.map((r) => (
            <div key={r.id} className="flex items-center gap-3 px-4 py-3">
              <Switch
                checked={r.on}
                onCheckedChange={(v) => setRules((all) => all.map((x) => (x.id === r.id ? { ...x, on: v } : x)))}
              />
              <div className="min-w-0 flex-1">
                <div className="text-[13.5px] font-medium text-[var(--cv-text)]">{r.name}</div>
                <div className="text-xs text-[var(--cv-text-soft)]">{r.when}</div>
                <div className="mt-0.5 text-xs text-[var(--cv-text-soft)]">
                  {r.assign ? `${r.assign} has it · ` : ''}
                  {HANDLE_LABEL[r.handle]} · due in {r.dueIn} working day{r.dueIn === 1 ? '' : 's'}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
