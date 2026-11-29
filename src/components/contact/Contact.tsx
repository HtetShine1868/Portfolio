import { RevealLines } from '@/components/ui/RevealLines'
import { ContactForm } from './ContactForm'
import { ContactLinks } from './ContactLinks'
import { ShineWordmark } from './ShineWordmark'

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title" tabIndex={-1}>
      <div className="contact__field">
        <div className="shell">
          <RevealLines id="contact-title" className="contact-title display" lines={['Have an idea?', 'Let’s build', 'something.']} />
          <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-5">
              <p className="mb-8 max-w-sm text-lg font-medium">
                A role, a collaboration or a problem that needs building. Tell me about it.
              </p>
              <ContactLinks />
            </div>
            <div className="contact__panel lg:col-span-6 lg:col-start-7">
              <ContactForm />
            </div>
          </div>
          <ShineWordmark />
        </div>
      </div>
    </section>
  )
}
