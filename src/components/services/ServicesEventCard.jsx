import Chip from '@mui/material/Chip'
import { bookingLink } from '../../utils/whatsapp.js'
import Urdu from '../common/Urdu.jsx'
import WhatsAppButton from '../common/WhatsAppButton.jsx'

/** One event outside the wedding nights: photo, details and a booking button. */
export default function ServicesEventCard({ event }) {
  const { id, name, urdu, kind, details, photo, photoAlt, photoPosition } = event

  return (
    <article
      id={id}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-md transition duration-300 hover:-translate-y-1 hover:shadow-2xl motion-reduce:transition-none motion-reduce:hover:translate-y-0"
    >
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-moon">
        {photo && (
          <img
            src={photo}
            alt={photoAlt}
            loading="lazy"
            style={{ objectPosition: photoPosition }}
            className="absolute inset-0 size-full object-cover object-[center_30%] transition-transform duration-700 group-hover:scale-105"
          />
        )}
        <Chip label={kind} size="small" className="absolute top-4 left-4 bg-moon font-semibold text-ink shadow" />
      </div>

      <div className="flex grow flex-col p-7">
        <h3 className="text-[2rem]">
          {name} <Urdu size="heading">{urdu}</Urdu>
        </h3>
        <p className="mt-2 mb-6">{details}</p>
        <WhatsAppButton href={bookingLink(name)} color="rani" className="mt-auto self-start">
          Book {name.toLowerCase()}
        </WhatsAppButton>
      </div>
    </article>
  )
}
