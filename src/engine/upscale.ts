import { BufferGeometry, Camera, ExternalTexture, Float32BufferAttribute, Mesh, NoBlending, ShaderMaterial, Vector2, type WebGLRenderer } from 'three'

/**
 * Phones have more pixels than they can fill with a city. So the city is drawn small, in a corner of the canvas, and then stretched
 * over all of it. A browser that stretches a picture makes it soft and leaves steps on every slanted line. This follows the
 * edges instead, after the way of AMD FidelityFX Super Resolution 1 (MIT licence), in one pass, and sharpens a little.
 */
export class Upscale {
  private readonly from = new ExternalTexture()
  private readonly size = new Vector2()
  private readonly uniforms = { tFrom: { value: this.from }, uSize: { value: this.size }, uPer: { value: new Vector2() } }
  private readonly sheet: Mesh
  private readonly eye = new Camera()
  private texture: WebGLTexture | null = null
  private width = 0
  private height = 0

  constructor(private readonly renderer: WebGLRenderer) {
    // One triangle that is larger than the canvas
    const shape = new BufferGeometry().setAttribute('position', new Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3))
    this.sheet = new Mesh(shape, new ShaderMaterial({
      uniforms: this.uniforms, depthTest: false, depthWrite: false, toneMapped: false, blending: NoBlending,
      vertexShader: 'void main() { gl_Position = vec4(position, 1.0); }',
      fragmentShader: /* glsl */ `
        uniform highp sampler2D tFrom;
        uniform vec2 uSize, uPer;
        ivec2 last;
        vec3 at(ivec2 p) { return texelFetch(tFrom, clamp(p, ivec2(0), last), 0).rgb; }
        float light(vec3 c) { return dot(c, vec3(0.5, 1.0, 0.5)); }
        vec2 dir = vec2(0.0); float len = 0.0;
        // How the brightness changes around one of the four closest pixels: above, left, itself, right, below
        void feel(float w, float a, float b, float c, float d, float e) {
          float x = d - b, y = e - a;
          float lx = clamp(abs(x) / max(max(abs(d - c), abs(c - b)), 1e-4), 0.0, 1.0), ly = clamp(abs(y) / max(max(abs(e - c), abs(c - a)), 1e-4), 0.0, 1.0);
          dir += vec2(x, y) * w;
          len += (lx * lx + ly * ly) * w;
        }
        vec2 reach; float lobe, clip; vec3 sum = vec3(0.0); float all = 0.0;
        void tap(vec2 off, vec3 c) {
          vec2 v = vec2(dot(off, dir), dot(off, vec2(-dir.y, dir.x))) * reach;
          float d = min(dot(v, v), clip), b = 0.4 * d - 1.0, a = lobe * d - 1.0;
          float w = (1.5625 * b * b - 0.5625) * a * a;
          sum += c * w; all += w;
        }
        void main() {
          last = ivec2(uSize) - 1;
          vec2 p = gl_FragCoord.xy * uPer - 0.5, q = floor(p), t = p - q;
          ivec2 i = ivec2(q);
          vec3 f = at(i), g = at(i + ivec2(1, 0)), j = at(i + ivec2(0, 1)), k = at(i + ivec2(1, 1));
          vec3 low = min(min(f, g), min(j, k)), high = max(max(f, g), max(j, k)), soft = mix(mix(f, g, t.x), mix(j, k, t.x), t.y);
          // Sky, road and plain walls have no edges to follow
          if (light(high - low) < 0.035) { gl_FragColor = vec4(soft, 1.0); return; }
          vec3 b = at(i + ivec2(0, -1)), c = at(i + ivec2(1, -1)), e = at(i + ivec2(-1, 0)), h = at(i + ivec2(2, 0));
          vec3 m = at(i + ivec2(-1, 1)), l = at(i + ivec2(2, 1)), n = at(i + ivec2(0, 2)), o = at(i + ivec2(1, 2));
          float lf = light(f), lg = light(g), lj = light(j), lk = light(k);
          feel((1.0 - t.x) * (1.0 - t.y), light(b), light(e), lf, lg, lj);
          feel(t.x * (1.0 - t.y), light(c), lf, lg, light(h), lk);
          feel((1.0 - t.x) * t.y, lf, light(m), lj, lk, light(n));
          feel(t.x * t.y, lg, lj, lk, light(l), light(o));
          float size = dot(dir, dir);
          dir = size < 3e-5 ? vec2(1.0, 0.0) : dir / sqrt(size);
          len *= 0.5; len *= len;
          reach = vec2(1.0 + (1.0 / max(abs(dir.x), abs(dir.y)) - 1.0) * len, 1.0 - 0.5 * len);
          lobe = 0.5 - 0.29 * len;
          clip = 1.0 / lobe;
          tap(vec2(0.0, -1.0) - t, b); tap(vec2(1.0, -1.0) - t, c); tap(vec2(-1.0, 0.0) - t, e); tap(-t, f);
          tap(vec2(1.0, 0.0) - t, g); tap(vec2(2.0, 0.0) - t, h); tap(vec2(-1.0, 1.0) - t, m); tap(vec2(0.0, 1.0) - t, j);
          tap(vec2(1.0) - t, k); tap(vec2(2.0, 1.0) - t, l); tap(vec2(0.0, 2.0) - t, n); tap(vec2(1.0, 2.0) - t, o);
          vec3 color = sum / all, around = (b + c + e + h + m + l + n + o) * 0.125;
          // Never brighter or darker than what was drawn, so that no edge gets a halo
          gl_FragColor = vec4(clamp(color + (color - around) * 0.3, low, high), 1.0);
        }`,
    }))
    this.sheet.frustumCulled = false
  }

  /** Copies the first `w` by `h` pixels of the canvas and draws them over all of it. */
  draw(w: number, h: number) {
    const { renderer, from, size } = this, gl = renderer.getContext() as WebGL2RenderingContext, { width, height } = gl.canvas
    if (!this.texture || this.width !== width || this.height !== height) {
      if (this.texture) gl.deleteTexture(this.texture)
      this.texture = from.sourceTexture = gl.createTexture()
      this.width = width
      this.height = height
      renderer.state.bindTexture(gl.TEXTURE_2D, this.texture)
      // The canvas has no transparency, and only a texture without it takes a copy
      gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGB8, width, height)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
      from.needsUpdate = true
    }
    renderer.state.bindTexture(gl.TEXTURE_2D, this.texture)
    gl.copyTexSubImage2D(gl.TEXTURE_2D, 0, 0, 0, 0, 0, w, h)
    size.set(w, h)
    this.uniforms.uPer.value.set(w / width, h / height)
    renderer.render(this.sheet, this.eye)
  }
  dispose() {
    if (this.texture) this.renderer.getContext().deleteTexture(this.texture)
    this.sheet.geometry.dispose();
    (this.sheet.material as ShaderMaterial).dispose()
  }
}
