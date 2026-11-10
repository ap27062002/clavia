// A page or a record still being read: the request page's circular loader, in the middle of the
// room it has (asked 2026-11-02). No words on screen; `label` is what a screen reader hears.
import { LoaderCircle } from 'lucide-react'

export default function PageLoader({ label }: { label: string }) {
  return (
    <div className="rqp-host rqp-page-loading" role="status" aria-label={label}>
      <LoaderCircle className="size-6 animate-spin" aria-hidden />
    </div>
  )
}
