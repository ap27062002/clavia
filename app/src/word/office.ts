// The few Office.js calls the Word pane makes itself. office.js is loaded by the script in
// index.html, only on the Word pane's pages, so on every other page `Office` is undefined and
// each helper here does nothing.

interface OfficeAsyncResult<T = unknown> {
  status: 'succeeded' | 'failed'
  value: T
  error?: { message?: string; code?: number }
}

interface OfficeDialog {
  close: () => void
  addEventHandler: (
    type: string,
    handler: (event: { message?: string; error?: number }) => void,
  ) => void
}

interface OfficeGlobal {
  onReady: (callback?: (info: { host?: string | null; platform?: string | null }) => void) => Promise<unknown>
  EventType: { DocumentSelectionChanged: string; DialogMessageReceived: string; DialogEventReceived: string }
  CoercionType: { Text: string }
  context?: {
    document?: {
      /** Where the open document is saved; '' (or absent) for one never saved. */
      url?: string
      addHandlerAsync: (type: string, handler: () => void, callback?: (result: OfficeAsyncResult) => void) => void
      removeHandlerAsync: (type: string, options: { handler: () => void }, callback?: () => void) => void
      getSelectedDataAsync: (coercion: string, callback: (result: OfficeAsyncResult<string>) => void) => void
    }
    ui?: {
      displayDialogAsync: (
        url: string,
        options: { height: number; width: number; promptBeforeOpen?: boolean },
        callback: (result: OfficeAsyncResult<OfficeDialog>) => void,
      ) => void
      messageParent: (message: string) => void
    }
  }
}

function office(): OfficeGlobal | undefined {
  // our own narrow shape, not @types/office-js: these are the only calls the pane makes;
  // `globalThis` is `window` in the pane, and lets the pure helpers run under the tests too
  return (globalThis as unknown as { Office?: OfficeGlobal }).Office
}

/** True on the Word pane's pages and in its sign-in dialog. */
export function isWordPane(): boolean {
  return typeof window !== 'undefined' && Boolean((window as { __wordLoaderRan?: boolean }).__wordLoaderRan)
}

/** Resolves with the Office host ('Word'), or null in a plain browser tab. Never rejects. */
export function whenOfficeReady(): Promise<string | null> {
  const api = office()
  if (!api?.onReady) return Promise.resolve(null)
  return new Promise((resolve) => {
    const timer = window.setTimeout(() => resolve(null), 6000)
    void api.onReady((info) => {
      window.clearTimeout(timer)
      resolve(info?.host ?? null)
    })
  })
}

/**
 * Calls `onChange` with the selected text each time the Word selection changes, and once at
 * the start. Returns a function that stops listening.
 */
export function watchWordSelection(onChange: (text: string) => void): () => void {
  let stopped = false
  let handler: (() => void) | undefined

  const read = () => {
    office()?.context?.document?.getSelectedDataAsync(office()!.CoercionType.Text, (result) => {
      if (stopped) return
      onChange(result.status === 'succeeded' ? String(result.value ?? '').trim() : '')
    })
  }

  void whenOfficeReady().then((host) => {
    const api = office()
    if (stopped || host !== 'Word' || !api?.context?.document) return
    handler = read
    api.context.document.addHandlerAsync(api.EventType.DocumentSelectionChanged, handler)
    read()
  })

  return () => {
    stopped = true
    const api = office()
    if (handler && api?.context?.document) {
      api.context.document.removeHandlerAsync(api.EventType.DocumentSelectionChanged, { handler })
    }
  }
}

/** What a document with no file name is called. */
export const UNTITLED_DOCUMENT = 'Untitled document'

/**
 * Where the open document lives and what it is called. The url is Office's own
 * (`Office.context.document.url`): a SharePoint or OneDrive link, a local path, or nothing for
 * a document never saved and outside Word. The title is the file name at the end of it.
 */
export function openDocument(): { url?: string; title: string } {
  const url = office()?.context?.document?.url?.trim() || undefined
  return { ...(url ? { url } : {}), title: documentTitleFromUrl(url) }
}

/** The file name at the end of a document's url or path, else "Untitled document". */
export function documentTitleFromUrl(url: string | undefined): string {
  // the query and fragment are not the name, and a local Windows path uses backslashes
  const path = (url ?? '').split(/[?#]/)[0] ?? ''
  const last = path.split(/[/\\]/).filter(Boolean).pop() ?? ''
  let name = last
  try {
    name = decodeURIComponent(last)
  } catch {
    // a stray % is part of the name, not an escape
  }
  return name.trim() || UNTITLED_DOCUMENT
}

/** What the sign-in dialog sends back to the pane. */
export const SIGNED_IN_MESSAGE = 'word-pane-signed-in'

/**
 * Signs in through an Office dialog. Identity providers refuse to load inside the Word pane's
 * frame, so the sign-in runs in a dialog (a top-level window) instead. The dialog opens the
 * app's own login page; when it lands on /word/signed-in, that page sends SIGNED_IN_MESSAGE.
 *
 * Resolves true once signed in, false if the person closed the dialog. Rejects when Office
 * cannot open a dialog here, so the caller can fall back to a plain redirect.
 */
export function signInWithDialog(dialogUrl: string): Promise<boolean> {
  const ui = office()?.context?.ui
  if (!ui?.displayDialogAsync) return Promise.reject(new Error('Office dialogs are not available here'))

  return new Promise((resolve, reject) => {
    ui.displayDialogAsync(dialogUrl, { height: 60, width: 40, promptBeforeOpen: false }, (result) => {
      if (result.status !== 'succeeded') {
        reject(new Error(result.error?.message ?? 'Office could not open the sign-in window'))
        return
      }
      const dialog = result.value
      const api = office()!
      dialog.addEventHandler(api.EventType.DialogMessageReceived, (event) => {
        if (event.message !== SIGNED_IN_MESSAGE) return
        dialog.close()
        resolve(true)
      })
      // 12006 is "the person closed the dialog"
      dialog.addEventHandler(api.EventType.DialogEventReceived, () => resolve(false))
    })
  })
}

/** Run inside the sign-in dialog, on /word/signed-in: tells the pane that sign-in finished. */
export async function reportSignedIn(): Promise<boolean> {
  await whenOfficeReady()
  const ui = office()?.context?.ui
  if (!ui?.messageParent) return false
  ui.messageParent(SIGNED_IN_MESSAGE)
  return true
}
