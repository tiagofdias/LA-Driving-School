import type { ReactNode } from 'react'
import type { SignId } from '../written'

const RED = '#b3141c', YELLOW = '#ffc20e', INK = '#17171a', WHITE = '#ffffff'
const text = (y: number, size: number, words: string, fill = INK, x = 100) => <text x={x} y={y} fontSize={size} fontWeight="800" textAnchor="middle" fill={fill}>{words}</text>
const diamond = (inside: ReactNode) => <><rect x="33" y="33" width="134" height="134" rx="11" fill={YELLOW} transform="rotate(45 100 100)" /><rect x="39" y="39" width="122" height="122" rx="7" fill="none" stroke={INK} strokeWidth="4" transform="rotate(45 100 100)" />{inside}</>
const line = (d: string, width = 11) => <path d={d} fill="none" stroke={INK} strokeWidth={width} strokeLinejoin="round" />
const plate = (inside: ReactNode) => <><rect x="32" y="12" width="136" height="176" rx="12" fill={WHITE} stroke="#b9bcc4" strokeWidth="2" /><rect x="39" y="19" width="122" height="162" rx="8" fill="none" stroke={INK} strokeWidth="4" />{inside}</>
/** Someone walking, around the point where the hips are. */
const walker = (x: number, y: number, s: number) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="3" cy="-45" r="8" fill={INK} stroke="none" />
    <path d="M1 -30 0 -2" strokeWidth="14" /><path d="M0 0 13 18 15 40M-1 0-8 20-21 37" strokeWidth="8.5" /><path d="M2 -31 16 -17 26 -13M0 -31-13 -18-15 -5" strokeWidth="6" />
  </g>
)

const FACES: Record<SignId, [string, ReactNode]> = {
  stop: ['Red octagon with the word stop', <><path d="M62 8h76l54 54v76l-54 54H62L8 138V62z" fill={RED} /><path d="M65 15h70l50 50v70l-50 50H65l-50-50V65z" fill="none" stroke={WHITE} strokeWidth="5" />{text(120, 56, 'STOP', WHITE)}</>],
  yield: ['White triangle with a red border, pointing down, with the word yield', <><path d="M14 22h172a8 8 0 0 1 7 12L107 184a8 8 0 0 1-14 0L7 34a8 8 0 0 1 7-12z" fill={RED} /><path d="M50 50h100L100 138z" fill={WHITE} />{text(74, 24, 'YIELD', RED)}</>],
  wrongway: ['Red rectangle with the words wrong way', <><rect x="6" y="42" width="188" height="116" rx="9" fill={RED} /><rect x="13" y="49" width="174" height="102" rx="5" fill="none" stroke={WHITE} strokeWidth="4" />{text(95, 42, 'WRONG', WHITE)}{text(138, 42, 'WAY', WHITE)}</>],
  nouturn: ['Red circle with a line through an arrow that turns around', <><rect x="10" y="10" width="180" height="180" rx="12" fill={WHITE} stroke="#b9bcc4" strokeWidth="2" />{line('M124 146V88a24 24 0 0 0-48 0v28', 15)}<path d="M53 110h46l-23 34z" fill={INK} /><path d="M46 46 154 154" stroke={RED} strokeWidth="13" /><circle cx="100" cy="100" r="76" fill="none" stroke={RED} strokeWidth="14" /></>],
  noturnred: ['White sign that says no turn on red', plate(<>{text(66, 38, 'NO')}{text(103, 38, 'TURN')}{text(136, 28, 'ON')}{text(171, 38, 'RED')}</>)],
  school: ['Yellow-green sign with five sides that shows two people walking', <><path d="M100 6 186 84v104H14V84z" fill="#c6e500" strokeLinejoin="round" stroke="#c6e500" strokeWidth="6" /><path d="M100 16 178 87v93H22V87z" fill="none" stroke={INK} strokeWidth="4" />{walker(72, 128, 0.98)}{walker(128, 134, 0.85)}</>],
  rail: ['Round yellow sign with an X and two letters R', <><circle cx="100" cy="100" r="92" fill={YELLOW} /><circle cx="100" cy="100" r="85" fill="none" stroke={INK} strokeWidth="4" /><path d="M42 42 158 158M158 42 42 158" stroke={INK} strokeWidth="15" />{text(119, 54, 'R', INK, 43)}{text(119, 54, 'R', INK, 157)}</>],
  walk: ['Yellow diamond that shows someone walking', diamond(walker(100, 105, 1.12))],
  signal: ['Yellow diamond that shows a traffic light', diamond(<><rect x="78" y="42" width="44" height="116" rx="9" fill={INK} /><circle cx="100" cy="63" r="14" fill="#e0232c" /><circle cx="100" cy="100" r="14" fill={YELLOW} /><circle cx="100" cy="137" r="14" fill="#1fa35b" /></>)],
  slippery: ['Yellow diamond that shows a car and winding tire tracks', diamond(<><g transform="rotate(-14 100 72)" fill={INK}><path d="M70 74l9-21a7 7 0 0 1 6-4h30a7 7 0 0 1 6 4l9 21v18H70z" /><rect x="72" y="86" width="13" height="16" rx="3" /><rect x="115" y="86" width="13" height="16" rx="3" /><path d="M82 70l5-13h26l5 13z" fill={YELLOW} /></g>{line('M84 108c18 12-14 22 2 34s-8 12-4 20M116 108c18 12-14 22 2 34s-8 12-4 20', 7)}</>)],
  twoway: ['Yellow diamond with one arrow up and one arrow down', diamond(<>{line('M78 72v78M122 128V50', 14)}<path d="M58 128h40l-20 30z" fill={INK} /><path d="M102 74h40l-20-32z" fill={INK} /></>)],
  merge: ['Yellow diamond with a side road that joins a straight arrow', diamond(<>{line('M92 160V70M124 152c0-28-32-24-32-54', 14)}<path d="M70 76h44L92 40z" fill={INK} /></>)],
  slow: ['Orange triangle with a dark red border', <><path d="M86 22h28l74 130-14 24H26l-14-24z" fill="#a3121b" /><path d="M100 52 154 148H46z" fill="#ff6a13" /></>],
  carpool: ['White sign with a diamond and the words carpool only', plate(<><rect x="39" y="19" width="122" height="62" rx="8" fill={INK} /><path d="M100 26 122 50 100 74 78 50z" fill="none" stroke={WHITE} strokeWidth="6" />{text(113, 20, 'CARPOOLS')}{text(142, 25, 'ONLY')}{text(168, 16, '2 OR MORE')}</>)],
}

export const RoadSign = ({ id }: { id: SignId }) => <svg className="road-sign" viewBox="0 0 200 200" role="img" aria-label={FACES[id][0]}>{FACES[id][1]}</svg>
