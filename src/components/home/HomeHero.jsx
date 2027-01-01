import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import { Link } from 'react-router-dom'
import { hero } from '../../content/home.js'
import { bookingLink } from '../../utils/whatsapp.js'
import WhatsAppButton from '../common/WhatsAppButton.jsx'
import HomeMoonDrum from './HomeMoonDrum.jsx'

// Small stars in the night sky: [top %, left %, size in px, delay in s].
const STARS = [
  [12, 8, 3, 0],
  [22, 38, 2, 1.2],
  [8, 55, 3, 0.6],
  [35, 92, 2, 2],
  [70, 4, 2, 1.6],
  [85, 46, 3, 0.3],
  [60, 52, 2, 2.4],
  [15, 80, 2, 0.9],
  [92, 88, 3, 1.4],
  [45, 22, 2, 2.8],
]

export default function HomeHero() {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-night text-white">
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_75%_45%,rgba(255,228,154,0.22),transparent_50%),radial-gradient(circle_at_0%_100%,rgba(216,30,106,0.4),transparent_45%)]"
      />
      {STARS.map(([top, left, size, delay]) => (
        <span
          key={`${top}-${left}`}
          aria-hidden="true"
          className="absolute -z-10 rounded-full bg-moon motion-safe:animate-twinkle"
          style={{ top: `${top}%`, left: `${left}%`, width: size, height: size, animationDelay: `${delay}s` }}
        />
      ))}

      <Container className="grid items-center gap-gutter pt-[clamp(2rem,4vw,3.5rem)] pb-[clamp(3rem,6vw,5rem)] md:grid-cols-[1.1fr_1fr]">
        <div>
          <h1>
            {hero.title} <span className="text-moon">{hero.titleHighlight}</span>
          </h1>
          <p className="mt-6 mb-8 max-w-[46ch] text-xl">{hero.text}</p>
          <div className="flex flex-wrap gap-3">
            <WhatsAppButton href={bookingLink()} color="moon">
              {hero.bookButton}
            </WhatsAppButton>
            <Button
              component={Link}
              to="/services"
              variant="outlined"
              color="inherit"
              className="hover:border-white hover:bg-white hover:text-ink"
            >
              {hero.servicesButton}
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Events we play">
            {hero.tags.map((tag) => (
              <li key={tag} className="rounded-full border border-moon/40 bg-white/5 px-3.5 py-1 text-sm text-moon">
                {tag}
              </li>
            ))}
          </ul>
        </div>
        <HomeMoonDrum hint={hero.drumHint} />
      </Container>
    </section>
  )
}
