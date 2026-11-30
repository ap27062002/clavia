// @vitest-environment happy-dom
// Every Versions row names who wrote it, after the day and time, or after Latest on the newest
// (obj-lb-playbook-version.f.author "The Versions list shows this person as the author").
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { PlaybookVersion } from '@/clavia/data/playbooks'
import { VersionRows } from './PlaybookArtifact'

let root: Root
let host: HTMLElement

const version = (number: number, by: string, createdAt?: number): PlaybookVersion => ({
  number,
  name: `Version ${number}`,
  when: '',
  by,
  createdAt,
  snap: { name: 'NDA', description: '', clauses: [] },
})

const draw = (versions: PlaybookVersion[]) =>
  act(async () => root.render(createElement(VersionRows, { versions, current: versions.length - 1, onPick: () => {} })))

const rows = () => [...host.querySelectorAll('.ver-row-by')].map((e) => (e.textContent ?? '').replace(/\s+/g, ' ').trim())

beforeEach(() => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2026, 10, 29, 16, 40))
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.appendChild(host)
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  document.body.innerHTML = ''
  vi.useRealTimers()
})

describe('VersionRows', () => {
  it("names the author after the time, and after Latest on the newest", async () => {
    const at = Date.now()
    await draw([version(1, 'Ana Ruiz', at), version(2, 'Harshal Kotti', at)])
    expect(rows()).toEqual(['Today • Latest • Harshal Kotti', 'Today • 16:40 • Ana Ruiz'])
  })

  it('names the author even when the row carries no time', async () => {
    await draw([version(1, 'Ana Ruiz')])
    expect(rows()).toEqual(['Latest • Ana Ruiz'])
  })

  it('shows no separator when nothing comes before the author', async () => {
    await draw([version(1, 'Ana Ruiz'), version(2, 'Harshal Kotti')])
    expect(rows()).toEqual(['Latest • Harshal Kotti', 'Ana Ruiz'])
  })
})
