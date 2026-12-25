import { page } from '@/lib/routes'
import Link from 'next/link'
import { Fragment } from 'react'
import { LogoLink } from '@/components/brand/LogoLink'
import { Icon, InstagramIcon, WhatsAppIcon } from '@/components/ui/Icons'
import { CurrentYear } from '@/components/ui/CurrentYear'
import { SmartLink } from '@/components/ui/SmartLink'
import { nav, site, social } from '@/content/site'
import { FooterMap } from './FooterMap'
import { NewsletterForm } from './NewsletterForm'

const icons = { whatsapp: WhatsAppIcon, instagram: InstagramIcon }

export function Address() {
  return [site.name, ...site.address].map((line, i) => (
    <Fragment key={line}>
      {i > 0 && <br />}
      {line}
    </Fragment>
  ))
}

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap f-grid">
        <div className="f-sub" data-rise>
          <LogoLink id="foot" className="f-logo" logoClassName="foot-logo" paintInView />
          <h2>Subscribe to our newsletter</h2>
          <p>Stay updated with our latest news and offers.</p>
          <NewsletterForm />
        </div>
        <nav className="f-list" data-rise aria-label="Footer">
          <h2>Explore</h2>
          {[...nav, { label: 'FAQ', href: page('/contact#faqs') }].map(({ label, href }) => (
            <Link key={href} href={href}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="f-list f-con" data-rise>
          <h2>Contact</h2>
          <address>
            <Icon name="pin" />
            <span>
              <Address />
            </span>
          </address>
          <a href={`tel:${site.tel}`}>
            <Icon name="phone" />
            {site.phone}
          </a>
          <a href={`mailto:${site.email}`}>
            <Icon name="mail" />
            {site.email}
          </a>
        </div>
        <div className="f-list f-social" data-rise>
          <h2>Follow us</h2>
          {social.map(({ label, href, icon }) => {
            const SocialIcon = icons[icon]
            return (
              <SmartLink key={label} href={href}>
                <i>
                  <SocialIcon />
                </i>
                {label}
              </SmartLink>
            )
          })}
        </div>
        <div className="f-map" data-rise>
          <FooterMap />
        </div>
      </div>
      <div className="f-end">
        <div className="wrap">
          <p>
            Copyright © <CurrentYear built={new Date().getFullYear()} /> Aashaar Interior
          </p>
          <a href="#top">
            Back to top
            <Icon name="up" />
          </a>
        </div>
      </div>
    </footer>
  )
}
