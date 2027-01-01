import Person from '@mui/icons-material/Person'
import { tones } from '../../theme/tones.js'

/** A band member: their photo, or a coloured placeholder until one is added. */
export default function AboutTeamCard({ member }) {
  const { name, role, photo, tone } = member

  return (
    <figure className="group relative aspect-[4/5] overflow-hidden rounded-3xl shadow-md">
      {photo ? (
        <img
          src={photo}
          alt={`${name}, ${role}`}
          loading="lazy"
          className="absolute inset-0 size-full object-cover object-[center_25%] transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className={`grid size-full place-items-center ${tones[tone].surface}`}>
          <Person className="text-[7rem] opacity-40" />
        </div>
      )}

      <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/90 via-ink/50 to-transparent p-6 pt-16 text-white">
        <span className="mb-2 inline-block rounded-full bg-moon px-3 py-0.5 text-sm font-semibold text-ink">
          {role}
        </span>
        <h3 className="text-[1.9rem]">{name}</h3>
      </figcaption>
    </figure>
  )
}
