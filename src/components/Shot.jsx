import Image from 'next/image'

const host = url => url?.replace(/^https?:\/\//, '').replace(/\/$/, '')

// Browser window with a full-page screenshot that scrolls on hover.
export default function Shot({ src, url, alt = '', sizes, preload = false, eager = false, className = '' }) {
  return (
    <div className={`shot ${className}`}>
      <div className="shot-bar" aria-hidden="true"><i /><i /><i /><span>{host(url)}</span></div>
      <div className="shot-view"><Image src={src} alt={alt} fill sizes={sizes} preload={preload} fetchPriority={preload ? 'high' : undefined} loading={preload ? undefined : eager ? 'eager' : 'lazy'} /></div>
    </div>
  )
}
