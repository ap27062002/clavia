import { describe, expect, it } from 'vitest';
import { positionOptionLabels } from '../positionLabels';

// LB-263: the picker names each wording Starting Position, Fallback 1 … Fallback N.
describe('the position picker labels', () => {
  it('names the starting position and numbers the fallbacks in playbook order', () => {
    const labels = positionOptionLabels([
      { id: 'option-0', position: 'preferred', label: 'Preferred' },
      { id: 'option-1', position: 'fallback', label: 'Acceptable fallback' },
      { id: 'option-2', position: 'fallback' },
    ]);

    expect([...labels.values()]).toEqual(['Starting Position', 'Fallback 1', 'Fallback 2']);
  });

  it('keeps the number a fallback names, from its label or its key', () => {
    const labels = positionOptionLabels([
      { id: 'option-0', position: 'fallback', key: 'fallback_2' },
      { id: 'option-1', position: 'fallback', label: 'Fallback 3' },
      { id: 'option-2', position: 'fallback', label: 'Fallback' },
    ]);

    expect([...labels.values()]).toEqual(['Fallback 2', 'Fallback 3', 'Fallback 1']);
  });

  it('gives an unnumbered fallback the next number not already used', () => {
    const labels = positionOptionLabels([
      { id: 'a', position: 'fallback' },
      { id: 'b', position: 'fallback', key: 'fallback_1' },
    ]);

    expect(labels.get('a')).toBe('Fallback 2');
    expect(labels.get('b')).toBe('Fallback 1');
  });

  it('keeps the playbook field name for a not-acceptable wording', () => {
    expect(positionOptionLabels([{ id: 'x', position: 'unacceptable' }]).get('x')).toBe('Not acceptable');
  });
});
