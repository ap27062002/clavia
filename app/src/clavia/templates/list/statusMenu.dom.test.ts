// @vitest-environment happy-dom
// The Status cell's menu and the Status row's menu offer only the changes a template's status allows:
// Archived for a Draft or a Published template, Draft (Restore) for an Archived one, and never Published on a
// Draft, Draft on a Published template or Published on an Archived one
// (legal-template.r.only-the-allowed-status-changes-are-offered, dec.2026-12-02.status-menus-offer-only-allowed-changes).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import type { TemplateStatus } from '@/clavia/data/templates'
import { StatusMenu } from '@/clavia/templates/list/toolbar'

let host: HTMLDivElement
let root: Root

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})

afterEach(() => {
  act(() => root.unmount())
  host.remove()
})

/** The menu a Status cell opens for a template in this status: its rows' keys and the words on them. */
async function menu(status: TemplateStatus) {
  const anchor = document.createElement('button')
  document.body.appendChild(anchor)
  const picked: TemplateStatus[] = []
  await act(async () => {
    root.render(createElement(StatusMenu, { anchor, status, onPick: (s) => picked.push(s), onClose: () => undefined }))
  })
  const rows = [...document.body.querySelectorAll<HTMLButtonElement>('.pb-way')]
  return { ways: rows.map((r) => r.getAttribute('data-way')), words: rows.map((r) => r.querySelector('.pb-way-n')?.textContent), picked }
}

describe('the Status menus offer only the allowed changes', () => {
  it('a Draft offers Archived alone: no Published and no Draft', async () => {
    const m = await menu('draft')
    expect(m.ways).toEqual(['archived'])
    expect(m.words).toEqual(['Archived'])
  })

  it('a Published template offers Archived alone: no Draft and no Published', async () => {
    const m = await menu('published')
    expect(m.ways).toEqual(['archived'])
    expect(m.words).toEqual(['Archived'])
  })

  it('an Archived template offers Draft (Restore) alone: no Published and no Archived', async () => {
    const m = await menu('archived')
    expect(m.ways).toEqual(['draft'])
    expect(m.words).toEqual(['Draft (Restore)'])
  })
})
