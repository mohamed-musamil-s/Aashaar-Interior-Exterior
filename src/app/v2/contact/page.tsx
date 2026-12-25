import type { Metadata } from 'next'
import { ContactCard } from '@/components/contact/ContactCard'
import { Faqs } from '@/components/contact/Faqs'
import { PageHero } from '@/components/ui/PageHero'

export const metadata: Metadata = {
  title: 'Contact us',
  description:
    'Contact Aashaar Trading and Services in Coimbatore for painting, polishing, waterproofing, wallpaper and interior works.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        line="Contact Us About"
        paint="Your Space"
        text="Tell us what needs painting, polishing or protecting. The more you share, the better our first answer will be."
      />
      <ContactCard />
      <Faqs />
    </>
  )
}
