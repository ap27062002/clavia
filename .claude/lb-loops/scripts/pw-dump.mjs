// Shared by pw-check.mjs and proto.mjs: read what a page shows as a list of boxes, so two pages
// (our app and the prototype) can be compared by proto.mjs compare.
//
// A box is one control, heading, icon or piece of text that is visible inside the root element:
// {kind, text, icon, x, y, w, h, fs, fw, ff, color, bg, radius, border, pad, gap}
// x and y are measured from the root's top left corner, so the same screen in two different frames
// still lines up.
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'

export async function dumpBoxes(page, rootSel) {
  return page.evaluate((sel) => {
    const root = (sel && document.querySelector(sel)) || document.body
    const r0 = root.getBoundingClientRect()
    const CONTROL = /^(button|a|input|textarea|select|summary|label)$/
    const ROLE = /^(button|link|tab|menuitem|menuitemcheckbox|menuitemradio|checkbox|radio|switch|option|combobox|textbox|searchbox|heading|dialog|tooltip|alert|status)$/
    const out = []
    const seen = new Set()
    const ownText = (el) => [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join(' ').replace(/\s+/g, ' ').trim()
    const iconOf = (el) => {
      const svg = el.tagName === 'svg' ? el : el.querySelector(':scope > svg, :scope > * > svg, :scope > img')
      if (!svg) return ''
      const use = svg.querySelector?.('use')
      const ref = use && (use.getAttribute('href') || use.getAttribute('xlink:href'))
      return ref || svg.getAttribute?.('data-icon') || svg.getAttribute?.('aria-label') || 'icon'
    }
    for (const el of root.querySelectorAll('*')) {
      if (out.length >= 800) break
      const tag = el.tagName.toLowerCase()
      const role = el.getAttribute('role') || ''
      const isControl = CONTROL.test(tag) || ROLE.test(role)
      const isHeading = /^h[1-6]$/.test(tag)
      const isIcon = (tag === 'svg' || tag === 'img') && !el.closest('button,a,[role=button],[role=tab],[role=menuitem]')
      const text = ownText(el)
      if (!isControl && !isHeading && !isIcon && !text) continue
      if (el.closest('svg') && tag !== 'svg') continue
      const r = el.getBoundingClientRect()
      if (r.width < 1 || r.height < 1) continue
      const cs = getComputedStyle(el)
      if (cs.visibility === 'hidden' || cs.display === 'none' || Number(cs.opacity) === 0) continue
      let label = text
      if (isControl) label = (el.getAttribute('aria-label') || el.innerText || el.value || el.placeholder || el.title || '').replace(/\s+/g, ' ').trim()
      if (isIcon) label = ''
      const kind = isHeading ? 'heading' : isIcon ? 'icon' : isControl
        ? (role || (tag === 'a' ? 'link' : tag === 'textarea' || (tag === 'input' && !/^(checkbox|radio|button|submit)$/.test(el.type)) ? 'textbox' : tag === 'input' ? el.type : tag))
        : 'text'
      const key = kind + '|' + label + '|' + Math.round(r.x) + '|' + Math.round(r.y)
      if (seen.has(key)) continue
      seen.add(key)
      out.push({
        kind, text: label.slice(0, 80), icon: isControl ? iconOf(el) : isIcon ? iconOf(el) : '',
        x: Math.round(r.x - r0.x), y: Math.round(r.y - r0.y), w: Math.round(r.width), h: Math.round(r.height),
        fs: parseFloat(cs.fontSize), lh: cs.lineHeight, ls: cs.letterSpacing, fw: Number(cs.fontWeight) || 400, ff: cs.fontFamily.split(',')[0].replace(/["']/g, '').trim(),
        color: cs.color, bg: cs.backgroundColor, radius: cs.borderRadius, border: cs.borderTopWidth + ' ' + cs.borderTopColor,
        pad: [cs.paddingTop, cs.paddingRight, cs.paddingBottom, cs.paddingLeft].join(' '), gap: cs.gap,
      })
    }
    return { root: sel || 'body', found: !sel || !!document.querySelector(sel), width: Math.round(r0.width), height: Math.round(r0.height), boxes: out }
  }, rootSel || '')
}

// Save the boxes next to the screenshot: .loop/proof/<name>.json
export async function saveBoxes(page, rootSel, file) {
  const data = await dumpBoxes(page, rootSel)
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, JSON.stringify(data, null, 1))
  return data
}
