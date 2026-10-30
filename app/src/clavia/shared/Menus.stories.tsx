// The house menu surfaces, on their own.
//
// All of these are anchored popovers, so every story renders a real button and opens the
// surface under it. A popover has no meaningful detached state, and a story that drew one
// without an anchor would be showing something the app never draws.
import type { Meta, StoryObj } from '@storybook/react'
import { useRef, useState } from 'react'
import { TextMenu } from './Menus'

const meta: Meta = { title: 'Shared/Menus' }
export default meta

/** A value plus the editor over it, which is how the Details tab and the document menu use it. */
function TextHarness({
  initial,
  label,
  placeholder,
  multiline,
  busy,
}: {
  initial?: string
  label: string
  placeholder?: string
  multiline?: boolean
  busy?: boolean
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState(initial)
  return (
    <div style={{ display: 'grid', gap: 10, justifyItems: 'start' }}>
      <span className="rqd-l">{label}</span>
      <button ref={ref} className="rqd-v is-act" type="button" onClick={() => setOpen((o) => !o)}>
        {value || <span style={{ opacity: 0.5 }}>Not set</span>}
      </button>
      {open && ref.current && (
        <TextMenu
          anchor={ref.current}
          value={value}
          label={label}
          placeholder={placeholder}
          multiline={multiline}
          busy={busy}
          onClose={() => setOpen(false)}
          onSave={setValue}
        />
      )}
    </div>
  )
}

export const TextMenuFilled: StoryObj = {
  name: 'TextMenu — a value already set',
  render: () => <TextHarness initial="Acme Holdings Ltd" label="Counterparty name" />,
}

export const TextMenuEmpty: StoryObj = {
  // Save must stay disabled until something is typed: the automations refuse an empty value
  // with "the new title is empty", and a round trip to learn that is a round trip wasted.
  name: 'TextMenu — nothing set yet, Save disabled until typed',
  render: () => <TextHarness label="Governing law" placeholder="Which law governs it" />,
}

export const TextMenuMultiline: StoryObj = {
  name: 'TextMenu — multiline, for a genuinely long value',
  render: () => (
    <TextHarness
      initial="1 Fetter Lane, London EC4A 1BR, United Kingdom"
      label="Registered office"
      multiline
    />
  ),
}

export const TextMenuBusy: StoryObj = {
  // The box goes read-only with the button while the call runs
  // (dec.2026-10-29.one-call-at-a-time-per-control), so a second Enter cannot start a second
  // write — the same rule the composer and the status control follow.
  name: 'TextMenu — saving, the box is read-only too',
  render: () => <TextHarness initial="Acme Holdings Ltd" label="Counterparty name" busy />,
}
