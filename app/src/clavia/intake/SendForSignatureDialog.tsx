// Send for signature (LB-286, LB-616): opened from "Select docs for signature" in the request
// header or from Send for Signature in a document's ⋯ menu. LB-616 changed the flow: the dialog
// picks the documents that go together as one envelope — each at the version that goes, Add
// document under them — and nothing else. Its button makes the envelope as a DocuSign draft with
// those documents on it and opens the draft in a new tab, where legal adds the signers, places
// the fields and sends it. Nobody is emailed from here.
//
// The rules it keeps are in ./sendSignature.ts; the call itself is `useDocuSignHandoff`
// (`Legal Intake | DocuSign`, `op: "handoff"`).
//
// LB-559: while the draft is made, the working card stands in the dialog's place; a failure turns
// its step red, with Try again (the same call) and Close (back to the dialog, picks as they were).
// LB-571 (2026-11-17): once the draft is made the card is held 400ms and faded 250ms before the
// dialog goes, as the prototype's leave() does.
import { useEffect, useMemo, useRef, useState } from 'react'
import type { IntakeDocument } from '@/clavia/data/intake'
import ClaviaDialog from '@/clavia/shared/ClaviaDialog'
import { RunCard } from '@/clavia/shared/WorkingCard'
import { WAIT, draftWork, samePicks, type Work } from '@/clavia/shared/waitCards'
import { toast } from 'sonner'
import { EnvelopeAlreadyOut, openDocuSignTab, type DocuSignTab } from '@/data/signing'
import { FINISH_GONE_MS, runWork, type WorkRun } from '@/clavia/shared/workingSteps'
import { ListFrom } from '@/clavia/shared/Menus'
import { Tile, extOf } from '@/clavia/shared/cells'
import { pbWhen } from '@/clavia/data/pbFormat'
import {
  type SignatureDoc,
  DOCUSIGN_LINK_LIFE_MS,
  draftBlock,
  draftLabel,
  draftReadySaid,
  draftSaid,
  isSendable,
  openCommentsWarning,
  pickedVersion,
  numberAt,
  sendableVersion,
  sendableVersions,
  shownNumber,
} from './sendSignature'

const X = (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
)
const CHEV = (
  <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="m4.5 6.5 3.5 3.5 3.5-3.5" />
  </svg>
)
const TRASH = (
  <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 4.5h10M6.5 4.5V3h3v1.5M4.5 4.5l.6 8.5h5.8l.6-8.5" />
  </svg>
)
const PLUS = (
  <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <path d="M8 3.5v9M3.5 8h9" />
  </svg>
)

const versionsSaid = (n: number) => (n === 1 ? '1 version' : `${n} versions`)

type Menu = { kind: 'add' | 'doc' | 'ver'; at: number; anchor: HTMLElement } | null

/**
 * LB-620: points the tab opened at the click at DocuSign's send page. When the browser refused that
 * tab, the link goes on a toast instead, which the person's own click always opens; it works once
 * and for 10 minutes, so the toast goes after 9 and after its one click.
 */
export function showDocuSign(tab: DocuSignTab, url: string) {
  if (tab.go(url)) toast.success(draftSaid)
  else
    toast.success(draftReadySaid, {
      duration: DOCUSIGN_LINK_LIFE_MS,
      action: { label: 'Open DocuSign', onClick: () => window.open(url, '_blank', 'noopener') },
    })
}

export default function SendForSignatureDialog({
  requestKey,
  docs,
  start,
  openComments,
  connected,
  short,
  onSend,
  onClose,
}: {
  /** every document on the request */
  docs: IntakeDocument[]
  /** what is picked when it opens (`firstPick`) */
  start: SignatureDoc[]
  /** how many comments are still open on a document */
  openComments: (docId: string) => number
  /** false while this app has no way to send with that service */
  connected: boolean
  short: (d: IntakeDocument) => string
  /** hands the documents to DocuSign and answers its prepare page's address */
  onSend: (picked: SignatureDoc[]) => Promise<string>
  onClose: () => void
  /** the request's key (RQ-1234): DocuSign's tab waits on its page until the draft exists (LB-863) */
  requestKey: string
}) {
  const [chosen, setPicked] = useState<SignatureDoc[]>(start)
  const [menu, setMenu] = useState<Menu>(null)
  // the working card's run while the send goes, or after it failed (LB-559)
  const [run, setRun] = useState<WorkRun | null>(null)
  const sending = run != null && run.failed == null
  // the card's words, fixed as the send begins: the documents read again after it are no
  // longer sendable, and the card must still name what went
  const [work, setWork] = useState<Work | null>(null)
  // what the card says went, so Try again can tell if the documents have moved on since
  const sentPicks = useRef<SignatureDoc[]>([])
  // the provider sent the envelope before the send failed: no Try again, it would send a second
  const [alreadyOut, setAlreadyOut] = useState(false)
  const hold = useRef<ReturnType<typeof setTimeout>>(undefined)
  useEffect(() => () => clearTimeout(hold.current), [])

  const byId = useMemo(() => new Map(docs.map((d) => [d.id, d])), [docs])
  // checked again each time the documents are read: one sent, signed or removed meanwhile drops
  // out, and each goes at the version legal picked while the document still has it (LB-595)
  const picked = chosen.flatMap((p) => {
    const d = byId.get(p.docId)
    const v = d && isSendable(d) ? pickedVersion(d, p) : null
    return v != null ? [{ docId: p.docId, v, latest: p.latest }] : []
  })
  const free = docs.filter((d) => isSendable(d) && !picked.some((p) => p.docId === d.id))
  const block = draftBlock({ docs: picked, connected })
  const warning = openCommentsWarning(picked.map((p) => ({ name: byId.get(p.docId) ? short(byId.get(p.docId)!) : '', open: openComments(p.docId) })))

  const send = async (close: () => void, after?: WorkRun) => {
    if (block || sending) return
    if (!after) {
      sentPicks.current = picked
      setAlreadyOut(false)
      setWork(draftWork(picked.map((p) => ({ name: byId.get(p.docId) ? short(byId.get(p.docId)!) : '', v: shownNumber(byId.get(p.docId)!, p.v) }))))
    }
    // DocuSign's tab opens now, inside the click, and goes to DocuSign once the draft exists; this
    // page stays where it is and shows the steps, and a failed handoff closes the tab (LB-620)
    const tab = openDocuSignTab(requestKey)
    let url = ''
    const end = await runWork(
      async () => {
        url = await onSend(picked)
      },
      setRun,
      {
        count: 3,
        beatMs: WAIT.sign.beatMs,
        after,
        why: (e) => {
          if (e instanceof EnvelopeAlreadyOut) setAlreadyOut(true)
          return e instanceof Error && e.message ? e.message : 'The documents could not be handed to DocuSign.'
        },
      },
    )
    if (!end.done) return tab.close()
    showDocuSign(tab, url)
    // every step ticked, held and faded (the card's own leave), then the dialog goes
    hold.current = setTimeout(close, FINISH_GONE_MS)
  }

  // Try again is the send the card names: if the documents moved on since, or it can no longer
  // go, the form comes back to show why, and nothing is sent
  const tryAgain = (close: () => void, failed: WorkRun) => {
    if (block || !samePicks(sentPicks.current, picked)) {
      toast.error('The documents changed since this send. Check them and send again.')
      setRun(null)
      return
    }
    void send(close, failed)
  }

  const docRow = (p: SignatureDoc, i: number) => {
    const d = byId.get(p.docId)
    if (!d) return null
    return (
      <div className="sig-doc" key={p.docId}>
        <Tile kind="file" ext={extOf(d.title)} />
        <button
          className="sig-doc-pick"
          type="button"
          aria-label="Choose another document"
          disabled={!free.length}
          onClick={(e) => setMenu({ kind: 'doc', at: i, anchor: e.currentTarget })}
        >
          <span className="sig-doc-n">{short(d)}</span>
          {free.length > 0 && <span className="sig-chev">{CHEV}</span>}
        </button>
        <button className="sig-ver" type="button" aria-label={`Version ${shownNumber(d, p.v)}`} onClick={(e) => setMenu({ kind: 'ver', at: i, anchor: e.currentTarget })}>
          v{shownNumber(d, p.v)}
          <span className="sig-chev">{CHEV}</span>
        </button>
        {picked.length > 1 && (
          <button className="sig-icon" type="button" aria-label={`Remove ${short(d)}`} title="Remove" onClick={() => setPicked((xs) => xs.filter((x) => x.docId !== p.docId))}>
            {TRASH}
          </button>
        )}
      </div>
    )
  }

  return (
    <ClaviaDialog label="Send for signature" className="mx-rqf sig-dlg" onClose={onClose} busy={sending}>
      {(close) =>
        run && work ? (
          <>
            <header className="mx-rqf-head">
              <h2 className="pb-dlg-t">Send for signature</h2>
              {!sending && (
                <button className="pbv-icon mx-rqf-x" type="button" aria-label="Close" onClick={close}>
                  {X}
                </button>
              )}
            </header>
            <div className="mx-rqf-body sig-body sig-run">
              <RunCard
                work={work}
                run={run}
                beatMs={WAIT.sign.beatMs}
                slow={WAIT.sign.slow}
                onRetry={alreadyOut ? undefined : () => tryAgain(close, run)}
                onClose={alreadyOut ? close : () => setRun(null)}
                actionsEnd
              />
            </div>
          </>
        ) : (
        <>
          <header className="mx-rqf-head">
            <h2 className="pb-dlg-t">Send for signature</h2>
            <button className="pbv-icon mx-rqf-x" type="button" aria-label="Close" onClick={close}>
              {X}
            </button>
          </header>
          <div className="mx-rqf-body sig-body">
            <section className="sig-sec">
              <span className="sig-h">Documents</span>
              <div className="sig-box">
                {picked.map(docRow)}
                {free.length > 0 ? (
                  <button className="sig-add" type="button" onClick={(e) => setMenu({ kind: 'add', at: -1, anchor: e.currentTarget })}>
                    {PLUS}
                    Add document
                  </button>
                ) : (
                  !picked.length && <p className="sig-none">Every document on this request is out for signature or signed already.</p>
                )}
              </div>
              {warning && <p className="sig-warn">{warning}</p>}
            </section>

            <p className="sig-next">DocuSign opens in a new tab with these documents on a draft envelope. Add the signers there, place the fields and send it.</p>
          </div>
          <footer className="mx-rqf-foot sig-foot">
            <span className="sig-why">{block ?? ''}</span>
            <button className="pb-btn" type="button" onClick={close} disabled={sending}>
              Cancel
            </button>
            <button
              className="pb-btn pb-btn--primary"
              type="button"
              disabled={!!block || sending}
              title={block ?? undefined}
              onClick={() => void send(close)}
            >
              {draftLabel(picked.length)}
            </button>
          </footer>

          {menu?.kind === 'add' || menu?.kind === 'doc' ? (
            <ListFrom
              anchor={menu.anchor}
              label="Documents"
              ruled={false}
              onClose={() => setMenu(null)}
              rows={free.map((d) => ({
                key: d.id,
                on: false,
                lead: <Tile kind="file" ext={extOf(d.title)} />,
                name: short(d),
                sub: versionsSaid(d.versions.length),
                run: () =>
                  setPicked((xs) =>
                    menu.kind === 'add'
                      ? [...xs, { docId: d.id, v: sendableVersion(d)!, latest: true }]
                      : xs.map((x) => (x.docId === picked[menu.at]?.docId ? { docId: d.id, v: sendableVersion(d)!, latest: true } : x)),
                  ),
              }))}
            />
          ) : null}
          {menu?.kind === 'ver' &&
            (() => {
              const p = picked[menu.at]
              const d = p && byId.get(p.docId)
              if (!p || !d) return null
              return (
                <ListFrom
                  anchor={menu.anchor}
                  label="Which version"
                  ruled={false}
                  onClose={() => setMenu(null)}
                  // every version may go, comparisons too, newest first (legal-request.r.a-send-offers-every-version);
                  // one already out for signature or signed is not offered again (PM ruling 5: the lock is that version's)
                  rows={d.versions
                    .flatMap((v, i) => {
                      const n = numberAt(d, i)
                      if (!sendableVersions(d).includes(n)) return []
                      return [{
                        key: String(n),
                        on: p.v === n,
                        lead: <span className="rqp-ver-v">v{shownNumber(d, n)}</span>,
                        name: v.name,
                        sub: [v.by, v.when ? pbWhen(v.when) : ''].filter(Boolean).join(' · '),
                        run: () => setPicked((xs) => xs.map((x) => (x.docId === p.docId ? { docId: x.docId, v: n } : x))),
                      }]
                    })
                    .reverse()}
                />
              )
            })()}
        </>
        )
      }
    </ClaviaDialog>
  )
}
