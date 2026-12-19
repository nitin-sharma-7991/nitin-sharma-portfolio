export default function SectionLabel({ index, children }) {
  return (
    <p className="font-display flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-muted">
      <span className="text-accent">{index}</span>
      <span className="h-px w-8 bg-line" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
