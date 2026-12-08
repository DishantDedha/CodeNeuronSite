import { ImageResponse } from 'next/og'
import { site } from '@/lib/site'

export const alt = `${site.name} — production-grade web, mobile and AI software`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Shared social card for every route (link previews on LinkedIn, X, Slack, WhatsApp, etc.)
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#0A0118',
          backgroundImage:
            'radial-gradient(circle at 88% 22%, rgba(217,7,142,0.34) 0%, rgba(10,1,24,0) 52%), radial-gradient(circle at 8% 88%, rgba(121,17,236,0.38) 0%, rgba(10,1,24,0) 55%)',
          color: '#F4F1FB',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <svg width="62" height="62" viewBox="0 0 80 80">
            <defs>
              <linearGradient id="mark" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#7911EC" />
                <stop offset="55%" stopColor="#B405CE" />
                <stop offset="100%" stopColor="#D9078E" />
              </linearGradient>
            </defs>
            <circle cx="27" cy="40" r="15" stroke="url(#mark)" strokeWidth="6" fill="none" />
            <circle cx="53" cy="40" r="15" stroke="url(#mark)" strokeWidth="6" fill="none" />
            <circle cx="66" cy="22" r="6" fill="#D9078E" />
          </svg>
          <div style={{ fontSize: 38, fontWeight: 600, letterSpacing: '0.02em' }}>CODE NEURON</div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 82, fontWeight: 700, lineHeight: 1.02, letterSpacing: '-0.04em' }}>
            Software built by people
          </div>
          <div style={{ fontSize: 82, fontWeight: 700, lineHeight: 1.02, letterSpacing: '-0.04em' }}>
            who give a damn.
          </div>
          <div style={{ marginTop: 30, fontSize: 29, color: '#A192C0' }}>
            Web · Mobile · AI · Backend &amp; APIs
          </div>
        </div>
      </div>
    ),
    { ...size }
  )
}
