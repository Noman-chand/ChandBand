import Lightbulb from '@mui/icons-material/Lightbulb'
import Chip from '@mui/material/Chip'

/** Everything about one instrument: a photo, what it does, a fact, and where you hear it. */
export default function HomeInstrumentPanel({ instrument }) {
  const { name, image, role, text, fact, heardAt } = instrument

  return (
    <div className="grid items-center gap-[clamp(2rem,5vw,4rem)] md:grid-cols-[auto_1fr]">
      <div className="relative mx-auto size-60 md:size-72">
        <span aria-hidden="true" className="absolute -inset-3 rounded-full border-2 border-dashed border-moon/50" />
        <img
          src={image}
          alt={name}
          className="size-full rounded-full border-[6px] border-moon object-cover shadow-[0_0_80px_rgba(255,228,154,0.35)]"
        />
      </div>

      <div>
        <p className="font-semibold tracking-wide text-marigold uppercase">{role}</p>
        <h3 className="mt-1 text-[clamp(2.4rem,4vw,3.4rem)] text-white">{name}</h3>
        <p className="mt-3 text-xl">{text}</p>

        <div className="mt-6 flex max-w-[58ch] gap-4 rounded-2xl bg-white/10 p-5">
          <Lightbulb className="shrink-0 text-moon" />
          <p>
            <strong className="text-moon">Did you know? </strong>
            {fact}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          <span className="me-1 text-sm opacity-80">Heard at:</span>
          {heardAt.map((event) => (
            <Chip key={event} label={event} size="small" className="bg-rani font-semibold text-white" />
          ))}
        </div>
      </div>
    </div>
  )
}
