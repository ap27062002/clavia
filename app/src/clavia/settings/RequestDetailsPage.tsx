// Settings › Intake › Request details: what Clavia needs to know for each kind of
// request, read from the workspace's `request_details_json`.
//
// The column holds `{"details": {"<type label>": ["<detail label>", …]}, "options": [...]}`
// — keyed by the type's LABEL ("NDA", "Contract review"), not its code, and with a
// catalogue beside it. Two things follow:
//
//   * A DETAIL IS PICKED FROM `options`, never typed. These exact strings are what
//     `LB | intake.check_details` matches on and hands back in `missing_details`, down to
//     the curly apostrophe in `What it’s for`. A typed detail would look identical on
//     screen and match nothing.
//   * `options` IS NOT EDITED HERE, and a save keeps it — see `writeRequestDetails`,
//     which replaces `details` and leaves every other key as it found it.
import { useState } from 'react'
import { toast } from 'sonner'
import {
  failureMessage,
  parseJsonColumn,
  readRequestDetailOptions,
  readRequestDetails,
  requestTypeLabel,
  toPayload,
  useUpdateWorkspace,
  useWorkspace,
  writeRequestDetails,
  type RequestDetailsEntry,
} from '@/data'
import PageHeader from '@/clavia/settings/PageHeader'

const X = (
  <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />
  </svg>
)
const PLUS = (
  <svg viewBox="0 0 16 16" width="11" height="11" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
    <path d="M8 3.5v9M3.5 8h9" />
  </svg>
)

export default function RequestDetailsPage() {
  const { data: workspaces, loading, error } = useWorkspace()
  const updateWorkspace = useUpdateWorkspace()
  const workspace = workspaces?.[0]
  const parsed = parseJsonColumn<unknown>(workspace?.request_details_json)
  const stored = readRequestDetails(parsed.value)
  const options = readRequestDetailOptions(parsed.value)

  /** The type being edited, and the details chosen for it so far. */
  const [edit, setEdit] = useState<{ type: string; fields: string[] } | null>(null)
  const [saving, setSaving] = useState(false)

  const save = async () => {
    if (!workspace || !edit) return
    const next: RequestDetailsEntry[] = stored.map((row) =>
      row.type === edit.type ? { type: row.type, fields: edit.fields } : row,
    )
    setSaving(true)
    try {
      await updateWorkspace(workspace.id, {
        ...toPayload(workspace),
        request_details_json: writeRequestDetails(parsed.value, next),
      })
      setEdit(null)
      toast.success(`What Clavia asks for a ${requestTypeLabel(edit.type)} is saved.`)
    } catch (failure) {
      toast.error(failureMessage(failure, 'These details could not be saved.'))
    } finally {
      setSaving(false)
    }
  }

  return (
    <div>
      <PageHeader
        title="Request details"
        line="What Clavia needs to know for each kind of request. If the ask doesn’t say, Clavia asks in the same thread before it’s routed."
      />
      <div className="px-8 py-6">
        {error ? (
          <p className="text-sm text-[var(--cv-text-soft)]">These settings could not be loaded. Try again in a moment.</p>
        ) : loading ? (
          <p className="text-sm text-[var(--cv-text-soft)]">Loading these settings…</p>
        ) : parsed.error ? (
          <p className="rounded-md bg-destructive-subtle px-3 py-2 text-sm text-destructive-subtle-foreground">{parsed.error}</p>
        ) : stored.length === 0 ? (
          <p className="text-sm text-[var(--cv-text-soft)]">
            Nothing is asked for yet. Until this is set, Clavia routes a request on what the ask itself says.
          </p>
        ) : (
          <div className="divide-y divide-[var(--cv-line)] rounded-lg border border-[var(--cv-line)]">
            {stored.map((row) => {
              const editing = edit?.type === row.type
              const chosen = editing ? edit.fields : row.fields
              const rest = options.filter((o) => !chosen.includes(o))
              return (
                <div key={row.type} className="px-4 py-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      {/* the workspace keys these by LABEL; a code would read as its label */}
                      <div className="text-[13.5px] font-medium text-[var(--cv-text)]">
                        {requestTypeLabel(row.type)}
                      </div>
                      <div className="text-xs text-[var(--cv-text-soft)]">
                        {row.fields.length ? row.fields.join(' · ') : 'Nothing asked for'}
                      </div>
                    </div>
                    <button
                      type="button"
                      className="text-xs text-[var(--cv-gold)] underline"
                      onClick={() => setEdit(editing ? null : { type: row.type, fields: [...row.fields] })}
                    >
                      {editing ? 'Cancel' : 'Edit'}
                    </button>
                  </div>
                  {editing && (
                    <div className="mt-3 flex flex-col gap-3">
                      <div>
                        <p className="mb-1.5 text-xs text-[var(--cv-text-soft)]">
                          Asked for, in this order. Clavia asks for them one at a time.
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {chosen.length === 0 && (
                            <span className="text-xs text-[var(--cv-text-soft)]">
                              Nothing asked for. Clavia will route this type on what the ask says.
                            </span>
                          )}
                          {chosen.map((field) => (
                            <button
                              key={field}
                              type="button"
                              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cv-line)] bg-[var(--cv-panel)] px-2.5 py-1 text-xs text-[var(--cv-text)]"
                              aria-label={`Stop asking for ${field}`}
                              onClick={() => setEdit({ type: row.type, fields: chosen.filter((f) => f !== field) })}
                            >
                              {field}
                              <span className="opacity-60">{X}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="mb-1.5 text-xs text-[var(--cv-text-soft)]">
                          Add one legal already asks for elsewhere. The wording is kept exactly, because
                          it is what Clavia asks for and reports back as missing.
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {rest.length === 0 ? (
                            <span className="text-xs text-[var(--cv-text-soft)]">
                              Everything on the list is already asked for.
                            </span>
                          ) : (
                            rest.map((option) => (
                              <button
                                key={option}
                                type="button"
                                className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-[var(--cv-line)] px-2.5 py-1 text-xs text-[var(--cv-text-soft)] hover:text-[var(--cv-text)]"
                                aria-label={`Also ask for ${option}`}
                                onClick={() => setEdit({ type: row.type, fields: [...chosen, option] })}
                              >
                                <span className="opacity-60">{PLUS}</span>
                                {option}
                              </button>
                            ))
                          )}
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <button type="button" className="pb-btn pb-btn--primary" disabled={saving} onClick={() => void save()}>
                          {saving ? 'Saving…' : 'Save'}
                        </button>
                        <button type="button" className="pb-btn" disabled={saving} onClick={() => setEdit(null)}>
                          Discard
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
