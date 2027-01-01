import Container from '@mui/material/Container'
import { eventsIntro } from '../../content/home.js'
import { allEvents } from '../../content/services.js'
import SectionHeading from '../common/SectionHeading.jsx'
import HomeEventCard from './HomeEventCard.jsx'
import HomeEventMoreCard from './HomeEventMoreCard.jsx'

export default function HomeEvents() {
  return (
    <section className="py-section">
      <Container>
        <SectionHeading
          kicker={eventsIntro.kicker}
          title={eventsIntro.title}
          text={eventsIntro.text}
          className="mb-12"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {allEvents.map((event) => (
            <HomeEventCard key={event.id} event={event} />
          ))}
          <HomeEventMoreCard />
        </div>
      </Container>
    </section>
  )
}
