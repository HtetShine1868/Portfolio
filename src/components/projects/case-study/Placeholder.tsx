/** Marks information that has not been supplied, so nothing gets invented. */
export function Placeholder({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="placeholder">
      <p className="text-lg font-bold text-bright">{title}</p>
      <p className="mt-1 text-muted">{detail}</p>
    </div>
  )
}
