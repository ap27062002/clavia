// Settings › Intake › Routing rules: when a request comes in, from any channel, the first
// rule that fits decides who has it, how far Clavia goes on its own, and when it’s due.
//
// THE RULES STORE CODES AND THE SCREEN SHOWS LABELS. A condition holds `nda`, `ours`,
// `slack`, `marketing`; `conditionInWords` turns that into "Type is NDA" for reading, and
// nothing here ever writes a label back — the toggle and the due-days field change their
// own fields and leave `conditions` exactly as they were read.
import { useState } from 'react'
import { toast } from 'sonner'
import {
  HANDLING_LABEL,
  conditionInWords,
  failureMessage,
  labelOf,
  memberName,
  toPayload,
  useMemberIndex,
  useRoutingRules,
  useUpdateRoutingRule,
  type RoutingRuleRow,
} from '@/data'
import PageHeader from '@/clavia/settings/PageHeader'
import { Switch } from '@/components/ui/switch'

export default function RoutingRulesPage() {
  const { data: rules, loading, error } = useRoutingRules()
  const index = useMemberIndex()
  const updateRule = useUpdateRoutingRule()
  const [busy, setBusy] = useState<string | null>(null)

  const setOn = async (rule: RoutingRuleRow, on: boolean) => {
    setBusy(rule.id)
    try {
      // The whole row goes back, conditions and their CODES untouched.
      await updateRule(rule.id, { ...toPayload(rule), on })
      toast.success(on ? `“${rule.name ?? rule.rule_key}” is on.` : `“${rule.name ?? rule.rule_key}” is off.`)
    } catch (failure) {
      toast.error(failureMessage(failure, 'This rule could not be changed.'))
    } finally {
      setBusy(null)
    }
  }

  return (
    <div>
      <PageHeader
        title="Routing rules"
        line="When a request comes in, from any channel, the first rule that fits decides who has it, how far Clavia goes on its own, and when it’s due."
      />
      <div className="px-8 py-6">
        {error ? (
          <p className="text-sm text-[var(--cv-text-soft)]">The routing rules could not be loaded. Try again in a moment.</p>
        ) : loading ? (
          <p className="text-sm text-[var(--cv-text-soft)]">Loading the routing rules…</p>
        ) : (rules ?? []).length === 0 ? (
          <p className="text-sm text-[var(--cv-text-soft)]">
            No rule yet. Until one is on, a new request waits in Intake for someone to pick it up.
          </p>
        ) : (
          <div className="divide-y divide-[var(--cv-line)] rounded-lg border border-[var(--cv-line)]">
            {(rules ?? []).map((rule) => {
              const assignee = memberName(index, rule.assign_to)
              const said = (rule.conditions ?? []).map(conditionInWords).filter(Boolean)
              return (
                <div key={rule.id} className="flex items-center gap-3 px-4 py-3">
                  <Switch
                    checked={rule.on === true}
                    disabled={busy === rule.id}
                    aria-label={`Turn “${rule.name ?? rule.rule_key}” ${rule.on ? 'off' : 'on'}`}
                    onCheckedChange={(v) => void setOn(rule, v)}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-[13.5px] font-medium text-[var(--cv-text)]">{rule.name ?? rule.rule_key}</div>
                    <div className="text-xs text-[var(--cv-text-soft)]">
                      {said.length ? said.join(' · ') : 'Fits every request'}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--cv-text-soft)]">
                      {assignee ? `${assignee} has it · ` : ''}
                      {labelOf(HANDLING_LABEL, rule.handling) || 'Handled by whoever picks it up'}
                      {typeof rule.due_days === 'number'
                        ? ` · due in ${rule.due_days} working day${rule.due_days === 1 ? '' : 's'}`
                        : ''}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
