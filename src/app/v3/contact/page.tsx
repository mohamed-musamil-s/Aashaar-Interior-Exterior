import type { Metadata } from 'next'
import { Contact } from '@/v3/sections/Contact'
import { Faq } from '@/v3/sections/Faq'

export const metadata: Metadata = {
  title: 'Contact us',
  description:
    'Contact Aashaar Trading and Services in Coimbatore for painting, polishing, waterproofing, wallpaper and interior works.',
}

export default function ContactPage() {
  return (
    <>
      <Contact page />
      <div className="pt-14 sm:pt-18 lg:pt-24">
        <Faq />
      </div>
    </>
  )
}
