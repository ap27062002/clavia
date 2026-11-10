// Edit with chat's empty screen (LB-576): the quill greets over "Ask Clavia", once it may show.
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { GreetsContext, PlaybookChatGreeting } from './PlaybookChatGreeting'

const render = (greets: boolean) =>
  renderToStaticMarkup(createElement(GreetsContext.Provider, { value: greets }, createElement(PlaybookChatGreeting)))

describe('PlaybookChatGreeting', () => {
  it('opens with the quill greeting and says Ask Clavia', () => {
    const html = render(true)
    expect(html).toContain('data-state="greet"')
    expect(html).toContain('>Ask Clavia<')
  })

  it('draws nothing until it may greet', () => {
    expect(render(false)).toBe('')
  })
})
