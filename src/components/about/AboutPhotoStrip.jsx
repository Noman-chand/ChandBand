import Container from '@mui/material/Container'
import { photoStrip } from '../../content/about.js'
import SectionHeading from '../common/SectionHeading.jsx'

// The photos appear twice in a row; the animation slides by one full set, then starts again.
const loop = [...photoStrip.photos, ...photoStrip.photos]

/** An edge-to-edge strip of band photos that slides slowly from left to right. */
export default function AboutPhotoStrip() {
  return (
    <section className="pt-section">
      <Container>
        <SectionHeading kicker={photoStrip.kicker} title={photoStrip.title} className="mb-10" />
      </Container>

      <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto">
        <ul className="flex w-max motion-safe:animate-marquee-right group-hover:[animation-play-state:paused]">
          {loop.map(({ src, alt, caption }, index) => {
            const isCopy = index >= photoStrip.photos.length
            return (
              <li key={`${src}-${index}`} className="pr-5" aria-hidden={isCopy || undefined}>
                <figure className="relative h-64 overflow-hidden rounded-3xl shadow-lg md:h-80">
                  <img
                    src={src}
                    alt={isCopy ? '' : alt}
                    className="h-full w-auto max-w-none object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/85 to-transparent p-5 pt-14 font-semibold text-white">
                    {caption}
                  </figcaption>
                </figure>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
