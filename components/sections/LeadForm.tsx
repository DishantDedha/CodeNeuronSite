'use client';

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import { submitEnquiry } from '@/app/actions/contact';
import { ArrowIcon, EmailIcon, WhatsAppIcon } from '@/components/ui/icons';
import { budgets, needs, site } from '@/lib/content';
import { limits, readEnquiry, validateEnquiry, whatsappMessage, type Channel, type FieldErrors } from '@/lib/enquiry';

type Status = 'idle' | 'sending' | 'sent' | 'failed' | 'limited' | 'opening';

export default function LeadForm({ style }: { style?: CSSProperties }) {
  const form = useRef<HTMLFormElement>(null);
  const message = useRef<HTMLTextAreaElement>(null);
  const submit = useRef<HTMLButtonElement>(null);
  const autoFilled = useRef(false);
  const [channel, setChannel] = useState<Channel>('email');
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<FieldErrors>({});
  const email = channel === 'email';
  const pending = status === 'sending';

  useEffect(() => {
    // Keep native submission disabled until the event handler is attached.
    if (submit.current) submit.current.disabled = false;
    const onClick = (event: MouseEvent) => {
      const trigger = (event.target as Element).closest<HTMLElement>('[data-need],[data-like]');
      const f = form.current, ta = message.current;
      if (!trigger || !f || !ta || ta.matches(':disabled')) return;
      const { need, svc, like } = trigger.dataset;
      if (need) {
        const radio = f.querySelector<HTMLInputElement>(`input[name="type"][value="${CSS.escape(need)}"]`);
        if (radio) radio.checked = true;
      }
      if (!ta.value.trim() || autoFilled.current) {
        ta.value = svc ? `I'm interested in ${svc}.` : `I'd like something similar to ${like}.`;
        autoFilled.current = true;
      }
      setErrors({});
      setStatus('idle');
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  function switchChannel(next: Channel) {
    setChannel(next);
    setErrors({});
    setStatus('idle');
  }

  function onInput(event: FormEvent<HTMLFormElement>) {
    const field = (event.target as HTMLInputElement).name as keyof FieldErrors;
    if (field === 'msg') autoFilled.current = false;
    if (errors[field] || (field === 'type' && !email && errors.msg)) {
      const next = { ...errors };
      delete next[field];
      if (!email && field === 'type') delete next.msg;
      setErrors(next);
    }
    setStatus('idle');
  }

  function showErrors(fields: FieldErrors) {
    setErrors(fields);
    const first = Object.keys(fields)[0];
    requestAnimationFrame(() => form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus());
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const f = event.currentTarget;
    const data = new FormData(f);
    const draft = readEnquiry(data);
    const fields = validateEnquiry(draft, channel);
    if (Object.keys(fields).length) {
      setStatus('idle');
      showErrors(fields);
      return;
    }
    setErrors({});
    if (!email) {
      setStatus('opening');
      window.open(`https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(whatsappMessage(draft))}`, '_blank', 'noopener,noreferrer');
      return;
    }

    setStatus('sending');
    try {
      const result = await submitEnquiry(data);
      if (result.status === 'invalid') {
        setStatus('idle');
        showErrors(result.errors);
        return;
      }
      if (result.status === 'sent') {
        f.reset();
        autoFilled.current = false;
      }
      setStatus(result.status);
    } catch {
      setStatus('failed');
    }
  }

  function fieldProps(name: keyof FieldErrors) {
    return { name, 'aria-invalid': errors[name] ? true : undefined, 'aria-describedby': errors[name] ? `error-${name}` : undefined };
  }

  function error(name: keyof FieldErrors) {
    return errors[name] && <span className="field-error" id={`error-${name}`}>{errors[name]}</span>;
  }

  return (
    <form className="lead" method="post" noValidate aria-label="Project enquiry" data-r="" style={style}
      ref={form} onInput={onInput} onSubmit={onSubmit}>
      <h3>Start a project</h3>
      <fieldset className="lead-fields" disabled={pending} aria-busy={pending}>
        <legend className="sr">Project details</legend>
        <div className="channel" role="group" aria-label="Send via">
          <button type="button" aria-pressed={email} onClick={() => switchChannel('email')}><EmailIcon />Email</button>
          <button type="button" aria-pressed={!email} onClick={() => switchChannel('whatsapp')}><WhatsAppIcon />WhatsApp</button>
        </div>
        <div hidden aria-hidden="true">
          <input name="website" tabIndex={-1} autoComplete="off" />
        </div>
        <div className="row2">
          <label>
            Your name
            <input {...fieldProps('name')} autoComplete="name" placeholder="Full name" maxLength={limits.name} required />
            {error('name')}
          </label>
          <label>
            Company
            <input {...fieldProps('company')} autoComplete="organization" placeholder="Optional" maxLength={limits.company} />
            {error('company')}
          </label>
        </div>
        <div className="row2" hidden={!email}>
          <label>
            Email address
            <input {...fieldProps('email')} type="email" autoComplete="email" placeholder="you@work.com"
              maxLength={limits.email} required={email} disabled={!email} />
            {error('email')}
          </label>
          <label>
            Phone
            <input {...fieldProps('phone')} type="tel" autoComplete="tel" placeholder="Optional" maxLength={limits.phone} disabled={!email} />
            {error('phone')}
          </label>
        </div>
        <fieldset>
          <legend>What do you need?</legend>
          <div className="chips">
            {needs.map((n) => (
              <label key={n}>
                <input {...fieldProps('type')} type="radio" value={n} />
                <span>{n}</span>
              </label>
            ))}
          </div>
          {error('type')}
        </fieldset>
        <label>
          Budget
          <select {...fieldProps('budget')} defaultValue="">
            <option value="">Not sure yet</option>
            {budgets.map((b) => <option key={b}>{b}</option>)}
          </select>
          {error('budget')}
        </label>
        <label>
          A line about the project
          <textarea {...fieldProps('msg')} rows={3} placeholder="The problem, who will use it, any deadline"
            ref={message} maxLength={limits.msg} required={email} />
          {error('msg')}
        </label>
        <button className="btn send" type="submit" disabled ref={submit}>
          {email ? <>{pending ? 'Sending…' : 'Send enquiry'} <ArrowIcon /></> : <><WhatsAppIcon />Open WhatsApp</>}
        </button>
      </fieldset>
      <div className="msg" role="status" aria-live="polite">
        {pending && <span className="sr">Sending your enquiry…</span>}
        {status === 'sent' && <span className="sent">Enquiry sent. We’ll reply within one business day.</span>}
        {status === 'opening' && <span>Finish sending your message in WhatsApp.</span>}
        {(status === 'failed' || status === 'limited') && (
          <span className="delivery-error">
            {status === 'limited' ? 'Too many attempts. Try again in 10 minutes' : 'We couldn’t confirm your enquiry was sent. Try again'} or{' '}
            <button type="button" onClick={() => switchChannel('whatsapp')}>use WhatsApp</button>.
          </span>
        )}
      </div>
      <p className="alt">
        {email ? 'We use your details to reply to your enquiry.' : 'Review your message in WhatsApp before sending.'}{' '}
        <a href="/privacy" target="_blank" rel="noopener">Privacy policy</a>
      </p>
    </form>
  );
}
