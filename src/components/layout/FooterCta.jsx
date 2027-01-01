import Button from '@mui/material/Button'
import { Link } from 'react-router-dom'
import { footer } from '../../content/footer.js'
import { bookingLink } from '../../utils/whatsapp.js'
import WhatsAppButton from '../common/WhatsAppButton.jsx'

/** The bright "book your date" banner at the top of the footer. */
export default function FooterCta() {
  return (
    <div className="relative isolate mb-16 overflow-hidden rounded-[2rem] bg-linear-to-br from-rani via-rani to-night p-[clamp(2rem,5vw,3.5rem)] shadow-2xl">
      <span
        aria-hidden="true"
        className="absolute -top-24 -right-16 -z-10 size-72 rounded-full shadow-[inset_-50px_20px_0_0_var(--color-moon)] opacity-30"
      />
      <div className="flex flex-wrap items-center justify-between gap-8">
        <div>
          <p className="mb-3 text-sm font-bold tracking-[0.2em] text-moon uppercase">{footer.ctaKicker}</p>
          <p className="max-w-[20ch] font-display text-[clamp(2rem,4vw,3rem)] leading-[1.05]">{footer.ctaTitle}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton href={bookingLink()} color="moon" size="large">
            {footer.ctaButton}
          </WhatsAppButton>
          <Button
            component={Link}
            to="/services"
            variant="outlined"
            color="inherit"
            size="large"
            className="hover:border-white hover:bg-white hover:text-ink"
          >
            {footer.ctaSecondary}
          </Button>
        </div>
      </div>
    </div>
  )
}
