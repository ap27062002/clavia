// @vitest-environment happy-dom
// Area A — New Template's menu: the second row tells the truth about what Upload templates takes
// (screen.templates-list.new-upload, feat.template-upload.scope.dialog). The line reads the book's words
// with no " as Word files": the dialog it opens takes PDF, DOC and DOCX (Clavia's FileDialog input is
// accept=".pdf,.doc,.docx"), so the prototype's longer line wrongly refused PDFs (Atlas LB-1779).
import { act, createElement } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import NewTemplateMenu from '@/clavia/templates/list/NewTemplateMenu'

let host: HTMLDivElement
let root: Root
let anchor: HTMLButtonElement

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  host = document.createElement('div')
  document.body.append(host)
  anchor = document.createElement('button')
  document.body.append(anchor)
  root = createRoot(host)
})

afterEach(() => {
  act(() => root.unmount())
  host.remove()
  anchor.remove()
})

describe("New Template's menu", () => {
  it("names Upload templates with the book's own line, and does not say the upload is Word files only", () => {
    act(() => root.render(createElement(MemoryRouter, null, createElement(NewTemplateMenu, { anchor, onClose: () => {}, onPick: () => {} }))))
    const rows = [...document.querySelectorAll('.pb-way')].map((r) => r.textContent ?? '')
    expect(rows).toHaveLength(3)
    expect(rows[1]).toContain('Upload templates')
    expect(rows[1]).toContain('Upload one or more of your existing templates (PDF or Word).')
    expect(rows[1]).not.toContain('as Word files')
  })
})
