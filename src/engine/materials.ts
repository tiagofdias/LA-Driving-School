import { MeshStandardMaterial, ShaderChunk, type IUniform, type Material, type WebGLProgramParametersWithUniforms } from 'three'
import { COMMON, FAR_SHADOW, LAMPS, shared } from './shared'

export interface Patch {
  uniforms?: Record<string, IUniform>
  /** Declarations for both shaders. */
  both?: string
  vertexHead?: string
  /** Runs with `transformed` in object space, before the instance matrix. */
  vertex?: string
  head?: string
  /** Changes `diffuseColor`. */
  albedo?: string
  /** Changes `roughnessFactor` and `metalnessFactor`. */
  surface?: string
  /** Changes `normal`, in view space. `N` is the world normal so far. */
  normal?: string
  /** Changes `reflectedLight` and `totalEmissiveRadiance` once all lights are in. */
  light?: string
  /** Changes `gl_FragColor` before the haze. */
  end?: string
  /** Skips the street lamps, for things that are never outside at night. */
  dry?: boolean
  /** How much air lies in front of it. Far things use less than 1, or nothing would be left of them. */
  air?: number
}

const LIGHTS = ShaderChunk.lights_fragment_begin.replace(/getShadow\( directionalShadowMap\[ i \][^;]*?vDirectionalShadowCoord\[ i \] \)/, (near) => `cityShadow( ${near}, vDirectionalShadowCoord[ i ].xyz, inverseTransformDirection( geometryNormal, viewMatrix ) )`)

/** Puts a three.js material into the city: same air, same street lamps, plus whatever the patch adds. */
export function world<T extends Material>(material: T, key: string, patch: Patch = {}): T {
  material.onBeforeCompile = (shader: WebGLProgramParametersWithUniforms) => {
    Object.assign(shader.uniforms, shared, patch.uniforms)
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', `#include <common>\n${COMMON}\nvarying vec3 vW;\n${patch.both ?? ''}\n${patch.vertexHead ?? ''}`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${patch.vertex ?? ''}`)
      .replace('#include <project_vertex>', `#include <project_vertex>
        vec4 wp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        vW = (modelMatrix * wp).xyz;
        // In an earthquake everything sways, the more the higher it is
        if (uQuake > 0.0) {
          float sway = uQuake * 0.95 * max(vW.y, 0.0) / (max(vW.y, 0.0) + 13.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(vW + sway * vec3(sin(uTime * 6.3 + vW.z * 0.05), 0.0, 0.7 * cos(uTime * 5.1 + vW.x * 0.06)), 1.0);
        }`)
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${COMMON}\n${LAMPS}\nvarying vec3 vW;\n${patch.both ?? ''}\n${patch.head ?? ''}`)
      .replace('#include <map_fragment>', `#include <map_fragment>\n${patch.albedo ?? ''}`)
      .replace('#include <metalnessmap_fragment>', `#include <metalnessmap_fragment>\n${patch.surface ?? ''}`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\nvec3 N = inverseTransformDirection(normal, viewMatrix);\n${patch.normal ?? ''}`)
      .replace('#include <lights_pars_begin>', `#include <lights_pars_begin>\n${FAR_SHADOW}`)
      .replace('#include <lights_fragment_begin>', LIGHTS)
      .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
        // Walls and pavement throw warm light back into the shade
        reflectedLight.indirectDiffuse *= warmed(vec3(1.16, 1.0, 0.82));
        ${patch.dry ? '' : 'reflectedLight.directDiffuse += diffuseColor.rgb * lampLight(vW, N);'}
        ${patch.light ?? ''}`)
      .replace('#include <opaque_fragment>', `#include <opaque_fragment>\n${patch.end ?? ''}\ngl_FragColor.rgb = haze(gl_FragColor.rgb, mix(cameraPosition, vW, ${(patch.air ?? 1).toFixed(3)}));`)
  }
  material.customProgramCacheKey = () => key
  return material
}

/**
 * Everything built from simple shapes: rooms, street furniture, cornices. Color, glow and "indoors" come with each corner.
 * Rooms carry their own light, whatever the time of day.
 */
export const built = world(new MeshStandardMaterial({ roughness: 0.75 }), 'built', {
  both: 'varying vec3 vC; varying vec4 vFx;',
  vertexHead: 'attribute vec3 aColor; attribute vec4 aFx;',
  vertex: 'vC = aColor; vFx = aFx;',
  albedo: 'float worn = texture2D(tNoise, vW.xz * 0.11 + vW.y * vec2(0.07, 0.13)).r; diffuseColor.rgb = vC * (0.86 + 0.28 * worn); if (vFx.y < 0.5 && vFx.x < 0.01) { vec2 flat_ = vec2(vW.x + vW.z, vW.y); float grit = texture2D(tNoise, flat_ * 0.9 + vW.z * 0.31).g, run = texture2D(tNoise, vec2((vW.x + vW.z) * 0.4, vW.y * 0.05)).r; diffuseColor.rgb *= 0.72 + 0.34 * grit + 0.3 * run; }',
  surface: 'roughnessFactor = vFx.z; metalnessFactor = vFx.w;',
  light: /* glsl */ `
    if (vFx.y > 0.5) {
      float up = smoothstep(0.0, 1.2, vW.y);
      vec3 room = vec3(1.0, 0.95, 0.88) * (0.66 + 0.26 * N.y + 0.1 * N.x) * (0.55 + 0.45 * up);
      reflectedLight.directDiffuse = diffuseColor.rgb * room;
      reflectedLight.indirectDiffuse *= 0.0;
      reflectedLight.directSpecular *= 0.0;
      reflectedLight.indirectSpecular *= 0.35;
    } else reflectedLight.indirectDiffuse *= 0.62 + 0.38 * smoothstep(0.0, 5.0, vW.y);
    totalEmissiveRadiance += vC * vFx.x;`,
})
