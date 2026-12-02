// @vitest-environment happy-dom
// The empty New Chat box draws one text row, with the buttons row under it (LB-1409;
// screen.composer.box, proof.new-chat-composer-stays-one-row-at-two-widths). The finder tests read the
// source and the sheet as text; this one draws the real Composer in the dock's greeting markup and reads
// what the box comes out as, so a floor that creeps back onto the shared `.ask textarea` (as the 88px one
// did) fails here even when the grep still matches.
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.mock('@unifyapps/app-builder-sdk/hooks/upload', () => ({
  useUppy: () => ({ files: [], isUploading: false, addFiles: vi.fn(), addFolder: vi.fn(), removeFile: vi.fn(), retryFile: vi.fn(), clearFiles: vi.fn() }),
}))

const { default: Composer } = await import('./Composer')

let root: Root

/** The dock CopilotDock draws for New Chat before its first message (`.is-opening`). */
function greetingDock(): HTMLDivElement {
  const dock = document.createElement('div')
  dock.className = 'thread-dock lb-copilot-dock is-opening home'
  document.body.append(dock)
  return dock
}

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  const style = document.createElement('style')
  style.textContent = readFileSync(resolve(__dirname, '../clavia.css'), 'utf8')
  document.head.append(style)
  root = createRoot(greetingDock())
})

afterEach(async () => {
  await act(async () => root.unmount())
  document.head.querySelectorAll('style').forEach((s) => s.remove())
  document.body.innerHTML = ''
})

describe('the empty New Chat box, drawn', () => {
  it('renders one text row, and a floor of one line rather than two', async () => {
    await act(async () =>
      root.render(
        createElement(
          QueryClientProvider,
          { client: new QueryClient() },
          createElement(Composer, { ariaLabel: 'Write a message', placeholder: 'Ask anything, or hand over a piece of work…', onSend: () => undefined }),
        ),
      ),
    )
    const box = document.querySelector('textarea')
    expect(box).not.toBeNull()
    const styles = getComputedStyle(box!)
    const line = Number.parseFloat(styles.fontSize) * Number.parseFloat(styles.lineHeight)
    const sides = styles.padding.split(/\s+/).map((v) => Number.parseFloat(v))
    const vertical = sides[0]! + (sides[2] ?? sides[0]!)
    // one row asked for, and the box's floor is one line of its own words plus its padding — under
    // two, so the empty box can never draw as the two rows the build drew
    expect(box!.getAttribute('rows')).toBe('1')
    expect(Number.parseFloat(styles.minHeight)).toBeGreaterThanOrEqual(Math.floor(vertical + line))
    expect(Number.parseFloat(styles.minHeight)).toBeLessThan(vertical + 2 * line)
  })
})
