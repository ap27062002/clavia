// A page or a record still being read: the ring in the middle of the room it has, with its words
// beside it on screen (PM, LB-571 question 5, answer C).
import { RingWords } from './Ring'

export default function PageLoader({ label }: { label: string }) {
  return (
    <div className="rqp-host rqp-page-loading">
      <RingWords size="md" label={label} />
    </div>
  )
}
