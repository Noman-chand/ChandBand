import ArrowForward from '@mui/icons-material/ArrowForward'
import WhatsApp from '@mui/icons-material/WhatsApp'
import { eventsIntro } from '../../content/home.js'
import { questionLink } from '../../utils/whatsapp.js'

/** The last card: for events that are not in the list. */
export default function HomeEventMoreCard() {
  return (
    <a
      href={questionLink()}
      target="_blank"
      rel="noreferrer"
      className="group flex min-h-80 flex-col rounded-3xl border-2 border-dashed border-ink/40 bg-white/70 p-7 no-underline transition duration-300 hover:border-rani hover:bg-white"
    >
      <span className="grid size-16 place-items-center rounded-full bg-rani text-white">
        <WhatsApp className="text-[2rem]" />
      </span>
      <h3 className="mt-8 text-[2.1rem]">{eventsIntro.moreTitle}</h3>
      <p className="mt-2 text-base/relaxed">{eventsIntro.moreText}</p>
      <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-rani">
        Ask us
        <ArrowForward className="text-xl transition-transform group-hover:translate-x-1" />
      </span>
    </a>
  )
}
