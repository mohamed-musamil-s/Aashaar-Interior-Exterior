import { WhatsAppIcon } from '@/components/ui/Icons'
import { SmartLink } from '@/components/ui/SmartLink'
import { site } from '@/content/site'
import { TabBar } from './TabBar'

/** Floating WhatsApp button on larger screens, tab bar on phones. */
export function QuickContact() {
  return (
    <aside aria-label="Quick contact">
      <SmartLink className="float" href={site.whatsapp} aria-label="Chat with Aashaar on WhatsApp" data-magnetic>
        <WhatsAppIcon />
      </SmartLink>
      <TabBar />
    </aside>
  )
}
