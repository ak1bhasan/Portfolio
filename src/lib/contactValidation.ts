export const CONTACT_RECIPIENT_EMAIL = 'akibhasan011@gmail.com'

export const CONTACT_LIMITS = {
  nameMax: 100,
  emailMax: 254,
  messageMax: 5000,
} as const

export const SAFE_COMPOSE_URL_LENGTH = 1900

export const CONTACT_ERRORS = {
  name: 'Please enter your name.',
  email: 'Please enter your email address.',
  message: 'Please enter your message.',
} as const

export interface ContactFormInput {
  name: string
  email: string
  message: string
}

export type ContactValidationErrors = Partial<
  Record<'name' | 'email' | 'message', string>
>

export interface ContactValidationResult {
  valid: boolean
  errors: ContactValidationErrors
}

export interface InquiryDraft {
  to: string
  subject: string
  body: string
  gmailUrl: string
  mailtoUrl: string
  isUrlTooLong: boolean
}

function isAsciiControlCode(code: number): boolean {
  return (code >= 0x00 && code <= 0x1f) || code === 0x7f
}

export function isNonEmpty(value: string): boolean {
  return typeof value === 'string' && value.trim().length > 0
}

export function sanitizeSingleLine(value: string): string {
  if (typeof value !== 'string') {
    return ''
  }

  let cleaned = ''
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i)
    if (code === 0x0d || code === 0x0a || code === 0x09) {
      cleaned += ' '
    } else if (!isAsciiControlCode(code)) {
      cleaned += value[i]
    }
  }

  return cleaned.replace(/\s+/g, ' ').trim()
}

export function validateContactFields(
  input: Pick<ContactFormInput, 'name' | 'email' | 'message'>,
): ContactValidationResult {
  const errors: ContactValidationErrors = {}

  const name = typeof input.name === 'string' ? input.name : ''
  const email = typeof input.email === 'string' ? input.email : ''
  const message = typeof input.message === 'string' ? input.message : ''

  if (!isNonEmpty(name)) {
    errors.name = CONTACT_ERRORS.name
  } else if (name.trim().length > CONTACT_LIMITS.nameMax) {
    errors.name = `Name must be ${CONTACT_LIMITS.nameMax} characters or fewer.`
  }

  // Check presence and length only — any non-empty email input (even invalid
  // format) is accepted and preserved in the composed message signature.
  if (!isNonEmpty(email)) {
    errors.email = CONTACT_ERRORS.email
  } else if (email.trim().length > CONTACT_LIMITS.emailMax) {
    errors.email = `Email must be ${CONTACT_LIMITS.emailMax} characters or fewer.`
  }

  if (!isNonEmpty(message)) {
    errors.message = CONTACT_ERRORS.message
  } else if (message.trim().length > CONTACT_LIMITS.messageMax) {
    errors.message = `Message must be ${CONTACT_LIMITS.messageMax} characters or fewer.`
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  }
}

export function buildInquiryDraft(input: ContactFormInput): InquiryDraft {
  const visitorName = sanitizeSingleLine(input.name)
  const visitorEmail = sanitizeSingleLine(input.email)
  const normalizedMessage = input.message.replace(/\r\n?/g, '\n').trim()

  const subject = `Portfolio Inquiry from ${visitorName}`
  const body = [
    'Hi Akib,',
    '',
    normalizedMessage,
    '',
    'Best regards,',
    visitorName,
    visitorEmail,
  ].join('\n')

  const gmailParams = new URLSearchParams({
    view: 'cm',
    fs: '1',
    to: CONTACT_RECIPIENT_EMAIL,
    su: subject,
    body,
  })
  const gmailUrl = `https://mail.google.com/mail/?${gmailParams.toString()}`

  // mailto: uses encodeURIComponent (%20) rather than URLSearchParams (+)
  // so desktop email apps like Outlook and Apple Mail render spaces cleanly.
  const mailtoUrl = `mailto:${CONTACT_RECIPIENT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

  const isUrlTooLong =
    gmailUrl.length > SAFE_COMPOSE_URL_LENGTH ||
    mailtoUrl.length > SAFE_COMPOSE_URL_LENGTH

  return {
    to: CONTACT_RECIPIENT_EMAIL,
    subject,
    body,
    gmailUrl,
    mailtoUrl,
    isUrlTooLong,
  }
}
