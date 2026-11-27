import { describe, expect, it } from 'vitest'

import { LISTED_SOURCES } from '@/data/chatCase'

import { GOOGLE_CHAT_KEY, GOOGLE_CHAT_SOURCE, googlePlace } from '../GoogleAsk'

// google-docs-add-on.ask-clavia.r.where-the-chat-is-kept: a chat from the sidebar is tagged
// GOOGLE_DOCS, as the Word pane's are tagged EXTENSION, so the app's History, which reads only the
// untagged, new_chat and playbook lists, leaves it out; the sidebar keeps it per document address.
describe('where a chat from the Google Docs sidebar is kept', () => {
  it('is tagged so the app’s History never lists it', () => {
    expect(GOOGLE_CHAT_SOURCE).toBe('GOOGLE_DOCS')
    expect(LISTED_SOURCES).not.toContain(GOOGLE_CHAT_SOURCE)
    expect(LISTED_SOURCES).not.toContain('EXTENSION')
  })

  it('is kept under the sidebar’s own key, for the Google Doc it was had in', () => {
    const url = 'https://docs.google.com/document/d/abc/edit'
    const place = googlePlace({ url, title: 'Northwind NDA' })
    expect(place).toMatchObject({ chatSource: GOOGLE_CHAT_SOURCE, chatIdKey: GOOGLE_CHAT_KEY, chatFor: url })
  })
})
