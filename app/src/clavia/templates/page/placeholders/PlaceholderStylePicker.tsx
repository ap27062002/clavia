// Area C — Placeholder Style, under the Fields list (feat.template-page.scope.placeholder-style,
// legal-template.set-placeholder-style): one dropdown, the chosen marks and their name; the menu lists the five
// (kinds-legal-template-placeholder-style.md). A pick saves at once and restyles every placeholder. Who may not
// change the template, Word mode and read only: the style shown as words, with nothing to open
// (legal-template.set-placeholder-style.r.in-word-mode-only-through-the-chat, r.a-read-only-template-keeps-its-style).
import { useState } from 'react'
import PopMenu from '@/clavia/chat/PopMenu'
import { PLACEHOLDER_STYLES, type PlaceholderStyle } from '@/clavia/data/templates'
import { setPlaceholderStyle } from '@/clavia/templates/api/editor'
import { usePage } from '@/clavia/templates/page/context'
import { say } from '@/clavia/templates/page/editor/notify'
import { marksOf } from '@/clavia/templates/page/placeholders/chips'

const glyph = (style: PlaceholderStyle) => {
  const m = marksOf(style)
  return <span className="mx-bk-g">{`${m.open} ${m.close}`}</span>
}

export default function PlaceholderStylePicker() {
  const { t, shown, can } = usePage()
  const [at, setAt] = useState<HTMLElement | null>(null)
  const may = can('set-placeholder-style')
  const cur = shown.placeholderStyle
  const label = marksOf(cur).label
  return (
    <div className="mx-blank-row">
      <span className="mx-blank-lab" id="tpl-style-lab">
        Placeholder Style
      </span>
      {may ? (
        <button className="mx-bk-dd" type="button" aria-haspopup="menu" aria-expanded={!!at} aria-labelledby="tpl-style-lab tpl-style-cur" onClick={(e) => setAt(at ? null : e.currentTarget)}>
          {glyph(cur)}
          <span className="mx-bk-n" id="tpl-style-cur">
            {label}
          </span>
          <svg className="mx-bk-chev" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 6l4 4 4-4" />
          </svg>
        </button>
      ) : (
        <div className="mx-bk-dd" aria-labelledby="tpl-style-lab">
          {glyph(cur)}
          <span className="mx-bk-n">{label}</span>
        </div>
      )}
      {at && (
        <PopMenu
          anchor={at}
          align="start"
          onClose={() => setAt(null)}
          items={PLACEHOLDER_STYLES.map((s) => ({
            label: s.label,
            mark: glyph(s.value),
            tick: s.value === cur,
            run: () => void setPlaceholderStyle(t.id, s.value).catch(say),
          }))}
        />
      )}
    </div>
  )
}
