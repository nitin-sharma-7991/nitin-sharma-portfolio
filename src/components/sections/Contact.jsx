import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { profile, socials } from '../../data/content'
import { ArrowDown, ArrowUpRight, Check, Copy, Mail, SocialIcon } from '../ui/Icons'
import Reveal, { EASE } from '../ui/Reveal'
import SectionLabel from '../ui/SectionLabel'
import ContactModal from '../ui/ContactModal'
import { copyText } from '../../lib/clipboard'
import { container, h2, mobilePanel } from '../ui/layout'

export default function Contact() {
  const [copied, setCopied] = useState(false)
  const [modal, setModal] = useState(null) // 'project' | 'resume' | null
  const timer = useRef()

  const onCopy = async () => {
    const ok = await copyText(profile.email)
    if (!ok) return
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 2200)
  }

  return (
    <section id="contact" data-stage="4" aria-labelledby="contact-title" className="relative flex min-h-svh flex-col justify-center">
      <div className={`${container} pb-16 pt-[52svh] lg:py-32`}>
        <div className={`max-w-xl ${mobilePanel}`}>
          <Reveal><SectionLabel index="05">Contact</SectionLabel></Reveal>
          <Reveal delay={0.08}>
            <h2 id="contact-title" className={`${h2} mt-5`}>
              Have a system worth building carefully?
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-muted">
              Whether it is a full-time role or a project, tell me about the problem, the constraints and the people it
              is for.
            </p>
          </Reveal>

          <Reveal delay={0.24} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <motion.button
              type="button"
              onClick={() => setModal('project')}
              aria-haspopup="dialog"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="cta font-display inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-[1rem] font-medium"
            >
              Start a Conversation <ArrowUpRight width={18} height={18} />
            </motion.button>

            <button
              type="button"
              onClick={onCopy}
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-line px-5 py-4 text-sm text-muted transition-colors hover:border-ink/25 hover:text-ink"
            >
              <span className="truncate">{profile.email}</span>
              <span className="relative grid h-4 w-4 place-items-center">
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span key="ok" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} className="absolute text-accent">
                      <Check width={16} height={16} />
                    </motion.span>
                  ) : (
                    <motion.span key="copy" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} className="absolute">
                      <Copy width={16} height={16} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
              <span className="sr-only">Copy email address</span>
            </button>
          </Reveal>
          <p className="mt-4 flex items-center gap-2 text-xs text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
            {profile.timezone}
          </p>
          <p aria-live="polite" className="mt-2 h-5 text-xs text-accent">
            {copied ? 'Email copied to clipboard.' : ''}
          </p>

          <Reveal delay={0.27} className="mt-4 grid gap-3 sm:grid-cols-2">
            <a
              href={profile.skillsSheet}
              download
              className="group flex items-center gap-3 rounded-2xl border border-line bg-surface/70 p-4 backdrop-blur-sm transition-colors hover:border-accent/40"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/12 text-accent">
                <ArrowDown width={16} height={16} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-ink">Project &amp; Skills Sheet</span>
                <span className="block text-xs text-muted">One-page PDF for clients</span>
              </span>
            </a>
            <button
              type="button"
              onClick={() => setModal('resume')}
              aria-haspopup="dialog"
              className="group flex items-center gap-3 text-left rounded-2xl border border-line bg-surface/70 p-4 backdrop-blur-sm transition-colors hover:border-accent/40"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-accent/12 text-accent">
                <Mail width={16} height={16} />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-ink">Request full resume</span>
                <span className="block text-xs text-muted">Shared privately by email</span>
              </span>
            </button>
          </Reveal>

          <Reveal delay={0.3}>
            <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social links">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm text-muted transition-colors hover:border-accent/40 hover:text-ink"
                  >
                    <SocialIcon name={s.icon} width={16} height={16} />
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>

      <ContactModal mode={modal} onClose={() => setModal(null)} />

      <footer className={`${container} relative mt-auto flex flex-col gap-2 border-t border-line py-6 text-xs text-muted sm:flex-row sm:justify-between`}>
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p>Remote worldwide · Laravel · Go · REST APIs</p>
      </footer>
    </section>
  )
}
