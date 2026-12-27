import type { Review } from './engine/world'

export const SCHOOL = {
  name: 'LA Driving School',
  phone: '(323) 238-0696',
  tel: '+13232380696',
  address: ['4368 Toland Way', 'Los Angeles, CA 90041'],
  map: 'https://www.google.com/maps/search/?api=1&query=4368+Toland+Way+Los+Angeles+CA+90041',
}

export const STEPS = [
  { title: 'We pick you up', text: 'Every plan includes pick up and drop off, so your first lesson starts at your own front door.' },
  { title: 'Learn the rules', text: 'Start in a supportive classroom with an expert instructor, then put what you learned into action on the road.' },
  { title: 'Drive real streets', text: 'Quiet residential blocks first, busy business districts next. Your instructor is beside you the whole way.' },
  { title: 'Reverse, park, read the signs', text: 'The part everyone worries about. Watch how it is done up ahead, then try it yourself on this page.' },
]

export const MANOEUVRE = [
  { title: 'Pull up alongside', text: 'Stop level with the car in front of the space.' },
  { title: 'Full lock, reverse slowly', text: 'Turn toward the curb and let the back of the car swing in.' },
  { title: 'Swap locks and straighten', text: 'Turn the other way as the nose clears the bumper ahead.' },
]

export const REVIEWS: Review[] = [
  { title: 'Life-changing experience', quote: 'Learning to drive here gave me the confidence I needed to hit the road and explore the world with freedom.', author: 'John Doe' },
  { title: 'Building confidence', quote: 'I finally feel at home on the road, thanks to the incredible guidance I received here.', author: 'Maria Garcia' },
  { title: 'Best decision', quote: 'They taught me to drive safely and confidently.', author: 'Pedro Santos' },
  { title: '5 stars', quote: 'Their patience made all the difference for me.', author: 'Jessica Sun' },
]

export type PlanId = 'motorcycle' | 'car' | 'commercial'
export const PLANS: { id: PlanId; name: string; price: number; monthly: number; text: string; extras: string[] }[] = [
  { id: 'motorcycle', name: 'Motorcycle', price: 399, monthly: 10, text: 'You pass a motorcycle written test and a riding skills test. Already have a driver’s license? You can add this to it at no additional cost.', extras: [] },
  { id: 'car', name: 'Driver’s license', price: 799, monthly: 20, text: 'The standard license for cars and light trucks. You pass a written test and a driving test, and you are typically 16 or older.', extras: ['Reversing, parking and traffic signs', 'Residential and business streets'] },
  { id: 'commercial', name: 'Commercial', price: 1599, monthly: 40, text: 'For trucks, buses and hazardous loads. You pass written and driving tests for the type of vehicle you want to drive.', extras: ['Reversing, parking and traffic signs', 'Residential and business streets'] },
]
export const INCLUDED = ['Intro to driving', 'A prescheduled DMV appointment', 'A vehicle for your DMV drive test', 'Pick up and drop off']

export const FAQ = [
  ['What are the requirements to enroll in driving school in Los Angeles?', 'You must be at least 16 years old and have a valid learner’s permit. If you’re under 18, you’ll need parental consent to begin lessons.'],
  ['How long does it take to complete the driving lessons?', 'It depends on where you start. On average it takes about 6 to 10 hours of instruction to become proficient.'],
  ['Can I take lessons if I already have a driver’s permit but no experience?', 'Yes. Your instructor tailors the lessons to your skill level, whether you’re a beginner or need a refresher before the driving test.'],
  ['How do I schedule my driving lessons?', 'Through this website, by calling our office, or by emailing us. Hours are flexible and include evenings and weekends.'],
  ['What should I bring to my driving lesson?', 'Your learner’s permit, a valid ID, and clothing and shoes you can drive in comfortably. A bottle of water is a good idea too.'],
  ['Do you offer lessons in automatic and manual cars?', 'Yes, both. Tell us which you prefer when you schedule your lesson.'],
  ['Can you help me prepare for the California driving test?', 'Yes. We offer practice tests, and your instructor will show you how to handle the exam with confidence.'],
  ['Do you offer any discounts or packages?', 'Yes. We offer discounted packages for multiple lessons, as well as referral discounts. See the prices above.'],
] as const
