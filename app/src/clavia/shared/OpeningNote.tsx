// A document still opening, as the prototype's document panel says it (modules-work.js "Opening the
// PDF…", .rqp-loading): the words alone, centred, in the soft text colour. No spinner.
export default function OpeningNote({ text }: { text: string }) {
  return (
    <div className="rqp-loading" role="status">
      {text}
    </div>
  )
}
