import Container from '@mui/material/Container'
import BookingForm from '../common/BookingForm.jsx'

export default function BookFormSection() {
  return (
    <section className="py-section">
      <Container>
        <div className="max-w-[46rem]">
          <BookingForm />
        </div>
      </Container>
    </section>
  )
}
