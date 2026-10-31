// The request beside its conversation (the reference's rqRender): a few lines
// of summary, the fields legal reads first, where each fact came from, what is
// still needed — and Submit, which sends it.
import type { ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { useChatStore } from '@/clavia/chat/chatStore'
import { useDraftStore } from '@/clavia/intake/draftStore'
import { WHAT, needsDoc, ready } from '@/clavia/intake/requestDraft'
import { Face } from '@/clavia/shared/Face'
import { SIGNED_IN_UNKNOWN, useSignedInName } from '@/data/signedInName'
import { Tile, extOf } from '@/clavia/shared/cells'
import salesforce from '@/clavia/icons/brand/salesforce.svg'

const REG_IC = '<path d="M4 20.5h16M5.5 20.5V10M18.5 20.5V10M9.5 20.5V10M14.5 20.5V10M3.5 10h17L12 3.5z"/>'
const Ic = ({ d, size = 16 }: { d: string; size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
)
const fmt = (iso: string) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

/** The Submit button the panel's header carries. */
export function SubmitButton({ draftId, threadId }: { draftId: string; threadId: string }) {
  const st = useDraftStore((s) => s.drafts[draftId])
  const ask = useChatStore((s) => s.ask)
  const navigate = useNavigate()
  if (!st) return null
  return (
    <button
      className={`xp-btn rqa-submit${st.done ? ' is-done' : ''}`}
      type="button"
      disabled={!st.done && !ready(st.d)}
      onClick={() => (st.done ? navigate(`/intake/${st.done}`) : ask(threadId, 'Submit the request'))}
    >
      {st.done && (
        <span className="rqa-submit-ic">
          <Ic d='<path d="m5.5 12.5 4 4 9-9.5"/>' size={13} />
        </span>
      )}
      {st.done ? `Open ${st.done}` : 'Submit Request'}
    </button>
  )
}

export default function RequestArtifact({ draftId }: { draftId: string }) {
  const st = useDraftStore((s) => s.drafts[draftId])
  const me = useSignedInName()
  if (!st) return <div className="pbv-gone">This request draft is gone.</div>
  const { d, done } = st
  // only a real name has a first name to take: `SIGNED_IN_UNKNOWN` is a label, and its own
  // first word ('Signed') would read as somebody called Signed in the summary below.
  const first = me === SIGNED_IN_UNKNOWN ? me : me.split(' ')[0]!

  if (!d.type)
    return (
      <div className="rqart">
        <div className="rqb-empty">
          <div className="rqb-ghost">
            {['w60', 'w90', 'w75', 'w40', 'w85', 'w55'].map((w) => (
              <i key={w} className={w} />
            ))}
          </div>
          <b>Your request takes shape here</b>
          <p>As you talk, the details fill in: who it is with, the deal, the dates, and what legal still needs.</p>
        </div>
      </div>
    )

  const reg = d.co && d.co.reg !== 'You'
  const sf = !!d.dealInfo?.stage
  const regMark = () =>
    reg ? (
      <span className="rqb-src" title={`From ${d.co!.regSay === 'the public register' ? 'the public register' : d.co!.reg}`}>
        <Ic d={REG_IC} size={12} />
      </span>
    ) : null
  const sfMark = () => (
    <span className="rqb-src" title="From Salesforce">
      <img src={salesforce} alt="" />
    </span>
  )
  const row = (label: string, val: ReactNode | null | undefined, src?: ReactNode) => (
    <div key={label} className={`rqd-c rqb-row${val == null ? ' is-wait' : ''}`}>
      <span className="rqd-l">{label}</span>
      <span className="rqd-v">
        {val ?? 'Empty'}
        {val != null && src}
      </span>
    </div>
  )
  const sec = (title: string, rows: ReactNode[]) => (
    <section className="rqv">
      <h3 className="rqv-h">{title}</h3>
      <div className="rqv-rows">{rows.filter(Boolean)}</div>
    </section>
  )
  const due = d.due && d.dueSaid ? fmt(d.due) : null
  const summary = `${first} needs ${WHAT[d.type] ?? 'help'}${d.co ? ` with ${d.co.legal}` : d.counterparty ? ` with ${d.counterparty}` : ''}${d.purpose ? `, for ${d.purpose.replace(/^\w/, (c) => c.toLowerCase())}` : ''}${d.deal ? `, as part of the ${d.deal} deal` : ''}${due ? `, by ${due}` : ''}.`
  const tplName = d.type === 'NDA' ? (/one-way/i.test(d.ndaKind ?? '') ? 'One-way NDA' : 'Mutual NDA') : null

  return (
    <div className="rqart">
      <article className="rqb-page">
        {done && st.self ? (
          <div className="rqa-status">
            <span className="rqa-status-dot" />
            {done} · out for signature · resolved by Clavia
          </div>
        ) : done ? (
          <div className="rqa-status">
            <span className="rqa-status-dot" />
            Submitted as {done} · with legal
          </div>
        ) : (
          <div className="rqa-status is-draft">
            <span className="rqa-status-dot" />
            Draft · not sent to legal yet
          </div>
        )}
        <h2 className="rqb-title">{d.title ?? 'New request'}</h2>
        <p className="rqb-sum">{summary}</p>
        {sec('Request', [
          row('Type', d.type),
          row('Needed by', due),
          row('Priority', d.urgent ? 'Urgent' : 'Normal'),
          d.type === 'NDA' ? row('Kind', d.ndaKind ?? null) : null,
          d.type === 'NDA' ? row('Purpose', d.purpose ?? null) : null,
          ['NDA', 'Drafting'].includes(d.type)
            ? row('Starts from', d.paper === 'theirs' ? `${d.counterparty ?? 'Their'}’s paper` : d.paper === 'ours' ? (tplName ? `Our ${tplName} template` : 'Our template') : null)
            : null,
          d.files.length
            ? row(
                'Documents',
                <span className="rqb-files rqb-files--v">
                  {d.files.map((f) => (
                    <span key={f} className="rqb-file">
                      <Tile kind="file" ext={extOf(f)} />
                      {f}
                    </span>
                  ))}
                </span>,
              )
            : null,
        ])}
        {d.type !== 'Advice' &&
          sec('Counterparty', [
            row('Name', d.co?.legal ?? d.counterparty ?? null, regMark()),
            d.co?.kind ? row('Company type', d.co.kind, regMark()) : null,
            d.co?.no ? row('Company no.', d.co.no.replace(/^(Company no\.|File no\.|Licence no\.|NIPC)\s*/i, ''), regMark()) : null,
            d.co?.addr ? row('Registered office', d.co.addr, regMark()) : null,
            d.contact
              ? row(
                  'Contact',
                  <span className="rqv-who">
                    <Face name={d.contact.name} className="mx-ini pb-av rqv-av" />
                    <span className="rqv-main">{d.contact.name}</span>
                  </span>,
                  sfMark(),
                )
              : null,
          ])}
        {(d.deal || (d.counterparty && d.type !== 'Advice' && !d.noDeal)) &&
          sec('Deal', [
            row('Deal', d.deal ?? null, sf ? sfMark() : null),
            d.dealInfo?.value && d.dealInfo.value !== '—' ? row('Value', d.dealInfo.value, sfMark()) : null,
            d.dealInfo?.stage ? row('Stage', d.dealInfo.stage, sfMark()) : null,
            d.dealInfo?.close ? row('Expected close', d.dealInfo.close, sfMark()) : null,
            d.dealInfo?.owner
              ? row(
                  'Owner',
                  <span className="rqv-who">
                    <Face name={d.dealInfo.owner} className="mx-ini pb-av rqv-av" />
                    {d.dealInfo.owner}
                  </span>,
                  sfMark(),
                )
              : null,
          ])}
        {!done && needsDoc(d) && (
          <section className="rqb-need">
            <span className="rqb-need-ic">
              <Ic d='<path d="M20.5 11.5 12.6 19.4a5 5 0 0 1-7.1-7.1l8-8a3.3 3.3 0 0 1 4.7 4.7l-8 8a1.7 1.7 0 0 1-2.4-2.4l7.3-7.3"/>' size={15} />
            </span>
            <span className="rqb-need-t">
              <b>Attach {d.counterparty ? `${d.counterparty}’s` : 'their'} draft</b>
              <span>The one thing legal needs before you can submit. Everything else is optional.</span>
            </span>
          </section>
        )}
      </article>
    </div>
  )
}
