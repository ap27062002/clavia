// LB-1363: New Chat showed two loading marks and two loader names in turn. The app frame draws
// first, so its loader must say the chat's words on New Chat's addresses and its own elsewhere.
// New Chat's addresses are the three App.tsx routes to the New Chat screen: `/`, `/chat` and
// `/chat/c/<caseId>`.
import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { APP_LOADER_LABEL, CHAT_LOADER_LABEL, interfaceLoaderLabel } from './interfaceLoaderLabel'

describe('interfaceLoaderLabel (LB-1363)', () => {
  it('says the chat’s words on New Chat’s addresses, / and /chat and /chat/c/<caseId>', () => {
    expect(interfaceLoaderLabel('/')).toBe(CHAT_LOADER_LABEL)
    expect(interfaceLoaderLabel('/chat')).toBe(CHAT_LOADER_LABEL)
    expect(interfaceLoaderLabel('/chat/')).toBe(CHAT_LOADER_LABEL)
    expect(interfaceLoaderLabel('/chat/c/e_1')).toBe(CHAT_LOADER_LABEL)
    expect(interfaceLoaderLabel('/chat/c/e_6af4bf612d067e7ff85c719f')).toBe(CHAT_LOADER_LABEL)
  })
  it('says its own words on every other page', () => {
    expect(interfaceLoaderLabel('/history')).toBe(APP_LOADER_LABEL)
    expect(interfaceLoaderLabel('/chat/t_1')).toBe(APP_LOADER_LABEL)
    expect(interfaceLoaderLabel('/chat/c')).toBe(APP_LOADER_LABEL)
    expect(interfaceLoaderLabel('/chatty')).toBe(APP_LOADER_LABEL)
    expect(interfaceLoaderLabel('/playbooks/key')).toBe(APP_LOADER_LABEL)
  })
  it('reads the route past the mount path', () => {
    expect(interfaceLoaderLabel('/c/app_1/', '/c/app_1/')).toBe(CHAT_LOADER_LABEL)
    expect(interfaceLoaderLabel('/c/app_1/chat/c/e_1', '/c/app_1/')).toBe(CHAT_LOADER_LABEL)
    expect(interfaceLoaderLabel('/c/app_1/history', '/c/app_1/')).toBe(APP_LOADER_LABEL)
  })
  it('reads the same on a second call', () => {
    expect(interfaceLoaderLabel('/c/app_1/chat/c/e_1', '/c/app_1/')).toBe(
      interfaceLoaderLabel('/c/app_1/chat/c/e_1', '/c/app_1/'),
    )
    expect(interfaceLoaderLabel('/chat/c/e_1')).toBe(interfaceLoaderLabel('/chat/c/e_1'))
  })
})

// The review on PR #979: the decision named only / and /chat while the code also covers
// /chat/c/<caseId>, so its reason and its §3 must name all three.
const DECISION = readFileSync(
  new URL('../../../prd/decisions/dec.2026-11-29.new-chat-frame-loader-says-opening-the-chat.md', import.meta.url),
  'utf8',
)

describe('the frame-loader decision names every New Chat address (LB-1363)', () => {
  it('names /, /chat and /chat/c/<caseId> in the reason', () => {
    const reason = DECISION.match(/^reason: .*$/m)?.[0] ?? ''
    expect(reason).toContain('(/, /chat and /chat/c/<caseId>)')
  })
  it('names /, /chat and /chat/c/<caseId> in §3', () => {
    const why = DECISION.slice(DECISION.indexOf('## 3.'))
    expect(why).toContain('(`/`, `/chat` and `/chat/c/<caseId>`)')
  })
})

// LB-1632: index.html draws a plain copy of the frame's loader in #root, so a slow line shows it from
// the first frame instead of a blank page. Its words come from a small inline script, which must say
// what interfaceLoaderLabel says on every address, or the words change when React takes over.
const INDEX_HTML = readFileSync(new URL('../../index.html', import.meta.url), 'utf8')

function staticLoaderLabel(pathname: string, base: string): string {
  const script = [...INDEX_HTML.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .map((match) => match[1])
    .find((body) => body.includes('boot-loader-label'))
  if (!script) throw new Error('index.html has no boot-loader-label script')
  const label = { textContent: '' }
  const document = { getElementById: (id: string) => (id === 'boot-loader-label' ? label : null) }
  const window = { location: { pathname } }
  new Function('window', 'document', script.replace('%BASE_URL%', base))(window, document)
  return label.textContent
}

describe('the first-paint loader in index.html (LB-1632)', () => {
  it('sits inside #root, so React replaces it on mount', () => {
    expect(INDEX_HTML).toMatch(/<div id="root"><div class="boot-loader">[\s\S]*?role="status"[\s\S]*?<\/div><\/div>/)
  })
  it('stops turning for someone who asks for less motion', () => {
    expect(INDEX_HTML).toMatch(/@media \(prefers-reduced-motion: reduce\) \{ \.boot-loader-ring \{ animation: none; \} \}/)
  })
  it.each([
    ['/', '/'],
    ['/chat', '/'],
    ['/chat/c/e_1', '/'],
    ['/login', '/'],
    ['/playbooks/key', '/'],
    ['/chat/t_1', '/'],
    ['/c/app_1/', '/c/app_1/'],
    ['/c/app_1/chat/c/e_1', '/c/app_1/'],
    ['/c/app_1/history', '/c/app_1/'],
    ['/chat', './'],
    ['/requests', './'],
  ])('says what the frame says on %s (base %s)', (pathname, base) => {
    expect(staticLoaderLabel(pathname, base)).toBe(interfaceLoaderLabel(pathname, base === './' ? '' : base))
  })
})
