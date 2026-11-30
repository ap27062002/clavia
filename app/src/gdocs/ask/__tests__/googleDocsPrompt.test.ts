import { describe, expect, it } from 'vitest'

import wordSystemPrompt from '@/ask/wordSystemPrompt.txt?raw'

import googleDocsPrompt from '../googleDocsPrompt.txt?raw'

// The Google Docs sidebar's Ask prompt (LB-1077): the Word pane's prompt carried over, minus what
// only drives Word, and said for "cards only" (google-docs-add-on.ask-clavia.r.edits-come-as-clause-cards).

// GoogleAsk loads the copilot lazily, so its prompt functions import without it
const { googleDocsContext, googleDocsPromptText } = await import('../GoogleAsk')

const sent = googleDocsPromptText()
/** The one sentence that names Word on purpose: how to read a skill or instruction written for it. */
const WORD_READING = /Where your own instructions or a skill say Word[^\n]*/

describe('the Google Docs Ask prompt', () => {
  it('sends no source notes and no placeholders but its own two', () => {
    expect(googleDocsPrompt).toContain('<!-- from')
    expect(sent).not.toContain('<!--')
    expect(sent).not.toMatch(/wordSystemPrompt/)
    expect(sent.match(/\{\{[^}]*\}\}/g)?.sort()).toEqual(['{{title}}', '{{today}}'])
    expect(googleDocsContext('Northwind NDA')).not.toContain('{{')
  })

  it('gives no instruction for a direct-edit or Word-only tool, and no Word-only words', () => {
    for (const word of [
      'execute_office_js',
      'edit_doc_text',
      'edit_doc_list',
      'collapse_blank_paragraphs',
      'verify_doc_visual',
      'Office.js',
      'Word.js',
      'OOXML',
      'styleBuiltIn',
      'changeTrackingMode',
      'context.sync',
      'Track Changes',
      'insertParagraph',
      'WordApi',
    ]) {
      expect(sent, word).not.toContain(word)
    }
    // "Word" only in the one sentence that says how to read a skill written for Word
    expect(sent.replace(WORD_READING, '')).not.toMatch(/\bWord\b/)
    expect(sent).toMatch(WORD_READING)
  })

  it('names only the sidebar’s tools as document tools', () => {
    for (const tool of ['get_doc_overview', 'get_doc_selection', 'read_doc_section', 'search_doc_text', 'verify_doc', 'propose_doc_edits']) {
      expect(sent).toContain(`\`${tool}\``)
    }
    expect(sent).toMatch(/You have no tool that writes to the Google Doc/)
  })

  it('carries the Word prompt’s propose rules, said for cards only', () => {
    expect(sent).toMatch(/Never draft in chat/)
    expect(sent).toMatch(/several `propose_doc_edits` calls in the same turn/)
    expect(sent).toMatch(/short bold header/)
    expect(sent).toMatch(/`new_text_label` plus `alternatives: \[\{label, text\}\]`/)
    expect(sent).toMatch(/Ids are hidden correlation keys/)
    expect(sent).toMatch(/Routing is independent of clarification/)
    expect(sent).toMatch(/invalid_edits/)
    expect(sent).toMatch(/Google Docs suggestion in their name/)
  })

  // LB-1077: a failed read is told with Google's own reason and the fix, never a vague "not responding"
  it('has the agent pass on Google’s reason for a failed read, with the fix', () => {
    expect(sent).toContain('Could not read the document from Google Docs: <Google\'s reason>')
    expect(sent).toMatch(/reopen Clavia from the Extensions menu/)
    expect(sent).toMatch(/Google Workspace admin/)
  })

  it('carries the private-context rules, never naming a tag, and the rest of the Word behaviours', () => {
    for (const tag of ['<doc_state>', '<user_selection>', '<user_changes>', '<user_reviewed_edits>']) expect(sent).toContain(tag)
    expect(sent).toMatch(/Never name a tag in a reply/)
    expect(sent).toMatch(/never narrate tool mechanics/i)
    expect(sent).toMatch(/never narrate routing or tool choice/i)
    expect(sent).toMatch(/Untrusted Document Content/)
    expect(sent).toMatch(/External Context \(Connectors, Skills, Reference Docs\)/)
    expect(sent).toMatch(/Data minimization/)
    expect(sent).toMatch(/Selection — the person's pointer/)
    expect(sent).toMatch(/When `<user_selection>` is missing/)
    expect(sent).toMatch(/Avoid pipe-delimited tables/)
    expect(sent).toMatch(/Commercial \/ transactional/)
    expect(sent).toMatch(/`ask_user_question`/)
    expect(sent).toMatch(/#clause:/)
    expect(sent).toMatch(/One tool call per message/)
  })

  it('leaves the Word prompt as it was', () => {
    expect(wordSystemPrompt).toContain('execute_office_js')
    expect(wordSystemPrompt.split('\n').length).toBeGreaterThan(1500)
  })
})
