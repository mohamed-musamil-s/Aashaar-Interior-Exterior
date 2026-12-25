import { page } from '@/lib/routes'
// Words are taken from aashaar.in; spelling and grammar tidied, facts unchanged.
import type { ImageName } from '@/lib/images'

export const heroSlides = [
  {
    img: 'hero-interior',
    label: 'Interior & Exterior',
    href: page('/services#interior-exterior'),
    alt: 'Bright living room with white painted walls, plants and wooden furniture',
  },
  {
    img: 'hero-wood',
    label: 'Wooden Surface',
    href: page('/services#wooden-surface'),
    alt: 'Front door polished to a deep teak finish by Aashaar',
  },
  {
    img: 'hero-water',
    label: 'Waterproofing',
    href: page('/services#waterproofing'),
    alt: 'Worker rolling a waterproof coating over a flat roof',
  },
  {
    img: 'hero-wallpaper',
    label: 'Wallpaper',
    href: page('/services#wallpaper'),
    alt: 'Hands smoothing striped wallpaper onto a wall',
  },
] satisfies { img: ImageName; [key: string]: unknown }[]

export const services = [
  {
    t: 'Painting Service',
    d: 'Water-based and oil-based paints for walls, ceilings, trim, wood and metal, inside and out.',
    img: 'green-room',
    href: page('/services#types-of-paints'),
    alt: 'Hall painted green and cream by Aashaar',
  },
  {
    t: 'Wood Polishing',
    d: 'Stain, varnish, lacquer, PU and wax finishes that bring out the natural grain.',
    img: 'wood',
    href: page('/services#wooden-surface'),
    alt: 'Wood being stained, brushed and polished by hand',
  },
  {
    t: 'Water Proofing',
    d: 'Membranes and coatings for roofs, basements, balconies and walls.',
    img: 'water',
    href: page('/services#waterproofing'),
    alt: 'Roller spreading a white waterproof coating',
  },
  {
    t: 'Interior Works',
    d: 'Interior design and development, with help choosing colours that suit each room.',
    img: 'interior',
    href: page('/services#interior-exterior'),
    alt: 'Finished living room with plants and wooden furniture',
  },
  {
    t: 'Wallpaper',
    d: 'Paper, vinyl, grasscloth and fabric wallpaper, installed by hand.',
    img: 'wallpaper',
    href: page('/services#wallpaper'),
    alt: 'Wallpaper sample panels in green, terracotta and grey',
  },
  {
    t: 'Carpenter Work',
    d: 'Trained carpenters for wardrobes, doors and quality interior finishes.',
    img: 'wardrobe',
    href: page('/services#interior-exterior'),
    alt: 'Fitted wardrobe with glossy green doors',
  },
] satisfies { img: ImageName; [key: string]: unknown }[]

/** The About text in three chapters, in the order it is told. */
/** The client's own account, word for word apart from "advise", now "advice". */
export const aboutStory = [
  {
    when: '2017',
    text: [
      'Early versions of Aashaar Trading and Services, known as Quest Home Solutions, were introduced in 2017.',
      'As it initially started, its sole focus was on providing services to customers who wished to paint their homes precisely and to the greatest standards.',
    ],
    img: 'painter',
    alt: 'Painter on a ladder in a half-prepared orange and yellow room',
  },
  {
    when: 'More than paint',
    text: [
      'When it became clearer that this was not a primary objective, it started to concentrate on interior design and development, and the intention to provide consumers with painting services that were of genuine quality and performed according to the right procedures.',
      'In addition, the dependence on interior design started earlier.',
    ],
    img: 'room-pink',
    alt: 'Pale pink room with a hanging lamp, a leafy plant and a sofa',
  },
  {
    when: 'Today',
    text: ['As a result, we have currently offered effective advice and painting service to nearly 200 clients.'],
    img: 'salon',
    alt: 'Black and white salon interior completed by Aashaar',
  },
] satisfies { when: string; text: string[]; img: ImageName; alt: string }[]

/** Coats of paint that fill the years of experience, one after another, in the site's own colours. */
export const yearCoats = ['coat-1', 'coat-2', 'coat-3'] satisfies ImageName[]

/** Brand colours the visitor can roll onto the 3D room. */
export const wallColours = [
  { name: 'Blue', value: '#2a62ab' },
  { name: 'Amber', value: '#f5a930' },
  { name: 'Navy', value: '#11284b' },
  { name: 'Soft blue', value: '#c9d9ec' },
]

/** Vision and Mission, split into phrases that light up one by one. */
export const visionMission = [
  {
    title: 'Vision',
    phrases: [
      'Providing top-tier painting and interior services,',
      'marked by impeccable quality',
      'and a seamless follow-up,',
      'is the true aspiration of Aashaar Painting Services.',
    ],
  },
  {
    title: 'Mission',
    phrases: [
      'To deliver a delightful service',
      'and a pleasant experience to each and every customer,',
      'by meticulously keeping to all the crucial service benchmarks.',
    ],
  },
]

export type Reason = { t: string; before?: ImageName; img: ImageName; alt: string; lead: string; points: [string, string][] }

export const why: Reason[] = [
  {
    t: 'Security',
    img: 'covered',
    alt: 'Sofa wrapped in protective film before painting',
    lead: 'Aashaar’s secure painting service offers customers peace of mind through rigorous safety measures and encrypted communication channels.',
    points: [
      [
        'Knowledge and expertise',
        'Our workforce is competent and versed in each specialised sector. They have the abilities and background to complete specific tasks correctly and promptly, which minimises the errors and pitfalls that come with someone who lacks the needed competency.',
      ],
      [
        'Safety protocols and laws',
        'Our experts are familiar with industry safety protocols and policies. They understand the risks of their work and take the right measures to keep themselves and their clients comfortable.',
      ],
    ],
  },
  {
    t: 'Quality',
    before: 'carved-before',
    img: 'carved-after',
    alt: 'Carved wooden door after polishing',
    lead: 'Our team is dedicated to providing trustworthy and on-time service.',
    points: [
      [
        'Expertise',
        'We have the training and experience needed to produce outstanding results, offer insightful analysis and provide solutions.',
      ],
      ['Reliability', 'We are aware of how crucial it is to stay true to deadlines and keep our word to clients.'],
      [
        'Accountability',
        'Our people are accountable for their performance and responsible for its outcomes. We are committed to results that meet or exceed expectations, and ready to deal with any issue or concern.',
      ],
      ['Customization', 'Each customer’s desires and demands are their own, and can differ from one another.'],
    ],
  },
  {
    t: 'Efficiency',
    img: 'water-crew',
    alt: 'Two workers coating a roof together',
    lead: 'A painting service’s productivity depends on the complexity and scope of the job, the painter’s expertise and experience, and the materials and equipment used.',
    points: [
      [
        'Training',
        'With their professional training and experience, our painters carry out their task effortlessly and effectively.',
      ],
      ['Technique', 'They have the skill to prepare surfaces efficiently, apply paint evenly and deliver a high-quality finish.'],
      [
        'Teamwork',
        'We tend to employ many painters on a job, so the work can be divided and controlled, which further boosts productivity.',
      ],
    ],
  },
]

export const products = [
  {
    t: 'Aashbond self adhesive masking tape',
    s: '24 mm × 20 m',
    img: 'product-tape',
    tag: 'Adhesive tapes',
    alt: 'Two rolls of cream Aashbond masking tape',
  },
  {
    t: 'Aashbond self adhesive pre-taped masking film',
    s: '2400 mm × 20 m',
    img: 'product-film',
    tag: 'Adhesive tapes',
    alt: 'Roll of clear masking film with an orange cap',
  },
  {
    t: 'Aashbond masking films',
    s: 'Shown in branded packs',
    img: 'product-pair',
    tag: 'Adhesive tapes',
    alt: 'Two packed rolls of Aashaar Aashbond film',
  },
  {
    t: 'Aashbond masking tape pack',
    s: 'Shown in branded pack',
    img: 'product-roll',
    tag: 'Adhesive tapes',
    alt: 'Stack of tape with the Aashaar Aashbond label',
  },
] satisfies { img: ImageName; [key: string]: unknown }[]

export const benefits: Record<'expertise' | 'time' | 'resources' | 'scale', [title: string, text: string]> = {
  expertise: [
    'Expertise and experience',
    'Professional companies are well trained and have the competencies to manage complex duties efficiently. They bring experience in the industries they excel in.',
  ],
  time: [
    'Save time and money',
    'Hiring a professional saves time and money. You have more time for the other important parts of your work, while the job is done efficiently and accurately.',
  ],
  resources: [
    'Access to resources',
    'Expert service providers have state-of-the-art tools, materials and technology that consumers cannot buy. These help you stay up to date while producing results of the highest calibre.',
  ],
  scale: [
    'Scalability and flexibility',
    'Professional service providers can expand their workloads with ease, with systems that can manage increasing demand.',
  ],
}

/** Tools and materials on the turning ring. */
export const materials = [
  { img: 'work-products-2', alt: 'Paint tin, brushes, rollers and a fan of shade cards on a shelf' },
  { img: 'product-tape', alt: 'Two rolls of cream masking tape' },
  { img: 'wallpaper', alt: 'Wallpaper sample panels in green, terracotta and grey' },
  { img: 'product-pair', alt: 'Two packed rolls of Aashaar Aashbond film' },
  { img: 'water', alt: 'Roller spreading a white waterproof coating' },
  { img: 'product-film', alt: 'Roll of clear masking film with an orange cap' },
  { img: 'wood', alt: 'Wood being stained, brushed and polished by hand' },
  { img: 'product-roll', alt: 'Stack of tape with the Aashaar Aashbond label' },
] satisfies { img: ImageName; alt: string }[]

/** Finished projects. The first fills the wall, then the others join it. */
export const projectWall = [
  { img: 'green-room', alt: 'Hall painted green and cream by Aashaar' },
  { img: 'wardrobe', alt: 'Fitted wardrobe with glossy green doors' },
  { img: 'door-after', alt: 'Panelled front door after polishing' },
  { img: 'salon', alt: 'Black and white salon interior' },
  { img: 'carved-after', alt: 'Carved wooden door after polishing' },
  { img: 'video-1', alt: 'Bedroom with long curtains and a wooden bench' },
  { img: 'terrace-after', alt: 'Terrace after a pale protective coating' },
  { img: 'interior', alt: 'Living room with plants and wooden furniture' },
  { img: 'video-2', alt: 'Dining area seen past a wooden partition' },
  { img: 'roof-after', alt: 'Roof after white waterproof coating' },
  { img: 'water-crew', alt: 'Two workers coating a roof together' },
  { img: 'room-lamp', alt: 'Freshly painted white wall with a lamp and a black chair' },
] satisfies { img: ImageName; alt: string }[]

export const testimonials: [quote: string, name: string, date: string][] = [
  [
    'Work done right! Right assistance of colour and quality, delivered a fully finished house at a perfect given time. People were so flexible, so I was able to manage all my extra work.',
    'Ganesh',
    '20 June 2023',
  ],
  [
    'Mr. Abdul has provided excellent service and suggestions during our house painting. He is highly skilled and professional in all kinds of painting work. Without any second thought I would suggest him.',
    'Arun',
    '17 June 2023',
  ],
  [
    'Very good painting work. I referred many persons for painting work, very clean and output is excellent. Price is reasonable, and the working labourers are very experienced persons.',
    'Ravi',
    '18 June 2023',
  ],
  [
    'I appreciate Mr. Abdul, who has given excellent ideas and suggestions for our home painting. I wish him great success in delivering quality home painting and services.',
    'Tamil Selvan',
    '29 July 2022',
  ],
  [
    'Excellent service and suggestions provided by him and his team. Timely delivery without any delay. Would prefer him for any kind of painting work. Thanks again for all the efforts, AASHAAR Painting Services.',
    'Arun',
    '17 June 2023',
  ],
]
