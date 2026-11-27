// @vitest-environment happy-dom
// LB-1077: the Apply menu names a tracked change a suggestion in the Google Docs sidebar, as Google
// does, on the review card and the chat card alike (both draw ApplyModeItem). Word keeps its words.
import { act, createElement as h } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, describe, expect, it } from 'vitest'

import { DropdownMenu, DropdownMenuContent } from '@/components/ui/dropdown-menu'
import { TooltipProvider } from '@/components/ui/tooltip'
import { DocumentHostProvider } from '@/documentHost/context'
import type { DocumentHost } from '@/documentHost/types'

import { APPLY_MODES } from '../../labels'
import { ApplyModeItem } from '../CardControls'

;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true

const roots: Root[] = []
afterEach(() => {
  act(() => roots.splice(0).forEach((root) => root.unmount()))
  document.body.innerHTML = ''
})

function menuText(kind: DocumentHost['kind'], verb: 'Apply' | 'Add' = 'Apply'): string {
  const div = document.createElement('div')
  document.body.appendChild(div)
  const root = createRoot(div)
  roots.push(root)
  const items = APPLY_MODES.map((mode) => h(ApplyModeItem, { key: mode, mode, verb, onSelect: () => undefined }))
  const menu = h(DropdownMenu, { open: true }, h(DropdownMenuContent, null, ...items))
  act(() => root.render(h(DocumentHostProvider, { host: { kind } as DocumentHost }, h(TooltipProvider, null, menu))))
  return document.body.textContent ?? ''
}

describe('the Apply menu in the host’s words', () => {
  it('says "Apply as suggestion" in Google Docs', () => {
    const text = menuText('google')
    expect(text).toContain('Apply as suggestion')
    expect(text).not.toContain('tracked change')
    expect(text).toContain('Apply without tracking')
    expect(text).toContain('Apply with comment')
  })

  it('says "Add as suggestion" on a missing clause in Google Docs', () => {
    expect(menuText('google', 'Add')).toContain('Add as suggestion')
  })

  it('keeps "Apply as tracked change" in Word', () => {
    expect(menuText('word')).toContain('Apply as tracked change')
  })
})
