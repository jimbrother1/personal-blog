/**
 * Pure Web Audio API clean Fender single-coil / Midwest Emo (FACGCE) arpeggio synth.
 * Silent until triggered by an explicit user click. Safe under SSR.
 */

export interface EmoPhrase {
  name: string
  tuning: string
  chord: string
  /** Frequencies in Hz */
  notes: number[]
  /** Corresponding string indices (0 = low F, 5 = high E) */
  strings: number[]
}

/** Open FACGCE tuning base pitches: F3, A3, C4, G4, C5, E5 */
export const FACGCE_STRINGS = [
  { label: 'F', freq: 174.61 },
  { label: 'A', freq: 220.0 },
  { label: 'C', freq: 261.63 },
  { label: 'G', freq: 392.0 },
  { label: 'C', freq: 523.25 },
  { label: 'E', freq: 659.25 }
]

export const EMO_PHRASES: EmoPhrase[] = [
  {
    name: 'Never Late',
    tuning: 'FACGCE',
    chord: 'Fmaj9 (open)',
    notes: [174.61, 261.63, 392.0, 220.0, 659.25, 523.25, 392.0, 261.63],
    strings: [0, 2, 3, 1, 5, 4, 3, 2]
  },
  {
    name: 'Window Light',
    tuning: 'FACGCE',
    chord: 'Am7add11',
    notes: [220.0, 329.63, 392.0, 523.25, 659.25, 783.99, 659.25, 523.25],
    strings: [1, 2, 3, 4, 5, 5, 5, 4]
  },
  {
    name: 'Third Beam',
    tuning: 'FACGCE',
    chord: 'Dm9 / G6',
    notes: [146.83, 220.0, 261.63, 329.63, 392.0, 523.25, 659.25, 392.0],
    strings: [0, 1, 2, 2, 3, 4, 5, 3]
  }
]

let sharedCtx: AudioContext | null = null
let masterBus: GainNode | null = null
let phraseCursor = 0

function ensureAudio(): { ctx: AudioContext; bus: GainNode } | null {
  if (typeof window === 'undefined') return null
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
  if (!AudioCtor) return null

  if (!sharedCtx) {
    sharedCtx = new AudioCtor()
    const master = sharedCtx.createGain()
    master.gain.value = 0.55

    // Subtle warm room delay reminiscent of Midwest Emo clean guitar amps
    const delay = sharedCtx.createDelay(1.0)
    delay.delayTime.value = 0.32
    const delayFilter = sharedCtx.createBiquadFilter()
    delayFilter.type = 'lowpass'
    delayFilter.frequency.value = 1900
    const feedback = sharedCtx.createGain()
    feedback.gain.value = 0.24
    const wet = sharedCtx.createGain()
    wet.gain.value = 0.22

    master.connect(sharedCtx.destination)
    master.connect(delay)
    delay.connect(delayFilter)
    delayFilter.connect(feedback)
    feedback.connect(delay)
    delayFilter.connect(wet)
    wet.connect(sharedCtx.destination)

    masterBus = master
  }

  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {})
  }

  return masterBus ? { ctx: sharedCtx, bus: masterBus } : null
}

function triggerPluck(
  ctx: AudioContext,
  destination: AudioNode,
  freq: number,
  startTime: number,
  velocity = 0.22,
  duration = 2.4
) {
  const voiceGain = ctx.createGain()
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'

  // Bright single-coil pick attack settling into warm glassy bell sustain
  filter.frequency.setValueAtTime(Math.min(5400, freq * 8), startTime)
  filter.frequency.exponentialRampToValueAtTime(Math.max(520, freq * 2.1), startTime + 0.35)
  filter.Q.value = 1.1

  const oscBody = ctx.createOscillator()
  oscBody.type = 'triangle'
  oscBody.frequency.setValueAtTime(freq, startTime)

  const oscBell = ctx.createOscillator()
  oscBell.type = 'sine'
  oscBell.frequency.setValueAtTime(freq * 2, startTime)
  const bellGain = ctx.createGain()
  bellGain.gain.setValueAtTime(0.16, startTime)
  bellGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.65)

  const oscTwang = ctx.createOscillator()
  oscTwang.type = 'sawtooth'
  oscTwang.frequency.setValueAtTime(freq * 1.0015, startTime)
  const twangGain = ctx.createGain()
  twangGain.gain.setValueAtTime(0.11, startTime)
  twangGain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.18)

  voiceGain.gain.setValueAtTime(0.0001, startTime)
  voiceGain.gain.linearRampToValueAtTime(velocity, startTime + 0.011)
  voiceGain.gain.exponentialRampToValueAtTime(velocity * 0.42, startTime + 0.22)
  voiceGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration)

  oscBody.connect(filter)
  oscBell.connect(bellGain)
  bellGain.connect(filter)
  oscTwang.connect(twangGain)
  twangGain.connect(filter)

  filter.connect(voiceGain)
  voiceGain.connect(destination)

  const stopTime = startTime + duration + 0.05
  oscBody.start(startTime)
  oscBell.start(startTime)
  oscTwang.start(startTime)
  oscBody.stop(stopTime)
  oscBell.stop(stopTime)
  oscTwang.stop(stopTime)
}

export function playNextEmoArpeggio(
  onStringHit?: (stringIndex: number) => void
): EmoPhrase | null {
  const engine = ensureAudio()
  const phrase = EMO_PHRASES[phraseCursor % EMO_PHRASES.length]
  phraseCursor += 1
  if (!engine) return phrase

  const { ctx, bus } = engine
  const baseTime = ctx.currentTime + 0.02
  const stepSec = 0.165

  phrase.notes.forEach((freq, idx) => {
    const jitter = (idx % 2 === 0 ? 0 : 0.008)
    const t = baseTime + idx * stepSec + jitter
    const vel = idx === 0 || idx === 4 ? 0.21 : 0.15
    triggerPluck(ctx, bus, freq, t, vel, idx === phrase.notes.length - 1 ? 3.1 : 2.2)

    if (onStringHit) {
      window.setTimeout(() => {
        onStringHit(phrase.strings[idx] ?? 0)
      }, Math.round((idx * stepSec + jitter) * 1000))
    }
  })

  return phrase
}

export function playOpenString(index: number) {
  const engine = ensureAudio()
  const target = FACGCE_STRINGS[index]
  if (!engine || !target) return
  triggerPluck(engine.ctx, engine.bus, target.freq, engine.ctx.currentTime + 0.01, 0.2, 2.5)
}
