// Settings › Intake › Routing rules: when a request comes in, from any channel, the first
// rule that fits decides who has it, how far Clavia goes on its own, and when it’s due.
//
// THE RULES STORE CODES AND THE SCREEN SHOWS LABELS. A condition holds `nda`, `ours`,
// `slack`, `marketing`; `conditionInWords` turns that into "Type is NDA" for reading, and
// nothing here ever writes a label back — the toggle and the due-days field change their
// own fields and leave `conditions` exactly as they were read.
//
// The reference's table (intake-rules.js mxRulesTable), LB-161: # · Rule · When · Assign
// to · Handled by · Due in · On, a "Rules N" tab and a search. Its row menu (Edit, Move,
// Delete) and opening a row have nothing behind them here, so they are left out; New Rule
// is shown, disabled, with the reason.
import { useState } from 'react'
import { toast } from 'sonner'
import {
  HANDLING_LABEL,
  conditionInWords,
  failureMessage,
  labelOf,
  personName,
  toPayload,
  usePeople,
  useRoutingRules,
  useUpdateRoutingRule,
  type RoutingRuleRow,
} from '@/data'
import PageHeader from '@/clavia/settings/PageHeader'
import { ListTable, type ListColumn } from '@/clavia/shared/ListPage'
import { Face } from '@/clavia/shared/Face'
import { ClaviaQuill } from '@/clavia/Quill'
import { NavIcon } from '@/clavia/icons'

const NO_NEW_RULE = 'Writing a rule here is not available yet.'

export default function RoutingRulesPage() {
  const { data: rules, loading, error } = useRoutingRules()
  const people = usePeople()
  // `assign_to` holds a platform user id; a cleared or unknown one names nobody
  const assignee = (r: RoutingRuleRow) => personName(people, r.assign_to)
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

  const list = rules ?? []
  const nameOf = (r: RoutingRuleRow) => r.name ?? r.rule_key
  // mxRuleWhen: the conditions in words, joined the way a rule reads them (all must fit)
  const whenOf = (r: RoutingRuleRow) => {
    const said = (r.conditions ?? []).map(conditionInWords).filter(Boolean)
    return said.length ? said.join(' and ') : 'Fits every request'
  }
  const handledBy = (r: RoutingRuleRow) => labelOf(HANDLING_LABEL, r.handling) || 'Handled by whoever picks it up'

  const columns: ListColumn<RoutingRuleRow>[] = [
    { key: 'n', label: '#', render: (r) => <span className="mx-req-id">{list.indexOf(r) + 1}</span>, sortValue: (r) => list.indexOf(r) },
    {
      key: 'name',
      label: 'Rule',
      render: (r) => <span className={`pb-row-name${r.on ? '' : ' is-off'}`}>{nameOf(r)}</span>,
      sortValue: (r) => nameOf(r).toLowerCase(),
    },
    { key: 'when', label: 'When', render: (r) => <span className="mx-rule-when">{whenOf(r)}</span>, sortValue: whenOf },
    {
      key: 'assign',
      label: 'Assign to',
      render: (r) => {
        const who = assignee(r)
        return who ? (
          <span className="mx-rule-who">
            <Face name={who} className="pb-av" />
            <span className="pb-owner-n">{who}</span>
          </span>
        ) : (
          <span className="mx-none">No one</span>
        )
      },
      sortValue: (r) => (assignee(r) ?? '~').toLowerCase(),
    },
    {
      key: 'handle',
      label: 'Handled by',
      render: (r) =>
        r.handling ? (
          <span className="mx-rule-h">
            {r.handling !== 'lawyer' && <ClaviaQuill tone="paper" className="mx-rule-q" />}
            <span className="mx-rule-ht">{handledBy(r)}</span>
          </span>
        ) : (
          <span className="mx-none">{handledBy(r)}</span>
        ),
      sortValue: (r) => r.handling ?? '~',
    },
    {
      key: 'due',
      label: 'Due in',
      render: (r) =>
        typeof r.due_days === 'number' ? (
          `${r.due_days} day${r.due_days === 1 ? '' : 's'}`
        ) : (
          <span className="mx-none">Not set</span>
        ),
      sortValue: (r) => (typeof r.due_days === 'number' ? r.due_days : Number.MAX_SAFE_INTEGER),
    },
    {
      key: 'on',
      label: 'On',
      render: (r) => (
        <button
          className="arep-sw mx-rule-sw"
          type="button"
          role="switch"
          aria-checked={r.on === true}
          aria-label={`Turn “${nameOf(r)}” ${r.on ? 'off' : 'on'}`}
          disabled={busy === r.id}
          onClick={(e) => {
            e.stopPropagation()
            void setOn(r, !(r.on === true))
          }}
        >
          <span className="arep-knob" aria-hidden="true" />
        </button>
      ),
      sortValue: (r) => (r.on ? 0 : 1),
    },
  ]

  return (
    <div className="sx-page">
      <PageHeader
        title="Routing rules"
        line="When a request comes in, from any channel, the first rule that fits decides who has it, how far Clavia goes on its own, and when it’s due."
        action={
          // a disabled button shows no tooltip of its own, so the reason sits on its wrapper
          <span title={NO_NEW_RULE}>
            <button className="btn btn--primary pb-new" type="button" disabled>
              <NavIcon name="plus" className="ico ico-14" />
              New Rule
            </button>
          </span>
        }
      />
      <section className="sx-sec is-first">
        <div className="mx-rules">
          <ListTable
            label="Routing rules"
            allLabel="Rules"
            items={list}
            getId={(r) => r.id}
            columns={columns}
            tabs={[]}
            searchPlaceholder="Search routing rules"
            searchText={(r) => [nameOf(r), whenOf(r), assignee(r) ?? '', handledBy(r)].join(' ')}
            defaultSort={{ key: 'n', dir: 1 }}
            // a narrow window: Rule, Assign to and Handled by narrow with an ellipsis, so Due in
            // and On stay in the card (LB-273)
            shrinkTo={96}
            cols="34px minmax(120px, 1fr) minmax(200px, 2.2fr) minmax(140px, 1fr) minmax(170px, 1fr) minmax(64px, 1fr) 44px 28px"
            loading={loading}
            errorLabel={error ? 'The routing rules could not be loaded. Try again in a moment.' : undefined}
            emptyTitle="No rules yet"
            emptyLabel="Until one is on, a new request waits in Intake for someone to pick it up."
          />
        </div>
      </section>
    </div>
  )
}
