import { wordKeys } from '@/word/engine/text/tokens';
import type { DocParagraph } from '@/word/engine/apply/types';

import type {
  Bullet,
  DocsDocument,
  List,
  StructuralElement,
  SuggestionThread,
  Tab,
} from '../docsApi';
import { sectionNumbers } from './sections';
import { showCurrent, showDisplay, type Unit, viewText, type ViewText } from './views';

/** Where a paragraph sits: Google allows a suggestion in some places and not others. */
export type Place = 'body' | 'header' | 'footer';

/** One paragraph of the document as the engine reads it from the SUGGESTIONS_INLINE view. */
export interface GParagraph {
  /** Its place in the document: body paragraphs of every tab in order, then headers and footers. */
  index: number;
  tabId: string;
  /** Set for a header or footer: the `segmentId` its requests carry. */
  segmentId?: string;
  place: Place;
  /** The table cell it is in ('<table start>:<row>:<column>'), when it is in one. */
  cell?: string;
  /** [start, end): end takes in the paragraph's own '\n'. */
  start: number;
  end: number;
  /** The paragraph's units without its closing '\n'. */
  units: Unit[];
  /** The closing '\n': a suggestion can strike or add a paragraph mark too. */
  mark: Unit;
  bullet?: Bullet;
  styleType?: string;
  /** The number Google draws before it ('2.1.', 'a)'), or ''. */
  list: string;
  current: ViewText;
  display: ViewText;
}

export interface DocModel {
  documentId: string;
  revisionId: string;
  paragraphs: GParagraph[];
  /** Every suggestion's thread, keyed by id, when Google sent them. */
  threads: Map<string, SuggestionThread>;
  /** The comment ids the read listed; undefined when the read did not include comments. */
  commentIds: Set<string> | undefined;
}

interface Walk {
  tabId: string;
  segmentId?: string;
  place: Place;
  cell?: string;
  out: Omit<GParagraph, 'index' | 'list' | 'current' | 'display'>[];
}

function unitsOf(element: StructuralElement): { units: Unit[]; mark: Unit } {
  const units: Unit[] = [];
  for (const part of element.paragraph?.elements ?? []) {
    const start = part.startIndex ?? 0;
    const end = part.endIndex ?? start;
    const run = part.textRun;
    if (!run) {
      for (let at = start; at < end; at++) units.push({ at, ch: '￼', ins: [], del: [], object: true });
      continue;
    }
    // a JavaScript string is UTF-16 already: character k is index start + k, an emoji takes two
    const content = run.content ?? '';
    for (let offset = 0; offset < content.length; offset++) {
      units.push({
        at: start + offset,
        ch: content[offset],
        ins: run.suggestedInsertionIds ?? [],
        del: run.suggestedDeletionIds ?? [],
        ...(run.textStyle ? { style: run.textStyle } : {}),
      });
    }
  }
  const last = units[units.length - 1];
  const mark =
    last?.ch === '\n'
      ? (units.pop() as Unit)
      : { at: (element.endIndex ?? 1) - 1, ch: '\n', ins: [], del: [] };
  return { units, mark };
}

function walk(content: StructuralElement[] | undefined, at: Walk) {
  for (const element of content ?? []) {
    if (element.paragraph) {
      const { units, mark } = unitsOf(element);
      at.out.push({
        tabId: at.tabId,
        ...(at.segmentId ? { segmentId: at.segmentId } : {}),
        place: at.place,
        ...(at.cell ? { cell: at.cell } : {}),
        start: element.startIndex ?? 0,
        end: element.endIndex ?? 0,
        units,
        mark,
        ...(element.paragraph.bullet ? { bullet: element.paragraph.bullet } : {}),
        ...(element.paragraph.paragraphStyle?.namedStyleType
          ? { styleType: element.paragraph.paragraphStyle.namedStyleType }
          : {}),
      });
    } else if (element.table) {
      (element.table.tableRows ?? []).forEach((row, rowAt) => {
        (row.tableCells ?? []).forEach((cell, columnAt) => {
          walk(cell.content, { ...at, cell: `${String(element.startIndex)}:${String(rowAt)}:${String(columnAt)}` });
        });
      });
    } else if (element.tableOfContents) {
      walk(element.tableOfContents.content, at);
    }
  }
}

/** Every tab, children after their parent, in the order Google shows them. */
export function allTabs(document: DocsDocument): Tab[] {
  const out: Tab[] = [];
  const visit = (tabs: Tab[] | undefined) => {
    for (const tab of tabs ?? []) {
      out.push(tab);
      visit(tab.childTabs);
    }
  };
  visit(document.tabs);
  return out;
}

/**
 * The document as the engine reads it: every paragraph with its indexes, its words now and with
 * struck words in, and its list number. Pure: the transport has already read the JSON.
 */
export function readModel(document: DocsDocument): DocModel {
  const body: Walk['out'] = [];
  const extra: Walk['out'] = [];
  const lists = new Map<string, Record<string, List>>();
  for (const tab of allTabs(document)) {
    const tabId = tab.tabProperties?.tabId ?? '';
    const documentTab = tab.documentTab ?? {};
    lists.set(tabId, documentTab.lists ?? {});
    walk(documentTab.body?.content, { tabId, place: 'body', out: body });
    for (const [id, header] of Object.entries(documentTab.headers ?? {})) {
      walk(header.content, { tabId, segmentId: header.headerId ?? id, place: 'header', out: extra });
    }
    for (const [id, footer] of Object.entries(documentTab.footers ?? {})) {
      walk(footer.content, { tabId, segmentId: footer.footerId ?? id, place: 'footer', out: extra });
    }
  }
  const numbers = sectionNumbers(body, lists);
  const paragraphs = [...body, ...extra].map((paragraph, index) => ({
    ...paragraph,
    index,
    list: index < body.length ? numbers[index] : '',
    current: viewText(paragraph.units, showCurrent),
    display: viewText(paragraph.units, showDisplay),
  }));
  const threads = new Map<string, SuggestionThread>();
  for (const thread of document.suggestions ?? []) {
    if (thread.suggestionId) threads.set(thread.suggestionId, thread);
  }
  return {
    documentId: document.documentId ?? '',
    revisionId: document.revisionId ?? '',
    paragraphs,
    threads,
    commentIds: document.comments
      ? new Set(document.comments.map((thread) => thread.commentId ?? '').filter(Boolean))
      : undefined,
  };
}

/** The body paragraphs only: what Word's `body.paragraphs` would list. */
export const bodyParagraphs = (model: DocModel) =>
  model.paragraphs.filter((paragraph) => paragraph.place === 'body');

/** The paragraphs as the Word locator scores them. */
export function docParagraphs(model: DocModel): DocParagraph[] {
  return model.paragraphs.map((paragraph) => ({
    index: paragraph.index,
    display: paragraph.display.text,
    current: paragraph.current.text,
    keysD: wordKeys(paragraph.display.text),
    keysC: wordKeys(paragraph.current.text),
  }));
}

/** Every suggestion id in these paragraphs, the paragraph marks included. */
export function suggestionIdsIn(paragraphs: GParagraph[]): Set<string> {
  const ids = new Set<string>();
  for (const paragraph of paragraphs) {
    for (const unit of [...paragraph.units, paragraph.mark]) {
      for (const id of [...unit.ins, ...unit.del]) ids.add(id);
    }
  }
  return ids;
}

/** The paragraphs of one tab and segment that lie inside [start, end). */
export function paragraphsWithin(
  model: DocModel,
  where: { tabId: string; segmentId?: string },
  start: number,
  end: number,
): GParagraph[] {
  return model.paragraphs.filter(
    (paragraph) =>
      paragraph.tabId === where.tabId &&
      paragraph.segmentId === where.segmentId &&
      paragraph.start >= start &&
      paragraph.end <= end,
  );
}
