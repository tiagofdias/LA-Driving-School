import { ShaderChunk } from 'three'

/**
 * How the camera sees light. This is the AgX curve of three.js, which keeps bright colors from going garish the way
 * film does, with a little more contrast and color than its flat default. It takes the free slot three.js leaves for this.
 */
const agx = ShaderChunk.tonemapping_pars_fragment.match(/vec3 AgXToneMapping\( vec3 color \) \{[\s\S]*?\n\}/)![0]
  .replace('AgXToneMapping', 'CustomToneMapping')
  .replace('color = agxDefaultContrastApprox( color );', `color = agxDefaultContrastApprox( color );
    color = pow( color, vec3( 1.38 ) );
    color = max( mix( vec3( dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ) ), color, 1.44 ), 0.0 );`)
ShaderChunk.tonemapping_pars_fragment = ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }', agx)
/** The curve needs this much more light than the numbers in the looks were made for. */
export const FILM = 2.15
