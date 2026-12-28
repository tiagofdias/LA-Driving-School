export type VehicleId = 'centenario' | 'mclaren' | 'aventador' | 'porsche' | 'ghost' | 'concept' | 'daytona' | 'avenger' | 'cb500x'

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
  /** Height of the roof, where the student driver sign sits. */
  roof: number
  roofZ: number
  /** [half track, height, z] of the lamps, for their glow. */
  head: [number, number, number]
  tail: [number, number, number]
  credit: { author: string; url: string; licence: string }
}

export const FLEET: Vehicle[] = [
  {
    id: 'centenario', name: 'Lamborghini Centenario', licence: 'Class C', file: 'centenario.glb', paintable: true, doors: true, seat: true,
    roof: 1.13, roofZ: 0.25, head: [0.72, 0.58, -1.95], tail: [0.62, 0.72, 2.28],
    credit: { author: 'SDC Performance', url: 'https://sketchfab.com/3d-models/lamborghini-centenario-lp-770-interior-sdc-d679af35b5694301a185c7454a700c73', licence: 'CC BY 4.0' },
  },
  {
    id: 'mclaren', name: 'McLaren 720S', licence: 'Class C', file: 'mclaren.glb', paintable: true,
    roof: 1.19, roofZ: 0, head: [0.72, 0.62, -1.75], tail: [0.72, 0.8, 2.15],
    credit: { author: '_Sheep19', url: 'https://sketchfab.com/3d-models/2017-mclaren-720s-f7bece69400f4640a4a3be746b44998b', licence: 'CC BY 4.0' },
  },
  {
    id: 'aventador', name: 'Lamborghini Aventador Roadster', licence: 'Class C', file: 'aventador.glb', paintable: true,
    roof: 1.1, roofZ: 0.62, head: [0.76, 0.6, -1.95], tail: [0.74, 0.72, 2.25],
    credit: { author: '_Sheep19', url: 'https://sketchfab.com/3d-models/2013-lamborghini-aventador-lp700-4-roadster-dbd3e2ccdc2748af957c34310163d848', licence: 'CC BY 4.0' },
  },
  {
    id: 'ghost', name: 'Rolls-Royce Ghost', licence: 'Class C', file: 'ghost.glb', paintable: true,
    roof: 1.5, roofZ: 0.3, head: [0.72, 0.8, -2.4], tail: [0.74, 0.88, 2.5],
    credit: { author: 'kurojishi', url: 'https://sketchfab.com/3d-models/rolls-royce-ghost-1f614e803fc24946b83bdc2dd9926d62', licence: 'CC BY 4.0' },
  },
  {
    id: 'porsche', name: 'Porsche 911 Carrera 4S', licence: 'Class C', file: 'porsche.glb', paintable: true,
    roof: 1.27, roofZ: 0.2, head: [0.74, 0.7, -1.85], tail: [0.72, 0.72, 2.1],
    credit: { author: 'Karol Miklas', url: 'https://sketchfab.com/3d-models/free-porsche-911-carrera-4s-d01b254483794de3819786d93e0e1ebf', licence: 'CC BY-SA 4.0' },
  },
  {
    id: 'concept', name: 'Concept GT', licence: 'Class C', file: 'concept.glb', paintable: true,
    roof: 1.19, roofZ: 0.2, head: [0.76, 0.69, -2.05], tail: [0.6, 1.0, 1.85],
    credit: { author: 'Eric Chadwick, Khronos Group', url: 'https://github.com/KhronosGroup/glTF-Sample-Assets/tree/main/Models/CarConcept', licence: 'CC BY 4.0' },
  },
  {
    id: 'daytona', name: 'Dodge Charger Daytona', licence: 'Class C', file: 'daytona.glb', paintable: false,
    roof: 1.24, roofZ: 0.35, head: [0.62, 0.62, -2.1], tail: [0.6, 0.66, 2.5],
    credit: { author: 'Alex.Ka.', url: 'https://sketchfab.com/3d-models/dodge-charger-daytona-1969-custom-two-612d9f76ee8e4ae49865a88aa0716c45', licence: 'CC BY-NC-ND 4.0' },
  },
  {
    id: 'avenger', name: 'Bajaj Avenger Cruise', licence: 'Class M1', file: 'avenger.glb', paintable: false, bike: true,
    roof: 1.4, roofZ: 0, head: [0, 0.86, -0.72], tail: [0, 0.72, 1.02],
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
export const STOCK: Build = { paint: PAINTS[0].hex, finish: 'Gloss', rims: RIMS[0].hex, glow: '', wing: false, height: 'Stock', sign: true, plate: 'LA DRIVE' }
