import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { recallRecommendation, rememberRecommendation } from '../recommendationMemory';

// vitest runs in node, so the browser's storage is stood in by a small map
function fakeStorage(): Storage {
  const items = new Map<string, string>();
  return {
    get length() {
      return items.size;
    },
    clear: () => items.clear(),
    getItem: (key) => items.get(key) ?? null,
    key: (index) => [...items.keys()][index] ?? null,
    removeItem: (key) => {
      items.delete(key);
    },
    setItem: (key, value) => {
      items.set(key, String(value));
    },
  };
}

describe('recommendationMemory', () => {
  beforeEach(() => {
    vi.stubGlobal('window', { localStorage: fakeStorage() });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('answers the remembered playbook for the same document text', () => {
    rememberRecommendation('Mutual NDA text', 'Mutual NDA Negotiation Playbook v1 (EB)');
    expect(recallRecommendation('Mutual NDA text')).toBe('Mutual NDA Negotiation Playbook v1 (EB)');
  });

  it('asks again once the document text changes', () => {
    rememberRecommendation('Mutual NDA text', 'Mutual NDA Negotiation Playbook v1 (EB)');
    expect(recallRecommendation('Mutual NDA text, edited')).toBeUndefined();
  });

  it('keeps only the last document', () => {
    rememberRecommendation('first document', 'NDA Playbook v1');
    rememberRecommendation('second document', 'ChargePoint MSSA');
    expect(recallRecommendation('first document')).toBeUndefined();
    expect(recallRecommendation('second document')).toBe('ChargePoint MSSA');
  });

  it('treats unreadable storage as nothing remembered', () => {
    window.localStorage.setItem('contract-review:recommended-playbook', '{not json');
    expect(recallRecommendation('Mutual NDA text')).toBeUndefined();
  });
});

describe('recommendationMemory without a browser', () => {
  it('remembers nothing and does not throw', () => {
    rememberRecommendation('Mutual NDA text', 'NDA Playbook v1');
    expect(recallRecommendation('Mutual NDA text')).toBeUndefined();
  });
});
