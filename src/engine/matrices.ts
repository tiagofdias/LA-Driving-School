import { Object3D, type Scene } from 'three'

/**
 * Three.js works out the place of every object in every frame, also of those that never move and of people who are not
 * there. This leaves both out. Whatever was hidden catches up when it shows again.
 */
export function quickMatrices(scene: Scene, still: Object3D[]) {
  const fixed = new Set(still), late = new WeakSet<Object3D>(), plain = Object3D.prototype.updateMatrixWorld
  for (const o of still) o.updateMatrixWorld(true)
  const visit = (o: Object3D, force: boolean) => {
    if (!o.visible) { if (force) late.add(o); return }
    if (late.has(o)) { late.delete(o); force = true }
    // Bodies with bones, lights and cameras know better
    if (o.updateMatrixWorld !== plain) { o.updateMatrixWorld(force); return }
    if (o.matrixAutoUpdate) o.updateMatrix()
    if (o.matrixWorldNeedsUpdate || force) {
      if (o.matrixWorldAutoUpdate) {
        if (o.parent) o.matrixWorld.multiplyMatrices(o.parent.matrixWorld, o.matrix)
        else o.matrixWorld.copy(o.matrix)
      }
      o.matrixWorldNeedsUpdate = false
      force = true
    }
    for (const c of o.children) visit(c, force)
  }
  scene.updateMatrixWorld = () => { for (const o of scene.children) if (!fixed.has(o)) visit(o, false) }
}
