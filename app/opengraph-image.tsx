import { ImageResponse } from 'next/og';
import { SITE_NAME, SITE_TAGLINE, SITE_LOCATION_TAGLINE } from '@/lib/site-brand';

export const runtime = 'edge';
export const alt = `${SITE_NAME} - ${SITE_TAGLINE}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** Dynamic OG image — cream / tan / burnt orange */
export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: '100%',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#F5F0E6',
          color: '#9B7655',
          fontFamily: 'system-ui, sans-serif',
          border: '24px solid #D8C9B5',
        }}
      >
        <div style={{ fontSize: 58, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase' }}>{SITE_NAME}</div>
        <div style={{ width: 96, height: 3, marginTop: 24, background: '#D96B2B' }} />
        <div style={{ fontSize: 28, marginTop: 24, color: '#D96B2B', letterSpacing: '0.18em', textTransform: 'uppercase' }}>{SITE_TAGLINE}</div>
        <div style={{ fontSize: 20, marginTop: 14, color: '#9B7655' }}>{SITE_LOCATION_TAGLINE}</div>
      </div>
    ),
    { ...size }
  );
}
