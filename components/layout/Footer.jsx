import Link from 'next/link'
import { Phone, MessageCircle, MapPin, Clock } from 'lucide-react'
import { footerContent, channels } from '@/lib/content'
import LinkedinIcon from '@/components/primitives/LinkedinIcon'
import Logo from './Logo'

export default function Footer() {
  return (
    <footer className="relative mt-20 sm:mt-28">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="glass glass-sheen rounded-3xl px-6 sm:px-10 pt-10 sm:pt-14 pb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] gap-10 lg:gap-8 mb-12">
            <div>
              <Link href="/" aria-label="Codeneuron home" className="inline-block">
                <Logo width={158} className="hover:opacity-75 transition-opacity" />
              </Link>
              <p className="mt-5 text-sm text-muted leading-relaxed max-w-[280px]">
                {footerContent.tagline}
              </p>
              <a
                href={channels.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-6 text-sm text-muted hover:text-fg transition-colors"
              >
                <LinkedinIcon />
                LinkedIn
              </a>
            </div>

            {footerContent.columns.map((col) => (
              <div key={col.heading}>
                <h3 className="text-xs font-mono uppercase tracking-widest text-muted/70 mb-5">
                  {col.heading}
                </h3>
                <ul className="flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted hover:text-fg transition-colors"
                        {...(link.href.startsWith('http')
                          ? { target: '_blank', rel: 'noopener noreferrer' }
                          : {})}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-muted/70 mb-5">
                Talk to us
              </h3>
              <ul className="flex flex-col gap-3">
                {channels.phones.map((p) => (
                  <li key={p.tel} className="flex items-center gap-3">
                    <a
                      href={`tel:${p.tel}`}
                      className="inline-flex items-center gap-2 text-sm text-fg hover:text-brand transition-colors"
                    >
                      <Phone size={13} strokeWidth={1.75} className="text-muted" />
                      {p.display}
                    </a>
                    <a
                      href={`https://wa.me/${p.wa}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-muted hover:text-brand transition-colors"
                      aria-label={`WhatsApp ${p.display}`}
                    >
                      <MessageCircle size={13} strokeWidth={1.75} />
                    </a>
                  </li>
                ))}
                <li className="flex items-start gap-2 text-sm text-muted">
                  <Clock size={13} strokeWidth={1.75} className="mt-1 shrink-0" />
                  {channels.hours}
                </li>
                <li className="flex items-start gap-2 text-sm text-muted">
                  <MapPin size={13} strokeWidth={1.75} className="mt-1 shrink-0" />
                  {channels.location}
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-7 border-t border-line">
            <p className="text-xs font-mono text-muted/70">{footerContent.copyright}</p>
            <p className="text-xs font-mono text-muted/40">{footerContent.legal}</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
