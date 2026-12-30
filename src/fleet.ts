export type VehicleId = 'centenario' | 'mclaren' | 'aventador' | 'porsche' | 'ghost' | 'california' | 'gt3r' | 'sls' | 'mustang' | 'muscle' | 's800' | 'c10' | 'vito' | 'soviet' | 'hover' | 'packard' | 'delorean' | 'daytona' | 'avenger' | 'cb500x'

export interface Cabin {
  /** Metres from the middle of the car to the driver. Negative is the left. */
  x: number
  /** [height, z] of the hips, how far the seat leans back in radians, and the height of the floor. */
  hip: [number, number]
  lean: number
  floor: number
  /** [height, z] of the middle of the steering wheel. */
  wheel: [number, number]
  /** [height, distance from the middle] of the edge below the side window. */
  sill: [number, number]
}

export interface Vehicle {
  id: VehicleId
  name: string
  licence: 'Class C' | 'Class M1'
  file: string
  /** Paint can only be changed where the model's licence allows edits. */
  paintable: boolean
  doors?: boolean
  seat?: boolean
  bike?: boolean
  /** Where people sit. Left out where the windows are too dark to look in. */
  cabin?: Cabin
  /** The same for cars with dark windows. It only counts for someone who leans out. */
  dark?: Cabin
  /** [height, metres ahead of the middle] of the hood camera, for cars with a tall cabin. */
  hood?: [number, number]
  /** Half the width and height of the lamps, where they are not the usual size. */
  lens?: { head?: [number, number]; tail?: [number, number] }
  /** Comes with a rear wing of its own. */
  winged?: boolean
  /** How far to move the front seats back, in metres. */
  slide?: number
  /** Height of the number plate, where the usual place is taken by something else. */
  plateY?: number
  /** Goes to another time at 88 miles per hour. */
  time?: boolean
  /** How high it floats. It has no wheels. */
  float?: number
  /** Height of the roof, where the student driver sign sits. */
  roof: number
  roofZ: number
  /** Open cars wear the sign on the tail, at this z, so that it hides nobody. */
  signZ?: number
  /** [half track, height, z] of the lamps, for their glow. */
  head: [number, number, number]
  tail: [number, number, number]
  credit: { author: string; url: string; licence: string }
}

export const FLEET: Vehicle[] = [
  {
    id: 'centenario', name: 'Lamborghini Centenario', licence: 'Class C', file: 'centenario.glb', paintable: true, doors: true, seat: true,
    cabin: { x: -0.32, hip: [0.24, 0.17], lean: 0.42, floor: 0.17, wheel: [0.74, -0.17], sill: [0.85, 0.93] },
    plateY: 0.585, roof: 1.13, roofZ: 0.25, head: [0.72, 0.58, -1.95], tail: [0.62, 0.72, 2.02],
    credit: { author: 'SDC Performance', url: 'https://sketchfab.com/3d-models/lamborghini-centenario-lp-770-interior-sdc-d679af35b5694301a185c7454a700c73', licence: 'CC BY 4.0' },
  },
  {
    id: 'mclaren', name: 'McLaren 720S', licence: 'Class C', file: 'mclaren.glb', paintable: true,
    cabin: { x: -0.32, hip: [0.26, -0.05], lean: 0.37, floor: 0.17, wheel: [0.7, -0.52], sill: [0.82, 0.94] },
    roof: 1.19, roofZ: 0, head: [0.72, 0.62, -1.75], tail: [0.7, 0.8, 1.95],
    credit: { author: '_Sheep19', url: 'https://sketchfab.com/3d-models/2017-mclaren-720s-f7bece69400f4640a4a3be746b44998b', licence: 'CC BY 4.0' },
  },
  {
    id: 'aventador', name: 'Lamborghini Aventador Roadster', licence: 'Class C', file: 'aventador.glb', paintable: true,
    cabin: { x: -0.42, hip: [0.28, 0.02], lean: 0.32, floor: 0.17, wheel: [0.72, -0.45], sill: [0.82, 0.93] },
    plateY: 0.52, roof: 1.1, roofZ: 0.62, signZ: 1.5, head: [0.76, 0.6, -1.88], tail: [0.74, 0.72, 2.19],
    credit: { author: '_Sheep19', url: 'https://sketchfab.com/3d-models/2013-lamborghini-aventador-lp700-4-roadster-dbd3e2ccdc2748af957c34310163d848', licence: 'CC BY 4.0' },
  },
  {
    id: 'ghost', name: 'Rolls-Royce Ghost', licence: 'Class C', file: 'ghost.glb', paintable: true, hood: [1.4, 0.95],
    cabin: { x: 0.45, hip: [0.51, -0.01], lean: 0.27, floor: 0.27, wheel: [1.03, -0.45], sill: [1.02, 0.93] },
    plateY: 0.8, roof: 1.5, roofZ: 0.3, head: [0.72, 0.8, -2.4], tail: [0.74, 0.88, 2.5],
    credit: { author: 'kurojishi', url: 'https://sketchfab.com/3d-models/rolls-royce-ghost-1f614e803fc24946b83bdc2dd9926d62', licence: 'CC BY 4.0' },
  },
  {
    id: 'porsche', name: 'Porsche 911 Carrera 4S', licence: 'Class C', file: 'porsche.glb', paintable: true,
    cabin: { x: -0.36, hip: [0.33, 0.2], lean: 0.3, floor: 0.2, wheel: [0.8, -0.25], sill: [0.88, 0.84] },
    roof: 1.27, roofZ: 0.2, head: [0.74, 0.7, -1.79], tail: [0.7, 0.72, 1.95],
    credit: { author: 'Karol Miklas', url: 'https://sketchfab.com/3d-models/free-porsche-911-carrera-4s-d01b254483794de3819786d93e0e1ebf', licence: 'CC BY-SA 4.0' },
  },
  {
    id: 'california', name: 'Ferrari California', licence: 'Class C', file: 'california.glb', paintable: true,
    cabin: { x: -0.37, hip: [0.36, 0.38], lean: 0.28, floor: 0.2, wheel: [0.84, -0.06], sill: [0.88, 0.87] },
    roof: 1.3, roofZ: 0.4, head: [0.7, 0.72, -1.83], tail: [0.62, 0.87, 2.12],
    credit: { author: 'Ddiaz Design', url: 'https://sketchfab.com/3d-models/2008-ferrari-california-9f110e246c194c6fb3583d07bb54ba22', licence: 'CC BY 4.0' },
  },
  {
    id: 'gt3r', name: 'Porsche 911 GT3 R', licence: 'Class C', file: 'gt3r.glb', paintable: true, winged: true,
    cabin: { x: -0.28, hip: [0.25, 0.02], lean: 0.36, floor: 0.15, wheel: [0.72, -0.33], sill: [0.8, 0.78] },
    roof: 1.18, roofZ: 0.1, head: [0.71, 0.62, -1.78], tail: [0.7, 0.66, 1.78],
    credit: { author: 'Dave Love SketchFab', url: 'https://sketchfab.com/3d-models/2024-porsche-992-gt3-r-b76c9b2ae2d548c3869426eac4ab8a19', licence: 'CC BY 4.0' },
  },
  {
    id: 'sls', name: 'Mercedes SLS AMG', licence: 'Class C', file: 'sls.glb', paintable: true,
    cabin: { x: -0.38, hip: [0.31, 0.42], lean: 0.35, floor: 0.2, wheel: [0.76, 0.1], sill: [0.94, 0.91] },
    roof: 1.28, roofZ: 0.3, head: [0.78, 0.67, -1.96], tail: [0.69, 0.73, 2.06],
    credit: { author: 'Dave Love SketchFab', url: 'https://sketchfab.com/3d-models/mercedes-sls-safety-car-1c7ce092d4e4410dab3d7d02dc87a6a2', licence: 'CC BY 4.0' },
  },
  {
    id: 'mustang', name: 'Ford Mustang Convertible 1965', licence: 'Class C', file: 'mustang.glb', paintable: false,
    cabin: { x: -0.42, hip: [0.44, 0.07], lean: 0.18, floor: 0.32, wheel: [0.76, -0.42], sill: [0.82, 0.83] }, slide: 0.1,
    roof: 0.93, roofZ: 1.05, signZ: 1.75, head: [0.67, 0.59, -2.15], tail: [0.6, 0.67, 2.2], lens: { head: [0.13, 0.13] },
    credit: { author: 'Kristian LaGrange', url: 'https://sketchfab.com/3d-models/1965-ford-mustang-convertible-05f2a294087541ab82f681136d134344', licence: 'CC BY 4.0' },
  },
  {
    id: 'muscle', name: 'American muscle car', licence: 'Class C', file: 'muscle.glb', paintable: false,
    cabin: { x: -0.43, hip: [0.42, 0.05], lean: 0.19, floor: 0.28, wheel: [0.88, -0.25], sill: [0.97, 0.94] },
    roof: 1.36, roofZ: 0.3, head: [0.64, 0.72, -2.3], tail: [0.5, 0.64, 2.35],
    credit: { author: 'massive-graphisme', url: 'https://sketchfab.com/3d-models/american-muscle-car-35d0e4c2310344f88823d7dbf955af26', licence: 'CC BY 4.0' },
  },
  {
    id: 's800', name: 'Honda S800', licence: 'Class C', file: 's800.glb', paintable: true,
    cabin: { x: 0.3, hip: [0.35, 0.34], lean: 0.25, floor: 0.27, wheel: [0.8, -0.02], sill: [0.82, 0.7] },
    roof: 0.9, roofZ: 0.72, signZ: 1.2, head: [0.59, 0.62, -1.55], tail: [0.4, 0.58, 1.61], lens: { head: [0.13, 0.13] },
    credit: { author: 'Alexios Apokaukos', url: 'https://sketchfab.com/3d-models/honda-s800-fa6c6113f1e34d9baaff80b5b586a25d', licence: 'CC BY 4.0' },
  },
  {
    id: 'c10', name: 'Chevrolet C10 Pickup 1963', licence: 'Class C', file: 'c10.glb', paintable: false, hood: [1.5, 1],
    cabin: { x: -0.4, hip: [0.85, -0.2], lean: 0.17, floor: 0.42, wheel: [1.15, -0.48], sill: [1.18, 0.93] },
    roof: 1.74, roofZ: -0.35, head: [0.78, 0.66, -2.3], tail: [0.74, 0.62, 2.2], lens: { head: [0.13, 0.13] },
    credit: { author: 'tedpermana', url: 'https://sketchfab.com/3d-models/low-poly-car-chevrolet-c10-pickup-1963-679354c151984747bb74310ec5af8995', licence: 'CC BY 4.0' },
  },
  {
    id: 'vito', name: 'Mercedes Vito', licence: 'Class C', file: 'vito.glb', paintable: true, hood: [1.55, 1.25],
    cabin: { x: -0.45, hip: [0.83, -0.57], lean: 0.17, floor: 0.48, wheel: [1.13, -0.93], sill: [1.08, 0.9] },
    roof: 1.79, roofZ: 0, head: [0.67, 0.73, -2.33], tail: [0.74, 1.1, 2.4],
    credit: { author: 'solid3DDD', url: 'https://sketchfab.com/3d-models/mercedes-vito-utility-car-fe704a2aa87a4921990d4973a6eef36d', licence: 'CC BY 4.0' },
  },
  {
    id: 'soviet', name: 'ZAZ-965', licence: 'Class C', file: 'soviet.glb', paintable: false, hood: [1.3, 0.75],
    cabin: { x: -0.27, hip: [0.48, -0.2], lean: 0.12, floor: 0.32, wheel: [0.8, -0.63], sill: [0.92, 0.66] },
    roof: 1.58, roofZ: 0.3, head: [0.48, 0.68, -1.5], tail: [0.6, 0.64, 1.5], lens: { head: [0.13, 0.13] },
    credit: { author: 'Serjogasan', url: 'https://sketchfab.com/3d-models/old-soviet-russian-car-4beaecce15ea4647a3b4e838cb51e876', licence: 'CC BY 4.0' },
  },
  {
    id: 'hover', name: 'Mercedes hovercar', licence: 'Class C', file: 'hover.glb', paintable: false, float: 0.22,
    dark: { x: -0.4, hip: [0.62, 0.1], lean: 0.2, floor: 0.45, wheel: [0.95, -0.35], sill: [1.14, 0.89] },
    roof: 1.51, roofZ: 0.5, head: [0.74, 0.92, -1.85], tail: [0.64, 1.02, 2.05],
    credit: { author: 'Karol Miklas', url: 'https://sketchfab.com/3d-models/free-merc-hovercar-oFfjKlslHqXgtKdKqEtpffmSv6h', licence: 'CC BY-SA 4.0' },
  },
  {
    id: 'packard', name: 'Packard Hawk hovercar', licence: 'Class C', file: 'packard.glb', paintable: false, float: 0.2,
    dark: { x: -0.3, hip: [0.5, 0.1], lean: 0.2, floor: 0.35, wheel: [0.9, -0.35], sill: [1.0, 0.6] },
    roof: 1.24, roofZ: 0.1, head: [0.5, 0.62, -1.95], tail: [1.25, 0.48, 1.3],
    credit: { author: 'JaDe.Dfr', url: 'https://sketchfab.com/3d-models/50s-futuristic-car-packard-hawk-9dd1ce4811f94faabfc3981001eebce3', licence: 'CC BY 4.0' },
  },
  {
    id: 'delorean', name: 'DeLorean Time Machine', licence: 'Class C', file: 'delorean.glb', paintable: false, time: true,
    cabin: { x: -0.36, hip: [0.31, 0.3], lean: 0.36, floor: 0.27, wheel: [0.72, -0.18], sill: [0.88, 0.88] },
    plateY: 0.8, roof: 1.17, roofZ: 0.1, head: [0.62, 0.56, -2.05], tail: [0.55, 0.81, 2.02],
    credit: { author: 'Zorg_Sinister', url: 'https://sketchfab.com/3d-models/gta-v-mod-delorean-dmc-12-time-machine-d656f61a00da48ae9fa28d6ce083d827', licence: 'CC BY 4.0' },
  },
  {
    id: 'daytona', name: 'Dodge Charger Daytona', licence: 'Class C', file: 'daytona.glb', paintable: false,
    cabin: { x: -0.42, hip: [0.4, 0], lean: 0.24, floor: 0.27, wheel: [0.8, -0.45], sill: [0.92, 0.93] },
    roof: 1.24, roofZ: 0.35, head: [0.56, 0.62, -2.71], tail: [0.6, 0.66, 2.68],
    credit: { author: 'Alex.Ka.', url: 'https://sketchfab.com/3d-models/dodge-charger-daytona-1969-custom-two-612d9f76ee8e4ae49865a88aa0716c45', licence: 'CC BY-NC-ND 4.0' },
  },
  {
    id: 'avenger', name: 'Bajaj Avenger Cruise', licence: 'Class M1', file: 'avenger.glb', paintable: false, bike: true,
    roof: 1.4, roofZ: 0, head: [0, 0.86, -0.54], tail: [0, 0.72, 1.02],
    credit: { author: 'raobott', url: 'https://sketchfab.com/3d-models/bajaj-avenger-cruise-200-b8b0aa76835d43e1b0f562a53990bba9', licence: 'Sketchfab Standard' },
  },
  {
    id: 'cb500x', name: 'Honda CB500X', licence: 'Class M1', file: 'cb500x.glb', paintable: false, bike: true,
    roof: 1.4, roofZ: 0, head: [0, 0.95, -0.72], tail: [0, 0.8, 0.98],
    credit: { author: 'DevanirGrau', url: 'https://sketchfab.com/3d-models/honda-cb500x-c2e1bff4afa34fc0b1957a5c418d666a', licence: 'CC BY 4.0' },
  },
]

export const PAINTS = [
  { name: 'Signal yellow', hex: '#ffb700' },
  { name: 'Sunset coral', hex: '#f2452f' },
  { name: 'Freeway green', hex: '#007a5e' },
  { name: 'Pacific blue', hex: '#0d4fb8' },
  { name: 'Jacaranda', hex: '#6a3fc4' },
  { name: 'Pearl white', hex: '#eef0ee' },
  { name: 'Midnight', hex: '#0c0d12' },
] as const
export const RIMS = [
  { name: 'Black', hex: '#101114' },
  { name: 'Silver', hex: '#c9ced4' },
  { name: 'Gold', hex: '#d29a2e' },
  { name: 'Bronze', hex: '#7c5236' },
  { name: 'White', hex: '#f2f2f0' },
] as const
export const GLOWS = [
  { name: 'Off', hex: '' },
  { name: 'Mint', hex: '#1dffa2' },
  { name: 'Pink', hex: '#ff2f8a' },
  { name: 'Blue', hex: '#2f7bff' },
  { name: 'Violet', hex: '#9a3dff' },
  { name: 'Amber', hex: '#ff9a1d' },
] as const
export const FINISHES = ['Gloss', 'Satin', 'Matte', 'Chrome'] as const
export const HEIGHTS = ['Low', 'Stock', 'High'] as const

/** Everything LA Customs can change. */
export interface Build {
  paint: string
  finish: (typeof FINISHES)[number]
  rims: string
  glow: string
  wing: boolean
  height: (typeof HEIGHTS)[number]
  sign: boolean
  plate: string
}
export const STOCK: Build = { paint: PAINTS[0].hex, finish: 'Gloss', rims: RIMS[0].hex, glow: '', wing: false, height: 'Stock', sign: true, plate: '8LAD213' }
