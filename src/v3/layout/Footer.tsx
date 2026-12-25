import Link from 'next/link'
import { LogoLink } from '@/components/brand/LogoLink'
import { NewsletterForm } from '@/components/layout/NewsletterForm'
import { CurrentYear } from '@/components/ui/CurrentYear'
import { Icon, InstagramIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { SmartLink } from '@/components/ui/SmartLink'
import { site, social } from '@/content/site'
import { to } from '@/lib/routes'
import { menu } from '../links'

const icons = { whatsapp: WhatsAppIcon, instagram: InstagramIcon }

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="wrap grid gap-x-12 gap-y-10 py-12 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:grid-cols-[auto_minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-x-20">
        <LogoLink id="foot" href={to('/')} className="self-start justify-self-start" logoClassName="h-24 w-auto" paintInView />
        <div className="grid content-start gap-3 text-[0.9375rem] leading-6 [&_svg]:size-6 [&_svg]:shrink-0">
          <address className="flex gap-3 not-italic">
            <Icon name="pin" />
            <span>
              {site.name}
              {site.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </span>
          </address>
          <a href={`tel:${site.tel}`} className="flex gap-3 hover:text-blue">
            <Icon name="phone" />
            {site.phone}
          </a>
          <a href={`mailto:${site.email}`} className="flex gap-3 hover:text-blue">
            <Icon name="mail" />
            {site.email}
          </a>
        </div>
        <div className="md:max-lg:col-span-2">
          <h2 className="text-lg leading-7 font-semibold text-ink">Subscribe to our newsletter</h2>
          <p className="mt-1 text-[0.9375rem] leading-6">Stay updated with our latest news and offers.</p>
          <div className="mt-2">
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="wrap pb-10">
        <div className="flex flex-col gap-x-10 gap-y-4 border-t border-line pt-6 text-sm leading-5 lg:flex-row lg:items-center">
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 font-medium text-ink">
              {[...menu, { label: 'FAQ', href: to('/contact#faqs') }].map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} className="block py-2 transition-colors hover:text-blue">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="flex flex-wrap gap-x-7 font-medium text-ink lg:ml-auto">
            {social.map(({ label, href, icon }) => {
              const SocialIcon = icons[icon]
              return (
                <li key={label}>
                  <SmartLink href={href} className="flex items-center gap-2 py-2 hover:text-blue [&>svg]:size-5">
                    <SocialIcon />
                    {label}
                  </SmartLink>
                </li>
              )
            })}
          </ul>
          <p>
            Copyright © <CurrentYear built={new Date().getFullYear()} /> Aashaar Interior
          </p>
        </div>
      </div>
    </footer>
  )
}
