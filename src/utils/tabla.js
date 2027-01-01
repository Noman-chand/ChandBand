// A small tabla made with the Web Audio API, so no sound files are needed.

let context

function getContext() {
  context ??= new AudioContext()
  if (context.state === 'suspended') context.resume()
  return context
}

function tone(ctx, { from, to = from, volume, length }) {
  const start = ctx.currentTime
  const oscillator = ctx.createOscillator()
  const gain = ctx.createGain()

  oscillator.frequency.setValueAtTime(from, start)
  oscillator.frequency.exponentialRampToValueAtTime(to, start + length * 0.4)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.004)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + length)

  oscillator.connect(gain).connect(ctx.destination)
  oscillator.start(start)
  oscillator.stop(start + length)
}

/** Deep centre stroke. */
export function playBass() {
  const ctx = getContext()
  tone(ctx, { from: 78, to: 118, volume: 0.7, length: 0.7 })
  tone(ctx, { from: 156, to: 236, volume: 0.15, length: 0.35 })
}

/** Bright rim stroke. */
export function playRim() {
  const ctx = getContext()
  tone(ctx, { from: 311, volume: 0.35, length: 0.5 })
  tone(ctx, { from: 622, volume: 0.22, length: 0.4 })
  tone(ctx, { from: 933, volume: 0.12, length: 0.25 })
  tone(ctx, { from: 2100, to: 900, volume: 0.1, length: 0.03 })
}
