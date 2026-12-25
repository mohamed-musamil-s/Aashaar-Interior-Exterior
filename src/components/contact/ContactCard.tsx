import { Address } from '@/components/layout/Footer'
import { ButtonLink } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icons'
import { SmartLink } from '@/components/ui/SmartLink'
import { site } from '@/content/site'
import { EnquiryForm } from './EnquiryForm'

export function ContactCard() {
  return (
    <section className="con" id="quote">
      <div className="wrap con-card" data-rise>
        <aside>
          <h2>Contact information</h2>
          <dl>
            <dt>
              <Icon name="phone" />
              Phone
            </dt>
            <dd>
              <a href={`tel:${site.tel}`}>{site.phone}</a>
            </dd>
            <dt>
              <Icon name="mail" />
              Email
            </dt>
            <dd>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </dd>
            <dt>
              <Icon name="pin" />
              Address
            </dt>
            <dd>
              <Address />
            </dd>
            <dt>
              <Icon name="globe" />
              Web
            </dt>
            <dd>www.aashaar.in</dd>
          </dl>
          <div className="con-links">
            <ButtonLink href={site.whatsapp} look="soft">
              WhatsApp Us
            </ButtonLink>
            <SmartLink className="under" href={site.map}>
              View in Google Maps
            </SmartLink>
          </div>
        </aside>
        <EnquiryForm />
      </div>
    </section>
  )
}
