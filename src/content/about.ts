// The story, promises and list of work come from the company's own brochure and flyer (in the Works gallery) and its FAQs.
// Spelling and grammar tidied, facts unchanged.
import type { ImageName } from '@/lib/images'

export const story = [
  {
    when: '2017',
    text: [
      'Early versions of Aashaar Trading and Services, known as Quest Home Solutions, were introduced in 2017.',
      'It was launched with one main goal: to fulfil the dreams of customers who want their houses painted in the most perfect manner and with the highest quality.',
    ],
  },
  {
    when: 'Towards interiors',
    text: [
      'Looking at our painting service, and as per our customers’ requirements, our journey towards interior solutions began.',
    ],
  },
  {
    when: 'Today',
    text: [
      'Now we are into full-time interior design and home decor, with an effort to bring the correct method and true quality of interior work and painting service to our customers.',
      'We have satisfied nearly 200 clients through our efficient guidance and service.',
    ],
  },
]

/** How a wall is prepared and painted, in the order given in the FAQs. */
export const wallSteps: [title: string, text: string][] = [
  ['Cover and mask', 'Surfaces, furniture and fittings that won’t be painted are covered first.'],
  ['Treat cracks', 'Cracks in the surface are treated.'],
  ['Fill', 'The treated areas are filled.'],
  ['Sand', 'The wall is sanded.'],
  ['Spot putty', 'Applied only where it is necessary.'],
  ['Prime', 'The surface is primed.'],
  ['Paint', 'The paint coat goes on.'],
]

export const promises: [title: string, text: string][] = [
  ['1-year service warranty', 'For the work done, along with the product warranty from the manufacturer.'],
  ['A site in charge', 'Every site is led by a site in charge, with regular supervision.'],
  ['Open measurements', 'We are transparent about how the work is measured.'],
  ['Insured team', 'Our team members are covered with insurance.'],
  ['Trained people', 'Trained painters, and trained carpenters for quality interior finishes.'],
  ['Care before painting', 'Areas that won’t be painted are looked after before the work begins.'],
  ['Leading brands', 'We deal with most of the leading brands, such as Asian Paints and Dr. Fixit.'],
  ['Eco-friendly paints', 'All the painting products we offer are eco-friendly and green assured.'],
]

/** Everything on the brochure's list. `art` is drawn, for work there is no photo of yet. */
export const range: { t: string; href: string; img?: ImageName; art?: 'concrete' | 'court'; focus?: string }[] = [
  { t: 'Residential and commercial painting', href: '/services#interior-exterior', img: 'green-room' },
  { t: 'Interior design and works', href: '/services#interior-exterior', img: 'salon' },
  { t: 'Wood polish and PU finishes', href: '/services#wooden-surface', img: 'door-after' },
  { t: 'Terrace waterproofing', href: '/services#waterproofing', img: 'water-crew' },
  { t: 'Wallpaper and wall coverings', href: '/services#wallpaper', img: 'wallpaper-hands' },
  { t: 'Micro topping and concrete texture', href: '/contact#quote', art: 'concrete' },
  { t: 'Sports flooring', href: '/contact#quote', art: 'court' },
  { t: 'Adhesive tapes and masking films', href: '/#products', img: 'product-pair' },
]

/** The part of each review that is marked, word for word, in the order of `testimonials` in home.ts. */
export const highlights = [
  'delivered a fully finished house at a perfect given time',
  'highly skilled and professional',
  'very clean and output is excellent',
  'excellent ideas and suggestions',
  'Timely delivery without any delay',
]

/** The client's own words, exactly. The second value of a pair is marked in paint. */
export const belief: [plain: string, marked: string][] = [
  ['At Aashaar Painting, our work is built on', 'more than paint.'],
  ['It’s built on', 'process,'],
  ['', 'accountability,'],
  ['and a commitment to', 'doing things the right way'],
  ['from start to finish.', ''],
]

export const values: [title: string, text: string, icon: string][] = [
  [
    'We keep our word',
    'We know how crucial it is to stay true to deadlines and keep our word to clients.',
    'M5 6.5h14V20H5ZM5 10.5h14M8.5 4v4M15.5 4v4M9 15l2.2 2.2L15.5 13',
  ],
  [
    'We take responsibility',
    'Our people are accountable for their work, and ready to deal with any issue or concern.',
    'M12 3.5 19 6v5.5c0 4.6-3 7.6-7 9-4-1.4-7-4.4-7-9V6ZM9 11.8l2.2 2.2 4-4.2',
  ],
  [
    'We listen',
    'Each customer’s desires and demands are their own. We start with yours.',
    'M4.5 5h15v11H12l-4.5 4v-4h-3ZM8.5 9h7M8.5 12h4.5',
  ],
  [
    'We share what we know',
    'Our experts guide you to the right paint, finish and colour for your project.',
    'M9.5 17.5h5M10 20.5h4M12 3.5a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2v1h5v-1c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3.5Z',
  ],
]
