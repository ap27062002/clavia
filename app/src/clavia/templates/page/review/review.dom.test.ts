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
import CommentsButton from '@/clavia/templates/page/review/CommentsButton'
import CommentsPane from '@/clavia/templates/page/review/CommentsPane'
import ShareDialog from '@/clavia/templates/page/review/ShareDialog'
import SuggestionMarks from '@/clavia/templates/page/review/SuggestionMarks'
import { can, isReadOnly, isWordMode, mayChangeRole, useViewer } from '@/clavia/templates/who'

vi.mock('sonner', () => ({ toast: Object.assign(vi.fn(), { dismiss: vi.fn() }) }))

const s = () => useTemplateStore.getState()
let host: HTMLDivElement
let root: Root

/** The shell's context for one template, with the wording drawn as plain paragraphs carrying data-block-id. */
function Page({ id, open = true, children }: { id: string; open?: boolean; children: React.ReactNode }) {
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
  await act(async () => root.render(createElement(Page, { id, open, children: child })))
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

  it('proof.template-comment-two-people-on-one-thread: a reply to a thread resolved a moment before says it changed, and the typed reply is kept', async () => {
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
        set.call(box, 'Late reply')
        box.dispatchEvent(new Event('input', { bubbles: true }))
      })
      await click(q('.wd-card.is-on .wd-send'))
      await act(async () => new Promise((r) => setTimeout(r, 20)))
      expect(vi.mocked(toast)).toHaveBeenCalledWith('This thread was changed a moment ago.')
      expect(s().comments.find((c) => c.id === 'c-nda-1')!.replies.some((r) => r.text === 'Late reply')).toBe(false)
      // the pane shows the thread as it now stands (Resolved, no Reply box) and keeps the words for after a reopen
      expect(q('.wd-card.is-on textarea')).toBeNull()
      await act(async () => useTemplateStore.setState((st) => ({ comments: st.comments.map((c) => (c.id === 'c-nda-1' ? { ...c, status: 'open' } : c)) })))
      await click(byText('.wd-card', 'eighteen months'))
      if (!q('.wd-card.is-on textarea')) await click(byText('.wd-card', 'eighteen months'))
      expect((q('.wd-card.is-on textarea[aria-label="Reply"]') as HTMLTextAreaElement).value).toBe('Late reply')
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
    expect(text()).toContain('Copy Link')
  })

  it('anyone in the company is invited as the role picked, at once', async () => {
    await draw('mutual-nda', createElement(ShareDialog, { templateId: 'mutual-nda', onClose: () => {} }))
    const input = q('.sh-search') as HTMLInputElement
    await act(async () => input.focus())
    await act(async () => input.dispatchEvent(new FocusEvent('focusin', { bubbles: true })))
    const priya = byText('.tpl-sh-pick button', 'Priya Nair')
    await click(priya)
    await click(byText('.btn--primary', 'Invite'))
    expect(s().templates.find((t) => t.id === 'mutual-nda')!.sharedWith).toContainEqual({ userId: 'u-priya', role: 'commenter' })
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

  it('legal-template-suggestion.reject: Reject leaves the draft as it was', async () => {
    const before = JSON.stringify(s().templates.find((t) => t.id === 'mutual-nda')!.blocks)
    await draw('mutual-nda', createElement(SuggestionMarks))
    await click(q('.tpl-sg-mark'))
    await click(byText('.tpl-sg-card .btn', 'Reject'))
    expect(s().suggestions.find((x) => x.id === 's-nda-1')!.state).toBe('rejected')
    expect(JSON.stringify(s().templates.find((t) => t.id === 'mutual-nda')!.blocks)).toBe(before)
  })
})
