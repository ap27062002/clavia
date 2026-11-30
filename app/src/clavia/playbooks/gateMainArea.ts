// A page drawn WHERE the conversation would be — the playbook chat gate, the no-access page, the
// loader that says it is opening the chat, the page that says the chat could not be checked — used
// to be the thing pushed off screen on a narrow window: below 1000px clavia.css gives the canvas
// the whole main area and the conversation's column no width at all, so the gate's own heading,
// sentence and Clone (the only control it offers) sat at 0 pixels behind the docked side view
// (Atlas LB-1418, QA run 2026-11-28).
//
// Engineering decided it on 2026-11-30 (Harshal Kotti): below 1000 px, while the chat shows the
// gate, the conversation takes the whole main area and the side view steps aside. Every such page
// says so on `.main` for as long as it is showing (`data-gate="on"`), and the media rule gives that
// flag the conversation the whole main area and the docked panel no width. The ordinary
// conversation keeps today's behaviour: the canvas still covers it below 1000 px.
//
// More than one page may hold it at once — the gate's loader hands over to the thread's own, which
// hands over to the page that says the chat could not be checked — so the flag counts its holders
// rather than letting the first page to leave take it off a page still on screen.
import { useLayoutEffect } from 'react'

/** Put the flag on `.main`, or take it off. Split out so it can be read and tested on its own. */
export function gateMain(main: HTMLElement | null, on: boolean): void {
  if (!main) return
  if (on) main.dataset.gate = 'on'
  else delete main.dataset.gate
}

/** The Shell's `.main`, the one element the flag goes on (as ChatComments marks it for its pane). */
const shellMain = () =>
  typeof document === 'undefined' ? null : document.querySelector<HTMLElement>('.cv-app .main')

let holders = 0

/** Keep the conversation the whole main area while the calling page is showing. */
export function useGateHoldsMainArea(on: boolean): void {
  useLayoutEffect(() => {
    if (!on) return
    holders += 1
    gateMain(shellMain(), true)
    return () => {
      holders -= 1
      gateMain(shellMain(), holders > 0)
    }
  }, [on])
}
