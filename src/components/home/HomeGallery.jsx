import Container from '@mui/material/Container'
import { gallery } from '../../content/home.js'
import SectionHeading from '../common/SectionHeading.jsx'

// Tile shapes, repeating every four photos: wide, tall, tall, wide. On small screens, wide tiles span both columns.
const TILES = [
  'col-span-2 h-60 sm:h-auto',
  'h-80 sm:h-auto sm:row-span-2',
  'h-80 sm:h-auto sm:row-span-2',
  'col-span-2 h-60 sm:h-auto',
]

export default function HomeGallery() {
  return (
    <section className="pb-section">
      <Container>
        <SectionHeading kicker={gallery.kicker} title={gallery.title} className="mb-10" />
        <div className="grid grid-cols-2 gap-4 sm:auto-rows-[16rem] sm:grid-cols-4 lg:auto-rows-[20rem]">
          {gallery.photos.map(({ src, alt, caption, position }, index) => (
            <figure
              key={src}
              className={`group relative overflow-hidden rounded-3xl shadow-md ${TILES[index % TILES.length]}`}
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                style={{ objectPosition: position }}
                className="absolute inset-0 size-full object-cover object-[center_30%] transition-transform duration-700 group-hover:scale-110"
              />
              <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/85 to-transparent p-5 pt-14 font-semibold text-white">
                {caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  )
}
