const LIT_SHAPES = {
  crescent: 'M50 6A44 44 0 0 1 50 94A58 58 0 0 0 50 6Z',
  half: 'M50 6A44 44 0 0 1 50 94Z',
  full: 'M50 6A44 44 0 0 1 50 94A44 44 0 0 1 50 6Z',
}

export default function MoonPhase({ phase, lightClassName = 'fill-moon', className = '' }) {
  return (
    <svg className={`block ${className}`} viewBox="0 0 100 100" aria-hidden="true">
      <circle className="fill-ink opacity-25" cx="50" cy="50" r="44" />
      <path className={lightClassName} d={LIT_SHAPES[phase]} />
    </svg>
  )
}
