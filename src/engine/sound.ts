import type { Telemetry } from './engine'

/** Synthesised engine, tyres and bumps. No audio files, and nothing plays until it is switched on. */
export class EngineSound {
  private readonly ctx = new AudioContext()
  private readonly out = this.ctx.createGain()
  private readonly gain = this.ctx.createGain()
  private readonly filter = this.ctx.createBiquadFilter()
  private readonly voices: OscillatorNode[] = []
  private readonly noise: AudioBuffer
  private readonly squeal = this.ctx.createGain()
  private readonly wind = this.ctx.createGain()
  private rev = 0

  constructor() {
    this.out.connect(this.ctx.destination)
    this.filter.type = 'lowpass'
    this.filter.Q.value = 3
    this.gain.gain.value = 0
    this.filter.connect(this.gain).connect(this.out)
    for (const [type, detune, level] of [['sawtooth', 0, 0.5], ['sawtooth', 9, 0.4], ['square', -1200, 0.4], ['sawtooth', 702, 0.16]] as const) {
      const osc = this.ctx.createOscillator(), mix = this.ctx.createGain()
      osc.type = type
      osc.detune.value = detune
      mix.gain.value = level
      osc.connect(mix).connect(this.filter)
      osc.start()
      this.voices.push(osc)
    }
    this.noise = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate)
    const data = this.noise.getChannelData(0)
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
    const hiss = (frequency: number, q: number, to: GainNode) => {
      const source = this.ctx.createBufferSource(), band = this.ctx.createBiquadFilter()
      source.buffer = this.noise
      source.loop = true
      band.type = 'bandpass'
      band.frequency.value = frequency
      band.Q.value = q
      to.gain.value = 0
      source.connect(band).connect(to).connect(this.out)
      source.start()
    }
    hiss(980, 9, this.squeal)
    hiss(420, 0.6, this.wind)
  }

  update({ mph, throttle, slip, hit, walking }: Telemetry) {
    const t = this.ctx.currentTime
    // Six gears: the note climbs, drops and climbs again.
    const gear = Math.min(5, Math.floor(mph / 17)), climb = (mph - gear * 17) / 17
    this.rev += ((mph < 2 ? throttle * 0.5 : 0.25 + climb * 0.75) - this.rev) * 0.16
    const pitch = 40 + gear * 6 + this.rev * 66
    for (const v of this.voices) v.frequency.setTargetAtTime(pitch, t, 0.05)
    this.filter.frequency.setTargetAtTime(190 + this.rev * 420 + throttle * 700 + mph * 7, t, 0.08)
    this.gain.gain.setTargetAtTime(walking ? 0.006 : 0.03 + throttle * 0.03 + Math.min(mph, 90) * 0.0003, t, 0.09)
    this.squeal.gain.setTargetAtTime(walking ? 0 : Math.max(0, slip - 0.12) * 0.5, t, 0.05)
    this.wind.gain.setTargetAtTime(walking ? 0 : Math.min(0.09, mph * mph * 0.000018), t, 0.2)
    if (hit > 1) this.thud(Math.min(1, hit / 9))
  }

  private thud(force: number) {
    const t = this.ctx.currentTime, source = this.ctx.createBufferSource(), low = this.ctx.createBiquadFilter(), g = this.ctx.createGain()
    source.buffer = this.noise
    low.type = 'lowpass'
    low.frequency.value = 180 + force * 500
    g.gain.setValueAtTime(0.25 + force * 0.6, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.28)
    source.connect(low).connect(g).connect(this.out)
    source.start(t, Math.random() * 0.5, 0.3)
  }

  stop() {
    this.out.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08)
    setTimeout(() => void this.ctx.close(), 400)
  }
}
