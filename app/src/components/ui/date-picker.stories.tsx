import type { Meta, StoryObj } from '@storybook/react'
import { useRef, useState } from 'react'

import { Button } from '@/components/ui/button'
import { Field } from '@/components/ui/field'
import { monthGrid, YEAR_PAGE, yearPage } from './calendar'
import { DatePicker } from './date-picker'

const meta: Meta = {
  title: 'UI/DatePicker',
  parameters: { docs: { description: { component: 'A calendar that opens under a button. Hover, focus and keyboard paging are live: press the month heading to zoom out to months and years.' } } },
}
export default meta

const show = (d?: Date) =>
  d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Set a date'

type HarnessProps = {
  initial?: Date
  label: string
  disabledReason?: string
  error?: string
  clearable?: boolean
  width?: number
}

function Harness({ initial, label, disabledReason, error, clearable, width }: HarnessProps) {
  const ref = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState<Date | undefined>(initial)
  return (
    <div style={{ width }}>
      <Field label={label} error={error}>
        <Button
          ref={ref}
          variant="outline"
          className="w-full justify-start"
          disabledReason={disabledReason}
          onClick={() => setOpen((o) => !o)}
        >
          {show(value)}
        </Button>
      </Field>
      {open && ref.current && (
        <DatePicker
          anchor={ref.current}
          value={value}
          onPick={setValue}
          onClose={() => setOpen(false)}
          onClear={clearable ? () => setValue(undefined) : undefined}
        />
      )}
    </div>
  )
}

export const Empty: StoryObj = {
  name: 'Nothing chosen',
  render: () => <Harness label="Due date" />,
}

export const Chosen: StoryObj = {
  name: 'A date chosen, with Clear',
  render: () => <Harness label="Due date" initial={new Date(2026, 10, 2)} clearable />,
}

export const SixRowMonth: StoryObj = {
  name: 'November 2026 begins on a Sunday',
  render: () => <Harness label="Signing date" initial={new Date(2026, 10, 15)} />,
}

export const FarFuture: StoryObj = {
  name: 'A date years out: press the heading to zoom out',
  render: () => <Harness label="Expected close" initial={new Date(2031, 5, 18)} />,
}

export const DisabledWithReason: StoryObj = {
  name: 'Disabled with a reason',
  render: () => <Harness label="End date" disabledReason="The NDA is signed. Its end date cannot change." />,
}

export const ErrorInField: StoryObj = {
  name: 'Error in a Field',
  render: () => <Harness label="Due date" error="Pick a day on or after the request date." />,
}

export const Narrow: StoryObj = {
  name: 'Narrow, 350 px',
  render: () => <Harness label="Due date" initial={new Date(2026, 10, 2)} width={350} />,
}

export const Grid: StoryObj = {
  name: 'monthGrid as a table',
  render: () => {
    const g = monthGrid(2026, 10)
    return (
      <table className="border-collapse text-xs">
        <tbody>
          {Array.from({ length: 6 }, (_, w) => (
            <tr key={w}>
              {g.slice(w * 7, w * 7 + 7).map((d) => (
                <td
                  key={d.date.toISOString()}
                  className={`border border-[var(--cv-line)] px-2 py-1 ${d.inMonth ? '' : 'opacity-40'}`}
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

export const YearPages: StoryObj = {
  name: 'yearPage as a table',
  render: () => (
    <table className="border-collapse text-xs">
      <tbody>
        {[2026 - YEAR_PAGE, 2026, 2026 + YEAR_PAGE].map((y) => (
          <tr key={y}>
            {yearPage(y).map((v) => (
              <td key={v} className={`border border-[var(--cv-line)] px-2 py-1 ${v === y ? 'font-semibold' : ''}`}>
                {v}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  ),
}

export const Focus: StoryObj = {
  ...Chosen,
  parameters: { focusFirst: true, docs: { description: { story: 'Puts keyboard focus on the first control. Browsers draw the focus ring only after a key press, so press Tab once to see it. Hover is interactive: point at it.' } } },
}
