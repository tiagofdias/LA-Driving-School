/**
 * The written test. The questions are ours. Every answer was checked against the California Driver's
 * Handbook on dmv.ca.gov in December 2026; `page` names the section it comes from.
 */
export type SignId = 'stop' | 'yield' | 'wrongway' | 'nouturn' | 'school' | 'rail' | 'walk' | 'signal' | 'slippery' | 'twoway' | 'merge' | 'noturnred' | 'slow' | 'carpool'
export interface Question { sign?: SignId; ask: string; /** The first one is right. */ answers: [string, string, string]; why: string; page: string }

export const HANDBOOK = 'https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/'

/** Length and pass mark of the car test, by age. */
export const AGES = {
  adult: { name: '18 or older', count: 36, pass: 30 },
  minor: { name: 'Under 18', count: 46, pass: 38 },
} as const
export type Age = keyof typeof AGES

const SIGNS = 'Navigating the Roads', LINES = 'Navigating the Roads', LAWS = 'Laws and Rules of the Road', SAFE = 'Safe Driving', DRUGS = 'Alcohol and Drugs', PERMIT = 'Getting an Instruction Permit', CRASH = 'Insurance Requirements and Collisions'

export const BANK: Question[] = [
  // Signs
  { sign: 'stop', ask: 'What do you do at this sign?', answers: ['Make a full stop before the crosswalk or limit line', 'Slow to a walking pace and roll through if nobody comes', 'Stop only if there is other traffic'], why: 'A red STOP sign means a full stop, before you enter the crosswalk or at the limit line.', page: SIGNS },
  { sign: 'yield', ask: 'You come to this sign. What does it tell you?', answers: ['Slow down and be ready to stop to let others go first', 'You have the right-of-way', 'Always make a full stop'], why: 'Yield means slow down and be ready to stop for vehicles, bicyclists and pedestrians.', page: SIGNS },
  { sign: 'wrongway', ask: 'You see this sign in front of you. What is happening?', answers: ['You are driving against traffic', 'The road ahead is closed for repairs', 'The lane ends soon'], why: 'WRONG WAY means you are on the wrong side. Pull over, and back out or turn around when it is safe.', page: SIGNS },
  { sign: 'nouturn', ask: 'What does this sign forbid?', answers: ['Turning around to drive the other way', 'Turning left into a side street', 'Changing lanes'], why: 'A red circle with a line through it forbids what it shows. Here that is a U-turn.', page: SIGNS },
  { sign: 'noturnred', ask: 'The light is red and you want to turn right. This sign is posted. What do you do?', answers: ['Wait for the green light', 'Stop, then turn when it is clear', 'Turn slowly without stopping'], why: 'You may turn right on red after a full stop, unless a NO TURN ON RED sign is posted.', page: LAWS },
  { sign: 'school', ask: 'What does a sign with this shape and picture mean?', answers: ['You are near a school', 'A playground is closed', 'Only pedestrians may use the road'], why: 'The five-sided sign means you are near a school. Drive slowly and stop for children in the crosswalk.', page: SIGNS },
  { sign: 'rail', ask: 'What does this round sign warn you about?', answers: ['A railroad crossing ahead', 'A roundabout ahead', 'A road that ends'], why: 'The round yellow sign with an X and RR stands before a railroad crossing. Look, listen, slow down and be ready to stop.', page: SIGNS },
  { sign: 'walk', ask: 'What does this yellow sign tell you?', answers: ['Pedestrians may cross here', 'Pedestrians are not allowed here', 'A hiking trail starts here'], why: 'Yellow diamonds warn about what is ahead. This one shows people crossing.', page: SIGNS },
  { sign: 'signal', ask: 'What is ahead when you see this sign?', answers: ['A traffic light', 'A railroad crossing', 'A one-way street'], why: 'The sign warns that a traffic light is ahead, so be ready to stop.', page: SIGNS },
  { sign: 'slippery', ask: 'What does this sign ask of you?', answers: ['Slow down, because the road is slippery when wet', 'Speed up, because the road is winding', 'Change lanes now'], why: 'The road gets slippery when wet. Slow down and brake gently.', page: SIGNS },
  { sign: 'twoway', ask: 'You leave a one-way street and see this sign. What should you expect?', answers: ['Traffic coming towards you', 'Two lanes in your direction', 'A divided highway'], why: 'The two arrows mean two-way traffic: from here on, vehicles come towards you.', page: SIGNS },
  { sign: 'merge', ask: 'What does this sign warn you about?', answers: ['Traffic joining from the side', 'A sharp right turn', 'The end of the freeway'], why: 'Another road joins yours. Make room and adjust your speed.', page: SIGNS },
  { sign: 'slow', ask: 'You see this orange triangle on the back of a vehicle. What does it mean?', answers: ['The vehicle moves slowly', 'The vehicle carries hazardous loads', 'The vehicle has broken down'], why: 'Slow-moving vehicles, such as farm tractors and road work vehicles, carry the orange and red triangle.', page: LAWS },
  { sign: 'carpool', ask: 'What does the diamond on a lane or sign stand for?', answers: ['A carpool lane', 'A lane for trucks only', 'A lane that ends'], why: 'The diamond marks a carpool lane. The sign says how many people must be in the car and at what hours.', page: SIGNS },

  // Lights and right-of-way
  { ask: 'A traffic light is flashing red. What do you do?', answers: ['Stop, then go when it is safe', 'Slow down and drive through', 'Wait until it turns green'], why: 'A flashing red light works like a STOP sign.', page: LAWS },
  { ask: 'A traffic light is flashing yellow. What do you do?', answers: ['Slow down and drive on with care', 'Stop and wait for green', 'Stop, then go when it is clear'], why: 'Flashing yellow means proceed with caution. You don’t need to stop.', page: LAWS },
  { ask: 'The traffic lights at an intersection are dark. How do you drive?', answers: ['As if there were STOP signs in all directions', 'As if your light were green', 'The bigger road goes first'], why: 'When the lights don’t work, stop as if there were STOP signs on all corners, then go when it is safe.', page: LAWS },
  { ask: 'You turn left on a flashing yellow arrow. Who goes first?', answers: ['Oncoming traffic', 'You do', 'Whoever is faster'], why: 'A flashing yellow arrow means your turn is not protected. Yield to oncoming traffic first.', page: LAWS },
  { ask: 'May you turn right on a solid red arrow?', answers: ['No. Wait for a green light or arrow', 'Yes, after a full stop', 'Yes, if no pedestrians are there'], why: 'A red arrow means do not turn. That is stricter than a round red light.', page: LAWS },
  { ask: 'When may you turn left on a red light?', answers: ['From a one-way street onto another one-way street, after a stop', 'Whenever no one is coming', 'Never'], why: 'Left on red is only allowed from a one-way street onto a one-way street, and only if no sign forbids it.', page: LINES },
  { ask: 'Two cars reach an intersection without signs or lights at the same time. Who goes first?', answers: ['The car on the right', 'The car on the left', 'The bigger car'], why: 'Whoever arrives first goes first. If you arrive together, yield to the one on your right.', page: LAWS },
  { ask: 'You come to the end of a road at a T-intersection without signs. Who has the right-of-way?', answers: ['Traffic on the through road', 'You, because you turn', 'Whoever honks first'], why: 'At a T-intersection, those on the through road have the right-of-way.', page: LAWS },
  { ask: 'How do you enter a roundabout?', answers: ['Yield to traffic already in it, then go in to the right', 'Stop in the middle and look around', 'Go in first, because others must wait'], why: 'Yield to traffic in the roundabout, enter to the right and drive counterclockwise without stopping.', page: LAWS },
  { ask: 'You miss your exit in a roundabout. What now?', answers: ['Go around again', 'Stop and back up', 'Turn around inside it'], why: 'Keep going around until you reach your exit again.', page: LAWS },
  { ask: 'Someone crosses the street where there is no marked crosswalk. What do you do?', answers: ['Slow down or stop and let them cross', 'Honk, because they must wait', 'Drive around them quickly'], why: 'Pedestrians have the right-of-way in marked and unmarked crosswalks. Use caution whenever someone crosses.', page: LAWS },
  { ask: 'A car has stopped at a crosswalk in the lane next to you. What do you do?', answers: ['Stop too. Someone may be crossing', 'Pass it on the free side', 'Honk so that it moves'], why: 'Never pass a vehicle stopped at a crosswalk. You may not see who is crossing.', page: LAWS },
  { ask: 'A person with a white cane wants to cross. Who has the right-of-way?', answers: ['The person with the cane, at all times', 'You, if your light is green', 'Whoever gets there first'], why: 'People with a white cane or a guide dog have the right-of-way at all times. Don’t honk, and don’t stop in the crosswalk.', page: LAWS },
  { ask: 'Two vehicles meet on a steep, narrow mountain road and neither can pass. Who backs up?', answers: ['The one going downhill', 'The one going uphill', 'The smaller one'], why: 'The vehicle going uphill has the right-of-way. The one going downhill backs up.', page: LAWS },
  { ask: 'An ambulance comes up behind you with siren and red lights. What do you do?', answers: ['Pull to the right edge of the road and stop', 'Drive faster to stay ahead', 'Stop right where you are'], why: 'Yield, drive to the right edge and stop until it has passed. In an intersection, drive through it first.', page: LAWS },
  { ask: 'How close may you follow a fire engine with its siren on?', answers: ['No closer than 300 feet', 'No closer than 50 feet', 'As close as you like, if you keep up'], why: 'It is against the law to follow within 300 feet of an emergency vehicle with its siren or lights on.', page: LAWS },
  { ask: 'A tow truck with flashing amber lights stands at the side of the freeway. What do you do?', answers: ['Move over a lane if it is safe, and slow down', 'Keep your speed and lane', 'Stop behind it'], why: 'Move over and slow down for stopped emergency, tow and road work vehicles with flashing lights.', page: LAWS },
  { ask: 'Your light turns green, but traffic is stuck on the other side of the intersection. What do you do?', answers: ['Wait until you can get all the way across', 'Drive in and wait in the middle', 'Go around on the left'], why: 'Don’t enter an intersection unless you can cross it completely before the light turns red.', page: LAWS },

  // Speed
  { ask: 'How fast may you drive in a residential district when no other limit is posted?', answers: ['25 mph', '35 mph', '40 mph'], why: 'The limit is 25 mph in residential and business districts unless a sign says otherwise.', page: LAWS },
  { ask: 'Children are outside near a school. What is the limit within 500 feet of it, if no other limit is posted?', answers: ['25 mph', '35 mph', '30 mph'], why: 'It is 25 mph while children are outside or crossing. Some school zones have a limit as low as 15 mph.', page: LAWS },
  { ask: 'What is the speed limit in an alley?', answers: ['15 mph', '25 mph', '20 mph'], why: 'The limit in an alley is 15 mph.', page: LAWS },
  { ask: 'You come to a blind intersection without STOP signs. How fast may you go?', answers: ['15 mph', '25 mph', '30 mph'], why: 'At a blind intersection the limit is 15 mph.', page: LAWS },
  { ask: 'You can’t see the railroad tracks for 400 feet to both sides, and there are no gates or signals. How fast may you go within 100 feet of them?', answers: ['15 mph', '30 mph', '25 mph'], why: 'The limit is 15 mph until you can see 400 feet in both directions.', page: LAWS },
  { ask: 'What is the top speed on a two-lane undivided highway, unless posted otherwise?', answers: ['55 mph', '65 mph', '70 mph'], why: 'It is 55 mph on a two-lane undivided highway. Most other California highways allow 65 mph.', page: SAFE },
  { ask: 'A bus has stopped at a safety zone. How fast may you pass it?', answers: ['10 mph at most', '25 mph at most', '15 mph at most'], why: 'You may pass at no more than 10 mph.', page: LAWS },
  { ask: 'The road is wet. By how much should you slow down?', answers: ['5 to 10 mph', 'Not at all below 35 mph', '1 to 2 mph'], why: 'Slow down by 5 to 10 mph on a wet road, by half on packed snow, and to no more than 5 mph on ice.', page: SAFE },

  // Lines and lanes
  { ask: 'What do two solid yellow lines in the middle of the road mean?', answers: ['No passing in either direction', 'Passing is allowed when it is clear', 'All traffic goes the same way'], why: 'Don’t pass over double solid yellow lines.', page: LINES },
  { ask: 'The yellow line on your side is broken. May you pass?', answers: ['Yes, when it is safe', 'No, never', 'Only behind a truck'], why: 'You may pass if the broken line is next to your lane, and only when it is safe.', page: LINES },
  { ask: 'Two sets of double yellow lines are two feet or more apart. What are they?', answers: ['A barrier you may not cross', 'A lane for left turns', 'A place to make U-turns'], why: 'They count as a barrier. Don’t drive on or over them, or turn across them.', page: LINES },
  { ask: 'How far may you drive in a center left turn lane?', answers: ['200 feet', '500 feet', 'Until the next light'], why: 'You may drive only 200 feet in a center left turn lane.', page: LINES },
  { ask: 'May you change lanes over double solid white lines?', answers: ['No, never', 'Yes, with your signal on', 'Yes, to pass a slower car'], why: 'Double solid white lines are a lane barrier. Wait for a single broken line.', page: LINES },
  { ask: 'What does a row of solid white triangles across your lane mean?', answers: ['Yield here', 'Speed bump', 'Stop for five seconds'], why: 'White triangles are a yield line. They point towards you.', page: LINES },
  { ask: 'You turn right across a bike lane. When may you drive into it?', answers: ['Within 200 feet of the turn', 'Within 500 feet of the turn', 'Never'], why: 'Enter the bike lane no more than 200 feet before the turn, after checking for bicyclists.', page: LINES },
  { ask: 'How long before a turn should you start to signal?', answers: ['About 100 feet', 'About 20 feet', 'Once you start turning'], why: 'Start signaling about 100 feet before the turn.', page: LINES },
  { ask: 'Where is a U-turn legal?', answers: ['Across a double yellow line, when it is safe and no sign forbids it', 'On a railroad crossing', 'In front of a fire station'], why: 'You may make a U-turn across a double yellow line. It is illegal at railroad crossings and in front of fire stations.', page: LINES },
  { ask: 'You want to make a U-turn in a residential district. How far away must approaching vehicles be?', answers: ['At least 200 feet', 'At least 50 feet', 'At least 100 feet'], why: 'It is legal if no vehicle is approaching within 200 feet.', page: LINES },

  // Parking
  { ask: 'How close to the curb must you be when you park parallel?', answers: ['Within 18 inches', 'Within 3 feet', 'Within 24 inches'], why: 'Your wheels must be within 18 inches of the curb.', page: LINES },
  { ask: 'How far from a fire hydrant must you park?', answers: ['15 feet', '5 feet', '10 feet'], why: 'Never park within 15 feet of a fire hydrant.', page: LINES },
  { ask: 'There is no red paint at a crosswalk. How close to it may you park?', answers: ['20 feet, painted or not', 'Right up to it', '5 feet'], why: 'California keeps 20 feet before every crosswalk clear, marked or unmarked, so that people can be seen.', page: LINES },
  { ask: 'What does a red curb mean?', answers: ['No stopping, standing or parking', 'Parking for ten minutes', 'Loading only'], why: 'Red means no stopping, standing or parking.', page: LINES },
  { ask: 'What may you do at a white curb?', answers: ['Stop to pick up or drop off passengers', 'Park for up to an hour', 'Unload furniture'], why: 'White is for picking up and dropping off passengers.', page: LINES },
  { ask: 'What does a green curb mean?', answers: ['Parking for a limited time', 'Free parking all day', 'Electric cars only'], why: 'Green allows parking for a limited time. Look for the time on a sign or on the curb.', page: LINES },
  { ask: 'You park facing downhill next to a curb. Where do your front wheels point?', answers: ['Into the curb', 'Away from the curb', 'Straight ahead'], why: 'Downhill, turn the wheels into the curb, so the curb stops the car if the brakes fail.', page: LINES },
  { ask: 'You park facing uphill next to a curb. Where do your front wheels point?', answers: ['Away from the curb', 'Into the curb', 'Straight ahead'], why: 'Uphill, turn them away from the curb and let the car roll back until the wheel gently touches it.', page: LINES },

  // Sharing the road
  { ask: 'A school bus stops ahead with flashing red lights, on a two-lane road. What do you do?', answers: ['Stop, from either direction, until the lights stop', 'Stop only if you are behind the bus', 'Pass slowly'], why: 'Stop until the children are across and the lights are off. Passing can cost up to $1,000 and your license for a year.', page: LAWS },
  { ask: 'You can’t change lanes to pass a bicyclist. How much room must you leave?', answers: ['At least 3 feet', 'At least 1 foot', 'At least 2 feet'], why: 'Leave at least three feet. If you can’t, wait behind until you can.', page: LAWS },
  { ask: 'How far from the nearest railroad track do you stop?', answers: ['At least 15 feet', 'At least 5 feet', 'At least 50 feet'], why: 'Stop at least 15 feet from the nearest track. Trains are wider than the rails.', page: LAWS },
  { ask: 'How far ahead should you look while driving?', answers: ['At least 10 seconds', 'Just the car in front', 'At least 3 seconds'], why: 'Scan the road at least 10 seconds ahead of your car, so you have time to react.', page: SAFE },
  { ask: 'Your car starts to slide on standing water. What should you not do?', answers: ['Use the brakes', 'Slow down gradually', 'Hold the wheel steady'], why: 'When you hydroplane, slow down gradually. Don’t use the brakes.', page: SAFE },
  { ask: 'A tire blows out. What do you do first?', answers: ['Hold the steering wheel with both hands', 'Brake as hard as you can', 'Turn towards the shoulder at once'], why: 'Hold the wheel tightly with both hands, steer straight and let the car slow down.', page: SAFE },
  { ask: 'It is foggy during the day. Which lights do you use?', answers: ['Low beams', 'High beams', 'Parking lights'], why: 'Low beams. High beams light up the fog and blind you.', page: SAFE },

  // People in the car, alcohol, papers
  { ask: 'A driver is 17. When may they answer a call or text while driving?', answers: ['Only in an emergency', 'With a hands-free set', 'At a red light'], why: 'Drivers under 18 may not use a phone or other wireless device at all, except for an emergency call.', page: SAFE },
  { ask: 'Your passenger is 15 and not wearing a seat belt. Who can get the ticket?', answers: ['You, the driver', 'The passenger', 'Nobody'], why: 'If a passenger under 16 is not belted, the driver can get the ticket.', page: SAFE },
  { ask: 'Your child is 6 years old and 4 feet tall. Where do they ride?', answers: ['In the back, in a child seat or booster', 'In front, with a seat belt', 'Anywhere, with a seat belt'], why: 'Children under 8, or shorter than 4 feet 9 inches, ride in a child restraint in the back seat.', page: SAFE },
  { ask: 'You are over 21. From what blood alcohol level is it illegal to drive?', answers: ['0.08%', '0.10%', '0.15%'], why: 'It is illegal at 0.08% or higher. You can be arrested below that if you are impaired.', page: DRUGS },
  { ask: 'You are under 21. From what blood alcohol level is it illegal to drive?', answers: ['0.01%', '0.05%', '0.08%'], why: 'Under 21 the limit is 0.01%, which is practically nothing.', page: DRUGS },
  { ask: 'Where do you carry a bottle of wine that has been opened?', answers: ['In the trunk', 'In the glove box', 'Under the front seat'], why: 'An open container belongs in the trunk. The glove box is not allowed either.', page: DRUGS },
  { ask: 'You crash and there is more than $1,000 of damage. How soon do you report it to the DMV?', answers: ['Within 10 days', 'Within 30 days', 'Only if the police ask'], why: 'Report it within 10 days with form SR 1, also when anyone is hurt or killed.', page: CRASH },
  { ask: 'You are 16 and have had your license for two months. When may you not drive alone?', answers: ['Between 11 p.m. and 5 a.m.', 'After sunset', 'On freeways'], why: 'During the first 12 months, no driving between 11 p.m. and 5 a.m. without a parent, guardian or licensed driver of 25 or older.', page: PERMIT },
  { ask: 'How many hours of practice does a driver under 18 need before the driving test?', answers: ['50, with 10 of them at night', '20, with 5 of them at night', '100, all by day'], why: 'It takes 50 hours with a licensed driver who is at least 25, and ten of them at night.', page: PERMIT },
]

/** One question on the sheet, with its answers in the order they are printed. */
export interface Printed { q: Question; order: number[] }

const shuffle = <T,>(list: readonly T[]) => {
  const a = [...list]
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] }
  return a
}
let last = new Set<Question>()
/** A new sheet every time. Questions from the sheet before come up last. */
export function draw(age: Age): Printed[] {
  const { count } = AGES[age], fresh = shuffle(BANK.filter((q) => !last.has(q))), seen = shuffle(BANK.filter((q) => last.has(q)))
  const signs = [...fresh, ...seen].filter((q) => q.sign).slice(0, Math.round(count / 5)), rest = [...fresh, ...seen].filter((q) => !q.sign).slice(0, count - signs.length)
  const picked = shuffle([...signs, ...rest])
  last = new Set(picked)
  return picked.map((q) => ({ q, order: shuffle([0, 1, 2]) }))
}

/** A sheet someone is working on. A mark is the number of the answer, and 0 is right. */
export interface Sheet { age: Age; paper: Printed[]; marks: (number | null)[]; at: number; done: boolean }
export const rightOn = (s: Sheet) => s.marks.filter((m) => m === 0).length
export const passed = (s: Sheet) => rightOn(s) >= AGES[s.age].pass
