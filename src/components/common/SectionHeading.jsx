/** Small coloured label, title and optional intro line, used at the top of sections. */
export default function SectionHeading({ kicker, title, text, kickerClassName = 'text-rani', className = '' }) {
  return (
    <div className={className}>
      {kicker && (
        <p className={`mb-3 text-sm font-bold tracking-[0.2em] uppercase ${kickerClassName}`}>{kicker}</p>
      )}
      <h2>{title}</h2>
      {text && <p className="mt-3.5">{text}</p>}
    </div>
  )
}
