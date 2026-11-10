// The canvas chrome's glyphs, shared by every viewer's header.

export const Ic = ({ d }: { d: string }) => (
  <svg className="ic" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: d }} />
)
// one button, two jobs: arrows out to take the window, arrows in to give it back
export const EXPAND_D = '<path d="M14 4.5h5.5V10"/><path d="M10 19.5H4.5V14"/><path d="M19.5 4.5l-7 7"/><path d="M4.5 19.5l7-7"/>'
export const CONTRACT_D = '<path d="M19.5 10H14V4.5"/><path d="M4.5 14H10v5.5"/><path d="M14 10l5.5-5.5"/><path d="M10 14l-5.5 5.5"/>'
export const CLOSE_D = '<path d="M6 6l12 12M18 6L6 18"/>'
export const BUBBLE = '<path d="M6.8 4.8h10.4a3 3 0 0 1 3 3v5.9a3 3 0 0 1-3 3h-5.1L8 20.2v-3.5H6.8a3 3 0 0 1-3-3V7.8a3 3 0 0 1 3-3z"/>'
export const PLAY = '<path d="M8 5.6a1 1 0 0 1 1.52-.85l8.1 5.4a1 1 0 0 1 0 1.7l-8.1 5.4A1 1 0 0 1 8 16.4z"/>'
export const ORG = '<path d="M3 20h18M5 20V5.2a1.2 1.2 0 0 1 1.2-1.2h7.6A1.2 1.2 0 0 1 15 5.2V20"/><path d="M15 20v-9h3.8A1.2 1.2 0 0 1 20 12.2V20"/><path d="M8 8h4M8 12h4M8 16h4"/>'

/** A playbook drawn as it is in the Playbooks list: a sheet of paper, ruled. */
export const PlaybookMark = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="4.6" y="1.9" width="14.8" height="20.2" rx="2.6" fill="#FCFCFB" stroke="#D8D3CC" strokeWidth="1" />
    <path d="M7.8 7.6h8.4M7.8 10.6h8.4M7.8 13.6h8.4" stroke="#DDD8D1" strokeWidth="1" strokeLinecap="round" />
  </svg>
)

/** A request drawn as the prototype's request artifact (proto:src/intake-ai.js KIND_ICON.request): a tray. */
export const RequestMark = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect x="3.4" y="4.4" width="17.2" height="15.2" rx="2.6" fill="#FCFCFB" stroke="#D8D3CC" strokeWidth="1" />
    <path d="M3.6 13.2h4.6l1.2 2.2h5.2l1.2-2.2h4.6" fill="none" stroke="#C9C3B9" strokeWidth="1" />
  </svg>
)
