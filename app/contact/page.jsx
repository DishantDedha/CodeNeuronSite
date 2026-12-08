import { Phone, MessageCircle, Clock, MapPin } from 'lucide-react'
import LinkedinIcon from '@/components/primitives/LinkedinIcon'
import { contact, channels } from '@/lib/content'
import { pageMetadata } from '@/lib/site'
import ContactForm from './ContactForm'

export const metadata = pageMetadata({
  title: 'Contact',
  description:
    "Start a project with Codeneuron. Call +91 87084 68910, message us on WhatsApp or send the form — you'll hear back from an engineer within one business day.",
  path: '/contact',
})

export default function ContactPage() {
  return (
    <div className="pt-[120px] sm:pt-[140px]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <p className="text-xs font-mono uppercase tracking-[0.18em] text-brand-2 mb-4">Contact</p>
        <h1
          className="font-semibold tracking-[-0.04em] leading-[1.04] mb-5 max-w-[700px]"
          style={{ fontSize: 'clamp(36px, 5.5vw, 76px)' }}
        >
          {contact.heading}
        </h1>
        <p className="text-muted leading-relaxed text-base sm:text-lg max-w-[560px]">
          {contact.sub}
        </p>
      </div>

      {/* Direct channels first — plenty of people would rather call than type. */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {channels.phones.map((p) => (
            <div key={p.tel} className="glass glass-sheen rounded-2xl p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-muted/70 mb-3">
                Call {p.name}
              </p>
              <a
                href={`tel:${p.tel}`}
                className="flex items-center gap-2 text-[15px] font-medium text-fg hover:text-brand transition-colors"
              >
                <Phone size={15} strokeWidth={1.75} className="text-brand-2" />
                {p.display}
              </a>
              <a
                href={`https://wa.me/${p.wa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-3 text-xs text-muted hover:text-brand transition-colors"
              >
                <MessageCircle size={13} strokeWidth={1.75} />
                WhatsApp
              </a>
            </div>
          ))}

          <div className="glass glass-sheen rounded-2xl p-5">
            <p className="text-xs font-mono uppercase tracking-wider text-muted/70 mb-3">
              LinkedIn
            </p>
            <a
              href={channels.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[15px] font-medium text-fg hover:text-brand transition-colors"
            >
              <LinkedinIcon size={15} className="text-brand-2" />
              Code Neuron
            </a>
            <p className="mt-3 text-xs text-muted">Message us there and we&apos;ll reply.</p>
          </div>

          <div className="glass glass-sheen rounded-2xl p-5">
            <p className="text-xs font-mono uppercase tracking-wider text-muted/70 mb-3">
              When we&apos;re around
            </p>
            <p className="flex items-start gap-2 text-sm text-fg">
              <Clock size={14} strokeWidth={1.75} className="mt-0.5 shrink-0 text-brand-2" />
              {channels.hours}
            </p>
            <p className="flex items-start gap-2 mt-2.5 text-xs text-muted">
              <MapPin size={13} strokeWidth={1.75} className="mt-0.5 shrink-0" />
              {channels.location}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16">
          <div>
            <h2 className="text-xs font-mono uppercase tracking-[0.18em] text-brand-2 mb-8">
              What happens next
            </h2>
            <ol className="flex flex-col">
              {contact.steps.map((step, i) => (
                <li key={step.num} className="relative flex gap-5 pb-8 last:pb-0">
                  {i < contact.steps.length - 1 && (
                    <span
                      className="absolute left-[17px] top-10 bottom-0 w-px bg-line"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative shrink-0 inline-flex items-center justify-center w-9 h-9 rounded-xl glass text-[11px] font-mono font-semibold text-brand-2">
                    {step.num}
                  </span>
                  <div className="pt-1">
                    <h3 className="text-[15px] font-medium mb-1.5">{step.title}</h3>
                    <p className="text-sm text-muted leading-[1.7]">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
