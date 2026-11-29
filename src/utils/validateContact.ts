import type { ContactErrors, ContactFields } from '@/types'

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export const MESSAGE_MIN = 20
export const MESSAGE_MAX = 5000

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {}
  const name = fields.name.trim()
  const email = fields.email.trim()
  const subject = fields.subject.trim()
  const message = fields.message.trim()

  if (!name) errors.name = 'Enter your name.'
  else if (name.length > 80) errors.name = 'Use 80 characters or fewer.'

  if (!email) errors.email = 'Enter your email address so I can reply.'
  else if (!EMAIL.test(email) || email.length > 254) errors.email = 'Use an address like name@example.com.'

  if (!subject) errors.subject = 'Add a subject.'
  else if (subject.length > 120) errors.subject = 'Use 120 characters or fewer.'

  if (!message) errors.message = 'Write your message.'
  else if (message.length < MESSAGE_MIN) errors.message = `Add a little more detail, at least ${MESSAGE_MIN} characters.`
  else if (message.length > MESSAGE_MAX) errors.message = `Keep the message under ${MESSAGE_MAX} characters.`

  return errors
}
