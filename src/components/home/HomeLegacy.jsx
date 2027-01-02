import ArrowForward from '@mui/icons-material/ArrowForward'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import { Link } from 'react-router-dom'
import { founder } from '../../content/about.js'
import { legacy } from '../../content/home.js'
import SectionHeading from '../common/SectionHeading.jsx'
import Urdu from '../common/Urdu.jsx'

/** A short teaser of the band's story, linking to the About page. */
export default function HomeLegacy() {
  return (
    <section className="pb-section">
      <Container>
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-lg md:grid-cols-[1fr_1.3fr]">
          <img
            src={founder.storyPhoto}
            alt={founder.storyPhotoAlt}
            loading="lazy"
            style={{ objectPosition: founder.storyPhotoPosition }}
            className="h-80 w-full object-cover md:h-full"
          />
          <div className="relative p-[clamp(2rem,5vw,4rem)]">
            <span aria-hidden="true" className="absolute top-0 left-0 h-full w-2 bg-linear-to-b from-marigold via-rani to-night max-md:hidden" />
            <SectionHeading kicker={legacy.kicker} title={legacy.title} text={legacy.text} />
            <Urdu as="p" className="mt-2 text-[clamp(1.5rem,2.6vw,2rem)] text-rani">
              {founder.urdu}
            </Urdu>
            <Button
              component={Link}
              to="/about"
              variant="contained"
              color="ink"
              endIcon={<ArrowForward />}
              className="mt-4"
            >
              {legacy.button}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  )
}
