import Container from '@mui/material/Container'
import { booking } from '../../content/home.js'
import BookingForm from '../common/BookingForm.jsx'

export default function BookFormSection() {
  return (
    <section className="py-section">
      <Container className="grid items-start gap-gutter lg:grid-cols-[1.3fr_1fr]">
        <BookingForm />
        <figure className="relative overflow-hidden rounded-[2rem] shadow-xl max-lg:order-first">
          <img
            src={booking.photo}
            alt={booking.photoAlt}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover"
          />
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-linear-to-r from-marigold via-rani to-night" />
        </figure>
      </Container>
    </section>
  )
}
