'use server';

import { createHash } from 'node:crypto';
import { headers } from 'next/headers';
import { readEnquiry, validateEnquiry, type FieldErrors } from '@/lib/enquiry';

type Result =
  | { status: 'invalid'; errors: FieldErrors }
  | { status: 'sent' | 'limited' | 'failed' };

const digest = (text: string) => createHash('sha256').update(text).digest('hex');
const windowMs = 10 * 60 * 1000;
const attempts = new Map<string, number>();
let currentWindow = 0;

// Best effort per server instance. Bound memory and never retain raw IP addresses.
function tooManyAttempts(ip: string, windowId: number) {
  if (currentWindow !== windowId) {
    attempts.clear();
    currentWindow = windowId;
  }
  const key = digest(`${windowId}:${ip}`);
  const count = attempts.get(key) ?? 0;
  if (count >= 5 || (!count && attempts.size >= 5000)) return true;
  attempts.set(key, count + 1);
  return false;
}

export async function submitEnquiry(data: FormData): Promise<Result> {
  if (!(data instanceof FormData)) return { status: 'failed' };
  if (data.get('website')) return { status: 'sent' }; // Honeypot

  const draft = readEnquiry(data);
  const errors = validateEnquiry(draft, 'email');
  if (Object.keys(errors).length) return { status: 'invalid', errors };

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const inbox = process.env.LEAD_INBOX_EMAIL?.trim();
  if (!apiKey || !inbox) {
    console.error('[contact] Missing Resend API key or lead inbox.');
    return { status: 'failed' };
  }

  const request = await headers();
  const ip = request.get('x-vercel-forwarded-for') ?? request.get('x-forwarded-for') ?? 'local';
  const windowId = Math.floor(Date.now() / windowMs);
  if (tooManyAttempts(ip, windowId)) return { status: 'limited' };

  const { name, email, company, phone, type, budget, msg } = draft;
  const details = [
    `Name: ${name}`, `Email: ${email}`, phone && `Phone: ${phone}`, company && `Company: ${company}`,
    type && `Project: ${type}`, budget && `Budget: ${budget}`,
  ].filter(Boolean);
  const body = JSON.stringify({
    from: process.env.LEAD_FROM_EMAIL?.trim() || 'CodeNeuron <onboarding@resend.dev>',
    to: [inbox],
    reply_to: email,
    subject: `Project enquiry from ${name}`,
    text: `${details.join('\n')}\n\n${msg}`,
  });

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        // Retrying an identical enquiry in this window should only deliver one copy.
        'Idempotency-Key': `enquiry-${windowId}-${digest(body)}`,
      },
      body,
      signal: AbortSignal.timeout(10_000),
    });
    if (response.ok && (await response.json()).id) return { status: 'sent' };
    console.error('[contact] Resend did not confirm submission.', response.status);
  } catch {
    console.error('[contact] No valid response from Resend.');
  }
  return { status: 'failed' };
}
