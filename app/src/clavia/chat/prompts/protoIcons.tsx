// The prompt window's icons, path for path and stroke for stroke from the chat input prototype's
// own set (proto:chat-input-v1/chat-input.html "const G={").
const D = {
  lock: ['<rect x="5" y="10.5" width="14" height="9.5" rx="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>', 1.5],
  two: ['<circle cx="9" cy="9" r="3"/><path d="M3.5 19a5.5 5.5 0 0 1 11 0"/><circle cx="16.5" cy="9.5" r="2.5"/><path d="M15.5 14.2A4.8 4.8 0 0 1 21 19"/>', 1.5],
  bldg: ['<path d="M5 20.5V5.5A1.5 1.5 0 0 1 6.5 4h7A1.5 1.5 0 0 1 15 5.5v15M15 10h3.5a1.5 1.5 0 0 1 1.5 1.5v9M3.5 20.5h17M8.5 8h3M8.5 11.5h3M8.5 15h3"/>', 1.5],
  cv: ['<path d="m7 10 5 5 5-5"/>', 1.6],
  chevr: ['<path d="m9 6 6 6-6 6"/>', 1.6],
  back: ['<path d="M15 6l-6 6 6 6"/>', 1.7],
  x: ['<path d="M18 6 6 18M6 6l12 12"/>', 1.7],
  search: ['<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>', 1.7],
  up: ['<path d="M12 19V5M6 11l6-6 6 6"/>', 1.8],
  edit: ['<path d="M13.5 6.5l4 4M4.5 19.5l1-4.2L15.8 5a1.8 1.8 0 0 1 2.5 0l.7.7a1.8 1.8 0 0 1 0 2.5L8.7 18.5Z"/>', 1.6],
  bin: ['<path d="M4.5 6.5h15M9 6.5V5a1.5 1.5 0 0 1 1.5-1.5h3A1.5 1.5 0 0 1 15 5v1.5M6.5 6.5l.8 12.1a1.6 1.6 0 0 0 1.6 1.4h6.2a1.6 1.6 0 0 0 1.6-1.4l.8-12.1"/>', 1.6],
  pin: ['<path d="M12 15.5V20.5"/><path d="M8.5 4.2h7M9.6 4.2v5L7.3 12a.8.8 0 0 0-.2.5v1.4c0 .4.3.7.7.7h8.4c.4 0 .7-.3.7-.7v-1.4a.8.8 0 0 0-.2-.5l-2.3-2.8v-5"/>', 1.5],
  improve: [
    '<path d="M4 6.5h11M4 11h6M4 15.5h4"/><path d="M16.8 10.2c.4 2.9 1.5 4 4.4 4.4-2.9.4-4 1.5-4.4 4.4-.4-2.9-1.5-4-4.4-4.4 2.9-.4 4-1.5 4.4-4.4Z" stroke-linejoin="round"/>',
    1.6,
  ],
} as const

export type ProtoIconKey = keyof typeof D

export const GI = ({ k }: { k: ProtoIconKey }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={D[k][1]}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    dangerouslySetInnerHTML={{ __html: D[k][0] }}
  />
)
