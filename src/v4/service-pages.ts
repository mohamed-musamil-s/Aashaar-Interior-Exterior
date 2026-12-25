// What each service page shows. The words come from src/content; only the grouping is decided here.
import { faqs } from '@/content/contact'
import { finishes, paints, wallpaper, walls, waterproof, type Pair } from '@/content/services'
import type { ImageName } from '@/lib/images'
import type { ServiceName } from '@/lib/routes'

type Shot = { name: ImageName; alt: string }
type Group = {
  title: string
  intro?: string
  /** Title, text and, for some, where it is used */
  items: readonly (readonly [title: string, text: string, usedOn?: string])[]
  /** `cards` for a few longer points, `questions` for a long list that opens one by one */
  look: 'cards' | 'questions'
  note?: string
}
export type ServicePageContent = {
  photo: Shot
  facts: Pair[]
  overview: string[]
  groups: Group[]
  /** A picture that explains something, beside a few words */
  figure?: { title: string; text: string; photo: Shot; caption?: string; ask?: boolean }
  /** Before and after photos of our own jobs */
  compare?: { title: string; before: Shot; after: Shot }[]
  /** Photos of our own jobs */
  shots?: Shot[]
  /** One wide picture that does not show a job of ours */
  picture?: Shot
  questions: [string, string][]
}

const warranty: Pair = ['Warranty', '1 year on the work done, plus the maker’s warranty on products']
/** Finds questions by a word in them, so the list in content/contact.ts can change its order. */
const ask = (...words: string[]) =>
  words.map((word) => {
    const found = faqs.find(([question]) => question.includes(word))
    if (!found) throw new Error(`No question in content/contact.ts contains "${word}"`)
    return found
  })

export const servicePages: Record<ServiceName, ServicePageContent> = {
  'Painting Service': {
    photo: { name: 'interior', alt: 'Living room with white walls, a large plant and wooden furniture' },
    facts: [
      ['Paints', 'Latex, emulsion, oil-base and PU ranges, among others'],
      ['Brands', 'Most of the leading ones, such as Asian Paints and Dr. Fixit'],
      ['Typical time', '2 to 3 weeks for the inside of a 1000 sq ft house'],
      warranty,
    ],
    overview: [
      'Painting is an excellent way to revitalise your home, but choosing the right type of paint is crucial. Two categories dominate the market, each with its own characteristics, applications and considerations.',
      'Choosing the best product and technique for your walls means weighing surface texture, target finish, reliability and personal preference.',
    ],
    groups: [
      { title: paints.water.t, intro: paints.water.d, items: paints.water.p, look: 'cards' },
      { title: paints.oil.t, intro: paints.oil.d, items: paints.oil.p, look: 'cards' },
      { title: 'Paint varieties for walls', items: walls.materials, look: 'cards' },
      {
        title: 'Ways to apply it',
        items: walls.methods,
        look: 'cards',
        note: 'Cleaning the walls, patching any flaws and applying an appropriate primer are crucial steps before painting.',
      },
    ],
    figure: {
      title: 'Still uncertain?',
      text: 'Both have their own advantages. The choice depends on the needs of your project, the surface you’re painting and your personal preferences. Our experts can guide you to the ideal paint for your project.',
      photo: {
        name: 'paint-types',
        alt: 'Chart of interior wall paints. Water based: cement paint, dry distemper, oil bound distemper, acrylic distemper, emulsion paint, plastic emulsion paint. Oil based: oil paint, luster paint, enamel paint, synthetic enamel paint.',
      },
      ask: true,
    },
    shots: [
      { name: 'green-room', alt: 'Hall painted green and cream by Aashaar' },
      { name: 'painter', alt: 'Painter on a ladder in a half-prepared orange and yellow room' },
      { name: 'salon', alt: 'Black and white salon interior completed by Aashaar' },
    ],
    questions: ask('What type of paint', 'How long', 'How do you prepare', 'eco-friendly', 'cost'),
  },
  'Wood Polishing': {
    photo: { name: 'wood', alt: 'Three photos of wood being oiled, brushed and polished' },
    facts: [
      ['Finishes', 'Ten, from stain and wax to polyurethane and epoxy'],
      ['Done so far on', 'Doors, drawers, slabs and wardrobes'],
      ['Process', 'Depends on the type of wood'],
      warranty,
    ],
    overview: ['Stain, varnish, lacquer, PU and wax finishes that bring out the natural grain.'],
    groups: [{ title: 'Ten finishes for wood', items: finishes, look: 'questions' }],
    compare: [
      {
        title: 'Carved flower door',
        before: { name: 'carved-before', alt: 'Carved door in pale raw wood' },
        after: { name: 'carved-after', alt: 'The carved door after polishing' },
      },
      {
        title: 'Panelled front door',
        before: { name: 'door-before', alt: 'Front door in pale raw wood' },
        after: { name: 'door-after', alt: 'The same door polished to a deep teak finish' },
      },
    ],
    questions: ask('How do you prepare', 'warranty', 'cost'),
  },
  'Water Proofing': {
    photo: { name: 'water', alt: 'Roller spreading white waterproof coating across a roof' },
    facts: [
      ['Where', 'Roofs, basements, balconies and walls'],
      ['Methods', 'Six, chosen to suit the structure'],
      ['Products', 'Leading brands, and our own waterproofing chemicals'],
      warranty,
    ],
    overview: [
      'Membranes and coatings for roofs, basements, balconies and walls.',
      'For effective and lasting protection, it is important to choose the method and materials that suit the specific structure and its requirements.',
    ],
    groups: [{ title: 'Six ways to keep water out', items: waterproof, look: 'cards' }],
    compare: [
      {
        title: 'Open terrace',
        before: { name: 'terrace-before', alt: 'Terrace with worn red tiles' },
        after: { name: 'terrace-after', alt: 'The terrace after a pale protective coating' },
      },
      {
        title: 'Flat roof',
        before: { name: 'roof-before', alt: 'Roof covered in dark stains' },
        after: { name: 'roof-after', alt: 'The roof after white waterproof coating' },
      },
    ],
    questions: ask('warranty', 'What type of paint', 'cost'),
  },
  'Interior Works': {
    photo: { name: 'salon', alt: 'Black and white salon interior completed by Aashaar' },
    facts: [
      ['Includes', 'Interior design and development'],
      ['Colour advice', 'Help choosing colours that suit each room'],
      ['On site', 'A site in charge, with regular supervision'],
      warranty,
    ],
    overview: [
      'Interior design and development, with help choosing colours that suit each room.',
      'We are into full-time interior design and home decor, with an effort to bring the correct method and true quality of interior work to our customers.',
    ],
    groups: [],
    figure: {
      title: 'Picking the ideal colour',
      text: 'We assist you in picking the ideal colour, a crucial phase in every painting project. It should blend with the whole room while enhancing the colours already there. Before the final choice, try a broad range of colours and look at them in the light.',
      photo: {
        name: 'colour-rooms',
        alt: 'Nine drawings of one room showing how darker walls, ceilings and floors can expand, stretch, close, highlight, decrease, elongate, lower or shorten the space',
      },
      caption: 'How the placement of a darker shade changes a room',
    },
    shots: [
      { name: 'video-1', alt: 'Bedroom with long curtains and a wooden bench' },
      { name: 'wardrobe', alt: 'Fitted wardrobe with glossy green doors' },
      { name: 'video-2', alt: 'Dining area seen past a wooden partition' },
    ],
    questions: ask('additional services', 'cost', 'insurance'),
  },
  Wallpaper: {
    photo: { name: 'wallpaper', alt: 'Wallpaper sample panels standing side by side' },
    facts: [
      ['Materials', 'Paper, vinyl, grasscloth and fabric'],
      ['Installed', 'By hand'],
      ['Good for', 'Changing the look of a space, and covering flaws'],
      warranty,
    ],
    overview: [
      'Wallpaper is a versatile and cost-effective way to add style to your home. It can change the look of a space, cover flaws, and add colour and texture, in a wide range of motifs to complement your interior.',
    ],
    groups: [
      { title: 'Pattern, colour and texture', items: wallpaper, look: 'cards' },
      {
        title: 'Before you choose',
        items: [
          [
            'On design',
            'Use bold colours and geometric patterns for a trendy look, or muted colours and floral designs for a traditional one.',
          ],
          [
            'On installation',
            'It is possible to do it yourself with the correct tools and guidance, but hiring an expert ensures an accurate result.',
          ],
        ],
        look: 'cards',
      },
    ],
    picture: { name: 'wallpaper-hands', alt: 'Hands applying a striped wallpaper' },
    questions: ask('additional services', 'warranty', 'cost'),
  },
  'Carpenter Work': {
    photo: { name: 'wardrobe', alt: 'Fitted wardrobe with glossy green doors' },
    facts: [
      ['Makes', 'Wardrobes, doors and quality interior finishes'],
      ['Team', 'Trained carpenters, covered with insurance'],
      ['On site', 'A site in charge, with regular supervision'],
      warranty,
    ],
    overview: [
      'Trained carpenters for wardrobes, doors and quality interior finishes.',
      'We polish wood too, in ten finishes, from stain and wax to polyurethane and epoxy.',
    ],
    groups: [],
    shots: [
      { name: 'video-2', alt: 'Dining area seen past a wooden partition' },
      { name: 'video-1', alt: 'Bedroom with long curtains and a wooden bench' },
    ],
    questions: ask('insurance', 'additional services', 'cost'),
  },
}
