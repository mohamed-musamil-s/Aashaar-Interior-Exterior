import { page } from '@/lib/routes'
import type { IconName } from '@/components/ui/Icons'

// Words are taken from aashaar.in; spelling and grammar tidied, facts unchanged.
export const site = {
  name: 'Aashaar Trading and Services',
  phone: '+91 97913 02587',
  tel: '+919791302587',
  whatsapp: 'https://wa.me/919791302587',
  email: 'info.aashaar@gmail.com',
  instagram: 'https://instagram.com/aashaartradingandservices',
  address: ['No. 462, 1st Floor, Shop No. 2', 'Sukrawarpet, Coimbatore 641001'],
  // The GitHub Pages build passes in its own address
  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://aashaar.in',
  // Both point at the area. Swap in the shop's own Google Maps link and embed link when available.
  map: 'https://www.google.com/maps/search/?api=1&query=Sukrawarpet%2C%20Coimbatore%20641001',
  mapEmbed: 'https://www.google.com/maps?q=Sukrawarpet%2C%20Coimbatore%20641001&z=15&output=embed',
  offer: { label: 'Special Offer', value: '10% OFF', text: 'on your next purchase', cta: 'Claim now' },
}

export const nav: { label: string; href: string; icon: IconName }[] = [
  { label: 'Home', href: page('/'), icon: 'home' },
  { label: 'About', href: page('/about'), icon: 'shop' },
  { label: 'Works', href: page('/works'), icon: 'works' },
  { label: 'Services', href: page('/services'), icon: 'roller' },
  { label: 'Contact', href: page('/contact'), icon: 'mail' },
]
export const serviceSections = [
  { label: 'Types of Paints', id: 'types-of-paints', img: 'green-room', icon: 'tin' },
  { label: 'Interior and Exterior', id: 'interior-exterior', img: 'interior', icon: 'brush' },
  { label: 'Wooden Surface', id: 'wooden-surface', img: 'wood', icon: 'wood' },
  { label: 'Waterproofing', id: 'waterproofing', img: 'water', icon: 'water' },
  { label: 'Wallpaper', id: 'wallpaper', img: 'wallpaper', icon: 'wallpaper' },
] as const
// Only accounts that exist. Add Facebook, YouTube and so on here once there is a real link.
export const social = [
  { label: 'WhatsApp', href: site.whatsapp, icon: 'whatsapp' },
  { label: 'Instagram', href: site.instagram, icon: 'instagram' },
] as const
// The current website counts from 2011, so this does too.
export const yearsOfExperience = new Date().getFullYear() - 2011
