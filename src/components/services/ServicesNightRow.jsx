import Container from '@mui/material/Container'
import { tones } from '../../theme/tones.js'
import { bookingLink } from '../../utils/whatsapp.js'
import MoonPhase from '../common/MoonPhase.jsx'
import Urdu from '../common/Urdu.jsx'
import WhatsAppButton from '../common/WhatsAppButton.jsx'

/** One wedding night in full: details, what is included, a booking button, and a photo if there is one. */
export default function ServicesNightRow({ night }) {
  const { id, name, urdu, moon, tone, details, includes, photo, photoAlt, photoPosition } = night
  const { surface, moonLight } = tones[tone]

  return (
    <section id={id} className={`py-[clamp(3rem,6vw,5rem)] ${surface}`}>
      <Container className={`grid items-center gap-gutter ${photo ? 'lg:grid-cols-2' : ''}`}>
        <div className="max-w-2xl">
          <div className="flex items-center gap-5">
            <MoonPhase phase={moon} lightClassName={moonLight} className="w-20 shrink-0" />
            <h2>
              {name} <Urdu size="heading">{urdu}</Urdu>
            </h2>
          </div>
          <p className="mt-5">{details}</p>

          <ul className="my-7">
            {includes.map((item) => (
              <li key={item} className="border-t-2 border-current py-3 font-medium last:border-b-2">
                {item}
              </li>
            ))}
          </ul>

          <WhatsAppButton href={bookingLink(name)} color="ink" className="hover:bg-white hover:text-ink">
            Book for {name.toLowerCase()}
          </WhatsAppButton>
        </div>

        {photo && (
          <img
            src={photo}
            alt={photoAlt}
            loading="lazy"
            style={{ objectPosition: photoPosition }}
            className="aspect-[4/3] w-full rounded-3xl object-cover object-[center_30%] shadow-2xl ring-4 ring-white/30"
          />
        )}
      </Container>
    </section>
  )
}
