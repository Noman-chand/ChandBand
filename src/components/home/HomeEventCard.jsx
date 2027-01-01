import ArrowForward from '@mui/icons-material/ArrowForward'
import BusinessCenter from '@mui/icons-material/BusinessCenter'
import Cake from '@mui/icons-material/Cake'
import Celebration from '@mui/icons-material/Celebration'
import MicExternalOn from '@mui/icons-material/MicExternalOn'
import Piano from '@mui/icons-material/Piano'
import Chip from '@mui/material/Chip'
import { Link } from 'react-router-dom'
import { tones } from '../../theme/tones.js'
import MoonPhase from '../common/MoonPhase.jsx'
import Urdu from '../common/Urdu.jsx'

// Wedding nights show their moon phase; other events show an icon.
const ICONS = {
  ghazal: Piano,
  qawwali: MicExternalOn,
  birthday: Cake,
  private: Celebration,
  corporate: BusinessCenter,
}

function EventVisual({ event, moonLight }) {
  if (event.moon) {
    return <MoonPhase phase={event.moon} lightClassName={moonLight} className="size-16" />
  }
  const Icon = ICONS[event.id] ?? Celebration
  return (
    <span className="grid size-16 place-items-center rounded-full bg-current/15">
      <Icon className="text-[2rem]" />
    </span>
  )
}

/** One kind of event, linking to its details on the Services page. */
export default function HomeEventCard({ event }) {
  const { id, name, urdu, kind, tone, summary } = event
  const { surface, moonLight } = tones[tone]

  return (
    <Link
      to={`/services#${id}`}
      className={`group relative isolate flex min-h-80 flex-col overflow-hidden rounded-3xl p-7 no-underline shadow-md transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl focus-visible:outline-ink motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${surface}`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-20 -right-20 -z-10 size-56 rounded-full bg-current opacity-10 transition-transform duration-500 group-hover:scale-125"
      />

      <div className="flex items-start justify-between gap-3">
        <EventVisual event={event} moonLight={moonLight} />
        <Chip
          label={kind}
          size="small"
          variant="outlined"
          className="border-current font-semibold text-current"
        />
      </div>

      <h3 className="mt-8 text-[2.1rem]">
        {name} <Urdu size="heading">{urdu}</Urdu>
      </h3>
      <p className="mt-2 text-base/relaxed opacity-90">{summary}</p>

      <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold">
        See details
        <ArrowForward className="text-xl transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  )
}
