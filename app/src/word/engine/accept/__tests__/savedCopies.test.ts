import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import './helpers/fakeWindow';
import { pack, unpack } from '../store/packing';
import {
  expiredKeys,
  forgetSavedCopy,
  INDEX_KEY,
  keepSavedCopy,
  loadSavedCopy,
  STORE_CAP,
  storageKey,
} from '../store/savedCopies';
import type { SavedCopy } from '../types';

const DAY = 864e5;
const NOW = Date.UTC(2026, 9, 15);

function copyOf(row: string, overrides: Partial<SavedCopy> = {}): SavedCopy {
  return {
    v: 1,
    kind: 'cp-accept',
    mode: 'accept',
    row,
    title: 'Assignment',
    doc: 'https://example.test/contract.docx',
    at: NOW,
    version: 'test',
    me: 'Me',
    restore: 'content',
    paras: [],
    block: { first: 0, last: 1, ox: '<w:document/>', before: [] },
    ctx: null,
    targets: [],
    span: { first: 0, last: 0 },
    docParas: { before: 3, after: 3 },
    result: null,
    ...overrides,
  };
}

const readIndex = () =>
  JSON.parse(window.localStorage.getItem(INDEX_KEY) || '{}') as Record<string, number>;

beforeEach(() => {
  window.localStorage.clear();
  vi.spyOn(Date, 'now').mockReturnValue(NOW);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('expiredKeys', () => {
  it('drops copies older than 14 days and unreadable stamps, never the row being saved', () => {
    const index = { old: NOW - 15 * DAY, fresh: NOW - DAY, broken: 'x', mine: NOW - 30 * DAY };
    expect(expiredKeys(index, 'mine', NOW)).toEqual(['old', 'broken']);
  });
});

describe('keeping a saved copy', () => {
  it('evicts only expired copies of other rows, and indexes its own', async () => {
    const doc = 'https://example.test/contract.docx';
    const oldKey = storageKey(doc, 'old-row');
    const freshKey = storageKey(doc, 'fresh-row');
    window.localStorage.setItem(oldKey, 'J{}');
    window.localStorage.setItem(freshKey, 'J{}');
    window.localStorage.setItem(
      INDEX_KEY,
      JSON.stringify({ [oldKey]: NOW - 20 * DAY, [freshKey]: NOW - DAY }),
    );

    expect(await keepSavedCopy(copyOf('row-1'))).toBe(true);

    const ownKey = storageKey(doc, 'row-1');
    expect(window.localStorage.getItem(oldKey)).toBeNull();
    expect(window.localStorage.getItem(freshKey)).toBe('J{}');
    expect(readIndex()).toEqual({ [freshKey]: NOW - DAY, [ownKey]: NOW });
  });

  it('stores a content copy without its block, which only a block restore needs', async () => {
    await keepSavedCopy(copyOf('row-2'));
    const stored = (await unpack(
      window.localStorage.getItem(storageKey('https://example.test/contract.docx', 'row-2')),
    )) as SavedCopy;
    expect(stored.block).toBeNull();
  });

  it('keeps a copy too large for browser storage in this pane only', async () => {
    // node can gzip, and gzip shrinks the repeated text below the cap, so pack it as plain JSON
    vi.stubGlobal('CompressionStream', undefined);
    const huge = copyOf('row-3', {
      paras: [
        {
          i: 0,
          ox: 'x'.repeat(STORE_CAP),
          display: '',
          current: '',
          original: '',
          changes: [],
          comments: null,
          list: null,
          after: null,
        },
      ],
    });
    expect(await keepSavedCopy(huge)).toBe(false);
    expect(window.localStorage.getItem(storageKey(huge.doc, 'row-3'))).toBeNull();
    expect(await loadSavedCopy(huge.doc, 'row-3')).toBe(huge);
  });
});

describe('loading and forgetting a saved copy', () => {
  it('reads a copy from browser storage after a pane reload, for this document and row only', async () => {
    const copy = copyOf('row-4');
    window.localStorage.setItem(storageKey(copy.doc, 'row-4'), await pack(copy));
    expect(await loadSavedCopy(copy.doc, 'row-4')).toEqual(copy);
    window.localStorage.setItem(storageKey('other.docx', 'row-4'), await pack(copy));
    expect(await loadSavedCopy('other.docx', 'row-4')).toBeNull();
  });

  it('treats a corrupt stored copy as no copy', async () => {
    window.localStorage.setItem(storageKey('doc', 'row-5'), 'J{not json');
    expect(await loadSavedCopy('doc', 'row-5')).toBeNull();
  });

  it('forgets the memory and storage copies and the index entry', async () => {
    const copy = copyOf('row-6');
    await keepSavedCopy(copy);
    forgetSavedCopy(copy.doc, 'row-6');
    expect(await loadSavedCopy(copy.doc, 'row-6')).toBeNull();
    expect(readIndex()).toEqual({});
  });
});
