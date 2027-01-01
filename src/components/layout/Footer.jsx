import Phone from '@mui/icons-material/Phone'
import Place from '@mui/icons-material/Place'
import Container from '@mui/material/Container'
import { Link, useLocation } from 'react-router-dom'
import { footer } from '../../content/footer.js'
import { allEvents } from '../../content/services.js'
import { navLinks, site } from '../../content/site.js'
import { bookingLink, phoneLink } from '../../utils/whatsapp.js'
import Logo from '../common/Logo.jsx'
import SocialLinks from '../common/SocialLinks.jsx'
import WhatsAppButton from '../common/WhatsAppButton.jsx'
import FooterBottom from './FooterBottom.jsx'
import FooterColumn from './FooterColumn.jsx'
import FooterCta from './FooterCta.jsx'

const exploreLinks = [...navLinks, { to: '/book', label: 'Book the band' }]
const eventLinks = allEvents.map(({ id, name }) => ({ to: `/services#${id}`, label: name }))

// Home and Book already end with the booking form, so they skip the banner.
const PAGES_WITHOUT_CTA = ['/', '/book']

export default function Footer() {
  const { pathname } = useLocation()

  return (
    <footer className="on-dark relative isolate overflow-hidden bg-ink text-white">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-marigold via-rani to-night" />
      <span
        aria-hidden="true"
        className="absolute -bottom-40 -left-40 -z-10 size-[30rem] rounded-full bg-night blur-3xl"
      />
      <span
        aria-hidden="true"
        className="absolute top-24 -right-40 -z-10 size-[26rem] rounded-full shadow-[inset_-70px_30px_0_0_var(--color-moon)] opacity-[0.07]"
      />

      <Container className="pt-20 pb-8">
        {!PAGES_WITHOUT_CTA.includes(pathname) && <FooterCta />}

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div>
            <Link to="/" aria-label={`${site.name}, home`} className="inline-block w-52">
              <Logo />
            </Link>
            <p className="mt-5 max-w-[38ch] text-white/75">{footer.tagline}</p>
            <h3 className="mt-8 mb-4 font-body text-sm font-bold tracking-[0.2em] text-moon uppercase">
              {footer.followTitle}
            </h3>
            <SocialLinks />
          </div>

          <FooterColumn title={footer.exploreTitle} links={exploreLinks} />
          <FooterColumn title={footer.eventsTitle} links={eventLinks} />

          <div>
            <h3 className="mb-5 font-body text-sm font-bold tracking-[0.2em] text-moon uppercase">
              {footer.contactTitle}
            </h3>
            <p className="text-white/80">{footer.contactText}</p>
            <WhatsAppButton href={bookingLink()} className="mt-5 bg-[#25d366] text-ink hover:bg-white">
              Chat on WhatsApp
            </WhatsAppButton>
            <ul className="mt-5 grid gap-2" aria-label="Call us">
              {site.phones.map(({ display, number }) => (
                <li key={number}>
                  <a
                    href={phoneLink(number)}
                    className="inline-flex items-center gap-2 font-semibold text-white hover:text-moon"
                  >
                    <Phone className="text-lg text-marigold" /> {display}
                  </a>
                </li>
              ))}
            </ul>
            {site.city && (
              <p className="mt-5 flex items-center gap-2 text-white/80">
                <Place className="text-marigold" /> Based in {site.city}
              </p>
            )}
          </div>
        </div>

        <FooterBottom />
      </Container>
    </footer>
  )
}
