import { hashText } from '../pure/acceptText';
import { debugLog, errorMessage } from '../trace';
import type { SavedCopy } from '../types';
import { pack, unpack } from './packing';

// Copies live in pane memory and, compressed, in browser storage so a pane reload in the same
// browser keeps Undo. Copies older than KEEP_DAYS are dropped; valid copies of other rows never
// are, so when storage is full Undo works until the pane is closed.
export const KEEP_DAYS = 14;
export const STORE_CAP = 2500000; // characters per saved copy in browser storage
export const INDEX_KEY = 'cpAcceptUndo|index';
const DAY_MS = 864e5;

const inMemory = new Map<string, SavedCopy>();

export function storageKey(docKey: string, rowId: string): string {
  return `cpAcceptUndo|${hashText(docKey)}|${rowId}`;
}

/** Index entries other than `keepKey` older than KEEP_DAYS; a non-numeric stamp counts as old. */
export function expiredKeys(
  index: Record<string, unknown>,
  keepKey: string,
  now: number,
): string[] {
  const cutoff = now - KEEP_DAYS * DAY_MS;
  return Object.keys(index).filter((key) => {
    const stamp = index[key];
    return key !== keepKey && !(typeof stamp === 'number' && stamp > cutoff);
  });
}

export function isSavedCopyFor(value: unknown, docKey: string, rowId: string): value is SavedCopy {
  if (!value || typeof value !== 'object') return false;
  const copy = value as Partial<SavedCopy>;
  return copy.kind === 'cp-accept' && copy.doc === docKey && copy.row === rowId;
}

function getStore(): Storage | null {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

function readIndex(store: Storage): Record<string, unknown> {
  try {
    return (JSON.parse(store.getItem(INDEX_KEY) || '{}') as Record<string, unknown> | null) ?? {};
  } catch {
    return {};
  }
}

/** A copy saved by an earlier Accept of this row: pane memory first, then browser storage. */
export async function loadSavedCopy(docKey: string, rowId: string): Promise<SavedCopy | null> {
  let found: unknown = inMemory.get(`${docKey}|${rowId}`) ?? null;
  const store = getStore();
  if (!found && store) {
    try {
      found = await unpack(store.getItem(storageKey(docKey, rowId)));
    } catch (error) {
      debugLog('stored copy unreadable:', errorMessage(error));
      found = null;
    }
  }
  return isSavedCopyFor(found, docKey, rowId) ? found : null;
}

export function forgetSavedCopy(docKey: string, rowId: string) {
  inMemory.delete(`${docKey}|${rowId}`);
  const store = getStore();
  if (!store) return;
  try {
    const key = storageKey(docKey, rowId);
    store.removeItem(key);
    const { [key]: _forgotten, ...index } = readIndex(store);
    store.setItem(INDEX_KEY, JSON.stringify(index));
  } catch {
    // storage unavailable: the memory copy is gone, which is what matters here
  }
}

/**
 * Keeps the copy; true when it reached browser storage, false when it lives in this pane only.
 * The memory entry holds the copy itself, so later after-state writes reach it too.
 */
export async function keepSavedCopy(copy: SavedCopy): Promise<boolean> {
  inMemory.set(`${copy.doc}|${copy.row}`, copy);
  const store = getStore();
  if (!store) return false;
  const key = storageKey(copy.doc, copy.row);
  try {
    const stored = readIndex(store);
    const expired = new Set(expiredKeys(stored, key, Date.now()));
    expired.forEach((expiredKey) => {
      try {
        store.removeItem(expiredKey);
      } catch {
        // already gone
      }
    });
    const index = Object.fromEntries(
      Object.entries(stored).filter(([indexKey]) => !expired.has(indexKey)),
    );
    const slim = { ...copy, block: copy.restore === 'block' ? copy.block : null };
    const body = await pack(slim);
    if (body.length > STORE_CAP) {
      throw new Error(`copy too large for browser storage (${String(body.length)} chars)`);
    }
    store.setItem(key, body);
    index[key] = copy.at;
    store.setItem(INDEX_KEY, JSON.stringify(index));
    return true;
  } catch (error) {
    debugLog('undo copy kept in this pane only:', errorMessage(error));
    return false;
  }
}
