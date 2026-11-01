// A row menu's items as PopMenu draws them. An item with `done` runs with the menu left open
// and, unless it answered `false`, says its `done` in its own place (Copy Link → Copied) until
// the menu next opens; `ran` is the item that last did.
import type { MenuEntry } from '@/clavia/chat/PopMenu'
import type { ListMenuItem } from '@/clavia/shared/ListPage'

export function rowMenuEntries<T>(items: ListMenuItem<T>[], row: T, ran: string | null, onRan: (label: string) => void): MenuEntry[] {
  return items.flatMap((m): MenuEntry[] => [
    ...(m.separator ? [{ rule: true as const }] : []),
    m.done && ran === m.label
      ? { label: m.done, icon: 'use', stay: true, run: () => {} }
      : {
          label: m.label,
          icon: m.icon,
          danger: m.danger,
          disabled: m.disabled,
          why: m.why,
          stay: !!m.done,
          run: () =>
            void Promise.resolve(m.onSelect(row)).then((ok) => {
              if (m.done && ok !== false) onRan(m.label)
            }),
        },
  ])
}
