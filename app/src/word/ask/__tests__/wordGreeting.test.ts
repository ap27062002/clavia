// The empty Ask chat's welcome (LB-234, LB-235): the quill greets as the chat opens.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { WORD_ASK_TEXT } from '@/data/wordAsk'
import { WordGreeting } from '../WordGreeting'

describe('WordGreeting', () => {
  const html = renderToStaticMarkup(createElement(WordGreeting))

  it('opens with the quill greeting, not the still mark', () => {
    expect(html).toContain('data-state="greet"')
    expect(html).toContain('cq-s-greet')
    expect(html).not.toContain('cq-s-static')
  })

  it('says "Ask Clavia" and the subtitle', () => {
    expect(html).toContain(`>${WORD_ASK_TEXT.title}<`)
    expect(html).toContain(`>${WORD_ASK_TEXT.subtitle}<`)
  })
})
