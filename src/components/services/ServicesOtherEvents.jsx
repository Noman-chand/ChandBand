import Container from '@mui/material/Container'
import { otherEvents, servicesPage } from '../../content/services.js'
import ServicesEventCard from './ServicesEventCard.jsx'

export default function ServicesOtherEvents() {
  return (
    <section className="py-section">
      <Container>
        <h2>{servicesPage.otherTitle}</h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {otherEvents.map((event) => (
            <ServicesEventCard key={event.id} event={event} />
          ))}
        </div>
      </Container>
    </section>
  )
}
