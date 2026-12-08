'use server'

/*
 * Lead delivery for the contact form.
 *
 * The destination mailbox lives in LEAD_INBOX_EMAIL rather than in this file so
 * the address never ships to the browser and never lands in git history.
 * Sending goes through Resend's REST API — no SDK dependency, one fetch.
 *
 * Required env vars (set both in Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY    — from resend.com, free tier is 3,000 emails/month
 *   LEAD_INBOX_EMAIL  — where leads should land
 * Optional:
 *   LEAD_FROM_EMAIL   — defaults to Resend's shared onboarding sender, which can
 *                       only deliver to the Resend account owner. Point this at an
 *                       address on a domain you've verified to send anywhere.
 */

const FIELD_LIMITS = {
  name: 120,
  email: 160,
  company: 160,
  phone: 40,
  projectType: 80,
  budget: 40,
  message: 4000,
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function clean(value, limit) {
  return typeof value === 'string' ? value.trim().slice(0, limit) : ''
}

function escapeHtml(value) {
  return value.replace(
    /[&<>"']/g,
    (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]
  )
}

export async function submitEnquiry(_prevState, formData) {
  // Honeypot. Real people never see this field, so anything in it is a bot.
  // Return the success shape so the bot has nothing to learn from the response.
  if (clean(formData.get('website'), 200)) {
    return { status: 'success' }
  }

  const fields = Object.fromEntries(
    Object.entries(FIELD_LIMITS).map(([key, limit]) => [key, clean(formData.get(key), limit)])
  )

  const errors = {}
  if (!fields.name) errors.name = 'Please tell us your name.'
  if (!fields.email) errors.email = 'We need an email to reply to.'
  else if (!EMAIL_RE.test(fields.email)) errors.email = 'That email address looks incomplete.'
  if (!fields.message) errors.message = 'A sentence or two about the project is plenty.'
  else if (fields.message.length < 10) errors.message = 'Could you give us a little more detail?'

  if (Object.keys(errors).length > 0) {
    return { status: 'error', errors, values: fields }
  }

  const apiKey = process.env.RESEND_API_KEY
  const inbox = process.env.LEAD_INBOX_EMAIL

  if (!apiKey || !inbox) {
    // Misconfiguration must never look like a delivered lead — surface the
    // phone numbers instead of silently dropping the enquiry.
    console.error('[contact] RESEND_API_KEY or LEAD_INBOX_EMAIL is not set; enquiry not delivered.')
    return { status: 'unconfigured', values: fields }
  }

  const rows = [
    ['Name', fields.name],
    ['Email', fields.email],
    ['Phone', fields.phone],
    ['Company', fields.company],
    ['Project type', fields.projectType],
    ['Budget', fields.budget],
  ].filter(([, value]) => value)

  const html = `
    <h2 style="font:600 18px system-ui;margin:0 0 16px">New enquiry from codeneuron.in</h2>
    <table style="font:14px system-ui;border-collapse:collapse">
      ${rows
        .map(
          ([label, value]) =>
            `<tr><td style="padding:4px 16px 4px 0;color:#666">${label}</td><td style="padding:4px 0"><strong>${escapeHtml(value)}</strong></td></tr>`
        )
        .join('')}
    </table>
    <h3 style="font:600 14px system-ui;margin:24px 0 8px;color:#666">Message</h3>
    <p style="font:14px/1.6 system-ui;white-space:pre-wrap;margin:0">${escapeHtml(fields.message)}</p>
  `

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.LEAD_FROM_EMAIL || 'Codeneuron <onboarding@resend.dev>',
        to: [inbox],
        reply_to: fields.email,
        subject: `New enquiry — ${fields.name}${fields.company ? ` (${fields.company})` : ''}`,
        html,
      }),
    })

    if (!res.ok) {
      console.error('[contact] Resend rejected the enquiry:', res.status, await res.text())
      return { status: 'failed', values: fields }
    }
  } catch (err) {
    console.error('[contact] Could not reach Resend:', err)
    return { status: 'failed', values: fields }
  }

  return { status: 'success' }
}
