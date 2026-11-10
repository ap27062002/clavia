import { POSITION_FIELD_LABEL, STARTING_POSITION_LABEL } from '../labels'
import type { CountedPosition } from '../types'

// LB-263: the position picker names each wording by where it lands in the playbook, as the
// reference add-in does: "Starting Position", then "Fallback 1" … "Fallback N". The analysis
// writes its own labels ("Preferred", "Acceptable fallback", or none), so the pane does not
// show them as they are.

interface LabelledOption {
  id: string
  position: CountedPosition
  label?: string
  /** The analysis's key for the option, e.g. `fallback_2`. */
  key?: string
}

/** The fallback number an option names itself by ("Fallback 2", `fallback_2`), if any. */
function fallbackNumber(option: LabelledOption): number | undefined {
  for (const text of [option.label, option.key, option.id]) {
    const match = /fallback[\s_-]*(\d+)/i.exec(text ?? '')
    if (match) {
      const number = Number(match[1])
      if (number > 0) return number
    }
  }
  return undefined
}

/**
 * The picker label for every option, by id, in the order given. The starting position is
 * "Starting Position"; each fallback keeps the number it names, and one that names none takes
 * the next number not already used, in playbook order. A not-acceptable wording keeps the
 * playbook's field name.
 */
export function positionOptionLabels(options: LabelledOption[]): Map<string, string> {
  const taken = new Set(options.flatMap((option) => (option.position === 'fallback' ? (fallbackNumber(option) ?? []) : [])))
  const labels = new Map<string, string>()
  let next = 1
  for (const option of options) {
    if (option.position === 'preferred') {
      labels.set(option.id, STARTING_POSITION_LABEL)
    } else if (option.position === 'fallback') {
      let number = fallbackNumber(option)
      if (number === undefined) {
        while (taken.has(next)) next += 1
        number = next
        taken.add(number)
      }
      labels.set(option.id, `Fallback ${String(number)}`)
    } else {
      labels.set(option.id, POSITION_FIELD_LABEL[option.position])
    }
  }
  return labels
}
