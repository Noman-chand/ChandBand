import Groups from '@mui/icons-material/Groups'
import Phone from '@mui/icons-material/Phone'
import WhatsApp from '@mui/icons-material/WhatsApp'
import Button from '@mui/material/Button'
import { contactMethods } from '../../content/contact.js'
import { site } from '../../content/site.js'
import { phoneLink, questionLink } from '../../utils/whatsapp.js'
import SocialLinks from '../common/SocialLinks.jsx'
import WhatsAppButton from '../common/WhatsAppButton.jsx'
import ContactMethodCard from './ContactMethodCard.jsx'

const CALL_COLOURS = ['bg-marigold text-ink', 'bg-rani text-white']

/** Every way to reach the band: call, WhatsApp and social media. */
export default function ContactMethods() {
  return (
    <div className="grid content-start gap-5 sm:grid-cols-2">
      {site.phones.map(({ display, number }, index) => (
        <ContactMethodCard
          key={number}
          icon={<Phone />}
          title={contactMethods.callTitle}
          text={display}
          className={CALL_COLOURS[index % CALL_COLOURS.length]}
        >
          <Button
            href={phoneLink(number)}
            variant="contained"
            color="ink"
            startIcon={<Phone />}
            className="hover:bg-white hover:text-ink"
          >
            {contactMethods.callButton}
          </Button>
        </ContactMethodCard>
      ))}

      <ContactMethodCard
        icon={<WhatsApp />}
        title={contactMethods.whatsappTitle}
        text={site.whatsappDisplay}
        className="bg-[#25d366] text-ink"
      >
        <p className="mb-4 -mt-2">{contactMethods.whatsappText}</p>
        <WhatsAppButton href={questionLink()} color="ink" className="hover:bg-white hover:text-ink">
          {contactMethods.whatsappButton}
        </WhatsAppButton>
      </ContactMethodCard>

      <ContactMethodCard
        icon={<Groups />}
        title={contactMethods.followTitle}
        className="on-dark bg-night text-white"
      >
        <p className="mb-5 -mt-2 text-white/80">{contactMethods.followText}</p>
        <SocialLinks />
      </ContactMethodCard>
    </div>
  )
}
