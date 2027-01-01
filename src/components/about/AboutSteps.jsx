import Container from '@mui/material/Container'
import { howWeWork } from '../../content/about.js'
import { bookingLink } from '../../utils/whatsapp.js'
import WhatsAppButton from '../common/WhatsAppButton.jsx'

export default function AboutSteps() {
  return (
    <section className="bg-white py-section">
      <Container>
        <h2>{howWeWork.title}</h2>
        <ol className="my-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {howWeWork.steps.map(({ title, text }, index) => (
            <li key={title}>
              <span className="mb-4 grid size-12 place-items-center rounded-full bg-marigold pt-1 font-display text-2xl">
                {index + 1}
              </span>
              <h3>{title}</h3>
              <p className="mt-2">{text}</p>
            </li>
          ))}
        </ol>
        <WhatsAppButton href={bookingLink()} color="rani">
          Book the band
        </WhatsAppButton>
      </Container>
    </section>
  )
}
