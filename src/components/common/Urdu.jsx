const SIZES = {
  normal: '',
  heading: 'ms-[0.35em] inline-block text-[0.6em]',
}

/** Wraps Urdu text with the right font, direction and language. */
export default function Urdu({ as: Tag = 'span', size = 'normal', className = '', children }) {
  return (
    <Tag className={`font-urdu leading-[2.2] ${SIZES[size]} ${className}`} lang="ur" dir="rtl">
      {children}
    </Tag>
  )
}
