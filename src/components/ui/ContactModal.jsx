import { useEffect, useId, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { profile } from '../../data/content'
import { copyText } from '../../lib/clipboard'
import { canSendDirect, composeText, gmailUrl, mailtoUrl, sendViaWeb3Forms } from '../../lib/sendMessage'
import { ArrowUpRight, Check, Copy, Mail } from './Icons'
import { EASE } from './Reveal'

const MODES = {
  project: {
    title: 'Start a conversation',
    intro: 'Tell me about the role or project. I usually reply within a day.',
    subject: 'New enquiry from your portfolio',
    roleLabel: 'Role or project',
    messagePlaceholder: 'What are you building, and where could I help?',
    defaultMessage: '',
    submit: 'Send message',
  },
  resume: {
    title: 'Request full resume',
    intro: 'My full resume is shared privately. Leave your details and I will email it to you.',
    subject: 'Resume request from your portfolio',
    roleLabel: 'Role you are hiring for',
    messagePlaceholder: 'Anything I should know? (optional)',
    defaultMessage: 'Hi Nitin, could you please share your full resume?',
    submit: 'Request resume',
  },
}

const field =
  'w-full rounded-xl border border-line bg-base/60 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 outline-none transition-colors focus:border-accent/60 focus-visible:outline-none'

export default function ContactModal({ mode, onClose }) {
  const open = Boolean(mode)
  const cfg = MODES[mode] ?? MODES.project
  const titleId = useId()
  const panel = useRef(null)
  const lastFocus = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent | drafted | error
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [values, setValues] = useState({ name: '', email: '', company: '', role: '', message: '', botcheck: '' })

  // Reset each time it opens
  useEffect(() => {
    if (!open) return
    lastFocus.current = document.activeElement
    setStatus('idle')
    setError('')
    setValues((v) => ({ ...v, message: cfg.defaultMessage, botcheck: '' }))
    const t = setTimeout(() => panel.current?.querySelector('input')?.focus(), 60)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      clearTimeout(t)
      document.body.style.overflow = prev
      lastFocus.current?.focus?.()
    }
  }, [open, mode]) // eslint-disable-line react-hooks/exhaustive-deps

  // Escape closes, Tab stays inside the dialog
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key !== 'Tab' || !panel.current) return
      const f = panel.current.querySelectorAll('a[href],button:not([disabled]),input,textarea')
      const first = f[0]
      const last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  const set = (k) => (e) => setValues((v) => ({ ...v, [k]: e.target.value }))
  const draft = composeText({ subject: cfg.subject, ...values })

  const onSubmit = async (e) => {
    e.preventDefault()
    if (values.botcheck) return
    if (!canSendDirect) {
      // No form key configured: open a ready-to-send Gmail draft instead
      window.open(gmailUrl(profile.email, draft.subject, draft.body), '_blank', 'noopener')
      setStatus('drafted')
      return
    }
    setStatus('sending')
    setError('')
    try {
      await sendViaWeb3Forms({ subject: cfg.subject, ...values })
      setStatus('sent')
    } catch (err) {
      setError(err.message)
      setStatus('error')
    }
  }

  const onCopy = async () => {
    if (await copyText(profile.email)) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center p-3 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <div className="absolute inset-0 bg-base/70 backdrop-blur-md" onClick={onClose} aria-hidden="true" />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="relative max-h-[92svh] w-full max-w-lg overflow-y-auto rounded-3xl border border-line bg-surface p-5 shadow-[var(--card-shadow)] sm:p-7"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-line text-muted transition-colors hover:text-ink"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>

            {status === 'sent' || status === 'drafted' ? (
              <div className="py-6 text-center" role="status">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                  className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent/15 text-accent"
                >
                  <Check width={26} height={26} />
                </motion.div>
                <h2 id={titleId} className="font-display mt-5 text-2xl font-medium text-ink">
                  {status === 'sent' ? 'Message sent' : 'Your draft is ready'}
                </h2>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
                  {status === 'sent'
                    ? 'Thanks! It has reached my inbox and I will get back to you soon.'
                    : 'A Gmail draft opened in a new tab with everything filled in. Just press Send there.'}
                </p>
                <button type="button" onClick={onClose} className="mt-6 rounded-full border border-line px-5 py-2.5 text-sm text-ink hover:border-accent/50">
                  Close
                </button>
              </div>
            ) : (
              <>
                <h2 id={titleId} className="font-display pr-10 text-2xl font-medium tracking-[-0.01em] text-ink">
                  {cfg.title}
                </h2>
                <p className="mt-1.5 text-sm text-muted">{cfg.intro}</p>

                <form onSubmit={onSubmit} className="mt-5 grid gap-3">
                  <div className="grid gap-3 sm:grid-cols-2">
                    <label className="grid gap-1.5 text-xs text-muted">
                      Your name
                      <input required autoComplete="name" value={values.name} onChange={set('name')} className={field} />
                    </label>
                    <label className="grid gap-1.5 text-xs text-muted">
                      Your email
                      <input required type="email" autoComplete="email" value={values.email} onChange={set('email')} className={field} />
                    </label>
                    <label className="grid gap-1.5 text-xs text-muted">
                      Company <span className="sr-only">(optional)</span>
                      <input autoComplete="organization" value={values.company} onChange={set('company')} className={field} />
                    </label>
                    <label className="grid gap-1.5 text-xs text-muted">
                      {cfg.roleLabel}
                      <input value={values.role} onChange={set('role')} className={field} />
                    </label>
                  </div>
                  <label className="grid gap-1.5 text-xs text-muted">
                    Message
                    <textarea
                      rows={4}
                      required={mode === 'project'}
                      value={values.message}
                      onChange={set('message')}
                      placeholder={cfg.messagePlaceholder}
                      className={`${field} resize-y`}
                    />
                  </label>
                  {/* spam trap */}
                  <input type="checkbox" tabIndex={-1} autoComplete="off" className="hidden" checked={!!values.botcheck} onChange={(e) => setValues((v) => ({ ...v, botcheck: e.target.checked ? '1' : '' }))} aria-hidden="true" />

                  {status === 'error' && (
                    <p role="alert" className="rounded-xl border border-red-400/30 bg-red-400/10 px-3 py-2 text-xs text-red-500">
                      {error || 'Something went wrong.'} Try one of the options below instead.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="cta font-display mt-1 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[1rem] font-medium disabled:opacity-70"
                  >
                    {status === 'sending' ? 'Sending…' : cfg.submit}
                    <ArrowUpRight width={18} height={18} />
                  </button>
                </form>

                <div className="mt-5 border-t border-line pt-4">
                  <p className="text-xs text-muted">Prefer your own email? Write to me directly:</p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    <a
                      href={gmailUrl(profile.email, draft.subject, draft.body)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs text-ink transition-colors hover:border-accent/50"
                    >
                      Open in Gmail <ArrowUpRight width={13} height={13} />
                    </a>
                    <a
                      href={mailtoUrl(profile.email, draft.subject, draft.body)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs text-ink transition-colors hover:border-accent/50"
                    >
                      <Mail width={13} height={13} /> Mail app
                    </a>
                    <button
                      type="button"
                      onClick={onCopy}
                      className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-xs text-ink transition-colors hover:border-accent/50"
                    >
                      {copied ? <Check width={13} height={13} /> : <Copy width={13} height={13} />}
                      {copied ? 'Copied' : profile.email}
                    </button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
