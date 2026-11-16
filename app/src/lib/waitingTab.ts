// LB-863: a tab opened at a click, before the link it is for exists. A browser lets a click open a
// tab for a few seconds at most (Safari only during the click), and DocuSign's send page, a Word
// file or an Outlook draft is only known later. The tab opens on the request's own waiting page,
// /intake/<request key>/<docusign|word|outlook>, so its address bar shows this app and the page
// says what is coming, instead of an empty about:blank, and goes to the link once it is known.

import { appBase } from '@/lib/appBase'

/** What a waiting tab is opening; each has its own page under the request (App.tsx). */
export type WaitingFor = 'docusign' | 'word' | 'outlook'
export const WAITING_FOR: readonly WaitingFor[] = ['docusign', 'word', 'outlook']

export type WaitingTab = {
  /** points the tab at `url`; false when the browser refused the tab or it was closed since */
  go: (url: string) => boolean
  /** closes the tab: the call failed, and its reason is shown on the page that opened it */
  close: () => void
}

/** The waiting page for `what` under the request `requestKey` (RQ-1234), under the app's mount path. */
export const waitingPath = (what: WaitingFor, requestKey: string, base?: string) =>
  `${appBase(base)}/intake/${encodeURIComponent(requestKey)}/${what}`

/** Opens the waiting tab now, inside the click. Call it before anything is awaited. */
export function openWaitingTab(what: WaitingFor, requestKey: string): WaitingTab {
  const tab = typeof window !== 'undefined' ? window.open(waitingPath(what, requestKey), '_blank') : null
  if (tab) {
    try {
      // the page the tab goes to gets no handle back to this one
      tab.opener = null
    } catch {
      // a tab the browser keeps from this page still goes to the link below
    }
  }
  return {
    go: (url) => {
      if (!tab || tab.closed) return false
      tab.location.href = url
      return true
    },
    close: () => {
      try {
        tab?.close()
      } catch {
        // already gone
      }
    },
  }
}
