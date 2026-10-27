// The pieces a request is drawn with, on the list and on its page (the
// reference's mxDue, mxReqStatusBtn, mxAttorneyBtn, mxChannel): when it is
// due, where it stands, who has it, and where it came from.
import { toast } from 'sonner'
import { INTAKE_STATUS, type IntakeRequest, type IntakeStatus } from '@/clavia/data/intake'
import { useIntakeStore } from '@/clavia/data/intakeStore'
import { Face } from '@/clavia/shared/Face'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import outlook from '@/assets/clavia/brand/outlook.svg'
import teams from '@/assets/clavia/brand/teams.svg'
import slack from '@/assets/clavia/brand/slack.svg'
import salesforce from '@/assets/clavia/brand/salesforce.svg'
import gmail from '@/assets/clavia/brand/gmail.svg'

export const LEGAL = [
  { name: 'Roger Bennett', role: 'General Counsel' },
  { name: 'Grace Coleman', role: 'Senior Counsel · Commercial' },
  { name: 'Matt Rivera', role: 'Counsel · Procurement' },
  { name: 'Aisha Rahman', role: 'Privacy Counsel' },
  { name: 'Elena Petrova', role: 'Senior Counsel · Corporate' },
  { name: 'James Whitfield', role: 'Counsel · Employment' },
  { name: 'Marcus Lee', role: 'Legal Operations' },
  { name: 'Nina Alvarez', role: 'Paralegal' },
]

const dayOf = (x: Date) => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime()
export const daysFrom = (iso: string) => Math.round((dayOf(new Date(iso)) - dayOf(new Date())) / 864e5)
export const isOpen = (r: IntakeRequest) => r.status !== 'done' && r.status !== 'cancelled'

/** Today, Tomorrow, Yesterday or the date; late in red, close in ink. */
export function Due({ iso, done }: { iso: string; done?: boolean }) {
  const diff = daysFrom(iso)
  const text = diff === 0 ? 'Today' : diff === 1 ? 'Tomorrow' : diff === -1 ? 'Yesterday' : new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })
  return <span className={`mx-due${!done && diff < 0 ? ' is-late' : !done && diff <= 1 ? ' is-soon' : ''}`}>{text}</span>
}

const CHANNEL: Record<string, { name: string; logo: string }> = {
  outlook: { name: 'Outlook', logo: outlook },
  teams: { name: 'Teams', logo: teams },
  slack: { name: 'Slack', logo: slack },
  salesforce: { name: 'Salesforce', logo: salesforce },
  gmail: { name: 'Gmail', logo: gmail },
}
export const channelOf = (r: IntakeRequest) => (r.source && CHANNEL[r.source]) || null
export const sourceName = (r: IntakeRequest) => channelOf(r)?.name ?? 'Manual'

export function Source({ r }: { r: IntakeRequest }) {
  const ch = channelOf(r)
  return (
    <span className="mx-srcc">
      {ch ? (
        <img src={ch.logo} alt="" />
      ) : (
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10.6 2.9l2.5 2.5L6 12.5 3 13l.5-3z" />
        </svg>
      )}
      {ch?.name ?? 'Manual'}
    </span>
  )
}

const StatusIc = ({ k }: { k: IntakeStatus }) => <span className="pb-st-ic" dangerouslySetInnerHTML={{ __html: INTAKE_STATUS[k].svg }} />

/** Where it stands, as a button that changes it and says so in Activity. */
export function StatusButton({ r, className = '', chev }: { r: IntakeRequest; className?: string; chev?: boolean }) {
  const update = useIntakeStore((s) => s.update)
  const log = useIntakeStore((s) => s.log)
  const st = INTAKE_STATUS[r.status]
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className={`pb-st mx-st mx-st-btn${className ? ` ${className}` : ''}`} type="button" style={{ '--st': st.color } as React.CSSProperties} onClick={(e) => e.stopPropagation()}>
          <StatusIc k={r.status} />
          {st.label}
          {chev && (
            <span className="rqp-stage-chev">
              <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4.5 6.5 8 10l3.5-3.5" />
              </svg>
            </span>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" onClick={(e) => e.stopPropagation()}>
        {(Object.keys(INTAKE_STATUS) as IntakeStatus[]).map((k) => (
          <DropdownMenuItem
            key={k}
            onSelect={() => {
              if (k === r.status) return
              update(r.id, (x) => void (x.status = k))
              log(r.id, { ev: 'status', what: `moved this to ${INTAKE_STATUS[k].label}` })
            }}
          >
            <span style={{ color: INTAKE_STATUS[k].color, display: 'grid' }} className="size-3.5" dangerouslySetInnerHTML={{ __html: INTAKE_STATUS[k].svg }} />
            {INTAKE_STATUS[k].label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Who has it, as a button that hands it to someone on legal. */
export function AssigneeButton({ r }: { r: IntakeRequest }) {
  const update = useIntakeStore((s) => s.update)
  const log = useIntakeStore((s) => s.log)
  const assign = (name: string | null) => {
    if (name === r.attorney) return
    update(r.id, (x) => {
      x.attorney = name
      if (name && x.status === 'new') x.status = 'progress'
    })
    log(r.id, { ev: 'assign', what: name ? `assigned this to ${name}` : 'unassigned this' })
    toast(name ? `${r.id} is with ${name}` : `${r.id} is unassigned`)
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button className="mx-atty" type="button" aria-haspopup="listbox" onClick={(e) => e.stopPropagation()}>
          {r.attorney ? <Face name={r.attorney} className="pb-av" /> : null}
          <span className="pb-owner-n">{r.attorney ?? 'Unassigned'}</span>
          <span className="mx-atty-chev">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4.5 6.5 8 10l3.5-3.5" />
            </svg>
          </span>
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" onClick={(e) => e.stopPropagation()}>
        <DropdownMenuLabel>Assign to</DropdownMenuLabel>
        {LEGAL.map((p) => (
          <DropdownMenuItem key={p.name} onSelect={() => assign(p.name)}>
            <Face name={p.name} className="pb-av" />
            <span className="flex flex-col">
              <span>{p.name}</span>
              <span className="text-xs opacity-60">{p.role}</span>
            </span>
          </DropdownMenuItem>
        ))}
        {r.attorney && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={() => assign(null)}>Unassign</DropdownMenuItem>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** A requester's face: their photo, or their initials (mx-ini). */
export const Person = ({ name, cls = 'pb-av mx-sb-av' }: { name: string; cls?: string }) => <Face name={name} className={`mx-ini ${cls}`} />
