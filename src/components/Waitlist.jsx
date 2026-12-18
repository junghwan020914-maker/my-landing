import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'travel-waitlist-emails'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlistEmails() {
  const saved = window.localStorage.getItem(STORAGE_KEY)
  if (saved === null) return []

  const parsed = JSON.parse(saved)
  if (!Array.isArray(parsed)) {
    throw new TypeError('Saved waitlist data must be an array')
  }

  const uniqueEmails = new Set()
  parsed.forEach((value) => {
    if (typeof value !== 'string') return

    const email = value.trim().toLowerCase()
    if (EMAIL_PATTERN.test(email)) uniqueEmails.add(email)
  })

  return [...uniqueEmails]
}

function getInitialWaitlistState() {
  try {
    return { emails: readWaitlistEmails(), status: '' }
  } catch {
    return { emails: [], status: 'storageError' }
  }
}

function Waitlist() {
  const [initialState] = useState(getInitialWaitlistState)
  const [email, setEmail] = useState('')
  const [emails, setEmails] = useState(initialState.emails)
  const [status, setStatus] = useState(initialState.status)

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setStatus('invalid')
      return
    }

    try {
      const registeredEmails = readWaitlistEmails()
      if (registeredEmails.includes(normalizedEmail)) {
        setEmails(registeredEmails)
        setStatus('duplicate')
        return
      }

      const updatedEmails = [...registeredEmails, normalizedEmail]
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEmails))
      setEmails(updatedEmails)
      setEmail('')
      setStatus('success')
    } catch {
      setStatus('storageError')
    }
  }

  function handleEmailChange(event) {
    setEmail(event.target.value)
    if (status !== 'storageError') setStatus('')
  }

  const feedback = {
    invalid: content.waitlist.error,
    success: content.waitlist.done,
    duplicate: content.waitlist.duplicate,
    storageError: content.waitlist.storageError,
  }[status]

  return (
    <section className="content-section waitlist-section" id="waitlist">
      <div className="page-width">
        <div className="section-heading section-heading-centered">
          <p className="eyebrow">{content.waitlist.eyebrow}</p>
          <h2>{content.waitlist.title}</h2>
          <p className="section-description">{content.waitlist.description}</p>
        </div>

        <div className="waitlist-card">
          <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
            <label className="visually-hidden" htmlFor="waitlist-email">
              {content.waitlist.emailLabel}
            </label>
            <input
              id="waitlist-email"
              type="email"
              name="email"
              autoComplete="email"
              inputMode="email"
              placeholder={content.waitlist.placeholder}
              value={email}
              onChange={handleEmailChange}
              aria-invalid={status === 'invalid'}
              aria-describedby="waitlist-feedback waitlist-count"
              required
            />
            <button className="button button-primary" type="submit">
              {content.waitlist.submit}
            </button>
          </form>

          <p
            className={`waitlist-feedback${status === 'invalid' || status === 'storageError' ? ' is-error' : ''}`}
            id="waitlist-feedback"
            role={status === 'invalid' || status === 'storageError' ? 'alert' : 'status'}
            aria-live="polite"
          >
            {feedback}
          </p>
          <p className="waitlist-count" id="waitlist-count">
            {content.waitlist.count.replace('{count}', String(emails.length))}
          </p>
        </div>
      </div>
    </section>
  )
}

export default Waitlist
