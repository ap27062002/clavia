import { describe, expect, it } from 'vitest'
import {
  NOBODY_YET_PROTO,
  ONLY_YOU_FOR_NOW,
  SCOPE_HINT,
  aiWords,
  initialsOf,
  peopleLine,
  restrictedLine,
  savedToast,
  scopeName,
  shareButtonLabel,
  shareSummary,
  windowTitle,
} from './sharing'

// Every word here is proto:chat-input-v1/chat-input.html's, in "function openEditor(p,body)".
const ps = (...names: string[]) => names.map((name) => ({ name }))

describe('the window title', () => {
  it('reads New prompt or Edit prompt, then each sharing screen', () => {
    expect(windowTitle('main', true)).toBe('New prompt')
    expect(windowTitle('main', false)).toBe('Edit prompt')
    expect(windowTitle('who', true)).toBe('Who can use this prompt?')
    expect(windowTitle('ppl', false)).toBe('Restricted')
  })
})

describe('the scopes', () => {
  it('are named Only me, Restricted and Everyone at the workspace', () => {
    expect(scopeName('ME')).toBe('Only me')
    expect(scopeName('RESTRICTED')).toBe('Restricted')
    expect(scopeName('EVERYONE', 'UnifyApps')).toBe('Everyone at UnifyApps')
    expect(scopeName('EVERYONE')).toBe('Everyone at the workspace')
  })
  it('are described as the prototype describes them', () => {
    expect(SCOPE_HINT).toEqual({ ME: 'Nobody else can see it', RESTRICTED: 'Only the people you choose', EVERYONE: 'Anyone signed in to your workspace' })
  })
})

describe('peopleLine and restrictedLine', () => {
  it('names people by first name, then counts the rest', () => {
    expect(peopleLine([])).toBe('Only you')
    expect(peopleLine(ps('Matt Rivera'))).toBe('You and Matt')
    expect(peopleLine(ps('Matt Rivera', 'Grace Coleman'))).toBe('You, Matt and Grace')
    expect(peopleLine(ps('Matt Rivera', 'Grace Coleman', 'Priya Shah'))).toBe('You, Matt, Grace and Priya')
    expect(peopleLine(ps('Matt Rivera', 'Grace Coleman', 'Priya Shah', 'Hannah Lee', 'Aisha Khan'))).toBe('You, Matt, Grace and 3 more')
  })
  it('gives Restricted its hint while nobody is on it', () => {
    expect(restrictedLine([])).toBe('Only the people you choose')
    expect(restrictedLine(ps('Matt Rivera'))).toBe('You and Matt')
  })
})

describe('the share button', () => {
  it('reads the scope, with the count for Restricted', () => {
    expect(shareButtonLabel('ME', 0)).toBe('Only me')
    expect(shareButtonLabel('RESTRICTED', 0)).toBe('Restricted')
    expect(shareButtonLabel('RESTRICTED', 2)).toBe('Restricted · 2')
    expect(shareButtonLabel('EVERYONE', 3, 'UnifyApps')).toBe('Everyone at UnifyApps')
  })
  it('tells who can see it in its tooltip', () => {
    expect(shareSummary('ME', [])).toBe('Nobody else can see it')
    expect(shareSummary('EVERYONE', [])).toBe('Anyone signed in to your workspace')
    expect(shareSummary('RESTRICTED', [])).toBe(NOBODY_YET_PROTO)
    expect(NOBODY_YET_PROTO).toBe('Nobody yet — choose who')
    expect(shareSummary('RESTRICTED', ps('Matt Rivera'))).toBe('You and Matt')
  })
})

describe('the AI line', () => {
  it('writes an empty prompt and edits a written one', () => {
    expect(aiWords(false)).toEqual({ button: 'Write with AI', placeholder: 'What should this prompt do?', done: 'Prompt written' })
    expect(aiWords(true)).toEqual({ button: 'Edit with AI', placeholder: 'What should change?', done: 'Prompt updated' })
  })
})

describe('the rest of the window words', () => {
  it('match the prototype', () => {
    expect(savedToast(true)).toBe('Prompt created.')
    expect(savedToast(false)).toBe('Prompt saved.')
    expect(ONLY_YOU_FOR_NOW).toBe('Only you can use this prompt for now. Add the people who should have it.')
    expect(initialsOf('Roger Bennett')).toBe('RB')
    expect(initialsOf('Mary Ann de Vries')).toBe('MV')
    expect(initialsOf('cher')).toBe('C')
    expect(initialsOf('  ')).toBe('?')
  })
})
