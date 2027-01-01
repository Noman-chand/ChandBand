import { useState } from 'react'
import { playBass, playRim } from '../../utils/tabla.js'

// The moon in the hero is a tabla head. Its dark spot sits off centre,
// as it does on the real drum, which leaves a crescent of light.
const LACES = Array.from({ length: 32 }, (_, i) => i * (360 / 32))

export default function HomeMoonDrum({ hint }) {
  const [hits, setHits] = useState(0)

  function hit(isRim) {
    if (isRim) playRim()
    else playBass()
    setHits((count) => count + 1)
  }

  function handlePointerDown(event) {
    const box = event.currentTarget.getBoundingClientRect()
    const x = (event.clientX - box.left) / box.width - 0.5
    const y = (event.clientY - box.top) / box.height - 0.5
    hit(Math.hypot(x, y) > 0.34)
  }

  function handleKeyDown(event) {
    if (event.repeat || (event.key !== 'Enter' && event.key !== ' ')) return
    event.preventDefault()
    hit(event.key === ' ')
  }

  return (
    <div>
      <button
        type="button"
        className="mx-auto block w-full max-w-[26rem] cursor-pointer touch-manipulation rounded-full md:max-w-none"
        aria-label="Play the tabla"
        onPointerDown={handlePointerDown}
        onKeyDown={handleKeyDown}
      >
        <svg viewBox="0 0 400 400" aria-hidden="true" className="block">
          <circle className="fill-ink" cx="200" cy="200" r="196" />
          {LACES.map((angle) => (
            <path
              key={angle}
              className="fill-none stroke-marigold stroke-3 [stroke-linejoin:round]"
              d="M194 6L200 30L206 6"
              transform={`rotate(${angle} 200 200)`}
            />
          ))}
          <g key={hits} className={`origin-[200px_200px] ${hits ? 'motion-safe:animate-drum-hit' : ''}`}>
            <circle className="fill-moon" cx="200" cy="200" r="168" />
            <circle className="fill-ink" cx="238" cy="200" r="112" />
            {hits > 0 && (
              <circle
                className="fill-none stroke-marigold motion-safe:animate-drum-ring"
                cx="238"
                cy="200"
                r="112"
              />
            )}
          </g>
        </svg>
      </button>
      <p className="mx-auto mt-4 text-center">{hint}</p>
    </div>
  )
}
