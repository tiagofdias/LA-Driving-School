/** A small synthesised engine note. No audio files, and nothing plays until it is switched on. */
export class EngineSound {
  private readonly ctx = new AudioContext()
  private readonly gain = this.ctx.createGain()
  private readonly filter = this.ctx.createBiquadFilter()
  private readonly voices: OscillatorNode[] = []

  constructor() {
    this.filter.type = 'lowpass'
    this.filter.Q.value = 4
    this.gain.gain.value = 0
    this.filter.connect(this.gain).connect(this.ctx.destination)
    for (const [type, detune, level] of [['sawtooth', 0, 0.5], ['sawtooth', 9, 0.4], ['square', -1200, 0.35]] as const) {
      const osc = this.ctx.createOscillator(), mix = this.ctx.createGain()
      osc.type = type
      osc.detune.value = detune
      mix.gain.value = level
      osc.connect(mix).connect(this.filter)
      osc.start()
      this.voices.push(osc)
    }
  }

  update(mph: number) {
    const t = this.ctx.currentTime
    // Five gears: the note climbs, drops and climbs again.
    const gear = Math.min(4, Math.floor(mph / 21)), rev = (mph - gear * 21) / 21
    const pitch = 46 + gear * 7 + Math.min(rev, 1.3) * 62
    for (const v of this.voices) v.frequency.setTargetAtTime(pitch, t, 0.07)
    this.filter.frequency.setTargetAtTime(170 + mph * 11, t, 0.1)
    this.gain.gain.setTargetAtTime(0.035 + Math.min(mph, 90) * 0.0007, t, 0.12)
  }

  stop() {
    this.gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08)
    setTimeout(() => void this.ctx.close(), 400)
  }
}
