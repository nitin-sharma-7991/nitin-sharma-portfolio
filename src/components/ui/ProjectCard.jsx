import { useEffect, useId, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { ArrowUpRight, SocialIcon } from './Icons'
import { EASE } from './Reveal'

/** Collapsed summaries show this many lines so every card lines up. */
const CLAMP_LINES = 3

export default function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false)
  const [overflows, setOverflows] = useState(false)
  const summaryRef = useRef(null)
  const summaryId = useId()

  // Only offer "View more" when the text is actually cut off
  useEffect(() => {
    const el = summaryRef.current
    if (!el) return
    const check = () => {
      if (!expanded) setOverflows(el.scrollHeight > el.clientHeight + 1)
    }
    // ResizeObserver fires after layout, so reading sizes here does not force a reflow
    const ro = new ResizeObserver(check)
    ro.observe(el)
    return () => ro.disconnect()
  }, [expanded, project.summary])

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <motion.article
      onPointerMove={onMove}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.7, ease: EASE, delay: index * 0.08 }}
      className="group relative overflow-hidden rounded-2xl border border-line bg-surface/80 p-5 backdrop-blur-md transition-colors hover:border-accent/35 focus-within:border-accent/35 sm:p-7"
    >
      {/* cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: 'radial-gradient(360px circle at var(--mx,50%) var(--my,50%), var(--glow-strong), transparent 65%)' }}
      />
      {project.image && (
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          className="relative mb-6 block aspect-[16/9] overflow-hidden rounded-xl border border-line bg-base"
        >
          <img
            src={project.image}
            alt=""
            width="1200"
            height="667"
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top opacity-80 saturate-[0.7] transition duration-700 ease-[var(--ease-quiet)] group-hover:scale-[1.02] group-hover:opacity-100 group-hover:saturate-100"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface/60 to-transparent" />
        </a>
      )}
      <div className="relative flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <p className="font-display text-[11px] uppercase tracking-[0.2em] text-muted">
            {String(index + 1).padStart(2, '0')} · {project.year}
          </p>
          <h3 className="font-display mt-2 text-xl font-medium tracking-[-0.01em] text-ink sm:text-2xl">{project.title}</h3>
          <p
            id={summaryId}
            ref={summaryRef}
            className="mt-2 max-w-md text-sm leading-relaxed text-muted"
            style={
              expanded
                ? undefined
                : { display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: CLAMP_LINES, overflow: 'hidden' }
            }
          >
            {project.summary}
          </p>
          {(overflows || expanded) && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              aria-controls={summaryId}
              className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors hover:text-ink"
            >
              {expanded ? 'View less' : 'View more'}
              <svg
                viewBox="0 0 24 24"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
                className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
              <span className="sr-only">: {project.title} description</span>
            </button>
          )}
        </div>
        <div className="shrink-0 sm:text-right">
          <p className="font-display text-2xl font-medium sm:text-3xl tracking-[-0.02em] text-accent">{project.metric.value}</p>
          <p className="mt-1 text-xs text-muted">{project.metric.label}</p>
        </div>
      </div>

      <div className="relative mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <ul className="flex flex-wrap gap-2" aria-label="Technologies">
          {project.tags.map((t) => (
            <li key={t} className="rounded-full border border-line px-2.5 py-1 text-[11px] text-muted">
              {t}
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-ink/5 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:bg-accent hover:text-surface"
          >
            Live <ArrowUpRight width={14} height={14} />
            <span className="sr-only">: {project.title} (opens in a new tab)</span>
          </a>
          {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-ink/30 hover:text-ink"
          >
            <SocialIcon name="github" width={14} height={14} /> GitHub
            <span className="sr-only">: {project.title} source (opens in a new tab)</span>
          </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
