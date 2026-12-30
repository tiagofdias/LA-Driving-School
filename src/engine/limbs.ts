import { Matrix4, Quaternion, Vector3, type Object3D } from 'three'

const turn = new Quaternion(), above = new Quaternion(), old = [new Quaternion(), new Quaternion()], X = new Vector3(), Y = new Vector3(), Z = new Vector3(), basis = new Matrix4()
const where = (o: Object3D, out = new Vector3()) => out.setFromMatrixPosition(o.matrixWorld)

/** Turns a bone in the world, whatever hangs above it. */
export function twist(bone: Object3D, by: Quaternion) {
  bone.parent!.getWorldQuaternion(above)
  bone.quaternion.premultiply(above).premultiply(by).premultiply(above.invert())
  bone.updateMatrixWorld(true)
}
/** Points a bone at something: what lies in the direction `from` ends up in the direction `to`. */
const aim = (bone: Object3D, from: Vector3, to: Vector3) => twist(bone, turn.setFromUnitVectors(from.normalize(), to.normalize()))

/** Bends an arm or a leg so that its end gets to `to`. The joint in the middle points towards `pole`, and `k` is how much of it is done. */
export function reach(upper: Object3D, lower: Object3D, end: Object3D, to: Vector3, pole: Vector3, k = 1) {
  if (k <= 0) return
  old[0].copy(upper.quaternion); old[1].copy(lower.quaternion)
  const s = where(upper), e = where(lower), h = where(end), a = s.distanceTo(e), b = e.distanceTo(h), line = to.clone().sub(s), d = Math.min(line.length(), (a + b) * 0.995)
  line.normalize()
  const along = (a * a - b * b + d * d) / (2 * d), out = Math.sqrt(Math.max(0, a * a - along * along)), side = pole.clone().addScaledVector(line, -pole.dot(line)).normalize()
  const joint = s.clone().addScaledVector(line, along).addScaledVector(side, out), goal = s.clone().addScaledVector(line, d)
  aim(upper, e.sub(s), joint.clone().sub(s))
  aim(lower, where(end).sub(where(lower)), goal.sub(joint))
  if (k >= 1) return
  upper.quaternion.slerpQuaternions(old[0], upper.quaternion, k)
  lower.quaternion.slerpQuaternions(old[1], lower.quaternion, k)
  upper.updateMatrixWorld(true)
}

/** Turns a hand or a foot: its length along `ahead`, its width along `across`. `tip` and `edge` say which way those run now. */
export function lay(bone: Object3D, tip: Vector3, edge: Vector3, ahead: Vector3, across: Vector3, k = 1) {
  if (k <= 0) return
  const frame = (a: Vector3, b: Vector3) => {
    Z.copy(a).normalize()
    X.copy(b).addScaledVector(Z, -b.dot(Z)).normalize()
    return new Quaternion().setFromRotationMatrix(basis.makeBasis(X, Y.crossVectors(Z, X), Z))
  }
  const now = frame(tip, edge), want = frame(ahead, across)
  twist(bone, new Quaternion().slerp(want.multiply(now.invert()), k))
}
