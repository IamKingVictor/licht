import type { Metadata } from 'next'
import { PageHero } from '@/components/ui/bits'
import ContactForm from '@/components/forms/ContactForm'
import ContactDetails from '@/components/site/ContactDetails'

export const metadata: Metadata = { title: 'Contact us', description: 'Get in touch with LICHT Signature Souvenirs about personalised gifts, events and corporate orders.' }

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact Us" title="We'd love to hear about your moment." text="Questions, ideas or orders — our studio replies within two working days." />
      <section className="container-site grid gap-14 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-28">
        <aside><ContactDetails /></aside>
        <div>
          <h2 className="display-md mb-10">Send a message</h2>
          <ContactForm />
        </div>
      </section>
    </>
  )
}
