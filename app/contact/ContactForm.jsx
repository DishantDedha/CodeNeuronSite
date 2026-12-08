'use client'

import { useActionState } from 'react'
import { ArrowRight, Check, AlertCircle, Phone } from 'lucide-react'
import { contact, channels } from '@/lib/content'
import { submitEnquiry } from '@/app/actions/contact'

const field =
  'w-full rounded-xl border border-line bg-white/50 dark:bg-white/[0.04] px-4 py-3 text-sm text-fg placeholder:text-muted/60 focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 transition-colors'
const label = 'text-xs font-mono uppercase tracking-wider text-muted mb-2 block'

function Field({ id, children, error }) {
  return (
    <div className="flex flex-col">
      {children}
      {error && (
        <p id={`${id}-error`} className="flex items-center gap-1.5 mt-1.5 text-xs text-brand-3">
          <AlertCircle size={12} strokeWidth={2} />
          {error}
        </p>
      )}
    </div>
  )
}

export default function ContactForm() {
  const [state, formAction, pending] = useActionState(submitEnquiry, { status: 'idle' })
  const errors = state?.errors ?? {}
  const v = state?.values ?? {}

  if (state?.status === 'success') {
    return (
      <div className="glass glass-sheen rounded-3xl p-8 sm:p-10 flex flex-col items-start">
        <span className="inline-flex items-center justify-center w-11 h-11 rounded-2xl brand-gradient text-white mb-6">
          <Check size={20} strokeWidth={2.5} />
        </span>
        <h2 className="text-2xl font-semibold tracking-[-0.025em] mb-3">
          Got it. We&apos;ll be in touch.
        </h2>
        <p className="text-muted leading-relaxed">
          Your enquiry is with us. Expect a reply from an engineer within one business day — if
          it&apos;s urgent, call{' '}
          <a
            href={`tel:${channels.phones[0].tel}`}
            className="font-mono text-fg hover:text-brand transition-colors"
          >
            {channels.phones[0].display}
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <div className="glass glass-sheen rounded-3xl p-6 sm:p-8">
      <form action={formAction} className="flex flex-col gap-5" noValidate>
        {/* Honeypot — hidden from people, irresistible to bots. */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field id="name" error={errors.name}>
            <label htmlFor="name" className={label}>
              Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              defaultValue={v.name}
              autoComplete="name"
              placeholder="Your name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? 'name-error' : undefined}
              className={field}
            />
          </Field>

          <Field id="email" error={errors.email}>
            <label htmlFor="email" className={label}>
              Email *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              defaultValue={v.email}
              autoComplete="email"
              placeholder="you@company.com"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={field}
            />
          </Field>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field id="company">
            <label htmlFor="company" className={label}>
              Company
            </label>
            <input
              id="company"
              name="company"
              type="text"
              defaultValue={v.company}
              autoComplete="organization"
              placeholder="Optional"
              className={field}
            />
          </Field>

          <Field id="phone">
            <label htmlFor="phone" className={label}>
              Phone
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              defaultValue={v.phone}
              autoComplete="tel"
              placeholder="Optional"
              className={field}
            />
          </Field>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field id="projectType">
            <label htmlFor="projectType" className={label}>
              Project type
            </label>
            <select
              id="projectType"
              name="projectType"
              defaultValue={v.projectType ?? ''}
              className={field}
            >
              <option value="">Select one</option>
              {contact.projectTypes.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </Field>

          <Field id="budget">
            <label htmlFor="budget" className={label}>
              Budget
            </label>
            <select id="budget" name="budget" defaultValue={v.budget ?? ''} className={field}>
              <option value="">Select one</option>
              {contact.budgets.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </Field>
        </div>

        <Field id="message" error={errors.message}>
          <label htmlFor="message" className={label}>
            What are you building? *
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            defaultValue={v.message}
            placeholder="A couple of sentences is plenty. What is the problem, who is it for, and when do you need it?"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? 'message-error' : undefined}
            className={`${field} resize-y min-h-[120px]`}
          />
        </Field>

        {(state?.status === 'failed' || state?.status === 'unconfigured') && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-brand-3/40 bg-brand-3/[0.07] px-4 py-3.5 text-sm"
          >
            <AlertCircle size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-brand-3" />
            <p className="text-fg-soft leading-relaxed">
              Something went wrong sending that — our fault, not yours. Please call{' '}
              <a href={`tel:${channels.phones[0].tel}`} className="font-mono hover:text-brand">
                {channels.phones[0].display}
              </a>{' '}
              or{' '}
              <a
                href={`https://wa.me/${channels.phones[0].wa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-brand"
              >
                message us on WhatsApp
              </a>
              .
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-1">
          <button
            type="submit"
            disabled={pending}
            className="group inline-flex items-center justify-center gap-2 brand-gradient text-white px-6 py-3.5 rounded-xl text-sm font-medium hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed transition-opacity"
          >
            {pending ? 'Sending…' : 'Send enquiry'}
            {!pending && (
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            )}
          </button>
          <p className="text-xs text-muted">
            Or call{' '}
            <a
              href={`tel:${channels.phones[0].tel}`}
              className="font-mono text-fg-soft hover:text-brand transition-colors"
            >
              <Phone size={11} className="inline mb-0.5 mr-1" strokeWidth={2} />
              {channels.phones[0].display}
            </a>
          </p>
        </div>
      </form>
    </div>
  )
}
