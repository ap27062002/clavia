import { describe, expect, it, vi } from 'vitest';

vi.mock('@unifyapps/app-builder-sdk', () => ({ useMqttSubscribe: vi.fn() }))

const { toStreamedIssue } = await import('../clauseStream')

// one message as the analysis automation's Send MQTT step writes it
const message = {
  artifactsId: 'art_1',
  clauseTitle: 'Term and Survival',
  clauseText: 'continues for ten (10) years',
  clauseUpdatedText: '',
  rationale: 'Ten years is past the fallback.',
  recommendation: 'counter',
  classification: 'redline',
  positions: [{ label: 'Starting Position', updatedClauseText: 'continues for two (2) years' }],
}

describe('a streamed clause', () => {
  it('becomes a clause of the run it belongs to', () => {
    expect(toStreamedIssue(message, 'art_1')).toEqual({
      provision: 'Term and Survival',
      clauseText: 'continues for ten (10) years',
      updatedClauseText: '',
      rationale: 'Ten years is past the fallback.',
      recommendation: 'counter',
      classification: 'redline',
      positions: message.positions,
    })
  })

  it("is ignored when it is another run's, or not a clause at all", () => {
    expect(toStreamedIssue(message, 'art_2')).toBeUndefined()
    expect(toStreamedIssue({ ...message, artifactsId: undefined }, 'art_1')).toBeUndefined()
    expect(toStreamedIssue('not json', 'art_1')).toBeUndefined()
    expect(toStreamedIssue(message, '')).toBeUndefined()
  })
})
