import Container from '@mui/material/Container'
import { booking } from '../../content/home.js'
import BookingForm from '../common/BookingForm.jsx'

export default function HomeBooking() {
  return (
    <section className="bg-moon py-section">
      <Container className="grid gap-gutter md:grid-cols-[1fr_1.5fr]">
        <div>
          <h2>{booking.title}</h2>
          <p className="mt-3.5">{booking.text}</p>
        </div>
        <BookingForm />
      </Container>
    </section>
  )
}
