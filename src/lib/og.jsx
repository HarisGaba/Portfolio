import { ImageResponse } from 'next/og'

export const ogSize = { width: 1200, height: 630 }

export const ogImage = (title, line) => new ImageResponse(
  <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: 'radial-gradient(circle at 70% 20%, #3a3a3a, #101010 65%)', color: '#f3f3f1' }}>
    <div style={{ display: 'flex', fontSize: 26, color: '#ffb52e' }}>Full-stack developer · Karachi, Pakistan</div>
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', fontSize: 116, letterSpacing: -5, lineHeight: 1 }}>{title}</div>
      <div style={{ display: 'flex', fontSize: 36, marginTop: 28, color: '#b9b9b5' }}>{line}</div>
    </div>
  </div>,
  ogSize,
)
