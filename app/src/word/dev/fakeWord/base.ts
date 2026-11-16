// How the fake Word objects behave like Office.js ones: `load` names the properties to read,
// `context.sync()` makes them readable, and reading one that was not loaded throws, as in Word.
//
// The fake does each call at once, in the order the code makes them. That is the order Word runs a
// batch in, so the result is the same; only the moment an error shows can differ.
//
// Every object sits behind a JS Proxy. A name the fake does not know throws
// "FakeWord: <Type>.<name> is not supported" instead of quietly reading as undefined.

import { FakeWordError, notSupported, type FakeDocument, type Span } from './document';

export class FakeContext {
  readonly doc: FakeDocument;
  /** `context.document`, set by the code that makes the context. */
  document: unknown;
  private waiting: (() => void)[] = [];
  private spans: Span[] = [];
  private failure: unknown;

  constructor(doc: FakeDocument) {
    this.doc = doc;
  }

  /** Runs `step` at the next sync: that is when a load becomes readable. */
  later(step: () => void) {
    this.waiting.push(step);
  }

  /** A host error, as Word reports it: at the sync, not at the call. */
  fail(error: unknown) {
    this.failure ??= error;
  }

  /** A span that stays current until the Word.run ends. */
  span(start: number, end: number): Span {
    const span = this.doc.keep({ start, end });
    this.spans.push(span);
    return span;
  }

  sync = async (): Promise<void> => {
    const steps = this.waiting;
    this.waiting = [];
    for (const step of steps) step();
    const failure = this.failure;
    this.failure = undefined;
    // a real sync is a round trip; code that forgot to await it should notice
    await Promise.resolve();
    this.doc.changed();
    if (failure) throw failure;
  };

  close() {
    for (const span of this.spans) this.doc.forget(span);
    this.spans = [];
  }
}

export class ClientResult<T> {
  private result: T;
  private ready = false;

  constructor(context: FakeContext, result: T) {
    this.result = result;
    context.later(() => {
      this.ready = true;
    });
  }

  get value(): T {
    if (!this.ready) throw notLoaded('value');
    return this.result;
  }

  toJSON() {
    return this.ready ? { value: this.result } : {};
  }
}

function notLoaded(name: string) {
  return new FakeWordError(
    'PropertyNotLoaded',
    `The property '${name}' is not available. Before reading the property's value, call the load method on the containing object and call "context.sync()" on the associated request context.`,
  );
}

// Names a JS runtime or test library looks up on any object: these read as undefined, quietly.
const QUIET = new Set(['then', 'constructor', 'asymmetricMatch', '$$typeof', 'nodeType', 'tagName', 'toString', 'valueOf', 'inspect']);

type Getters = Record<string, () => unknown>;
type Setters = Record<string, (value: never) => void>;

export abstract class FakeObject {
  readonly context: FakeContext;
  readonly _kind: string;
  /** This object behind its Proxy: what callers hold. */
  readonly _self: this;
  _values = new Map<string, unknown>();
  _navCache = new Map<string, FakeObject>();

  constructor(context: FakeContext, kind: string) {
    this.context = context;
    this._kind = kind;
    this._self = new Proxy(this, HANDLER) as this;
  }

  get _doc(): FakeDocument {
    return this.context.doc;
  }

  /** The plain properties `load` can read, each computed from the document now. */
  _scalars(): Getters {
    return {};
  }

  /** The properties that are other objects, e.g. `font` or `paragraphs`. */
  _navs(): Record<string, () => FakeObject> {
    return {};
  }

  _setters(): Setters {
    return {};
  }

  _nav(name: string): FakeObject {
    let found = this._navCache.get(name);
    if (!found) {
      found = this._navs()[name]();
      this._navCache.set(name, found);
    }
    return found._self;
  }

  load(spec?: string | string[] | { select?: string }) {
    let names: string[];
    if (spec === undefined) names = [];
    else if (typeof spec === 'string') names = spec.split(',');
    else if (Array.isArray(spec)) names = spec;
    else if (typeof spec === 'object' && typeof spec.select === 'string') names = spec.select.split(',');
    else notSupported(`${this._kind}.load(${JSON.stringify(spec)})`);
    this._load(names.map((name) => name.trim()).filter(Boolean));
    return this._self;
  }

  /** Loads paths like 'text', 'font/name' or 'items/text'; none at all loads every plain one. */
  _load(paths: string[]) {
    const scalars = this._scalars();
    if (!paths.length || paths.includes('$all') || paths.includes('*')) {
      for (const name of Object.keys(scalars)) this._snap(name, scalars[name]);
      return;
    }
    const byHead = new Map<string, string[]>();
    for (const path of paths) {
      const [head, ...rest] = path.split('/');
      const list = byHead.get(head) ?? [];
      if (rest.length) list.push(rest.join('/'));
      byHead.set(head, list);
    }
    const navs = this._navs();
    for (const [head, rest] of byHead) {
      if (head in scalars) this._snap(head, scalars[head]);
      else if (head in navs) (this._nav(head) as unknown as FakeObject)._load(rest);
      else notSupported(`${this._kind}.load("${head}")`);
    }
  }

  _snap(name: string, read: () => unknown) {
    const value = read();
    this.context.later(() => this._values.set(name, value));
  }

  _read(name: string): unknown {
    // Word fills isNullObject in on any load: an object loaded for its text answers it too (NEW 3)
    if (name === 'isNullObject' && !this._values.has(name) && this._values.size > 0) return false;
    if (!this._values.has(name)) throw notLoaded(name);
    return this._values.get(name);
  }

  toJSON() {
    return Object.fromEntries(this._values);
  }
}

const HANDLER: ProxyHandler<FakeObject> = {
  get(target, property) {
    if (typeof property === 'symbol' || property.startsWith('_') || property === 'context') {
      return Reflect.get(target, property, target);
    }
    if (property in target._scalars()) return target._read(property);
    if (property in target._navs()) return target._nav(property);
    const value: unknown = Reflect.get(target, property, target);
    if (typeof value === 'function') return value.bind(target);
    if (value !== undefined) return value;
    if (QUIET.has(property)) return undefined;
    return notSupported(`${target._kind}.${property}`);
  },
  set(target, property, value) {
    if (typeof property === 'symbol' || property.startsWith('_')) {
      return Reflect.set(target, property, value, target);
    }
    const setter = target._setters()[property];
    if (!setter) notSupported(`setting ${target._kind}.${property}`);
    setter(value as never);
    target._values.set(property, value);
    return true;
  },
  has(target, property) {
    if (typeof property === 'string' && (property in target._scalars() || property in target._navs())) {
      return true;
    }
    return Reflect.has(target, property);
  },
};

/** A list of fake objects: `items` after a load, plus Word's getFirst / getLast helpers. */
export class FakeCollection<T extends FakeObject> extends FakeObject {
  _resolve: () => T[];
  _items: T[] | undefined;

  constructor(context: FakeContext, kind: string, resolve: () => T[]) {
    super(context, kind);
    this._resolve = resolve;
  }

  get items(): T[] {
    if (!this._items) throw notLoaded('items');
    return this._items;
  }

  override _load(paths: string[]) {
    const itemPaths: string[] = [];
    for (const path of paths) {
      const [head, ...rest] = path.split('/');
      if (head !== 'items') notSupported(`${this._kind}.load("${head}")`);
      if (rest.length) itemPaths.push(rest.join('/'));
    }
    const list = this._resolve();
    for (const item of list) item._load(itemPaths);
    this.context.later(() => {
      this._items = list.map((item) => item._self);
    });
  }

  _list(): T[] {
    return this._resolve().map((item) => item._self);
  }

  getFirst(): T {
    const first = this._list()[0];
    if (!first) throw new FakeWordError('ItemNotFound', `${this._kind} is empty.`);
    return first;
  }

  getLast(): T {
    const list = this._list();
    if (!list.length) throw new FakeWordError('ItemNotFound', `${this._kind} is empty.`);
    return list[list.length - 1];
  }

  getFirstOrNullObject(): T | FakeNull {
    return this._list()[0] ?? new FakeNull(this.context, this._kind.replace(/Collection$/, ''))._self;
  }

  getLastOrNullObject(): T | FakeNull {
    const list = this._list();
    return list[list.length - 1] ?? new FakeNull(this.context, this._kind.replace(/Collection$/, ''))._self;
  }

  override toJSON() {
    return { items: (this._items ?? []).map((item) => item.toJSON()) };
  }
}

/** Word's "null object": what an ...OrNullObject call gives when there is nothing there. */
export class FakeNull extends FakeObject {
  constructor(context: FakeContext, kind: string) {
    super(context, `${kind} (null object)`);
  }

  // any property loads, and reads as null; only isNullObject is true
  override _load(paths: string[]) {
    for (const path of paths) this._snap(path.split('/')[0], () => null);
    this._snap('isNullObject', () => true);
  }

  override _scalars(): Getters {
    const names = new Set([...this._values.keys(), 'isNullObject']);
    return Object.fromEntries([...names].map((name) => [name, () => null]));
  }
}

/** A collection the fake document never has anything in: tables, pictures, fields, footnotes. */
export function emptyCollection(context: FakeContext, kind: string) {
  return new FakeCollection<FakeObject>(context, kind, () => []);
}
