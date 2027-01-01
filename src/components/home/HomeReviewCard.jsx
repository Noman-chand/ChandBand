import FormatQuote from '@mui/icons-material/FormatQuote'
import Avatar from '@mui/material/Avatar'
import Chip from '@mui/material/Chip'
import Rating from '@mui/material/Rating'

const AVATAR_COLOURS = ['bg-rani text-white', 'bg-marigold text-ink', 'bg-night text-moon']

export default function HomeReviewCard({ review }) {
  const { id, lang, text, name, event, rating = 5, sample } = review
  const isUrdu = lang === 'ur'

  return (
    <figure
      className="relative flex h-full flex-col gap-5 overflow-hidden rounded-3xl bg-white p-7 shadow-md"
      lang={lang}
      dir={isUrdu ? 'rtl' : 'ltr'}
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-marigold via-rani to-night" />

      <div className="flex items-center justify-between">
        <FormatQuote className="text-5xl text-rani" />
        <Rating value={rating} readOnly size="small" className="[&_.MuiRating-iconFilled]:text-marigold" />
      </div>

      <blockquote
        className={isUrdu ? 'font-urdu text-[1.15rem] leading-[2.3]' : 'text-[1.15rem] leading-[1.6]'}
      >
        {text}
      </blockquote>

      <figcaption className="mt-auto flex items-center gap-3 border-t border-ink/10 pt-5">
        <Avatar className={`font-display ${AVATAR_COLOURS[id % AVATAR_COLOURS.length]}`}>
          {name.charAt(0)}
        </Avatar>
        <div className={`grow leading-tight ${isUrdu ? 'font-urdu leading-[2]' : ''}`}>
          <strong className="block">{name}</strong>
          <span className="text-sm opacity-75">{event}</span>
        </div>
        {sample && (
          <Chip label={isUrdu ? 'نمونہ' : 'Sample'} size="small" className="bg-marigold text-ink" />
        )}
      </figcaption>
    </figure>
  )
}
