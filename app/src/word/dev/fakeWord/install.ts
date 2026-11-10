// Puts the fake `Word`, `Office` and `OfficeExtension` globals on a window, over one FakeDocument.
// Code that calls Office.js (the Word engine, the pane, the hosted word.js tools) then works on the
// fake document as if it ran inside Word.

import { FakeContext } from './base';
import { type FakeDocument, FakeWordError, notSupported } from './document';
import { fakeFileBytes } from './file';
import { FakeWordDocument } from './objects';

// The fake answers for WordApi 1.1 to 1.6: what the engine and word.js need, and no more.
const HIGHEST_WORD_API = 6;

/** An object whose unknown names throw, except the few a caller may test for and find missing. */
function strict<T extends object>(name: string, members: T, missingOk: string[] = []): T {
  const quiet = new Set(['then', 'toJSON', 'constructor', '$$typeof', 'asymmetricMatch', 'nodeType', ...missingOk]);
  return new Proxy(members, {
    get(target, property, receiver) {
      if (typeof property === 'symbol' || property in target) return Reflect.get(target, property, receiver);
      if (quiet.has(property)) return undefined;
      return notSupported(`${name}.${property}`);
    },
  });
}

function makeWord(doc: FakeDocument) {
  return strict('Word', {
    async run(batch: unknown, extra?: unknown) {
      if (typeof batch !== 'function' || extra !== undefined) notSupported('Word.run with objects to track');
      const context = new FakeContext(doc);
      context.document = new FakeWordDocument(context)._self;
      try {
        return await (batch as (context: FakeContext) => Promise<unknown>)(context);
      } finally {
        context.close();
      }
    },
    ChangeTrackingMode: strict('Word.ChangeTrackingMode', { off: 'Off', trackAll: 'TrackAll', trackMineOnly: 'TrackMineOnly' }),
    ChangeTrackingVersion: strict('Word.ChangeTrackingVersion', { original: 'Original', current: 'Current' }),
    TrackedChangeType: strict('Word.TrackedChangeType', { none: 'None', added: 'Added', deleted: 'Deleted', formatted: 'Formatted' }),
    InsertLocation: strict('Word.InsertLocation', { before: 'Before', after: 'After', start: 'Start', end: 'End', replace: 'Replace' }),
    RangeLocation: strict('Word.RangeLocation', { whole: 'Whole', start: 'Start', end: 'End', before: 'Before', after: 'After', content: 'Content' }),
    SelectionMode: strict('Word.SelectionMode', { select: 'Select', start: 'Start', end: 'End' }),
    BodyType: strict('Word.BodyType', {
      unknown: 'Unknown', mainDoc: 'MainDoc', section: 'Section', header: 'Header', footer: 'Footer',
      tableCell: 'TableCell', footnote: 'Footnote', endnote: 'Endnote', noteItem: 'NoteItem',
    }),
    LocationRelation: strict('Word.LocationRelation', {
      unrelated: 'Unrelated', equal: 'Equal', containsStart: 'ContainsStart', containsEnd: 'ContainsEnd',
      contains: 'Contains', insideStart: 'InsideStart', insideEnd: 'InsideEnd', inside: 'Inside',
      adjacentBefore: 'AdjacentBefore', overlapsBefore: 'OverlapsBefore', before: 'Before',
      adjacentAfter: 'AdjacentAfter', overlapsAfter: 'OverlapsAfter', after: 'After',
    }),
    HeaderFooterType: strict('Word.HeaderFooterType', { primary: 'Primary', firstPage: 'FirstPage', evenPages: 'EvenPages' }),
  });
}

interface AsyncResult {
  status: 'succeeded' | 'failed';
  value: unknown;
  error?: { message: string; code: number };
}

const succeeded = (value: unknown): AsyncResult => ({ status: 'succeeded', value });
const failed = (message: string): AsyncResult => ({ status: 'failed', value: undefined, error: { message, code: 5001 } });

function makeOffice(doc: FakeDocument) {
  const handlers = new Set<() => void>();
  doc.onSelectionChange(() => {
    for (const handler of handlers) handler();
  });
  const later = (callback: unknown, result: AsyncResult) => {
    if (typeof callback === 'function') setTimeout(() => callback(result), 0);
  };
  const info = { host: 'Word', platform: 'PC' };

  const officeDocument = strict('Office.context.document', {
    get url() {
      return doc.url;
    },
    mode: 'readWrite',
    addHandlerAsync(type: string, handler: () => void, ...rest: unknown[]) {
      const callback = rest[rest.length - 1];
      if (type !== 'documentSelectionChanged') {
        later(callback, failed(`FakeWord: the "${type}" event is not supported`));
        return;
      }
      handlers.add(handler);
      later(callback, succeeded(undefined));
    },
    removeHandlerAsync(type: string, options?: { handler?: () => void }, callback?: unknown) {
      if (options?.handler) handlers.delete(options.handler);
      else if (type === 'documentSelectionChanged') handlers.clear();
      later(callback, succeeded(undefined));
    },
    // the live sync's file (src/word/live): a small JSON stand-in for the .docx, in slices (file.ts)
    getFileAsync(fileType: string, ...rest: unknown[]) {
      const callback = rest[rest.length - 1];
      const options = rest.length > 1 ? (rest[0] as { sliceSize?: number } | undefined) : undefined;
      if (fileType !== 'compressed') {
        later(callback, failed(`FakeWord: getFileAsync as "${fileType}" is not supported`));
        return;
      }
      const bytes = fakeFileBytes(doc);
      const size = Math.max(1, Math.min(options?.sliceSize ?? 65536, 65536));
      const slices: Uint8Array[] = [];
      for (let at = 0; at < bytes.length; at += size) slices.push(bytes.subarray(at, at + size));
      let open = true;
      later(
        callback,
        succeeded({
          size: bytes.length,
          sliceCount: slices.length,
          getSliceAsync(index: number, done: unknown) {
            if (!open || index < 0 || index >= slices.length) later(done, failed('FakeWord: no such slice'));
            else later(done, succeeded({ index, data: Array.from(slices[index]), size: slices[index].length }));
          },
          closeAsync(done?: unknown) {
            open = false;
            later(done, succeeded(undefined));
          },
        }),
      );
    },
    getSelectedDataAsync(coercion: string, ...rest: unknown[]) {
      const callback = rest[rest.length - 1];
      if (coercion !== 'text') {
        later(callback, failed(`FakeWord: getSelectedDataAsync as "${coercion}" is not supported`));
        return;
      }
      const { start, end } = doc.selection;
      later(callback, succeeded(doc.currentText(start, end).replace(/\r/g, '\n')));
    },
  });

  return strict(
    'Office',
    {
      onReady(callback?: (value: typeof info) => void) {
        return new Promise<typeof info>((resolve) => {
          setTimeout(() => {
            callback?.(info);
            resolve(info);
          }, 0);
        });
      },
      HostType: strict('Office.HostType', { Word: 'Word', Excel: 'Excel', PowerPoint: 'PowerPoint', Outlook: 'Outlook' }),
      PlatformType: strict('Office.PlatformType', { PC: 'PC', OfficeOnline: 'OfficeOnline', Mac: 'Mac' }),
      EventType: strict('Office.EventType', {
        DocumentSelectionChanged: 'documentSelectionChanged',
        DialogMessageReceived: 'dialogMessageReceived',
        DialogEventReceived: 'dialogEventReceived',
      }),
      CoercionType: strict('Office.CoercionType', { Text: 'text', Ooxml: 'ooxml', Html: 'html' }),
      FileType: strict('Office.FileType', { Compressed: 'compressed', Pdf: 'pdf', Text: 'text' }),
      AsyncResultStatus: strict('Office.AsyncResultStatus', { Succeeded: 'succeeded', Failed: 'failed' }),
      DocumentMode: strict('Office.DocumentMode', { ReadOnly: 'readOnly', ReadWrite: 'readWrite' }),
      context: strict(
        'Office.context',
        {
          host: 'Word',
          platform: 'PC',
          contentLanguage: 'en-US',
          displayLanguage: 'en-US',
          document: officeDocument,
          requirements: strict('Office.context.requirements', {
            isSetSupported(name: string, version?: string) {
              if (name !== 'WordApi') return false;
              const minor = Number(String(version ?? '1.1').split('.')[1] ?? 0);
              return minor <= HIGHEST_WORD_API;
            },
          }),
        },
        // the pane checks for these and falls back without them (no dialogs, no SSO token)
        ['ui', 'auth', 'mailbox', 'roamingSettings', 'diagnostics', 'officeTheme'],
      ),
    },
    ['actions', 'ribbon', 'addin'],
  );
}

/** Installs the fakes on `target` (the window). Answers a function that takes them off again. */
export function installFakeWord(target: object, doc: FakeDocument): () => void {
  const globals: Record<string, unknown> = {
    Word: makeWord(doc),
    Office: makeOffice(doc),
    OfficeExtension: { Error: FakeWordError, ErrorCodes: { itemNotFound: 'ItemNotFound', propertyNotLoaded: 'PropertyNotLoaded' } },
  };
  for (const [name, value] of Object.entries(globals)) {
    Object.defineProperty(target, name, { value, configurable: true, writable: true });
  }
  return () => {
    for (const name of Object.keys(globals)) Reflect.deleteProperty(target, name);
  };
}
