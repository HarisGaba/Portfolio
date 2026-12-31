import { ogImage, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Haris Fahim Gaba, full-stack developer in Karachi'

export default function Image() {
  return ogImage('Haris Gaba', 'MERN and ASP.NET Core apps, Shopify and WordPress stores')
}
