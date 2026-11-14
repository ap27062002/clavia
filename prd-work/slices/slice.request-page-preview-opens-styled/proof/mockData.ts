// '@/data' for the harness: the app's own module, with the two calls the pane makes mocked.
// window.__mock sets the live doc's revision and how long the Word file make takes.
export * from '@/realData'
type Mock = { revision: number; buildMs: number; builtUrl: string }
const mock = (): Mock => (window as unknown as { __mock: Mock }).__mock
const docApi = { callDoc: async () => ({ revision: mock().revision }) }
export function useDocApi() {
  return docApi
}
const wordFile = {
  writeWordFile: async () => {
    ;(window as unknown as { __builds: number }).__builds = ((window as unknown as { __builds?: number }).__builds ?? 0) + 1
    await new Promise((r) => setTimeout(r, mock().buildMs))
    return { ok: true as const, url: mock().builtUrl }
  },
}
export function useWordFile() {
  return wordFile
}
