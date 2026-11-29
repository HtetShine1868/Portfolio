import { describe, expect, it, vi } from 'vitest'
import { readEmailConfig, sendContactEmail } from './sendEmail'
import { validateContact } from './validateContact'

const valid = {
  name: 'Aye Aye',
  email: 'aye@example.com',
  subject: 'A project',
  message: 'I would like to talk about building something together.',
}

describe('validateContact', () => {
  it('accepts a complete message', () => {
    expect(validateContact(valid)).toEqual({})
  })

  it('reports every empty field', () => {
    const errors = validateContact({ name: ' ', email: '', subject: '', message: '' })
    expect(Object.keys(errors).sort()).toEqual(['email', 'message', 'name', 'subject'])
  })

  it.each(['plain', 'a@b', 'a b@example.com', '@example.com'])('rejects the address %s', (email) => {
    expect(validateContact({ ...valid, email }).email).toBeDefined()
  })

  it('asks for a longer message', () => {
    expect(validateContact({ ...valid, message: 'Hi' }).message).toBeDefined()
  })

  it('limits very long input', () => {
    expect(validateContact({ ...valid, message: 'x'.repeat(5001) }).message).toBeDefined()
  })
})

describe('sendContactEmail', () => {
  const config = { serviceId: 's', templateId: 't', publicKey: 'p' }

  it('needs all three EmailJS values', () => {
    expect(readEmailConfig({ VITE_EMAILJS_SERVICE_ID: 's' })).toBeNull()
    expect(
      readEmailConfig({
        VITE_EMAILJS_SERVICE_ID: 's',
        VITE_EMAILJS_TEMPLATE_ID: 't',
        VITE_EMAILJS_PUBLIC_KEY: 'p',
      }),
    ).toEqual(config)
  })

  it('posts the trimmed fields to EmailJS', async () => {
    const request = vi.fn().mockResolvedValue({ ok: true })
    await sendContactEmail({ ...valid, name: '  Aye Aye ' }, config, request)
    const [url, init] = request.mock.calls[0] as [string, RequestInit]
    expect(url).toBe('https://api.emailjs.com/api/v1.0/email/send')
    expect(JSON.parse(init.body as string)).toEqual({
      service_id: 's',
      template_id: 't',
      user_id: 'p',
      template_params: {
        from_name: 'Aye Aye',
        reply_to: valid.email,
        subject: valid.subject,
        message: valid.message,
      },
    })
  })

  it('fails when the service rejects the message', async () => {
    const request = vi.fn().mockResolvedValue({ ok: false, status: 400 })
    await expect(sendContactEmail(valid, config, request)).rejects.toThrow('400')
  })
})
