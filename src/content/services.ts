// Words are taken from aashaar.in; spelling and grammar tidied, facts unchanged.
import type { ImageName } from '@/lib/images'

export type Pair = [title: string, text: string]

export const paints: Record<'water' | 'oil', { t: string; d: string; p: Pair[] }> = {
  water: {
    t: 'Water-based paints',
    d: 'Also known as latex or acrylic paints, these are made with water-soluble solvents. They are increasingly popular for various reasons.',
    p: [
      [
        'Ease of use',
        'They dry faster and emit fewer odours, so they are more convenient indoors. They clean up easily with water, reducing the need for harsh chemicals.',
      ],
      [
        'Versatility',
        'Suitable for a wide range of surfaces, including walls, ceilings and trim, in finishes from matte to glossy.',
      ],
      [
        'Environmentally friendly',
        'Lower VOC (Volatile Organic Compound) levels make them friendlier to the environment and safer for indoor air quality.',
      ],
    ],
  },
  oil: {
    t: 'Oil-based paints',
    d: 'Commonly made with linseed oil or alkyd, these have been a traditional choice for many years and offer distinct advantages.',
    p: [
      [
        'Durability',
        'They create a hard, durable finish, ideal for surfaces that endure heavy wear and tear, such as woodwork or metal.',
      ],
      ['Excellent adhesion', 'They adhere well to almost any surface, providing a smooth and long-lasting coat.'],
      [
        'Rich finish',
        'They typically give a rich, lustrous finish, especially in high gloss, adding a classic touch to a room or surface.',
      ],
    ],
  },
}

export const walls: Record<'materials' | 'methods', Pair[]> = {
  materials: [
    [
      'Latex or acrylic paint',
      'One of the most preferred options for interior walls. It washes with water, dries quickly and has a mild odour.',
    ],
    ['Oil-based paint', 'Often used on surfaces that see a lot of traffic or need to be sturdy, like kitchen cabinets or walls.'],
    [
      'Primer',
      'Applied before painting, especially if the surface is porous, damaged or recently built. It gives a consistent finish, seals the surface and helps paint adhere.',
    ],
    [
      'Texture paint',
      'Gives walls the look of stucco or sand. Chalkboard paint is a fun and practical choice for kitchens and kids’ rooms.',
    ],
  ],
  methods: [
    [
      'Roller painting',
      'The most popular technique for walls. Broad strokes with a long-handled roller cover large areas efficiently.',
    ],
    [
      'Brush painting',
      'For small areas, edges and corners a roller can’t reach. It needs a top-notch brush with bristles suited to the paint.',
    ],
    [
      'Spray painting',
      'A quick way to paint large areas with a smooth, even finish. It needs proper equipment and ventilation to avoid overspray.',
    ],
  ],
}

export const finishes: Pair[] = [
  [
    'Staining',
    'An extremely common finish that protects wood while bringing out its natural colour. The stain enters the pores and draws out the grain in a deep colour. Gel, water-based and oil-based stains are all possible.',
  ],
  [
    'Varnish',
    'A clear protective coating with a glossy or satin sheen. It resists abrasion, ultraviolet light and moisture, and is very durable. Oil-based, water-based and polyurethane-based varnishes are all options.',
  ],
  [
    'Lacquer',
    'A transparent, long-lasting finish that dries rapidly, leaves a glossy surface and resists chemicals, heat and scratches.',
  ],
  [
    'Shellac',
    'A naturally occurring substance, refined and blended with alcohol. It has a glossy sheen, dries rapidly and protects well. It is often used as a sealant or primer before varnish or paint.',
  ],
  [
    'Wax',
    'Gives wood a luxurious, smooth finish that draws attention to its inherent beauty. It offers some protection from stains and scratches, though other finishes are more durable. It works alone or as a top coat over other varnishes.',
  ],
  [
    'Paint',
    'Colour pigments highlight and protect the surface, with full coverage that can mask the grain. Depending on the surface and use, paints can be latex, oil or water-based.',
  ],
  [
    'Polyurethane',
    'A clear, long-lasting surface that defends well against abrasion, heat, moisture and chemicals. It comes in water- or oil-based types, clear or tinted with pigments for subtle shades.',
  ],
  [
    'Epoxy',
    'A two-part resin that gives a thick, glossy, lasting coat. It improves the wood’s elegance and protects well against dampness, stains and scratches.',
  ],
  [
    'Oils',
    'Tung oil, linseed oil and Danish oil nourish and protect the wood. They give a matte or semi-matte finish and bring out the original colour. They need to be reapplied regularly to keep protecting.',
  ],
  [
    'Weathered or worn',
    'Sanding, scraping or specialised grinding gradually ages the surface to give it a worn appearance, often together with stain or paint.',
  ],
]

export const waterproof: [title: string, text: string, usedOn: string][] = [
  [
    'Liquid membrane',
    'Applied in liquid form, it settles into a smooth, flexible membrane.',
    'Concrete buildings, basements, walls, roofs',
  ],
  [
    'Asphalt coating',
    'An asphalt compound that forms a waterproof barrier on the surface.',
    'Roofs, foundations, underground buildings',
  ],
  [
    'Cement-based',
    'A cement-based paint or slurry that produces a thick, waterproof covering.',
    'Basements, swimming pools, aquariums',
  ],
  [
    'Membrane sheet',
    'A sheet, often PVC or bitumen, laid on the surface as a barrier against moisture.',
    'Basements, balconies, roofs',
  ],
  [
    'Water-repellent paint',
    'Specially designed elastomeric coatings that stretch and contract with the surface.',
    'Concrete buildings, walls, roofs',
  ],
  [
    'Bentonite',
    'A type of clay that expands when it meets water, applied as a sheet membrane or slurry.',
    'Foundations, underground buildings',
  ],
]

export const wallpaper: Pair[] = [
  ['Paper', 'Less costly, but less dependable than vinyl.'],
  ['Vinyl', 'The most well-known, and best suited to high-activity areas.'],
  ['Grasscloth', 'Gives a more rustic look.'],
  ['Fabric', 'Lavish and expensive.'],
]

/** From the FAQs and the company brochure. */
export const standards: { t: string; d: string; link: string; href: string; icon: string }[] = [
  {
    t: 'Careful preparation',
    d: 'Furniture and fittings are covered and masked first. Then cracks are treated, filled and sanded before any paint goes on.',
    link: 'See the seven steps',
    href: '/about#how-we-work',
    icon: 'M4 9.5h16v5H4ZM7 9.5V7h10v2.5M9 14.5v5.5M15 14.5v3.5M12 14.5v2.5',
  },
  {
    t: 'Trained, insured team',
    d: 'Trained painters and carpenters, led by a site in charge with regular supervision. The team members are covered with insurance.',
    link: 'See our works',
    href: '/works',
    icon: 'M12 3.5 19 6v5.5c0 4.6-3 7.6-7 9-4-1.4-7-4.4-7-9V6ZM9 11.8l2.2 2.2 4-4.2',
  },
  {
    t: 'Eco-friendly paints',
    d: 'All the painting products we offer are eco-friendly and green assured, from leading brands such as Asian Paints and Dr. Fixit.',
    link: 'Compare paints',
    href: '/services#types-of-paints',
    icon: 'M5 19C4 10 9 5 20 4.5 20 15 15.5 19.5 8 17.5M5 20.5C6.5 15 10 11.5 14.5 9.5',
  },
]

export const process = [
  {
    t: 'Talk it through',
    d: 'Tell us what you need by phone, WhatsApp or the quote form. We help you choose the paint, the finish and the colours.',
    img: 'work-products-2',
    alt: 'Paint tin, brushes, rollers and a fan of shade cards on a shelf',
  },
  {
    t: 'Measure and plan',
    d: 'We are open about how the work is measured and how long it takes. The inside of a 1000 sq ft house typically needs 2 to 3 weeks.',
    img: 'room-lamp',
    alt: 'Wide white wall with a lamp and a black chair',
  },
  {
    t: 'Prepare and paint',
    d: 'We cover what stays, repair and prime the surface, then paint. A site in charge leads every site.',
    img: 'painter',
    alt: 'Painter on a ladder in a room with filled and primed walls',
  },
  {
    t: 'Hand over',
    d: 'You get the finished room with a 1-year service warranty for the work done, and the maker’s warranty on the products.',
    img: 'green-room',
    alt: 'Finished hall painted green and cream by Aashaar',
  },
] satisfies { t: string; d: string; img: ImageName; alt: string }[]
