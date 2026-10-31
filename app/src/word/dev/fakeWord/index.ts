// A fake Word for testing the Word pane in a plain browser tab and in tests. Dev only: nothing in
// the app imports this outside src/word/dev.

export { FakeDocument, FakeWordError } from './document';
export type { Span, StartDocument, TrackMode } from './document';
export { installFakeWord } from './install';
