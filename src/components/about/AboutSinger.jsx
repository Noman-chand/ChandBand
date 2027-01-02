import { singer } from '../../content/about.js'

const photoShape = 'relative aspect-[4/5] w-full rounded-t-full border-4 border-moon shadow-2xl'

/** The lead singer in an arched, moon-coloured frame. */
export default function AboutSinger() {
  return (
    <figure className="mx-auto w-full max-w-md">
      <div className="relative">
        <span aria-hidden="true" className="absolute -inset-3 rounded-t-full border-2 border-rani/50" />
        {singer.photo ? (
          <img
            src={singer.photo}
            alt={singer.name}
            style={{ objectPosition: singer.photoPosition }}
            className={`${photoShape} object-cover`}
          />
        ) : (
          <div className={`${photoShape} grid place-items-center bg-moon p-8 text-center`}>
            Add his photo in src/content/about.js
          </div>
        )}
        <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-rani px-5 py-1.5 text-sm font-semibold whitespace-nowrap text-white shadow-lg">
          {singer.role}
        </span>
      </div>

      <figcaption className="mt-10">
        <h2>{singer.name}</h2>
        <p className="mt-3">{singer.bio}</p>
      </figcaption>
    </figure>
  )
}
