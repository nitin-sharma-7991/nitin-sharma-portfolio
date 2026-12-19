/**
 * Delivers contact / resume-request messages without a backend, via Web3Forms.
 * Get a free access key at https://web3forms.com (enter the inbox email, the key arrives by mail),
 * then put it in a file named `.env.local` in the project root:
 *   VITE_WEB3FORMS_KEY=your-access-key
 * Without a key, the form falls back to opening a prefilled Gmail draft.
 */
export const WEB3FORMS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || ''
export const canSendDirect = Boolean(WEB3FORMS_KEY)

export function composeText({ subject, name, email, company, role, message }) {
  const details = [
    name && `Name: ${name}`,
    email && `Email: ${email}`,
    company && `Company: ${company}`,
    role && `Role / project: ${role}`,
  ].filter(Boolean)
  const body = [message?.trim(), details.length ? `---\n${details.join('\n')}` : ''].filter(Boolean).join('\n\n')
  return { subject, body }
}

export const gmailUrl = (to, subject, body) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

export const mailtoUrl = (to, subject, body) =>
  `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

export async function sendViaWeb3Forms(fields) {
  const res = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: fields.subject,
      from_name: fields.name || 'Portfolio visitor',
      replyto: fields.email,
      name: fields.name,
      email: fields.email,
      company: fields.company,
      role: fields.role,
      message: fields.message,
      botcheck: fields.botcheck || '',
    }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || !data.success) throw new Error(data.message || 'Could not send the message')
  return data
}
