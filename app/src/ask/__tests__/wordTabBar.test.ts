// The pane's tab bar (LB-245): a solid book for Playbook, the Clavia quill for Ask Clavia.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { WordTabBar } from '@/word/WordPane'

const render = (isPlaybook: boolean) =>
  renderToStaticMarkup(createElement(WordTabBar, { isPlaybook, onSwitch: () => {} }))

describe('WordTabBar', () => {
  it('draws Playbook as a filled open book, not an outline', () => {
    const html = render(false)
    expect(html).toContain('word-tab-book')
    expect(html).toMatch(/<svg[^>]*fill="currentColor"[^>]*class="word-tab-icon word-tab-book"|class="word-tab-icon word-tab-book"[^>]*fill="currentColor"/)
    expect(html).not.toContain('lucide-book-open')
  })

  it('draws Ask Clavia as the green quill, the greeting’s drawing', () => {
    const html = render(false)
    expect(html).toContain('cq cq-t-paper')
    expect(html).toContain('word-tab-quill')
  })

  it('marks the open tab', () => {
    const current = (html: string) => html.split('</button>').find((tab) => tab.includes('aria-current="page"'))
    expect(current(render(true))).toContain('Playbook')
    expect(current(render(false))).toContain('Ask Clavia')
  })
})
