'use client';

import { useSyncExternalStore, type CSSProperties } from 'react';

// Office hours: Monday to Saturday, 10:00 to 19:00 in Noida (IST).
const OPEN_FROM = 10 * 60;
const OPEN_UNTIL = 19 * 60;

function snapshot(): string {
  const now = new Date();
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const minutes = Number(parts.hour) * 60 + Number(parts.minute);
  const open = parts.weekday !== 'Sun' && minutes >= OPEN_FROM && minutes < OPEN_UNTIL;
  const time = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' }).format(now);
  return `${open ? 1 : 0}|${time}`;
}
const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
};

/** "2:30 PM IST in Noida · We're in the office". Renders a neutral line on the server, then the live one. */
export default function LiveStatus({ style }: { style?: CSSProperties }) {
  const value = useSyncExternalStore(subscribe, snapshot, () => '');
  const [flag, time] = value.split('|');
  const open = flag === '1';
  return (
    <p className="now" data-r="" style={style} aria-live="off" data-open={open || undefined}>
      <i />
      <span>
        {value ? (
          <>
            {time} IST in Noida · <b>{open ? 'We’re in the office' : 'Out of office'}</b>
            {open ? '' : ', we reply next working day'}
          </>
        ) : (
          'Noida, India'
        )}
      </span>
    </p>
  );
}
