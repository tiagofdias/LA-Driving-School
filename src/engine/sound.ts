import type { Cry } from './adventure'
import type { Telemetry } from './engine'

/** Synthesised engine, tyres and bumps. No audio files, and nothing plays until it is switched on. */
export class EngineSound {
  private readonly ctx = new AudioContext()
  private readonly out = this.ctx.createGain()
  private readonly ears = this.ctx.createBiquadFilter()
  private readonly flood = this.ctx.createGain()
  private readonly gain = this.ctx.createGain()
  private readonly filter = this.ctx.createBiquadFilter()
  private readonly voices: OscillatorNode[] = []
  private readonly noise: AudioBuffer
  private readonly squeal = this.ctx.createGain()
  private readonly wind = this.ctx.createGain()
  private rev = 0
  private readonly siren = this.ctx.createGain()
  private readonly wail = this.ctx.createOscillator()
  private readonly throat = this.ctx.createOscillator()
  private readonly growl = this.ctx.createGain()
  private readonly splash = this.ctx.createGain()
  /** The time machine: a hum that climbs, and a roll of thunder. */
  private readonly hum = this.ctx.createOscillator()
  private readonly beat = this.ctx.createOscillator()
  private readonly power = this.ctx.createGain()
  private flash = 0
  private readonly horns = this.ctx.createGain()
  private readonly rumble = this.ctx.createGain()
  private readonly nose = this.ctx.createGain()
  /** The blades of a helicopter: deep noise, chopped into pieces. */
  private readonly rotor = this.ctx.createGain()
  private tick = false
  private readonly bell = this.ctx.createGain()
  private readonly bass = this.ctx.createOscillator()
  private readonly band = this.ctx.createGain()
  private beatAt = 0
  private step = 0

  constructor() {
    // Under water only the deep notes are left
    this.ears.type = 'lowpass'
    this.ears.frequency.value = 20000
    this.out.connect(this.ears).connect(this.ctx.destination)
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
    hiss(1250, 0.8, this.splash)
    hiss(330, 3, this.nose)
    hiss(620, 0.35, this.flood)
    // The ground: noise with everything taken out that is not deep
    const roar = this.ctx.createBufferSource(), low = this.ctx.createBiquadFilter()
    roar.buffer = this.noise; roar.loop = true; roar.playbackRate.value = 0.5
    low.type = 'lowpass'; low.frequency.value = 95
    this.rumble.gain.value = 0
    roar.connect(low).connect(this.rumble).connect(this.out)
    roar.start()
    const wash = this.ctx.createBufferSource(), deep = this.ctx.createBiquadFilter(), chop = this.ctx.createGain(), beat = this.ctx.createOscillator(), depth = this.ctx.createGain()
    wash.buffer = this.noise; wash.loop = true; wash.playbackRate.value = 0.8
    deep.type = 'lowpass'; deep.frequency.value = 240
    chop.gain.value = 0.5; depth.gain.value = 0.5; beat.type = 'sawtooth'; beat.frequency.value = 13
    beat.connect(depth).connect(chop.gain)
    this.rotor.gain.value = 0
    wash.connect(deep).connect(chop).connect(this.rotor).connect(this.out)
    wash.start(); beat.start()
    this.horns.gain.value = 0
    for (const f of [415, 522]) { const o = this.ctx.createOscillator(), soft = this.ctx.createBiquadFilter(); o.type = 'sawtooth'; o.frequency.value = f; soft.type = 'lowpass'; soft.frequency.value = 2600; o.connect(soft).connect(this.horns); o.start() }
    this.horns.connect(this.out)
    // A throat: a low, rough note through the shape of an open mouth
    const mouth = this.ctx.createBiquadFilter()
    mouth.type = 'bandpass'
    mouth.frequency.value = 520
    mouth.Q.value = 2.2
    this.throat.type = 'sawtooth'
    this.growl.gain.value = 0
    this.throat.connect(mouth).connect(this.growl).connect(this.out)
    this.throat.start()
    this.power.gain.value = 0
    for (const o of [this.hum, this.beat]) { o.type = 'triangle'; o.connect(this.power); o.start() }
    this.power.connect(this.out)
    this.wail.type = 'square'
    const soft = this.ctx.createBiquadFilter()
    soft.type = 'lowpass'
    soft.frequency.value = 1500
    // A phone: two notes that take turns, and a bass line for people who dance
    this.bell.gain.value = this.band.gain.value = 0
    for (const f of [880, 1109]) { const o = this.ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f; o.connect(this.bell); o.start() }
    this.bell.connect(this.out)
    this.bass.type = 'sawtooth'
    const warm = this.ctx.createBiquadFilter()
    warm.type = 'lowpass'; warm.frequency.value = 620
    this.bass.connect(warm).connect(this.band).connect(this.out)
    this.bass.start()
    this.siren.gain.value = 0
    this.wail.connect(soft).connect(this.siren).connect(this.out)
    this.wail.start()
  }

  update({ mph, throttle, slip, hit, walking, blink, siren, rotor, sick, charge, bang, horn, quake, snore, ring, music, roar, deep, cry }: Telemetry) {
    const t = this.ctx.currentTime
    // Six gears: the note climbs, drops and climbs again.
    const gear = Math.min(5, Math.floor(mph / 17)), climb = (mph - gear * 17) / 17
    this.rev += ((mph < 2 ? throttle * 0.5 : 0.25 + climb * 0.75) - this.rev) * 0.16
    const pitch = 40 + gear * 6 + this.rev * 66
    for (const v of this.voices) v.frequency.setTargetAtTime(pitch, t, 0.05)
    this.filter.frequency.setTargetAtTime(190 + this.rev * 420 + throttle * 700 + mph * 7, t, 0.08)
    this.gain.gain.setTargetAtTime(walking ? 0.006 : 0.03 + throttle * 0.03 + Math.min(mph, 90) * 0.0003, t, 0.09)
    this.ears.frequency.setTargetAtTime(deep ? 520 : 20000, t, 0.12)
    this.flood.gain.setTargetAtTime(roar * (0.5 + Math.random() * 0.14) + (deep ? 0.05 : 0), t, 0.1)
    // Bubbles
    if (deep && Math.random() < 0.05) this.click(180 + Math.random() * 260)
    this.squeal.gain.setTargetAtTime(walking ? 0 : Math.max(0, slip - 0.12) * 0.5, t, 0.05)
    this.wind.gain.setTargetAtTime(walking ? 0 : Math.min(0.09, mph * mph * 0.000018), t, 0.2)
    this.throat.frequency.setTargetAtTime(72 + sick * 46 + Math.random() * 26, t, 0.03)
    this.growl.gain.setTargetAtTime(sick * sick * 0.5, t, 0.06)
    this.splash.gain.setTargetAtTime(sick * (0.1 + Math.random() * 0.14), t, 0.03)
    this.hum.frequency.setTargetAtTime(90 + charge * 330, t, 0.1)
    this.beat.frequency.setTargetAtTime(97 + charge * 338, t, 0.1)
    this.power.gain.setTargetAtTime(charge * charge * 0.07, t, 0.08)
    if (bang > this.flash + 0.4) this.thud(1, 2.6)
    this.flash = bang
    this.horns.gain.setTargetAtTime(horn * 0.11, t, 0.012)
    this.rumble.gain.setTargetAtTime(quake * (1.5 + Math.random() * 0.9), t, 0.08)
    this.nose.gain.setTargetAtTime(snore * snore * (0.25 + Math.random() * 0.3), t, 0.03)
    this.bell.gain.setTargetAtTime(ring && t % 1.9 < 0.9 && (t * 11) % 1 < 0.55 ? 0.05 : 0, t, 0.006)
    // Eighth notes at 112 beats a minute, planned a little ahead
    if (music && this.beatAt < t - 1) this.beatAt = t + 0.05
    while (music && this.beatAt < t + 0.15) {
      const at = this.beatAt, i = this.step++ % 16, note = [0, 0, 12, 0, 3, 3, 15, 3, 5, 5, 17, 5, 7, 7, 10, 12][i]
      this.bass.frequency.setValueAtTime(55 * 2 ** (note / 12), at)
      this.band.gain.setValueAtTime(0.13 * music, at)
      this.band.gain.exponentialRampToValueAtTime(0.004, at + 0.23)
      if (i % 2 === 0) this.thud(0.35, 0.14, at)
      else this.click(6800, at)
      if (i % 4 === 2) this.click(1900, at)
      this.beatAt += 60 / 112 / 2
    }
    if (!music) this.band.gain.setTargetAtTime(0, t, 0.05)
    if (cry) this.cry(cry)
    if (hit > 1) this.thud(Math.min(1, hit / 9))
    // A siren rises and falls. The turn signal clicks twice per blink.
    this.wail.frequency.setTargetAtTime(820 + 340 * Math.sin(t * 2.4), t, 0.05)
    this.siren.gain.setTargetAtTime(siren * siren * 0.09, t, 0.1)
    this.rotor.gain.setTargetAtTime(rotor * 1.1, t, 0.1)
    const on = !!blink && (t * 1.5) % 1 < 0.5
    if (on !== this.tick) { this.tick = on; if (blink) this.click(on ? 2300 : 1700) }
  }

  /** One note that slides through a list of pitches, sung through a mouth that opens and closes. */
  private sing(type: OscillatorType, pitches: number[], length: number, loud: number, mouth?: number[]) {
    const { ctx } = this, t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain(), f = ctx.createBiquadFilter(), at = (i: number, n: number) => t + (i / Math.max(1, n - 1)) * length
    o.type = type
    pitches.forEach((p, i) => (i ? o.frequency.linearRampToValueAtTime(p, at(i, pitches.length)) : o.frequency.setValueAtTime(p, t)))
    f.type = mouth ? 'bandpass' : 'lowpass'
    f.Q.value = mouth ? 3.2 : 0.7
    ;(mouth ?? [6000]).forEach((p, i, all) => (i ? f.frequency.linearRampToValueAtTime(p, at(i, all.length)) : f.frequency.setValueAtTime(p, t)))
    g.gain.setValueAtTime(0.0001, t)
    g.gain.linearRampToValueAtTime(loud, t + length * 0.18)
    g.gain.setValueAtTime(loud, t + length * 0.6)
    g.gain.exponentialRampToValueAtTime(0.0008, t + length)
    o.connect(f).connect(g).connect(this.out)
    o.start(t)
    o.stop(t + length + 0.02)
  }
  private hush(pitch: number, length: number, loud: number, beats = 0) {
    const { ctx } = this, t = ctx.currentTime, s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain()
    s.buffer = this.noise; s.loop = true
    f.type = 'bandpass'; f.frequency.value = pitch; f.Q.value = 1.1
    g.gain.setValueAtTime(0.0001, t)
    if (beats) for (let i = 0; i < length * beats; i++) { g.gain.linearRampToValueAtTime(loud, t + (i + 0.3) / beats); g.gain.linearRampToValueAtTime(loud * 0.12, t + (i + 0.9) / beats) } else { g.gain.linearRampToValueAtTime(loud, t + 0.06); g.gain.exponentialRampToValueAtTime(0.001, t + length) }
    s.connect(f).connect(g).connect(this.out)
    s.start(t, Math.random() * 0.5)
    s.stop(t + length + 0.02)
  }
  private cry(what: Cry) {
    if (what === 'meow') { this.sing('sawtooth', [430, 620, 660, 560, 390], 0.85, 0.34, [700, 1500, 1900, 1300, 700]); this.sing('triangle', [430, 620, 660, 560, 390], 0.85, 0.1) }
    else if (what === 'chirp') this.sing('sawtooth', [520, 610, 760], 0.24, 0.24, [1200, 1700, 2300])
    else if (what === 'hiss') this.hush(4200, 0.75, 0.55)
    else if (what === 'purr') this.hush(150, 2.2, 1.3, 23)
    else if (what === 'growl') { this.sing('sawtooth', [52, 74, 88, 70, 44], 1.7, 0.5, [240, 420, 520, 340, 180]); this.hush(130, 1.7, 1.5, 31) }
    else if (what === 'whoosh') this.hush(900, 0.5, 0.6)
    else if (what === 'squeak') this.sing('sine', [320, 520, 900, 1500], 0.9, 0.12)
    else if (what === 'boing') this.sing('triangle', [170, 90, 240, 120, 210, 150], 0.55, 0.3)
    else if (what === 'huh') this.sing('sawtooth', [118, 124, 168], 0.34, 0.4, [620, 760, 900])
    else if (what === 'hey') { this.sing('sawtooth', [190, 260, 235, 170], 0.5, 0.6, [700, 1700, 1900, 1500]); this.sing('square', [95, 130, 118, 85], 0.5, 0.14, [600, 900, 900, 600]) }
    else if (what === 'step') this.hush(260, 0.09, 0.22)
    else if (what === 'door') { this.sing('sawtooth', [210, 260, 235, 300, 280], 0.7, 0.07, [900, 1500, 1200, 1900]); this.thud(0.2, 0.16) }
    else if (what === 'glass') { this.hush(5200, 0.9, 1.3); this.hush(2600, 0.4, 1.1); for (let i = 0; i < 9; i++) this.click(2600 + i * 700, this.ctx.currentTime + 0.05 + i * 0.07) }
    else if (what === 'roar') {
      // A deep chest, a torn throat, and a lot of air
      this.sing('sawtooth', [70, 128, 150, 138, 96, 52], 2.5, 0.75, [260, 700, 980, 820, 420, 200]); this.sing('square', [35, 61, 76, 70, 47, 27], 2.5, 0.3, [180, 420, 560, 480, 260, 140])
      this.hush(620, 2.3, 1.7, 26); this.hush(170, 2.5, 2.2, 13)
    } else if (what === 'bellow') { this.sing('sawtooth', [78, 92, 104, 96, 70], 2.6, 0.26, [220, 380, 460, 360, 200]); this.sing('triangle', [156, 184, 208, 190, 140], 2.6, 0.12) }
    else if (what === 'stomp') { this.thud(0.75, 0.5); this.hush(70, 0.3, 1.2) }
    else if (what === 'splash') { this.hush(900, 1.7, 2.1); this.hush(2600, 1.1, 1.1); this.thud(0.9, 0.8) }
    else if (what === 'screech') this.sing('sawtooth', [900, 1500, 1380, 1100, 700], 0.75, 0.1, [1800, 2900, 2700, 2000, 1500])
    else if (what === 'zip') { const t = this.ctx.currentTime; this.hush(3400, 1.25, 0.5, 34); for (let i = 0; i < 46; i++) this.click(2500 + i * 34, t + i * 0.026) }
    else if (what === 'beep') { this.sing('sine', [880, 880, 1320, 1320, 1760, 1760], 0.5, 0.12) }
    else { this.thud(0.9, 0.12); this.click(3200) }
  }

  private click(pitch: number, t = this.ctx.currentTime) {
    const source = this.ctx.createBufferSource(), band = this.ctx.createBiquadFilter(), g = this.ctx.createGain()
    source.buffer = this.noise
    band.type = 'bandpass'
    band.frequency.value = pitch
    band.Q.value = 5
    g.gain.setValueAtTime(0.35, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.03)
    source.connect(band).connect(g).connect(this.out)
    source.start(t, Math.random() * 0.5, 0.04)
  }

  private thud(force: number, length = 0.28, t = this.ctx.currentTime) {
    const source = this.ctx.createBufferSource(), low = this.ctx.createBiquadFilter(), g = this.ctx.createGain()
    source.buffer = this.noise
    low.type = 'lowpass'
    low.frequency.value = 180 + force * 500
    g.gain.setValueAtTime(0.25 + force * 0.6, t)
    g.gain.exponentialRampToValueAtTime(0.001, t + length)
    source.connect(low).connect(g).connect(this.out)
    source.loop = true
    source.start(t, Math.random() * 0.5)
    source.stop(t + length + 0.02)
  }

  stop() {
    this.out.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08)
    setTimeout(() => void this.ctx.close(), 400)
  }
}
