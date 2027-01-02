import Container from '@mui/material/Container'
import { founder } from '../../content/about.js'
import SectionHeading from '../common/SectionHeading.jsx'
import Urdu from '../common/Urdu.jsx'

/** Our father, Chand Kamran, whose name the band carries. */
export default function AboutFounder() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-night py-section text-white">
      <span
        aria-hidden="true"
        className="absolute -top-48 -right-48 -z-10 size-[32rem] rounded-full border-[3rem] border-moon/10"
      />

      <Container className="grid items-center gap-[clamp(3rem,7vw,6rem)] md:grid-cols-[1fr_1.2fr]">
        <figure className="relative mx-auto w-full max-w-sm">
          <span aria-hidden="true" className="absolute -inset-3 rounded-t-full border-2 border-moon/60" />
          <img
            src={founder.photo}
            alt={founder.name}
            loading="lazy"
            style={{ objectPosition: founder.photoPosition }}
            className="relative aspect-[4/5] w-full rounded-t-full border-4 border-moon object-cover shadow-2xl"
          />
          <figcaption className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-moon px-6 py-2 font-semibold whitespace-nowrap text-ink shadow-lg">
            {founder.name}
          </figcaption>
        </figure>

        <div>
          <SectionHeading kicker={founder.kicker} title={founder.title} kickerClassName="text-marigold" />
          <Urdu as="p" className="mt-2 text-[clamp(1.8rem,3vw,2.5rem)] text-moon">
            {founder.urdu}
          </Urdu>
          <p className="font-semibold text-marigold">{founder.role}</p>
          <div className="mt-6 grid gap-4 text-lg">
            {founder.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}
