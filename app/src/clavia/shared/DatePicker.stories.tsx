// The date picker, on its own.
//
// It is anchored to a real element, so every story renders a button and opens the calendar
// under it — a popover has no meaningful "standing still" state, and a story that rendered
// one detached from an anchor would be showing something the app never draws.
import type { Meta, StoryObj } from '@storybook/react'
import { useRef, useState } from 'react'
import { DatePicker, monthGrid } from './DatePicker'

const meta: Meta = { title: 'Shared/DatePicker' }
export default meta

/** A button plus the calendar under it, which is how the request page uses it. */
function Harness({ initial, label }: { initial?: Date; label: string }) {
  const ref = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState<Date | undefined>(initial)
  return (
    <div style={{ display: 'grid', gap: 10, justifyItems: 'start' }}>
      <span className="rqd-l">{label}</span>
      <button ref={ref} className="pb-st mx-st mx-st-btn" type="button" onClick={() => setOpen((o) => !o)}>
        {value ? value.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Set a date'}
      </button>
      {open && ref.current && (
        <DatePicker anchor={ref.current} value={value} onClose={() => setOpen(false)} onPick={setValue} />
      )}
    </div>
  )
}

export const Empty: StoryObj = {
  name: 'Nothing chosen — opens on this month',
  render: () => <Harness label="Due" />,
}

export const Chosen: StoryObj = {
  name: 'A date chosen — opens on its month, filled',
  render: () => <Harness initial={new Date(2026, 10, 2)} label="Due" />,
}

export const SixRowMonth: StoryObj = {
  // the layout case worth looking at: a month needing six rows, and one beginning on a
  // Sunday, which is where a Monday-first grid goes wrong
  name: 'November 2026 — begins on a Sunday',
  render: () => <Harness initial={new Date(2026, 10, 15)} label="Due" />,
}

export const FarFromToday: StoryObj = {
  name: 'A past date — today’s ring and the chosen fill are different marks',
  render: () => <Harness initial={new Date(2025, 2, 9)} label="Expected close" />,
}

/**
 * The grid itself, with no popover — the one part worth seeing as data rather than as a
 * calendar. Useful when a month looks wrong and the question is whether the maths or the
 * styling is at fault.
 */
export const Grid: StoryObj = {
  name: 'monthGrid — the maths, as a table',
  render: () => {
    const g = monthGrid(2026, 10)
    return (
      <table style={{ borderCollapse: 'collapse', fontSize: 12 }}>
        <tbody>
          {Array.from({ length: 6 }, (_, w) => (
            <tr key={w}>
              {g.slice(w * 7, w * 7 + 7).map((d) => (
                <td
                  key={d.date.toISOString()}
                  style={{ border: '1px solid #DCE3E3', padding: '4px 8px', opacity: d.inMonth ? 1 : 0.4 }}
                >
                  {d.date.getDate()}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    )
  },
}
