// The app's frame (.app) is drawn wider than the window: the closed side view keeps its right
// padding in a 0px grid track, and a pane sliding in (translateX) reaches past the edge too. With
// `overflow: hidden` a focus() or scrollIntoView() near the right edge scrolled the frame 12px
// sideways and the rail's labels sat off screen (LB-1673). `overflow: clip` cannot be scrolled.
// A later edit that drops the clip brings the shift back, so the rule itself is tested here.

import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

const sheet = readFileSync(resolve(__dirname, 'clavia.css'), 'utf8')

describe('the app frame', () => {
  it('clips its overflow so nothing can scroll it sideways', () => {
    const rule = sheet.match(/^\.app \{([^}]*)\}/m)
    expect(rule, 'no top-level .app rule in clavia.css').not.toBeNull()
    const decls = rule![1]
    // `clip` must come after `hidden`, which is only the fallback for browsers without clip
    expect(decls).toMatch(/overflow:\s*hidden;\s*overflow:\s*clip;/)
  })
})
