import assert from 'node:assert/strict'
import test, { describe } from 'node:test'

import {
  CONTACT_ERRORS,
  CONTACT_LIMITS,
  CONTACT_RECIPIENT_EMAIL,
  SAFE_COMPOSE_URL_LENGTH,
  buildInquiryDraft,
  isNonEmpty,
  sanitizeSingleLine,
  validateContactFields,
} from '../src/lib/contactValidation.ts'

describe('Contact form validation', () => {
  test('isNonEmpty rejects empty strings, spaces, tabs, and newlines', () => {
    assert.equal(isNonEmpty(''), false)
    assert.equal(isNonEmpty('   '), false)
    assert.equal(isNonEmpty('\t\t'), false)
    assert.equal(isNonEmpty(' \n \r \t '), false)
    assert.equal(isNonEmpty('a'), true)
  })

  test('validateContactFields blocks empty/whitespace fields with exact messages', () => {
    const emptyAll = validateContactFields({ name: '', email: '', message: '' })
    assert.equal(emptyAll.valid, false)
    assert.equal(emptyAll.errors.name, CONTACT_ERRORS.name)
    assert.equal(emptyAll.errors.email, CONTACT_ERRORS.email)
    assert.equal(emptyAll.errors.message, CONTACT_ERRORS.message)

    const ws = validateContactFields({
      name: '   ',
      email: '\t\n',
      message: '   ',
    })
    assert.equal(ws.valid, false)
    assert.equal(ws.errors.name, CONTACT_ERRORS.name)
    assert.equal(ws.errors.email, CONTACT_ERRORS.email)
    assert.equal(ws.errors.message, CONTACT_ERRORS.message)
  })

  test('validateContactFields accepts both valid and invalid non-empty email inputs', () => {
    for (const email of ['johnsmith@gmail.com', 'abc', 'hello123', 'example@', 'random text']) {
      const res = validateContactFields({
        name: 'John Smith',
        email,
        message: 'Hello Akib',
      })
      assert.equal(res.valid, true, `Expected valid for email="${email}"`)
      assert.deepEqual(res.errors, {})
    }
  })

  test('validateContactFields enforces max lengths', () => {
    const res = validateContactFields({
      name: 'a'.repeat(CONTACT_LIMITS.nameMax + 1),
      email: 'a'.repeat(CONTACT_LIMITS.emailMax + 1),
      message: 'a'.repeat(CONTACT_LIMITS.messageMax + 1),
    })
    assert.equal(res.valid, false)
    assert.ok(res.errors.name)
    assert.ok(res.errors.email)
    assert.ok(res.errors.message)
  })
})

describe('Gmail compose & mailto draft builder', () => {
  test('builds exact example subject, recipient, body, and URLs', () => {
    const draft = buildInquiryDraft({
      name: 'John Smith',
      email: 'johnsmith@gmail.com',
      message: 'I would like to discuss a potential research collaboration with you.',
    })

    assert.equal(draft.to, CONTACT_RECIPIENT_EMAIL)
    assert.equal(draft.subject, 'Portfolio Inquiry from John Smith')
    assert.equal(
      draft.body,
      [
        'Hi Akib,',
        '',
        'I would like to discuss a potential research collaboration with you.',
        '',
        'Best regards,',
        'John Smith',
        'johnsmith@gmail.com',
      ].join('\n'),
    )
    assert.equal(draft.isUrlTooLong, false)

    const gmail = new URL(draft.gmailUrl)
    assert.equal(gmail.origin + gmail.pathname, 'https://mail.google.com/mail/')
    assert.equal(gmail.searchParams.get('view'), 'cm')
    assert.equal(gmail.searchParams.get('fs'), '1')
    assert.equal(gmail.searchParams.get('to'), 'akibhasan011@gmail.com')
    assert.equal(gmail.searchParams.get('su'), 'Portfolio Inquiry from John Smith')
    assert.equal(gmail.searchParams.get('body'), draft.body)

    assert.ok(draft.mailtoUrl.startsWith('mailto:akibhasan011@gmail.com?'))
    assert.ok(!draft.mailtoUrl.includes('+'))
    assert.ok(draft.mailtoUrl.includes(encodeURIComponent('Portfolio Inquiry from John Smith')))
  })

  test('preserves invalid non-empty email, multiline paragraphs, special characters, and Unicode', () => {
    const message = 'Paragraph 1: C++ & Python — 100% ready!\r\n\r\nParagraph 2: ধন্যবাদ (Sylhet).'
    const draft = buildInquiryDraft({
      name: 'Amina Rahman',
      email: 'abc123',
      message,
    })

    const gmail = new URL(draft.gmailUrl)
    const body = gmail.searchParams.get('body')
    assert.ok(body.includes('Paragraph 1: C++ & Python — 100% ready!\n\nParagraph 2: ধন্যবাদ (Sylhet).'))
    assert.ok(body.endsWith('\n\nBest regards,\nAmina Rahman\nabc123'))
  })

  test('flags overly long messages for copy fallback', () => {
    const longMsg = 'x'.repeat(SAFE_COMPOSE_URL_LENGTH)
    const draft = buildInquiryDraft({
      name: 'Long Sender',
      email: 'sender@example.com',
      message: longMsg,
    })
    assert.equal(draft.isUrlTooLong, true)
  })

  test('sanitizeSingleLine collapses CR/LF/tabs in name & email', () => {
    assert.equal(sanitizeSingleLine('  John\r\nSmith\t '), 'John Smith')
  })
})
