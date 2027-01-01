import Container from '@mui/material/Container'
import { stage } from '../../content/about.js'

/** One wide photo of the whole band on stage. */
export default function AboutStage() {
  return (
    <section className="pt-section">
      <Container>
        <figure className="group relative overflow-hidden rounded-[2rem] shadow-xl">
          <img
            src={stage.photo}
            alt={stage.alt}
            loading="lazy"
            className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:aspect-[16/9]"
          />
          <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 via-ink/40 to-transparent p-[clamp(1.5rem,4vw,3rem)] pt-24 text-white">
            <p className="mb-2 text-sm font-bold tracking-[0.2em] text-moon uppercase">{stage.kicker}</p>
            <p className="font-display text-[clamp(1.6rem,3.5vw,2.75rem)] leading-tight">{stage.caption}</p>
          </figcaption>
        </figure>
      </Container>
    </section>
  )
}
