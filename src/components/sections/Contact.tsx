import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import { Check, Copy, Mail } from 'lucide-react'
import { profile } from '../../data/profile'
import { smoothScrollToSection } from '../../lib/smoothScroll'
import {
  CONTACT_LIMITS,
  buildInquiryDraft,
  validateContactFields,
  type ContactValidationErrors,
} from '../../lib/contactValidation'
import { revealRef, revealStyle } from '../../hooks/useReveal'
import { Socials } from '../ui/Links'
import '../../styles/contact.css'

const mailto = 'mailto:' + profile.email

type FieldName = 'name' | 'email' | 'message'

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Non-secure local previews may only support the older selection API.
    const previous = document.activeElement
    const field = document.createElement('textarea')
    field.value = text
    field.readOnly = true
    field.className = 'sr-only'
    document.body.appendChild(field)
    try {
      field.select()
      return document.execCommand('copy')
    } catch {
      return false
    } finally {
      field.remove()
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true })
    }
  }
}

function EmailAddress() {
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (!status) return
    const timer = window.setTimeout(() => setStatus(''), 3000)
    return () => window.clearTimeout(timer)
  }, [status])
  return (
    <div className="email-block">
      <div className="email-line">
        <a href={mailto}>{profile.email}</a>
        <button
          type="button" className="icon-button" aria-label="Copy email address"
          onClick={async () => setStatus(await copyText(profile.email) ? 'Copied' : 'Select the address to copy it.')}
        >
          {status === 'Copied' ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
        </button>
      </div>
      <p className="status" role="status">{status}</p>
    </div>
  )
}

function MessageForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [touched, setTouched] = useState<Record<FieldName, boolean>>({
    name: false,
    email: false,
    message: false,
  })
  const [submitted, setSubmitted] = useState(false)
  const [popupBlocked, setPopupBlocked] = useState(false)
  const [copiedNotice, setCopiedNotice] = useState<'copied' | 'failed' | null>(null)

  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const validation = validateContactFields({ name, email, message })
  const visibleErrors: ContactValidationErrors = {
    name: submitted || touched.name ? validation.errors.name : undefined,
    email: submitted || touched.email ? validation.errors.email : undefined,
    message: submitted || touched.message ? validation.errors.message : undefined,
  }

  const draft = buildInquiryDraft({ name, email, message })

  function focusFirstInvalid(errors: ContactValidationErrors) {
    if (errors.name) {
      nameRef.current?.focus()
    } else if (errors.email) {
      emailRef.current?.focus()
    } else if (errors.message) {
      messageRef.current?.focus()
    }
  }

  function handleFieldChange(field: FieldName, value: string) {
    if (field === 'name') setName(value)
    else if (field === 'email') setEmail(value)
    else setMessage(value)

    if (popupBlocked) setPopupBlocked(false)
    if (copiedNotice) setCopiedNotice(null)
  }

  function handleFieldBlur(field: FieldName) {
    setTouched(prev => (prev[field] ? prev : { ...prev, [field]: true }))
  }

  function validateOrFocus(): boolean {
    if (validation.valid) return true
    setSubmitted(true)
    setTouched({ name: true, email: true, message: true })
    focusFirstInvalid(validation.errors)
    return false
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!validateOrFocus()) return

    // Calling window.open with 'noopener' always returns null even when the tab
    // opens. Open normally so we can accurately detect real popup blocking, then
    // sever opener access immediately for equivalent noopener security.
    const opened = window.open(draft.gmailUrl, '_blank')
    if (opened) {
      opened.opener = null
      setPopupBlocked(false)
    } else {
      setPopupBlocked(true)
    }
  }

  function handleMailAppClick(event: MouseEvent<HTMLAnchorElement>) {
    if (!validateOrFocus()) {
      event.preventDefault()
    }
  }

  async function handleCopyMessage() {
    const fullText = `To: ${draft.to}\nSubject: ${draft.subject}\n\n${draft.body}`
    const ok = await copyText(fullText)
    setCopiedNotice(ok ? 'copied' : 'failed')
  }

  const showLongUrlFallback = validation.valid && draft.isUrlTooLong

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit} ref={revealRef} style={revealStyle(70)}>
      <div className="form-pair">
        <div className="form-field">
          <label htmlFor="contact-name">Name</label>
          <input
            ref={nameRef}
            id="contact-name"
            name="name"
            type="text"
            placeholder="Enter your name"
            autoComplete="name"
            required
            maxLength={CONTACT_LIMITS.nameMax}
            value={name}
            aria-invalid={visibleErrors.name ? true : undefined}
            aria-describedby={visibleErrors.name ? 'contact-name-error' : undefined}
            onChange={e => handleFieldChange('name', e.target.value)}
            onBlur={() => handleFieldBlur('name')}
          />
          {visibleErrors.name && (
            <p id="contact-name-error" className="field-error">
              {visibleErrors.name}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="contact-email">Email</label>
          <input
            ref={emailRef}
            id="contact-email"
            name="email"
            type="text"
            inputMode="email"
            placeholder="Enter your email address"
            autoComplete="email"
            required
            maxLength={CONTACT_LIMITS.emailMax}
            value={email}
            aria-invalid={visibleErrors.email ? true : undefined}
            aria-describedby={visibleErrors.email ? 'contact-email-error' : undefined}
            onChange={e => handleFieldChange('email', e.target.value)}
            onBlur={() => handleFieldBlur('email')}
          />
          {visibleErrors.email && (
            <p id="contact-email-error" className="field-error">
              {visibleErrors.email}
            </p>
          )}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-message">Message</label>
        <textarea
          ref={messageRef}
          id="contact-message"
          name="message"
          placeholder="Write your message here..."
          required
          rows={4}
          maxLength={CONTACT_LIMITS.messageMax}
          value={message}
          aria-invalid={visibleErrors.message ? true : undefined}
          aria-describedby={visibleErrors.message ? 'contact-message-error' : undefined}
          onChange={e => handleFieldChange('message', e.target.value)}
          onBlur={() => handleFieldBlur('message')}
        />
        {visibleErrors.message && (
          <p id="contact-message-error" className="field-error">
            {visibleErrors.message}
          </p>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="primary contact-submit">
          <Mail size={16} aria-hidden="true" />
          Continue to Gmail
        </button>
        <a
          className="text-link"
          href={draft.mailtoUrl}
          onClick={handleMailAppClick}
        >
          Use email app
        </a>
      </div>

      <p className="form-helper">Review and send your message in Gmail.</p>

      {(popupBlocked || showLongUrlFallback || copiedNotice) && (
        <div className="form-notice" role="status" aria-live="polite">
          {popupBlocked && (
            <p>
              If a new tab did not open,{' '}
              <a
                className="inline-link"
                href={draft.gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                open Gmail compose
              </a>{' '}
              or{' '}
              <button
                type="button"
                className="inline-link copy-fallback-button"
                onClick={handleCopyMessage}
              >
                copy your message
              </button>
              .
            </p>
          )}
          {!popupBlocked && showLongUrlFallback && (
            <p>
              This message is long for a browser link. If any text is trimmed in your email app,{' '}
              <button
                type="button"
                className="inline-link copy-fallback-button"
                onClick={handleCopyMessage}
              >
                copy complete message
              </button>
              .
            </p>
          )}
          {copiedNotice === 'copied' && (
            <p className="copy-confirmation">Complete message copied to clipboard.</p>
          )}
          {copiedNotice === 'failed' && (
            <p>Copying was blocked by your browser. Please select and copy your message manually.</p>
          )}
        </div>
      )}
    </form>
  )
}

export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-heading" tabIndex={-1}>
      <div className="wrap background-grid">
        <div className="contact-info" ref={revealRef}>
          <p className="kicker">Contact</p>
          <h2 id="contact-heading">Get in touch</h2>
          <p>
            I’d love to hear about research collaborations, assistantships or software internships.
            If you have a question about a project, feel free to write.
          </p>
          <EmailAddress />
          <div className="contact-socials">
            <Socials />
            <a
              className="text-link"
              href="#resume"
              onClick={event => {
                event.preventDefault()
                smoothScrollToSection('resume')
                window.history.replaceState(null, '', '#resume')
                document.getElementById('resume')?.focus({ preventScroll: true })
              }}
            >
              Resume
            </a>
          </div>
        </div>
        <MessageForm />
      </div>
    </section>
  )
}
