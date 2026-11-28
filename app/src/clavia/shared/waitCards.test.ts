// The working card's words on each wait (LB-559), in the prototype's order.
import { describe, expect, it } from 'vitest'
import { WAIT, buildWork, readWork, signWork, submitSub, submitWork, templateOf, uploadDocWork, uploadVersionWork, samePicks, pickedFor, namedAsPicked, uploadWhy } from './waitCards'

const labels = (w: { steps: { label: string }[] }) => w.steps.map((s) => s.label)

describe('uploadDocWork', () => {
  it('reads their paper: Uploading, Reading the document, Finding the parties, dates and governing law', () => {
    const w = uploadDocWork({ name: 'Acme NDA.docx', size: 48_000 }, 'Acme', 'Acme Ltd')
    expect(w.title).toBe('Reading Acme’s Acme NDA')
    expect(w.sub).toBe('Acme NDA.docx · 48 KB')
    expect(labels(w)).toEqual(['Uploading', 'Reading the document', 'Finding the parties, dates and governing law'])
    expect(w.steps.map((s) => s.meta)).toEqual(['48 KB', 'DOCX', 'Acme Ltd'])
  })
  it('says no side when there is no counterparty', () => {
    expect(uploadDocWork({ name: 'MSA.docx', size: 1 }, null, null).title).toBe('Reading MSA')
  })
  it('ticks the last step with the governing law first, else the counterparty, as the prototype’s law || counterparty', () => {
    expect(uploadDocWork({ name: 'MSA.docx', size: 1 }, 'Acme', 'Acme Ltd', 'England and Wales').steps[2]!.meta).toBe('England and Wales')
    expect(uploadDocWork({ name: 'MSA.docx', size: 1 }, 'Acme', 'Acme Ltd', null).steps[2]!.meta).toBe('Acme Ltd')
  })
})

describe('uploadVersionWork', () => {
  it('adds v<n>: Uploading v<n>, Finding what changed from v<n-1>, Checking approval rules', () => {
    const w = uploadVersionWork({ size: 2_400_000 }, 3, 'MSA.docx', 'Acme Ltd', 'Acme’s markup')
    expect(w.title).toBe('Adding v3 of MSA')
    expect(w.sub).toBe('Acme Ltd · replaces v2')
    expect(labels(w)).toEqual(['Uploading v3', 'Finding what changed from v2', 'Checking approval rules'])
    expect(w.steps.map((s) => s.meta)).toEqual(['2.4 MB', 'Acme’s markup', 'none'])
  })
})

describe('signWork', () => {
  it('sends one document: Preparing the document, Placing signature fields, Sending to every signer', () => {
    const w = signWork([{ name: 'Acme NDA.docx', v: 2 }], ['Jo Park', 'Sam Lee'])
    expect(w.title).toBe('Sending Acme NDA for signature')
    expect(w.sub).toBe('v2 · 2 signers')
    expect(labels(w)).toEqual(['Preparing the document', 'Placing signature fields', 'Sending to every signer'])
    expect(w.steps.map((s) => s.meta)).toEqual(['v2 · PDF', '4 fields', 'Jo Park, Sam Lee'])
  })
  it('names two documents, and counts three or more', () => {
    expect(signWork([{ name: 'A.docx', v: 1 }, { name: 'B.docx', v: 2 }], ['Jo']).title).toBe('Sending A and B for signature')
    const w = signWork([{ name: 'A', v: 1 }, { name: 'B', v: 1 }, { name: 'C', v: 1 }], ['Jo'])
    expect(w.title).toBe('Sending 3 documents for signature')
    expect(w.steps[0]).toEqual({ label: 'Preparing the documents', meta: '3 documents · PDF' })
  })
})

describe('readWork', () => {
  const base = { key: 'RQ-1041', first: 'Sofia', type: 'NDA', docCount: 0, doc: null }
  it('reads a request made in the app: what was asked, the documents check, the summary', () => {
    const w = readWork({ ...base, channel: null })
    expect(w.title).toBe('Reading the request')
    expect(w.sub).toBe('RQ-1041 · from Sofia')
    expect(labels(w)).toEqual(['Reading what was asked', 'Checking documents and signatures', 'Writing the summary'])
    expect(w.steps[1]!.meta).toBe('none yet')
  })
  it('reads an email into a request: the message, its first attachment, the summary', () => {
    const w = readWork({ ...base, channel: 'Gmail', doc: { name: 'Vantage SLA.docx', versions: 1 }, docCount: 2 })
    expect(w.title).toBe('Reading Sofia’s email')
    expect(w.sub).toBe('Gmail · 2 attachments')
    expect(labels(w)).toEqual(['Reading the message', 'Reading Vantage SLA', 'Writing the summary'])
  })
  it('says a message for a channel that is not mail, as the prototype does', () => {
    expect(readWork({ ...base, channel: 'Teams' }).title).toBe('Reading Sofia’s Teams message')
    expect(readWork({ ...base, channel: 'Outlook' }).title).toBe('Reading Sofia’s Outlook message')
  })
})

describe('Submit with AI', () => {
  it('builds the request: what you need, the type, what legal needs', () => {
    const w = buildWork(null)
    expect(w.title).toBe('Building your request')
    expect(labels(w)).toEqual(['Reading what you need', 'Working out the request type', 'Checking what legal needs'])
    expect(w.steps[1]!.meta).toBeUndefined()
    expect(buildWork('NDA').steps[1]!.meta).toBe('NDA')
    expect(buildWork('NDA').steps[2]!.label).toBe('Checking what legal needs for an NDA')
    expect(buildWork('Something else').steps[2]!.label).toBe('Checking what legal needs')
  })
  it('submits: Creating the request, the template draft when there is one, Telling you where to follow it', () => {
    const w = submitWork({ title: 'Acme — NDA', number: null, from: 'Grace Hall', template: 'Mutual NDA' })
    expect(w.title).toBe('Sending Acme — NDA to legal')
    expect(w.sub).toBe('from Grace Hall')
    expect(labels(w)).toEqual(['Creating the request', 'Drafting from the Mutual NDA template', 'Telling you where to follow it'])
    expect(labels(submitWork({ title: null, number: null, from: null, template: null }))).toEqual(['Creating the request', 'Telling you where to follow it'])
  })
  it('leads the line under the title with the number once Create Request gives it, as rqSubmit says it', () => {
    expect(submitSub('RQ-1042', 'Grace Hall')).toBe('RQ-1042 · from Grace Hall')
    expect(submitSub(null, 'Grace Hall')).toBe('from Grace Hall')
    expect(submitSub(null, null)).toBeUndefined()
  })
  it('reads the template off the card’s Starts from row', () => {
    expect(templateOf('Our Mutual NDA template')).toBe('Mutual NDA')
    expect(templateOf('Acme’s paper')).toBeNull()
    expect(templateOf(undefined)).toBeNull()
  })
})

describe('WAIT', () => {
  it('keeps the prototype’s beats, and the PM’s Still working line on Compare', () => {
    expect(WAIT.compare).toEqual({ beatMs: 1100, slow: 'Long contracts can take up to a minute.' })
    expect(WAIT.sign.beatMs).toBe(1000)
    expect(WAIT.read.beatMs).toBe(900)
    expect(WAIT.upload).toEqual({ beatMs: 950, slow: 'Long contracts can take up to a minute.' })
    expect(WAIT.build).toEqual({ beatMs: 900, slow: 'This usually takes a few seconds.' })
    expect(WAIT.submit.beatMs).toBe(800)
  })
})

describe('samePicks', () => {
  const a = [{ docId: 'd1', v: 2 }]
  it('is the same documents at the same versions', () => expect(samePicks(a, [{ docId: 'd1', v: 2 }])).toBe(true))
  it('is not, once a new version landed', () => expect(samePicks(a, [{ docId: 'd1', v: 3 }])).toBe(false))
  it('is not, once a document dropped out', () => expect(samePicks(a, [])).toBe(false))
})

describe('an uploaded row and its picked file (LB-559)', () => {
  it('pairs by size, as the uploader cleans the name', () => {
    const a = { name: 'My NDA.docx', size: 10 }
    const b = { name: 'Other one.docx', size: 20 }
    expect(pickedFor([a, b], [{ size: 10 }, { size: 20 }])).toEqual([a, b])
  })
  it('pairs two files of one size in order, each once', () => {
    const a = { name: 'a b.docx', size: 10 }
    const b = { name: 'c d.docx', size: 10 }
    expect(pickedFor([a, b], [{ size: 10 }, { size: 10 }])).toEqual([a, b])
  })
  it('leaves a row with no file of its size unpaired', () => {
    expect(pickedFor([{ size: 10 }], [{ size: 99 }])).toEqual([undefined])
  })
})

// LB-1305 (legal-document.add.r.a-file-becomes-a-document-or-the-next-version): the document is
// titled from the name it is sent, and the uploader's name has "_" for each space
describe('namedAsPicked', () => {
  it('names each uploaded row as the person named its picked file, keeping its id and url', () => {
    const rows = [
      { id: 'u1', name: 'My_NDA.docx', size: 10, url: '/api/file/My_NDA.docx' },
      { id: 'u2', name: 'Their_paper.docx', size: 20, url: '/api/file/Their_paper.docx' },
    ]
    expect(namedAsPicked(rows, [{ name: 'Their paper.docx', size: 20 }, { name: 'My NDA.docx', size: 10 }])).toEqual([
      { id: 'u1', name: 'My NDA.docx', size: 10, url: '/api/file/My_NDA.docx' },
      { id: 'u2', name: 'Their paper.docx', size: 20, url: '/api/file/Their_paper.docx' },
    ])
  })
  it('keeps the uploader name on a row with no picked file of its size', () => {
    expect(namedAsPicked([{ name: 'A_b.docx', size: 99 }], [{ name: 'A b.docx', size: 10 }])).toEqual([{ name: 'A_b.docx', size: 99 }])
  })
})

describe('why an upload failed (LB-559)', () => {
  it("keeps the uploader's sentence", () => {
    expect(uploadWhy('The file is too large.')).toBe('The file is too large.')
  })
  it('never shows a bare error name, or nothing', () => {
    expect(uploadWhy('SaveError')).toBe('The upload did not finish. Try again.')
    expect(uploadWhy(undefined)).toBe('The upload did not finish. Try again.')
  })
})
