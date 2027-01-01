import Container from '@mui/material/Container'
import { videos } from '../../content/home.js'

/** Hidden until at least one video is added in content/home.js. */
export default function HomeVideos() {
  if (videos.length === 0) return null

  return (
    <section className="py-section">
      <Container>
        <h2>Watch us play</h2>
        <div className="mt-8 grid grid-cols-[repeat(auto-fit,minmax(min(100%,24rem),1fr))] gap-6">
          {videos.map(({ id, title }) => (
            <iframe
              key={id}
              src={`https://www.youtube-nocookie.com/embed/${id}`}
              title={title}
              loading="lazy"
              allowFullScreen
              className="aspect-video w-full"
            />
          ))}
        </div>
      </Container>
    </section>
  )
}
