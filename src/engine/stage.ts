import { Color, DirectionalLight, Group, Mesh, MeshBasicMaterial, Object3D, OrthographicCamera, PlaneGeometry, PMREMGenerator, Scene, Vector3, type WebGLRenderer, type WebGLRenderTarget } from 'three'
import type { Review } from '../content'
import type { Assets } from './assets'
import type { Era } from './era'
import { Backdrop } from './backdrop'
import { createBuildings, type Relief } from './buildings'
import { quickMatrices } from './matrices'
import { FILM } from './film'
import { Ground } from './ground'
import { landmarks } from './landmarks'
import type { Rect } from './map'
import { createLight, mixLight, type Light } from './palette'
import { breathe } from './build'
import { Places } from './places'
import { Props } from './props'
import { shared } from './shared'
import { createSky } from './sky'
import { Street } from './street'

const SHADOW = { size: 2048, half: 46, away: 170 }
/** What the shadows of the whole city have to cover, up to the roofs that people look at. */
const CITY = { x0: -205, x1: 205, z0: -645, z1: 45, top: 70 }

/** The city with nobody in it: ground, buildings, street, sky, and the light that falls on them. */
export class Stage {
  readonly scene = new Scene()
  ground!: Ground
  /** Everything too solid to walk or look through. */
  readonly solids: Rect[] = []
  readonly props = new Props(this.solids)
  readonly places = new Places(this.props)
  readonly light: Light = createLight()
  look = 0
  private readonly street = new Street()
  private city!: Object3D[]
  readonly sky = createSky()
  /** The other time that the visitor is in, if any. */
  era: Era | null = null
  private backdrop!: Backdrop
  private relief!: Relief
  readonly sun = new DirectionalLight('#fff', 1)
  /** Draws the shadows of everything that never moves, once for every position of the sun. */
  private readonly whole = new DirectionalLight().shadow
  private readonly nowhere = new OrthographicCamera()
  private stale = true
  private readonly pmrem: PMREMGenerator
  private readonly envScene = new Scene()
  private readonly tubes = new Group()
  private day?: WebGLRenderTarget
  private studio?: WebGLRenderTarget
  private from = 0
  private mix = 1
  private refreshed = 1
  private readonly focus = new Vector3()

  constructor(private readonly renderer: WebGLRenderer) { this.pmrem = new PMREMGenerator(renderer) }

  /** Builds the city, with a pause after each part, so that the page around it keeps moving. */
  async build(assets: Assets, reviews: Review[]) {
    const { renderer } = this
    this.ground = new Ground(assets.asphalt, assets.concrete)
    await breathe()
    await this.street.build(reviews, assets, this.solids, this.props)
    await breathe()
    this.backdrop = new Backdrop(assets.facades)
    this.solids.push(...this.places.solids)
    await breathe()
    const { group: buildings, relief } = await createBuildings(assets.facades, this.solids, assets.downtown, assets.signs)
    this.relief = relief
    await breathe()
    this.city = [this.backdrop.group, buildings, this.street.group, landmarks(this.solids)]
    this.scene.add(this.sky, ...this.city, this.places.group, this.props.group, this.ground.group, this.sun, this.sun.target)

    await breathe()
    quickMatrices(this.scene, [buildings, this.street.group])
    await breathe()

    const s = this.sun.shadow
    this.sun.castShadow = true
    s.mapSize.set(SHADOW.size, SHADOW.size)
    Object.assign(s.camera, { left: -SHADOW.half, right: SHADOW.half, top: SHADOW.half, bottom: -SHADOW.half, near: 1, far: SHADOW.away * 2 })
    s.bias = -0.0004
    s.normalBias = 0.06
    s.radius = 2.5

    const size = Math.min(renderer.capabilities.maxTextureSize, window.matchMedia('(pointer: coarse)').matches ? 2048 : 4096)
    this.whole.mapSize.set(size, size)
    // A layer that the camera of this pass sees nothing in, so that only the shadows are drawn
    this.sun.layers.enable(1)
    this.nowhere.layers.set(1)
    this.whole.camera.layers.enableAll()

    // What shiny things mirror in the workshop: the tubes on its ceiling
    this.envScene.add(createSky(), this.tubes)
    const tube = (w: number, h: number, x: number, y: number, z: number, power: number) => {
      const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: new Color(power, power, power), side: 2 }))
      m.position.set(x, y, z)
      m.lookAt(0, 0, 0)
      this.tubes.add(m)
    }
    for (const z of [-3.6, -1.2, 1.2, 3.6]) tube(9, 0.45, 0, 5, z, 9)
    tube(1, 4.4, 6, 1.8, -2, 3)
    tube(1, 4.4, -6, 1.8, 2, 3)
    this.setLook(0, true)
    this.studio = this.capture(true)
  }

  shadows = true
  /**
   * Shadows can be switched off for slow devices. Once the shaders are built they only fade out:
   * a light that stops casting shadows would have every material built again, in the middle of a drive.
   */
  setShadows(on: boolean, built: boolean) {
    this.shadows = on
    if (!built) this.sun.castShadow = on
    this.sun.shadow.intensity = on ? 1 : 0
    shared.uCityOn.value.y = on ? 0 : 1
  }
  /** Nothing of the city can be seen from the workshop while its door is down. */
  setCity(on: boolean) {
    for (const o of this.city) o.visible = on && !this.era
    this.sky.visible = on
    for (const o of [this.places.group, this.props.group, this.ground.group]) o.visible = !this.era
  }
  /** Moves everything to another time, or back to today with null. */
  setEra(era: Era | null) {
    if (this.era) this.scene.remove(this.era.group)
    this.era = era
    if (era) this.scene.add(era.group)
    this.stale = true
  }

  /** Something big has moved, so the shadows of the city have to be drawn again. */
  redraw() { this.stale = true }
  renameSign() { this.backdrop.rename() }

  setLook(i: number, now = false) {
    this.from = now ? i : this.look
    this.look = i
    this.mix = now ? 1 : 0
    this.refreshed = 0
    mixLight(this.from, i, this.mix, this.light)
    if (now) { this.apply(); this.day?.dispose(); this.day = this.capture(false); this.refreshed = 1; this.stale = true }
  }

  /** Shadows of the whole city, from where the sun stands now. */
  private drawCity() {
    const { sun, whole, renderer, scene, era } = this, box = era?.box ?? CITY, close = sun.shadow, cam = whole.camera, d = this.light.sunDir
    const side = new Vector3(0, 1, 0).cross(d).normalize(), up = new Vector3().crossVectors(d, side)
    const middle = new Vector3((box.x0 + box.x1) / 2, 0, (box.z0 + box.z1) / 2), p = new Vector3(), reach = [0, 0, 0]
    for (const x of [box.x0, box.x1]) for (const y of [0, box.top]) for (const z of [box.z0, box.z1]) {
      p.set(x, y, z).sub(middle);
      [side, up, d].forEach((axis, i) => { reach[i] = Math.max(reach[i], Math.abs(p.dot(axis))) })
    }
    const away = reach[2] + 200
    Object.assign(cam, { left: -reach[0], right: reach[0], top: reach[1], bottom: -reach[1], near: 1, far: away + reach[2] })
    cam.updateProjectionMatrix()
    sun.target.position.copy(middle)
    sun.position.copy(middle).addScaledVector(d, away)
    const still = new Set<Object3D>([...(era ? [era.group] : [...this.city, this.places.group]), sun, sun.target]), shown = scene.children.map((o) => o.visible), rest = era?.group.children ?? [], also = rest.map((o) => o.visible)
    for (const o of scene.children) o.visible = still.has(o)
    for (const o of rest) o.visible = o === era!.still
    sun.shadow = whole
    renderer.shadowMap.needsUpdate = true
    renderer.render(scene, this.nowhere)
    sun.shadow = close
    scene.children.forEach((o, i) => { o.visible = shown[i] })
    rest.forEach((o, i) => { o.visible = also[i] })
    shared.tCity.value = whole.map!.depthTexture
    shared.uCity.value.copy(whole.matrix)
    shared.uCityOn.value.x = 1
  }

  private capture(studio: boolean) {
    this.tubes.visible = studio
    shared.uStudio.value = studio ? 1 : 0
    shared.uRound.value = studio || this.era?.id === 'past' || this.era?.id === 'moon' || this.era?.id === 'river' || this.era?.id === 'small' || this.era?.id === 'palace' || this.era?.id === 'dino' ? 0 : this.era ? 2 : 1
    const target = this.pmrem.fromScene(this.envScene, 0.012, 0.1, 100)
    shared.uStudio.value = shared.uRound.value = 0
    return target
  }

  private apply() {
    const l = this.light, u = shared
    u.uZenith.value.copy(l.zenith)
    u.uMid.value.copy(l.mid)
    u.uHorizon.value.copy(l.horizon)
    u.uSun.value.copy(l.sun)
    u.uFog.value.copy(l.fog)
    u.uGround.value.copy(l.ground)
    u.uSunDir.value.copy(l.sunDir)
    u.uSunPower.value = l.sunPower
    u.uNight.value = l.night
    u.uHaze.value = l.haze
    u.uClouds.value = l.clouds
    u.uWet.value = l.wet
    this.sun.color.copy(l.sun)
    this.sun.intensity = l.sunPower
  }

  /** `view` is where the camera looks, `at` is where shadows matter most. `indoors` runs from 0 to 1 in the workshop. */
  update(dt: number, time: number, eye: Vector3, view: Vector3, at: Vector3, indoors: number) {
    if (this.mix < 1) {
      this.mix = Math.min(1, this.mix + dt / 2.5)
      mixLight(this.from, this.look, this.mix, this.light)
      this.apply()
      // Reflections follow in a few steps, not on every frame
      if (this.mix - this.refreshed > 0.2 || this.mix === 1) { this.refreshed = this.mix; this.day?.dispose(); this.day = this.capture(false); this.stale = true }
    }
    if (this.stale && this.sun.castShadow) { this.stale = false; this.drawCity() }
    const l = this.light
    this.renderer.toneMappingExposure = (l.exposure + (1.1 - l.exposure) * indoors) * FILM
    this.scene.environment = (indoors > 0.5 ? this.studio : this.day)!.texture
    this.scene.environmentIntensity = indoors > 0.5 ? 1 : l.sky

    // The shadow map moves in whole texels, so edges do not crawl
    const texel = (SHADOW.half * 2) / SHADOW.size, d = l.sunDir
    const side = new Vector3(0, 1, 0).cross(d).normalize(), up = new Vector3().crossVectors(d, side)
    const a = Math.round(at.dot(side) / texel) * texel, b = Math.round(at.dot(up) / texel) * texel
    this.focus.set(0, 0, 0).addScaledVector(side, a).addScaledVector(up, b).addScaledVector(d, at.dot(d))
    this.sun.target.position.copy(this.focus)
    const away = this.era?.away ?? SHADOW.away, cam = this.sun.shadow.camera
    if (cam.far !== away + SHADOW.away) { cam.far = away + SHADOW.away; cam.updateProjectionMatrix() }
    this.sun.position.copy(this.focus).addScaledVector(d, away)

    if (this.era) return
    this.backdrop.update(eye.x, eye.z)
    this.relief.update(eye, view)
    this.props.update(eye)
    this.street.update(time)
  }

  dispose() {
    this.day?.dispose()
    this.studio?.dispose()
    this.pmrem.dispose()
    this.whole.dispose()
  }
}
