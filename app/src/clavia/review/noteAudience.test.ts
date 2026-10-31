// A clause note and who it is for (LB-163).
//
// What each failure here would mean on screen: a note saved against the wrong audience, a
// placeholder that promises the wrong reader, a chip that pre-fills a box that was meant to
// open empty, an Undo that puts a note back in the wrong place, or a gold connector on a
// clause whose notes are all internal — which would say something left the building when
// nothing did.
import { beforeEach, describe, expect, it } from 'vitest'
import {
  AUDIENCE_HINT,
  AUDIENCE_LABEL,
  addNote,
  chipLabelFor,
  composerKey,
  editNote,
  hasShared,
  newNoteId,
  noteCount,
  noteCountLabel,
  NOT_SAVED_MARK,
  NOT_SAVED_NOTICE,
  placeholderFor,
  removeNote,
  resetNoteIds,
  restoreNote,
  suggestedWording,
  type ClauseNote,
  type ClauseNotes,
} from './noteAudience'

const note = (over: Partial<ClauseNote> = {}): ClauseNote => ({
  id: 'n1',
  text: 'We cap this at two years.',
  audience: 'internal',
  by: 'You',
  at: 1_700_000_000_000,
  ...over,
})

beforeEach(() => {
  resetNoteIds()
})

describe('the two audiences', () => {
  it('names them as the product does', () => {
    expect(AUDIENCE_LABEL.internal).toBe('Internal')
    expect(AUDIENCE_LABEL.theirs).toBe('For them')
  })

  it('does not promise a Word comment, because nothing on this screen writes one', () => {
    // the prototype says "Goes to the other side as a Word comment"; the app cannot, so the
    // hint says what is meant and not what happens
    expect(AUDIENCE_HINT.theirs).toBe('Meant for the other side')
    expect(AUDIENCE_HINT.theirs).not.toMatch(/word/i)
    expect(AUDIENCE_HINT.internal).toBe('Only your team sees this')
  })
})

describe('the not-saved admission', () => {
  // conv.not-built-yet puts this composer in the SECOND shape — a control whose choice looks
  // as though it landed — and calls that worse than a stub. These two strings are the whole
  // of what stops it being that, so they are pinned here: a quiet reword back to fine print,
  // or dropping the clause that names what it waits for, should fail a test and not a review.
  it('says the choice is not kept, and what it is waiting for', () => {
    expect(NOT_SAVED_NOTICE).toContain('not saved yet')
    expect(NOT_SAVED_NOTICE).toContain('gone on reload')
    // conv.not-built-yet.r.a-stub-says-what-it-waits-for asks it to name the thing it waits
    // for, which is what makes "yet" a thing the product owes rather than a vague promise
    expect(NOT_SAVED_NOTICE).toMatch(/waiting on a field/)
    // and it must not leave a reader thinking the words were lost too — those are recorded
    expect(NOT_SAVED_NOTICE).toMatch(/words are kept/)
  })

  it('marks a saved note as unsaved, so its badge is not a false confirmation', () => {
    expect(NOT_SAVED_MARK).toBe('· not saved')
  })
})

describe('placeholderFor', () => {
  it('addresses your team, or the other side', () => {
    expect(placeholderFor('internal')).toBe('Note for your team…')
    expect(placeholderFor('theirs')).toBe('Comment for the other side…')
  })
})

describe('chipLabelFor', () => {
  it('offers the playbook’s comment to them, and its wording to your team', () => {
    expect(chipLabelFor('theirs')).toBe('Use the playbook’s comment')
    expect(chipLabelFor('internal')).toBe('Use the playbook’s wording')
  })
})

describe('suggestedWording', () => {
  it('prefers the first option, then what we concede, then what we need', () => {
    expect(suggestedWording({ options: [{ text: 'Two years.' }], concede: 'Three.', need: 'One.' })).toBe('Two years.')
    expect(suggestedWording({ concede: 'Three.', need: 'One.' })).toBe('Three.')
    expect(suggestedWording({ need: 'One.' })).toBe('One.')
  })

  it('is the empty string when the playbook suggests nothing, so no chip is offered', () => {
    expect(suggestedWording({})).toBe('')
    expect(suggestedWording({ options: [], concede: null, need: null })).toBe('')
    // an option with no text of its own must not win over what we concede
    expect(suggestedWording({ options: [{}], concede: 'Three.' })).toBe('Three.')
  })
})

describe('hasShared', () => {
  it('is true as soon as one note is for the other side', () => {
    expect(hasShared([note(), note({ id: 'n2', audience: 'theirs' })])).toBe(true)
  })

  it('is false for notes that are all internal, and for none at all', () => {
    expect(hasShared([note(), note({ id: 'n2' })])).toBe(false)
    expect(hasShared([])).toBe(false)
    expect(hasShared(undefined)).toBe(false)
  })
})

describe('noteCountLabel', () => {
  it('counts one note in the singular', () => {
    expect(noteCountLabel(1)).toBe('1 note')
    expect(noteCountLabel(3)).toBe('3 notes')
    expect(noteCountLabel(0)).toBe('0 notes')
  })
})

describe('addNote', () => {
  it('puts a note on the clause, trimmed, with its audience', () => {
    const next = addNote({}, 'CL-1', { text: '  Cap it.  ', audience: 'theirs', by: 'You' })
    expect(next['CL-1']).toHaveLength(1)
    expect(next['CL-1'][0]).toMatchObject({ text: 'Cap it.', audience: 'theirs', by: 'You' })
  })

  it('adds nothing at all for empty or whitespace-only words', () => {
    expect(addNote({}, 'CL-1', { text: '', audience: 'internal', by: 'You' })).toEqual({})
    expect(addNote({}, 'CL-1', { text: '   \n ', audience: 'internal', by: 'You' })).toEqual({})
  })

  it('appends, keeping the notes already there in order', () => {
    const one = addNote({}, 'CL-1', { id: 'a', text: 'First.', audience: 'internal', by: 'You' })
    const two = addNote(one, 'CL-1', { id: 'b', text: 'Second.', audience: 'theirs', by: 'You' })
    expect(two['CL-1'].map((n) => n.id)).toEqual(['a', 'b'])
  })

  it('leaves the other clauses alone', () => {
    const start: ClauseNotes = { 'CL-2': [note()] }
    const next = addNote(start, 'CL-1', { text: 'New.', audience: 'internal', by: 'You' })
    expect(next['CL-2']).toBe(start['CL-2'])
  })
})

describe('newNoteId', () => {
  it('does not repeat inside one millisecond', () => {
    // two notes added in the same tick would otherwise share a key and React would draw one twice
    expect(newNoteId(1000)).not.toBe(newNoteId(1000))
  })
})

describe('editNote', () => {
  const start: ClauseNotes = { 'CL-1': [note({ id: 'a' }), note({ id: 'b', audience: 'theirs' })] }

  it('changes the words', () => {
    const next = editNote(start, 'CL-1', 'a', { text: 'Cap it at one year.' })
    expect(next['CL-1'][0].text).toBe('Cap it at one year.')
    expect(next['CL-1'][0].audience).toBe('internal')
  })

  it('changes the audience on its own, after the fact', () => {
    const next = editNote(start, 'CL-1', 'a', { audience: 'theirs' })
    expect(next['CL-1'][0].audience).toBe('theirs')
    expect(next['CL-1'][0].text).toBe(note().text)
  })

  it('deletes a note whose words are emptied, as the prototype does', () => {
    const next = editNote(start, 'CL-1', 'a', { text: '   ' })
    expect(next['CL-1'].map((n) => n.id)).toEqual(['b'])
  })

  it('touches nothing for a clause or an id it does not know', () => {
    expect(editNote(start, 'CL-9', 'a', { text: 'x' })).toBe(start)
    expect(editNote(start, 'CL-1', 'zz', { text: 'x' })['CL-1'].map((n) => n.text)).toEqual([note().text, note().text])
  })
})

describe('removeNote and restoreNote', () => {
  it('takes the note off and hands back where it was', () => {
    const start: ClauseNotes = { 'CL-1': [note({ id: 'a' }), note({ id: 'b' }), note({ id: 'c' })] }
    const { notes, undo } = removeNote(start, 'CL-1', 'b')
    expect(notes['CL-1'].map((n) => n.id)).toEqual(['a', 'c'])
    expect(undo?.at).toBe(1)
  })

  it('puts it back in the middle, not on the end', () => {
    const start: ClauseNotes = { 'CL-1': [note({ id: 'a' }), note({ id: 'b' }), note({ id: 'c' })] }
    const { notes, undo } = removeNote(start, 'CL-1', 'b')
    expect(restoreNote(notes, 'CL-1', undo!)['CL-1'].map((n) => n.id)).toEqual(['a', 'b', 'c'])
  })

  it('drops the clause key entirely when its last note goes', () => {
    const { notes } = removeNote({ 'CL-1': [note({ id: 'a' })] }, 'CL-1', 'a')
    expect(notes['CL-1']).toBeUndefined()
    // and the restore rebuilds it
    expect(restoreNote(notes, 'CL-1', { note: note({ id: 'a' }), at: 0 })['CL-1']).toHaveLength(1)
  })

  it('reports nothing to undo for an id it does not hold', () => {
    const start: ClauseNotes = { 'CL-1': [note({ id: 'a' })] }
    expect(removeNote(start, 'CL-1', 'zz')).toEqual({ notes: start, undo: null })
    expect(removeNote(start, 'CL-9', 'a')).toEqual({ notes: start, undo: null })
  })
})

describe('noteCount', () => {
  it('counts the notes on a clause, and nothing for one with none', () => {
    expect(noteCount({ 'CL-1': [note(), note({ id: 'b' })] }, 'CL-1')).toBe(2)
    expect(noteCount({}, 'CL-1')).toBe(0)
  })
})

describe('composerKey', () => {
  it('saves on Cmd+Enter and on Ctrl+Enter', () => {
    expect(composerKey({ key: 'Enter', metaKey: true })).toBe('save')
    expect(composerKey({ key: 'Enter', ctrlKey: true })).toBe('save')
  })

  it('does nothing for a bare Enter, because a note runs to several lines', () => {
    expect(composerKey({ key: 'Enter' })).toBeNull()
  })

  it('cancels on Escape', () => {
    expect(composerKey({ key: 'Escape' })).toBe('cancel')
  })

  it('means nothing for any other key', () => {
    expect(composerKey({ key: 'a', metaKey: true })).toBeNull()
    expect(composerKey({ key: 'Tab' })).toBeNull()
  })
})
