// Microsoft's SharePoint file picker (v8) in a modal, as the enterprise chat's
// SharePointPickerModal and AddFromSharePoint run it: the picker page is POSTed the token into
// an iframe, talks over a MessagePort, gets the token only for the tenant's own hosts, and
// hands back the picked items, whose files are then read, checked and attached.
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { toast } from 'sonner'
import {
  PICKER_CHANNEL_ID,
  PICKER_FRAME_NAME,
  PICKER_LOAD_TIMEOUT_MS,
  SHAREPOINT_TEXT,
  SharePointImportError,
  downloadFile,
  fetchPickedItemMetadata,
  fulfilled,
  pickerUrl,
  tokenFor,
  type PickedItem,
} from '@/data/sharePoint'
import { checkFiles } from '@/data/composerAttachments'
import { RingWords } from '@/clavia/shared/Ring'

type PickerMessage = {
  type: string
  id: string
  data: { command?: string; notification?: string; resource?: string; items?: PickedItem[] }
}

const reply = (port: MessagePort, id: string, data: Record<string, unknown>) => port.postMessage({ type: 'result', id, data })

// the picker takes its token only as a POSTed form field, so it cannot be the iframe src
function postPickerForm(url: string, accessToken: string) {
  const form = document.createElement('form')
  form.method = 'POST'
  form.target = PICKER_FRAME_NAME
  form.action = url
  const input = document.createElement('input')
  input.type = 'hidden'
  input.name = 'access_token'
  input.value = accessToken
  form.append(input)
  document.body.append(form)
  form.submit()
  form.remove()
}

const showImportError = (error: unknown) =>
  toast.error(error instanceof SharePointImportError ? error.message : SHAREPOINT_TEXT.uploadFailed)

export function SharePointPicker({
  baseUrl,
  maximumCount,
  attachedCount,
  mode = 'files',
  pickItems,
  getAccessToken,
  onFiles,
  onClose,
}: {
  baseUrl: string
  maximumCount: number
  attachedCount: number
  /** the picker's own selection scope: files only (the chat composer), or files and folders
   *  together (the Repository's add-from-connection, LB-731) */
  mode?: 'files' | 'all'
  /**
   * In place of the chat's own checkFiles + download below, a caller's own reading of the
   * picked items (the Repository's folder rule and file types, repositorySharePoint.ts).
   * `skipped`/`failed` on `onFiles` are only ever non-empty when this is given.
   */
  pickItems?: (items: PickedItem[], token: string, signal: AbortSignal) => Promise<{ files: File[]; skipped: number; failed: string[] }>
  getAccessToken: () => Promise<string | undefined>
  /** the downloaded files, already checked like a local pick */
  onFiles: (files: File[], skipped: number, failed: string[]) => void
  onClose: () => void
}) {
  const [frame, setFrame] = useState<HTMLIFrameElement | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [importing, setImporting] = useState(false)
  const tokenRef = useRef('')
  const portRef = useRef<MessagePort | null>(null)
  const abortRef = useRef<AbortController | null>(null)
  // the latest props, read from the port's listener without re-subscribing
  const live = useRef({ onClose, onFiles, attachedCount, pickItems })
  live.current = { onClose, onFiles, attachedCount, pickItems }

  const close = () => {
    abortRef.current?.abort()
    live.current.onClose()
  }
  const fail = (message: string) => {
    toast.error(message)
    close()
  }

  // settled per file, so one failed file does not drop the ones that worked
  const importItems = async (items: PickedItem[], token: string, signal: AbortSignal) => {
    if (live.current.pickItems) {
      const { files, skipped, failed } = await live.current.pickItems(items, token, signal)
      if (!signal.aborted && (files.length || skipped || failed.length)) live.current.onFiles(files, skipped, failed)
      return
    }
    const metaResults = await Promise.allSettled(items.map((i) => fetchPickedItemMetadata(i, token, signal)))
    const metas = fulfilled(metaResults)
    // checked before anything is downloaded, with the composer's own rules and words
    const { take, refused } = checkFiles(
      metas.map((m) => ({ name: m.name, size: m.size, type: m.mimeType ?? '', meta: m })),
      live.current.attachedCount,
    )
    const downloads = await Promise.allSettled(take.map((t) => downloadFile(t.meta, signal)))
    if (signal.aborted) return
    for (const r of refused) toast.error(r.reason)
    for (const r of [...metaResults, ...downloads]) if (r.status === 'rejected') showImportError(r.reason)
    const got = fulfilled(downloads)
    if (got.length) live.current.onFiles(got, 0, [])
  }

  // v8 protocol: acknowledge each command, then answer it with a result of the same id
  const onMessage = async (port: MessagePort, message: PickerMessage) => {
    if (message.type === 'notification') {
      if (message.data.notification === 'page-loaded') setLoaded(true)
      return
    }
    if (message.type !== 'command') return
    port.postMessage({ type: 'acknowledge', id: message.id })
    const { command, resource, items = [] } = message.data
    if (command === 'authenticate') {
      const token = tokenFor(resource, baseUrl, tokenRef.current)
      reply(port, message.id, token ? { result: 'token', token } : { result: 'error', error: { code: 'unableToObtainToken', message: resource } })
    } else if (command === 'pick') {
      setImporting(true)
      const controller = new AbortController()
      abortRef.current = controller
      let error: unknown
      try {
        await importItems(items, tokenRef.current, controller.signal)
      } catch (e) {
        error = e
        if (!controller.signal.aborted) showImportError(e)
      }
      // closed mid-import: the import was aborted and the port is already closed
      if (portRef.current !== port) return
      reply(port, message.id, error ? { result: 'error', error: { code: 'importFailed', message: String((error as Error)?.message ?? '') } } : { result: 'success' })
      live.current.onClose()
    } else if (command === 'close') {
      live.current.onClose()
    } else {
      reply(port, message.id, { result: 'error', error: { code: 'unsupportedCommand', message: command } })
    }
  }
  const onMessageRef = useRef(onMessage)
  onMessageRef.current = onMessage
  const failRef = useRef(fail)
  failRef.current = fail

  // the loader waits for page-loaded, so give up if it never comes
  useEffect(() => {
    if (loaded) return
    const t = window.setTimeout(() => failRef.current(SHAREPOINT_TEXT.timeout), PICKER_LOAD_TIMEOUT_MS)
    return () => window.clearTimeout(t)
  }, [loaded])

  useEffect(() => {
    const frameWindow = frame?.contentWindow
    if (!frameWindow) return
    let active = true
    const onInit = (event: MessageEvent<{ type?: string; channelId?: string }>) => {
      if (event.source !== frameWindow || event.data?.type !== 'initialize' || event.data.channelId !== PICKER_CHANNEL_ID) return
      const [port] = event.ports
      if (!port) return
      portRef.current = port
      port.addEventListener('message', ({ data }: MessageEvent<PickerMessage>) => void onMessageRef.current(port, data))
      port.start()
      port.postMessage({ type: 'activate' })
    }
    window.addEventListener('message', onInit)
    void getAccessToken().then((token) => {
      if (!active) return
      if (!token) return failRef.current(SHAREPOINT_TEXT.signInFailed)
      tokenRef.current = token
      postPickerForm(pickerUrl(baseUrl, window.location.origin, true, maximumCount, mode), token)
    })
    return () => {
      active = false
      window.removeEventListener('message', onInit)
      portRef.current?.close()
      portRef.current = null
    }
    // opened once per modal; the token and options are fixed for its life
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frame])

  useEffect(() => () => abortRef.current?.abort(), [])

  return createPortal(
    <div className="sp-scrim" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div className="sp-modal" role="dialog" aria-label={SHAREPOINT_TEXT.add}>
        <iframe className="sp-frame" name={PICKER_FRAME_NAME} ref={setFrame} title={SHAREPOINT_TEXT.add} />
        {(!loaded || importing) && (
          <div className="sp-loader">
            <RingWords size="md" label={importing ? SHAREPOINT_TEXT.importing : "Opening SharePoint…"} />
          </div>
        )}
      </div>
    </div>,
    document.querySelector('.cv-app') ?? document.body,
  )
}
