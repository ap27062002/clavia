// @vitest-environment happy-dom
// Area D — the Comments pane, the Share dialog and the suggestion marks on screen, drawn inside a page
// context as the shell gives it. Named after the proof rows whose screen parts they check.
import { act, createElement, useContext, useRef, useState } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useTemplateStore } from '@/clavia/data/templateStore'
import { setLatency } from '@/clavia/templates/api/_shared'
import { setCommentFault, setLookAgainMs } from '@/clavia/templates/api/review'
import { PageContext, type PageCtx, type SideTab } from '@/clavia/templates/page/context'
import { paint } from '@/clavia/templates/page/placeholders/chips'
import CommentsButton from '@/clavia/templates/page/review/CommentsButton'
import CommentsPane from '@/clavia/templates/page/review/CommentsPane'
import ShareDialog, { sharedChatWarning } from '@/clavia/templates/page/review/ShareDialog'
import SuggestionMarks from '@/clavia/templates/page/review/SuggestionMarks'
import { can, isReadOnly, isWordMode, mayChangeRole, useViewer } from '@/clavia/templates/who'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { dismiss: vi.fn() }) }))

const s = () => useTemplateStore.getState()
let host: HTMLDivElement
let root: Root

/** The shell's context for one template, with the wording drawn as plain paragraphs carrying data-block-id. */
function Page({ id, open = true, children }: { id: string; open?: boolean; children?: React.ReactNode }) {
  const t = useTemplateStore((st) => st.templates.find((x) => x.id === id))!
  const viewer = useViewer()
  const [commentsOpen, setCommentsOpen] = useState(open)
  const [sideTab, setSideTab] = useState<SideTab | null>('fields')
  const [selection, setSelection] = useState<PageCtx['selection']>(null)
  const sheet = useRef<HTMLElement | null>(null)
  const caret = useRef<Range | null>(null)
  const ctx: PageCtx = {
    t,
    viewer,
    viewing: undefined,
    setViewing: () => {},
    readOnly: isReadOnly(t),
    readOnlyForMe: !mayChangeRole(t, viewer.person) || isReadOnly(t),
    wordMode: isWordMode(viewer.settings),
    can: (a) => can(a, t, viewer),
    shown: t,
    sideTab,
    setSideTab,
    commentsOpen,
    setCommentsOpen,
    lit: null,
    setLit: () => {},
    caret,
    sheet,
    selection,
    setSelection,
  }
  return createElement(
    PageContext.Provider,
    { value: ctx },
    createElement(
      'article',
      { ref: (el: HTMLElement | null) => void (sheet.current = el), className: 'mx-doc' },
      t.blocks.map((b) => createElement('p', { key: b.id, 'data-block-id': b.id }, 'h' in b ? b.h : b.p)),
    ),
    children,
  )
}

const draw = async (id: string, child: React.ReactNode, open = true) => {
  await act(async () => root.render(createElement(Page, { id, open }, child)))
}
const text = () => document.body.textContent ?? ''
const q = (sel: string) => document.body.querySelector<HTMLElement>(sel)
const qa = (sel: string) => [...document.body.querySelectorAll<HTMLElement>(sel)]
const click = async (el: HTMLElement | null | undefined) => {
  expect(el).toBeTruthy()
  await act(async () => el!.click())
}
const byText = (sel: string, words: string) => qa(sel).find((e) => e.textContent?.includes(words))

beforeEach(() => {
  ;(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true
  setLatency(0)
  s().reset()
  host = document.createElement('div')
  host.className = 'cv-app'
  document.body.append(host)
  root = createRoot(host)
})
afterEach(async () => {
  await act(async () => root.unmount())
  host.remove()
  document.body.innerHTML = ''
})

describe('Comments pane', () => {
  it('proof.template-comment-the-empty-pane: no thread reads No comments yet with the hint, and the button shows no number', async () => {
    await draw('dpa', [createElement(CommentsButton, { key: 'b' }), createElement(CommentsPane, { key: 'p' })])
    expect(text()).toContain('No comments yet')
    expect(text()).toContain('Select any words in the template and choose Comment.')
    expect(q('.tpl-cmt-n')).toBeNull()
  })

  it('proof.template-comment-open-first-then-in-wording-order: tabs with counts, open first, the button counts open threads', async () => {
    await draw('mutual-nda', [createElement(CommentsButton, { key: 'b' }), createElement(CommentsPane, { key: 'p' })])
    expect(qa('.pb-tab').map((b) => b.textContent)).toEqual(['All2', 'Open1', 'Resolved1'])
    expect(q('.tpl-cmt-n')?.textContent).toBe('1')
    expect(qa('.wd-card .wd-t').map((e) => e.textContent)).toEqual(['Should this be eighteen months for longer talks?', 'Sales would like a plainer title.'])
    // a resolved thread wears the green tick after its ⋯, as the prototype's do
    expect(byText('.wd-card', 'plainer title')!.querySelector('.wd-tag.is-closed[aria-label="Resolved"]')).toBeTruthy()
    expect(byText('.wd-card', 'eighteen months')!.querySelector('.wd-tag')).toBeNull()
  })

  it('proof.template-comment-plus-comment-on-the-whole-template: + Comment, Send, and the thread is listed with Comment added', async () => {
    await draw('dpa', createElement(CommentsPane))
    await click(byText('.rqp-cp-add', 'Comment'))
    const box = q('.wd-draft-box textarea') as HTMLTextAreaElement
    const send = q('.wd-draft-box .wd-send') as HTMLButtonElement
    expect(send.disabled).toBe(true)
    await act(async () => {
      const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
      set.call(box, 'Do we need a UK GDPR clause?')
      box.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await click(q('.wd-draft-box .wd-send'))
    expect(s().comments.some((c) => c.templateId === 'dpa' && c.text === 'Do we need a UK GDPR clause?' && !c.quote)).toBe(true)
    expect(text()).toContain('Do we need a UK GDPR clause?')
  })

  it('proof.template-comment-a-lost-answer-is-looked-for-once (order 2): a 504 keeps the words in the box and says not sent; the second Send lists exactly 1 thread', async () => {
    const { toast } = await import('sonner')
    let first = true
    setCommentFault((call) => {
      if (call !== 'add' || !first) return null
      first = false
      return 'before'
    })
    setLookAgainMs(0)
    try {
      await draw('dpa', createElement(CommentsPane))
      await click(byText('.rqp-cp-add', 'Comment'))
      const box = q('.wd-draft-box textarea') as HTMLTextAreaElement
      await act(async () => {
        const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
        set.call(box, 'Market standard is 30 days')
        box.dispatchEvent(new Event('input', { bubbles: true }))
      })
      await click(q('.wd-draft-box .wd-send'))
      await act(async () => new Promise((r) => setTimeout(r, 20)))
      expect((q('.wd-draft-box textarea') as HTMLTextAreaElement).value).toBe('Market standard is 30 days')
      expect(vi.mocked(toast)).toHaveBeenCalledWith('The comment was not sent. Try again.')
      expect(s().comments.filter((c) => c.templateId === 'dpa' && c.text === 'Market standard is 30 days')).toHaveLength(0)
      await click(q('.wd-draft-box .wd-send'))
      await act(async () => new Promise((r) => setTimeout(r, 20)))
      expect(s().comments.filter((c) => c.templateId === 'dpa' && c.text === 'Market standard is 30 days')).toHaveLength(1)
    } finally {
      setCommentFault(null)
      setLookAgainMs(3_000)
    }
  })

  it('proof.template-comment-a-resolved-thread-has-no-reply-box: a resolved thread opens with no Reply box; an open one has one', async () => {
    await draw('mutual-nda', createElement(CommentsPane))
    await click(byText('.wd-card', 'plainer title'))
    expect(q('.wd-card.is-on textarea')).toBeNull()
    await click(byText('.wd-card', 'eighteen months'))
    expect(q('.wd-card.is-on textarea[aria-label="Reply"]')).toBeTruthy()
  })

  it('proof.template-comment-two-people-on-one-thread order 2: a reply to a thread resolved a moment before is added, the thread stays Resolved, and the pane says it changed', async () => {
    const { toast } = await import('sonner')
    // the author resolves the thread while Roger's reply is on its way
    setCommentFault((call) => {
      if (call === 'reply') useTemplateStore.setState((st) => ({ comments: st.comments.map((c) => (c.id === 'c-nda-1' ? { ...c, status: 'resolved' } : c)) }))
      return null
    })
    try {
      await draw('mutual-nda', createElement(CommentsPane))
      await click(byText('.wd-card', 'eighteen months'))
      const box = q('.wd-card.is-on textarea[aria-label="Reply"]') as HTMLTextAreaElement
      await act(async () => {
        const set = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!
        set.call(box, 'After resolve')
        box.dispatchEvent(new Event('input', { bubbles: true }))
      })
      await click(q('.wd-card.is-on .wd-send'))
      await act(async () => new Promise((r) => setTimeout(r, 20)))
      expect(vi.mocked(toast)).toHaveBeenCalledWith('This thread was changed a moment ago.')
      const th = s().comments.find((c) => c.id === 'c-nda-1')!
      expect(th.status).toBe('resolved')
      expect(th.replies.at(-1)!.text).toBe('After resolve')
      // the pane shows the thread as it now stands: Resolved, with the reply last and no Reply box
      expect(q('.wd-card.is-on textarea')).toBeNull()
      expect(q('.wd-card.is-on')!.textContent).toContain('After resolve')
    } finally {
      setCommentFault(null)
    }
  })

  it('proof.template-comment-delete-asks-takes-the-thread-keeps-the-line: Delete thread asks Delete this thread? first; Cancel keeps it', async () => {
    await draw('mutual-nda', createElement(CommentsPane))
    const card = byText('.wd-card', 'eighteen months')!
    await click(card.querySelector<HTMLElement>('.wd-dots'))
    expect(text()).toContain('Resolve thread')
    await click(byText('[role="menuitem"], button', 'Delete thread'))
    expect(text()).toContain('Delete this thread?')
    await click(byText('.pb-btn', 'Cancel'))
    expect(s().comments.some((c) => c.id === 'c-nda-1')).toBe(true)
  })

  it('proof.template-comment-who-may-resolve-and-reopen: an Editor sees no ⋯ on a thread she did not start', async () => {
    s().signInAs('u-grace')
    await draw('mutual-nda', createElement(CommentsPane))
    expect(byText('.wd-card', 'plainer title')!.querySelector('.wd-dots')).toBeNull()
    expect(byText('.wd-card', 'eighteen months')!.querySelector('.wd-dots')).toBeTruthy()
  })

  it('proof.template-comment-who-sees-and-who-writes: someone who sees only the published version sees no thread, no count, no + Comment', async () => {
    s().signInAs('u-priya')
    await draw('mutual-nda', [createElement(CommentsButton, { key: 'b' }), createElement(CommentsPane, { key: 'p' })])
    expect(qa('.wd-card')).toEqual([])
    expect(q('.tpl-cmt-n')).toBeNull()
    expect(q('.rqp-cp-add')).toBeNull()
  })

  it('proof.template-review-an-archived-template-is-read-only: an archived template’s threads offer no + Comment, Reply or ⋯', async () => {
    useTemplateStore.setState((st) => ({ comments: [{ id: 'c-old', templateId: 'supplier-nda-2024', text: 'Old point', authorId: 'u-matt', at: '2026-01-01T00:00:00Z', replies: [], status: 'open' }, ...st.comments] }))
    s().signInAs('u-matt')
    await draw('supplier-nda-2024', createElement(CommentsPane))
    expect(text()).toContain('Old point')
    expect(q('.rqp-cp-add')).toBeNull()
    expect(q('.wd-dots')).toBeNull()
    await click(byText('.wd-card', 'Old point'))
    expect(q('.wd-card.is-on textarea')).toBeNull()
  })

  it('one side open at a time: the Comments button folds the side panel away and brings it back', async () => {
    let side: SideTab | null = 'fields'
    function Spy() {
      side = useContext(PageContext)!.sideTab
      return null
    }
    await draw('dpa', [createElement(CommentsButton, { key: 'b' }), createElement(CommentsPane, { key: 'p' }), createElement(Spy, { key: 's' })], false)
    await click(q('.tpl-cmt-btn'))
    expect(q('.mx-tpl-comments')).toBeTruthy()
    expect(side).toBeNull()
    await click(q('.tpl-cmt-btn'))
    expect(q('.mx-tpl-comments')).toBeNull()
    expect(side).toBe('fields')
  })
})

describe('Share dialog', () => {
  it('proof: the owner is listed first with no role choice, then each person with their role', async () => {
    await draw('mutual-nda', createElement(ShareDialog, { templateId: 'mutual-nda', onClose: () => {} }))
    const rows = qa('.sh-row').map((r) => r.textContent)
    expect(rows[0]).toContain('Roger Bennett')
    expect(rows[0]).toContain('Owner')
    expect(rows.slice(1).join('|')).toMatch(/Grace Coleman.*Editor.*Sana Malik.*Commenter/)
    expect(text()).toContain('People with access (3)')
    expect(text()).toContain('Copy link')
  })

  it('anyone in the company is invited as the role picked, at once', async () => {
    await draw('mutual-nda', createElement(ShareDialog, { templateId: 'mutual-nda', onClose: () => {} }))
    const input = q('.sh-search') as HTMLInputElement
    await act(async () => input.focus())
    await act(async () => input.dispatchEvent(new FocusEvent('focusin', { bubbles: true })))
    const priya = byText('.tpl-sh-pick .sh-pick', 'Priya Nair')
    await click(priya)
    // the picked person waits in the second screen, with the role for all of them, until Invite
    expect(q('.sh-back')).toBeTruthy()
    expect(q('.sh-compose-role .sh-role')?.textContent).toBe('Commenter')
    await click(byText('.btn--primary', 'Invite'))
    expect(s().templates.find((t) => t.id === 'mutual-nda')!.sharedWith).toContainEqual({ userId: 'u-priya', role: 'commenter' })
  })
})

describe('Share dialog: logic', () => {
  it('legal-template.share.t.shared-chat-warning: the warning reads as the book gives it, names bare', () => {
    expect(sharedChatWarning('add', 'Vendor MSA', ['DPA (EU)'])).toBe('Sharing Vendor MSA also shares DPA (EU), made in the same chat.')
    expect(sharedChatWarning('change', 'Vendor MSA', ['DPA (EU)', 'NDA'])).toBe('This also changes access to DPA (EU), NDA, made in the same chat.')
  })

  it('legal-template.share.r.a-share-changes-only-the-list (part-done): a failed invite lists who was saved and keeps the rest picked', async () => {
    const { toast } = await import('sonner')
    await draw('mutual-nda', createElement(ShareDialog, { templateId: 'mutual-nda', onClose: () => {} }))
    const input = q('.sh-search') as HTMLInputElement
    await act(async () => input.focus())
    await act(async () => input.dispatchEvent(new FocusEvent('focusin', { bubbles: true })))
    await click(byText('.tpl-sh-pick .sh-pick', 'Priya Nair'))
    const second = qa('.tpl-sh-pick .sh-pick').find((b) => !b.textContent!.includes('Priya'))!
    const secondName = second.querySelector('.sh-name')!.textContent!
    await click(second)
    const secondId = s().people.find((p) => p.name === secondName)!.id
    // the second person leaves the company before Invite, so their share is refused
    await act(async () => useTemplateStore.setState((st) => ({ people: st.people.filter((p) => p.id !== secondId) })))
    await click(byText('.btn--primary', 'Invite'))
    await act(async () => new Promise((r) => setTimeout(r, 20)))
    const list = s().templates.find((t) => t.id === 'mutual-nda')!.sharedWith
    expect(list).toContainEqual({ userId: 'u-priya', role: 'commenter' })
    expect(list.some((x) => x.userId === secondId)).toBe(false)
    expect(vi.mocked(toast)).toHaveBeenCalledWith('That person is not in the company.')
    // still on the second screen, with only the one not saved left picked
    expect(q('.sh-back')).toBeTruthy()
    expect(qa('.sh-person').length).toBe(1)
  })
})

describe('Suggestion marks', () => {
  beforeEach(() => {
    // happy-dom lays nothing out: give every box a size so the marks sit inside the wording's view
    vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue({ top: 10, bottom: 900, left: 0, right: 600, width: 600, height: 890, x: 0, y: 10, toJSON: () => ({}) } as DOMRect)
  })
  afterEach(() => vi.restoreAllMocks())

  it('legal-template-suggestion.r.who-sees-the-marks: the owner opens the mark and accepts; the change goes into the draft', async () => {
    await draw('mutual-nda', createElement(SuggestionMarks))
    const mark = q('.tpl-sg-mark')
    expect(mark?.title).toContain('Grace Coleman')
    await click(mark)
    expect(q('.tpl-sg-card del')?.textContent).toBe('exclusive')
    expect(q('.tpl-sg-card ins')?.textContent).toBe('non-exclusive')
    await click(byText('.tpl-sg-card .btn', 'Accept'))
    expect(s().suggestions.find((x) => x.id === 's-nda-1')!.state).toBe('accepted')
    expect(q('.tpl-sg-mark')).toBeNull()
  })

  it('legal-template-suggestion.accept.r.only-the-owner-and-legal-admins-settle: an Editor sees the mark with no Accept or Reject', async () => {
    s().signInAs('u-grace')
    await draw('mutual-nda', createElement(SuggestionMarks))
    await click(q('.tpl-sg-mark'))
    expect(q('.tpl-sg-card')).toBeTruthy()
    expect(byText('.tpl-sg-card .btn', 'Accept')).toBeUndefined()
  })

  it('who sees only the published version sees no mark', async () => {
    s().signInAs('u-priya')
    await draw('mutual-nda', createElement(SuggestionMarks))
    expect(q('.tpl-sg-mark')).toBeNull()
  })

  it('a suggestion whose words take in a placeholder keeps its mark lit (the chip shows a name, not the key)', async () => {
    // stand in for CSS Custom Highlights, which happy-dom has not got
    const lit = new Map<string, { ranges: Range[] }>()
    const escape = CSS.escape.bind(CSS)
    vi.stubGlobal('CSS', { escape, highlights: lit })
    vi.stubGlobal(
      'Highlight',
      class {
        ranges: Range[]
        constructor(...r: Range[]) {
          this.ranges = r
        }
      },
    )
    try {
      useTemplateStore.setState((st) => ({
        suggestions: st.suggestions.map((x) => (x.id === 's-nda-1' ? { ...x, change: { ...x.change, delete: 'laws of {{governing_law}}', insert: 'laws of England' } } : x)),
      }))
      await draw('mutual-nda', null)
      // the wording draws the placeholder as a chip showing its name, as WordingEditor does
      const p = q('[data-block-id="b14"]')!
      paint(p, p.textContent!)
      p.querySelector<HTMLElement>('.mx-chip')!.textContent = '[Governing law]'
      await draw('mutual-nda', createElement(SuggestionMarks))
      expect(q('.tpl-sg-mark')).toBeTruthy()
      const ranges = [...lit.values()].flatMap((h) => h.ranges)
      expect(ranges.map((r) => r.toString())).toEqual(['laws of [Governing law]'])
    } finally {
      vi.unstubAllGlobals()
    }
  })

  it('legal-template-suggestion.reject: Reject leaves the draft as it was', async () => {
    const before = JSON.stringify(s().templates.find((t) => t.id === 'mutual-nda')!.blocks)
    await draw('mutual-nda', createElement(SuggestionMarks))
    await click(q('.tpl-sg-mark'))
    await click(byText('.tpl-sg-card .btn', 'Reject'))
    expect(s().suggestions.find((x) => x.id === 's-nda-1')!.state).toBe('rejected')
    expect(JSON.stringify(s().templates.find((t) => t.id === 'mutual-nda')!.blocks)).toBe(before)
  })
})
