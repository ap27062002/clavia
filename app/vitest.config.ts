// Tests get their own config, deliberately NOT a `test` block inside vite.config.ts.
//
// That file is engine-coupled: it stamps JSX for the preview's select overlay, externalizes
// the app-builder SDK at build time, defines `process.env` as a literal object the vendored
// SDK depends on, and wires three interlocking dev-proxy stages that turn a platform 401
// into a `/login` redirect. A `test` block there would run inside all of it and, worse,
// could perturb it. Nothing in here can affect `bun run build`.
//
// `environment: 'node'`, because everything under test is a pure function — the callable
// envelope decider, the JSON-column readers and writers, the status vocabulary bridge. No
// component is rendered, so there is no need for jsdom and no need for a DOM library.
//
// The `@` alias is duplicated from vite.config.ts rather than imported, because importing
// that config would drag the plugins in with it, which is the thing this file exists to
// avoid. One line, and if it ever drifts every test fails loudly at resolve time.

import path from 'path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',
    include: ['src/**/*.test.ts'],
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
