import Container from '@mui/material/Container'
import { about } from '../../content/about.js'
import AboutSinger from './AboutSinger.jsx'

export default function AboutIntro() {
  return (
    <section className="py-section">
      <Container className="grid gap-[clamp(2.5rem,7vw,6rem)] md:grid-cols-[1.1fr_1fr]">
        <div className="grid content-start gap-6 text-[clamp(1.3rem,2.1vw,1.65rem)] leading-normal">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <AboutSinger />
      </Container>
    </section>
  )
}
