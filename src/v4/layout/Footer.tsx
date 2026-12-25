import Link from 'next/link'
import { LogoLink } from '@/components/brand/LogoLink'
import { CurrentYear } from '@/components/ui/CurrentYear'
import { Icon, InstagramIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { SmartLink } from '@/components/ui/SmartLink'
import { site, social } from '@/content/site'
import { to } from '@/lib/routes'
import { menu } from '../links'
import { Subscribe } from './Subscribe'

const icons = { whatsapp: WhatsAppIcon, instagram: InstagramIcon }

export function Footer() {
  return (
    <footer className="bg-white">
      <Subscribe />
      <div className="wrap grid gap-x-12 gap-y-10 py-12 sm:grid-cols-2 lg:grid-cols-[auto_minmax(0,1fr)_auto_auto] lg:gap-x-20">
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
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-12 text-[0.9375rem] font-medium text-ink">
            {[...menu, { label: 'FAQ', href: to('/contact#faqs') }].map(({ label, href }) => (
              <li key={href}>
                <Link href={href} className="block py-1.5 transition-colors hover:text-blue">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="grid content-start text-[0.9375rem] font-medium text-ink">
          {social.map(({ label, href, icon }) => {
            const SocialIcon = icons[icon]
            return (
              <li key={label}>
                <SmartLink href={href} className="flex items-center gap-2 py-1.5 hover:text-blue [&>svg]:size-5">
                  <SocialIcon />
                  {label}
                </SmartLink>
              </li>
            )
          })}
        </ul>
      </div>

      <div className="wrap pb-8">
        <p className="border-t border-line pt-5 text-sm leading-5">
          Copyright © <CurrentYear built={new Date().getFullYear()} /> Aashaar Interior
        </p>
      </div>
    </footer>
  )
}
