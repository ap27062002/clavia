// Settings › Intake › Request details: what Clavia needs to know for each kind of
// request, read from the workspace's `request_details_json`.
//
// These labels are the SAME strings the automations hand back in `missing_details`, so
// they are shown and saved verbatim — a tidied apostrophe here would stop a request page
// from matching what the check returned.
import { useState } from 'react'
import { toast } from 'sonner'
import {
  REQUEST_TYPE_LABEL,
  failureMessage,
  labelOf,
  parseJsonColumn,
  readRequestDetails,
  toPayload,
  useUpdateWorkspace,
  useWorkspace,
  writeRequestDetails,
  type RequestDetailsEntry,
} from '@/data'
import PageHeader from '@/clavia/settings/PageHeader'
import { Textarea } from '@/components/ui/textarea'

export default function RequestDetailsPage() {
  const { data: workspaces, loading, error } = useWorkspace()
  const updateWorkspace = useUpdateWorkspace()
  const workspace = workspaces?.[0]
  const parsed = parseJsonColumn<unknown>(workspace?.request_details_json)
  const stored = readRequestDetails(parsed.value)

  /** The type being edited, and its details one per line. */
  const [edit, setEdit] = useState<{ type: string; text: string } | null>(null)
  const [saving, setSaving] = useState(false)

  const save = async () => {
    if (!workspace || !edit) return
    const fields = edit.text
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
    const next: RequestDetailsEntry[] = stored.map((row) =>
      row.type === edit.type ? { type: row.type, fields } : row,
    )
    setSaving(true)
    try {
      await updateWorkspace(workspace.id, {
        ...toPayload(workspace),
        request_details_json: writeRequestDetails(parsed.value, next),
      })
      setEdit(null)
      toast.success('Request details saved.')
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
            {stored.map((row) => (
              <div key={row.type} className="px-4 py-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    {/* the type as the workspace stored it: a code reads as its label */}
                    <div className="text-[13.5px] font-medium text-[var(--cv-text)]">
                      {labelOf(REQUEST_TYPE_LABEL, row.type) || row.type}
                    </div>
                    <div className="text-xs text-[var(--cv-text-soft)]">
                      {row.fields.length ? row.fields.join(' · ') : 'Nothing asked for'}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="text-xs text-[var(--cv-gold)] underline"
                    onClick={() =>
                      setEdit(
                        edit?.type === row.type
                          ? null
                          : { type: row.type, text: row.fields.join('\n') },
                      )
                    }
                  >
                    {edit?.type === row.type ? 'Cancel' : 'Edit'}
                  </button>
                </div>
                {edit?.type === row.type && (
                  <div className="mt-3 flex flex-col gap-2">
                    <label className="text-xs text-[var(--cv-text-soft)]" htmlFor={`details-${row.type}`}>
                      One detail per line, in the words a requester will read.
                    </label>
                    <Textarea
                      id={`details-${row.type}`}
                      rows={Math.max(3, row.fields.length + 1)}
                      value={edit.text}
                      onChange={(e) => setEdit({ type: row.type, text: e.target.value })}
                      className="max-w-md"
                    />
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
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
