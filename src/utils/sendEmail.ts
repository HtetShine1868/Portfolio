import type { ContactFields } from '@/types'

export interface EmailConfig {
  serviceId: string
  templateId: string
  publicKey: string
}

const ENDPOINT = 'https://api.emailjs.com/api/v1.0/email/send'

/** Returns null until all three public EmailJS identifiers are set. */
export function readEmailConfig(env: Record<string, unknown>): EmailConfig | null {
  const read = (key: string) => (typeof env[key] === 'string' ? (env[key] as string).trim() : '')
  const serviceId = read('VITE_EMAILJS_SERVICE_ID')
  const templateId = read('VITE_EMAILJS_TEMPLATE_ID')
  const publicKey = read('VITE_EMAILJS_PUBLIC_KEY')
  return serviceId && templateId && publicKey ? { serviceId, templateId, publicKey } : null
}

/** Calls the EmailJS REST API directly, which avoids shipping their SDK. */
export async function sendContactEmail(
  fields: ContactFields,
  config: EmailConfig,
  request: typeof fetch = fetch,
): Promise<void> {
  const response = await request(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: config.serviceId,
      template_id: config.templateId,
      user_id: config.publicKey,
      template_params: {
        from_name: fields.name.trim(),
        reply_to: fields.email.trim(),
        subject: fields.subject.trim(),
        message: fields.message.trim(),
      },
    }),
    signal: AbortSignal.timeout(15000),
  })
  if (!response.ok) throw new Error(`Email service responded with ${response.status}`)
}
