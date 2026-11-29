import { useState, type ChangeEvent, type FormEvent } from 'react'
import { Button } from '@/components/ui/Button'
import { profile } from '@/data/profile'
import type { ContactErrors, ContactFields } from '@/types'
import { readEmailConfig, sendContactEmail } from '@/utils/sendEmail'
import { validateContact } from '@/utils/validateContact'
import { Field } from './Field'

const empty: ContactFields = { name: '', email: '', subject: '', message: '' }
const config = readEmailConfig(import.meta.env)

type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'unconfigured'

export function ContactForm() {
  const [fields, setFields] = useState(empty)
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [trap, setTrap] = useState('')

  const update = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target
    const next = { ...fields, [name]: value }
    setFields(next)
    // Clear a message as soon as the field is fixed.
    if (errors[name as keyof ContactFields]) {
      setErrors((current) => ({ ...current, [name]: validateContact(next)[name as keyof ContactFields] }))
    }
  }

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const found = validateContact(fields)
    setErrors(found)
    const invalid = Object.keys(found)[0]
    if (invalid) {
      event.currentTarget.querySelector<HTMLElement>(`#${invalid}`)?.focus()
      return setStatus('idle')
    }
    if (trap) return setStatus('sent') // Only bots fill the hidden field.
    if (!config) return setStatus('unconfigured')
    setStatus('sending')
    try {
      await sendContactEmail(fields, config)
      setFields(empty)
      setStatus('sent')
    } catch (error) {
      console.error(error)
      setStatus('failed')
    }
  }

  const direct = profile.email ? `Email ${profile.email} instead.` : 'Reach me on GitHub instead.'
  const messages: Partial<Record<Status, string>> = {
    sent: 'Message sent. Thank you, I will reply by email.',
    failed: `The message did not send. Check your connection and try again. ${direct}`,
    unconfigured: `This form is not connected to email yet, so nothing was sent. ${direct}`,
  }

  return (
    <form onSubmit={submit} noValidate className="contact-form">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="name" label="Name" autoComplete="name" value={fields.name} onChange={update} error={errors.name} />
        <Field id="email" label="Email" type="email" autoComplete="email" value={fields.email} onChange={update} error={errors.email} />
      </div>
      <Field id="subject" label="Subject" value={fields.subject} onChange={update} error={errors.subject} />
      <Field id="message" label="Message" multiline value={fields.message} onChange={update} error={errors.message} />
      <input
        type="text"
        name="company"
        className="hidden"
        tabIndex={-1}
        autoComplete="off"
        value={trap}
        onChange={(event) => setTrap(event.target.value)}
      />
      <div className="flex flex-wrap items-center gap-5">
        <Button type="submit" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending message' : 'Send message'}
        </Button>
      </div>
      <p role="status" className={`min-h-5 text-sm font-medium ${status === 'sent' ? 'text-lime' : 'text-alert'}`}>
        {messages[status]}
      </p>
    </form>
  )
}
