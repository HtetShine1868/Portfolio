import { RevealLines } from '@/components/ui/RevealLines'
import { ContactForm } from './ContactForm'
import { ContactLinks } from './ContactLinks'
import { ShineWordmark } from './ShineWordmark'

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="shell">
        <div className="contact__card">
          <div className="flex flex-col">
            <RevealLines id="contact-title" className="contact-title" lines={['Have an idea?', 'Let’s build something.']} />
            <p className="mt-4 max-w-sm text-silver">
              A role, a collaboration or a problem that needs building. Tell me about it.
            </p>
            <ContactLinks />
            <ShineWordmark />
          </div>
          <div className="contact__panel">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
