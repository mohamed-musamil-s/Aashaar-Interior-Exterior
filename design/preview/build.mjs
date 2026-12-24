// Writes the four preview pages. Run: node design/preview/build.mjs
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as c from './content.mjs'
const out = dirname(fileURLToPath(import.meta.url))
const { site } = c

const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8.5 7H17v8.5"/></svg>'
const chev = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d === 'l' ? 'M19 12H5m6-6-6 6 6 6' : 'M5 12h14m-6-6 6 6-6 6'}"/></svg>`
const btn = (label, href, kind = '') => `<a class="btn ${kind}" href="${href}" data-magnetic><span class="roll" data-text="${label}"><span>${label}</span></span><i>${arrow}</i></a>`
const tag = (n, label) => `<p class="tag"><b>${String(n).padStart(2, '0')}</b><span>${label}</span></p>`
const img = (f, alt, cls = '', extra = 'loading="lazy"') => `<img src="img/${f}.webp" alt="${alt}" class="${cls}" ${extra}>`

// The original logo. Layers are exact pixel cut-outs of aashaar_new.png, revealed by masks, and the
// untouched file takes over when the animation ends.
let n = 0
const letters = [[31, 58], [94, 60], [161, 51], [224, 51], [285, 59], [349, 60], [418, 54]]
const logo = (cls = '') => {
  const id = `lg${n++}`
  const im = (f) => `<image href="brand/${f}.png" width="510" height="455"/>`
  return `<svg class="logo ${cls}" data-logo viewBox="30 44 442 366" role="img" aria-label="Aashaar">
<defs>
<mask id="${id}a" maskUnits="userSpaceOnUse" x="0" y="0" width="510" height="455"><path data-draw d="M70 330 186 74Q193 60 200 74L330 330" pathLength="1"/></mask>
<mask id="${id}b" maskUnits="userSpaceOnUse" x="0" y="0" width="510" height="455"><path data-draw d="M210 290 306 76Q312 62 318 76L450 330" pathLength="1"/></mask>
<mask id="${id}c" maskUnits="userSpaceOnUse" x="0" y="0" width="510" height="455"><path data-draw="arrow" d="M120 285C230 278 350 215 446 58" pathLength="1"/></mask>
${letters.map(([x, w], i) => `<clipPath id="${id}t${i}"><rect x="${x}" y="312" width="${w}" height="100"/></clipPath>`).join('')}
</defs>
<g class="parts"><g mask="url(#${id}a)">${im('logo-a1')}</g><g mask="url(#${id}b)">${im('logo-a2')}</g><g mask="url(#${id}c)">${im('logo-arrow')}</g>
${letters.map((_, i) => `<g clip-path="url(#${id}t${i})"><g data-letter>${im('logo-text')}</g></g>`).join('')}</g>
<g class="whole">${im('aashaar_new')}</g></svg>`
}
const nav = [['Home', 'index.html'], ['About', 'index.html#about'], ['Works', 'works.html'], ['Services', 'services.html'], ['Contact', 'contact.html']]
const wa = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.2-4A8 8 0 1 1 8.2 19L4 20Z"/><path d="M9 8.6c-.5 2.8 3 6.500 6 6.400l.9-1.600-2-1.100-.9.8c-.9-.4-1.700-1.200-2.100-2.100l.8-.9-1-2Z"/></svg>'

const page = ({ file, title, desc, body, current }) => writeFileSync(join(out, file), `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="icon" href="brand/aashaar_new.png">
<link rel="preload" href="vendor/poppins-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="site.css">
<script>document.documentElement.classList.add('js');try{if(!sessionStorage.intro&&!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('intro-on')}catch{}</script>
</head>
<body id="top" data-page="${current}">
<a class="skip" href="#main">Skip to content</a>
<div class="intro" aria-hidden="true">${logo('intro-logo')}</div>
<a class="offer" href="contact.html#quote"><span>${site.offer.label}</span><b>${site.offer.value}</b><span class="w">${site.offer.text}</span><u>${site.offer.cta}</u></a>
<header class="bar"><div class="bar-in">
<a class="brand" href="index.html" aria-label="Aashaar, home">${logo('nav-logo')}</a>
<nav aria-label="Main">${nav.map(([l, h]) => l === 'Services'
  ? `<div class="has-sub"><a href="${h}"${current === l ? ' aria-current="page"' : ''}>${l}</a><div class="sub"><div>${subs.map(([t, id]) => `<a href="services.html#${id}">${t}</a>`).join('')}</div></div></div>`
  : `<a href="${h}"${current === l ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
${btn('Get a Quote', 'contact.html#quote')}
<button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Menu"><i></i><i></i></button>
</div></header>
<div class="menu" id="menu" hidden><nav aria-label="Mobile">${nav.map(([l, h]) => `<a href="${h}">${l}${arrow}</a>`).join('')}</nav>
<div class="menu-sub">${subs.map(([t, id]) => `<a href="services.html#${id}">${t}</a>`).join('')}</div>
<p><a href="tel:${site.tel}">${site.phone}</a><br><a href="mailto:${site.email}">${site.email}</a></p></div>
<main id="main">
${body}
</main>
${footer()}
<a class="float" href="${site.whatsapp}" aria-label="Chat with Aashaar on WhatsApp" data-magnetic>${wa}</a>
<div class="dock"><a href="tel:${site.tel}">Call</a><a href="${site.whatsapp}">WhatsApp</a><a href="contact.html#quote">Get a Quote</a></div>
<div class="cursor" aria-hidden="true"><i></i><span></span></div>
<script type="module" src="site.js"></script>
</body>
</html>
`)
const subs = [['Types of Paints', 'types-of-paints'], ['Interior and Exterior', 'interior-exterior'], ['Wooden Surface', 'wooden-surface'], ['Waterproofing', 'waterproofing'], ['Wallpaper', 'wallpaper']]

const insta = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7h.01"/></svg>'
// Only accounts that exist. Add Facebook, YouTube and so on here once there is a real link.
const social = [['WhatsApp', site.whatsapp, wa], ['Instagram', site.instagram, insta]]
const footer = () => `<footer class="foot"><div class="wrap f-grid">
<div class="f-sub"><a class="f-logo" href="index.html" aria-label="Aashaar, home">${logo('foot-logo')}</a>
<h2>Subscribe to our newsletter</h2><p>Stay updated with our latest news and offers.</p>
<form class="news" novalidate><label class="sr" for="news-email">Your email</label><input id="news-email" type="email" placeholder="Your email" autocomplete="email" required><button>Subscribe</button></form><p class="note" role="status"></p></div>
<nav class="f-list" aria-label="Footer"><h2>Explore</h2>${[...nav, ['FAQ', 'contact.html#faqs']].map(([l, h]) => `<a href="${h}">${l}</a>`).join('')}</nav>
<div class="f-list f-con"><h2>Contact</h2><address>${site.name}<br>${site.address.join('<br>')}</address><a href="tel:${site.tel}">${site.phone}</a><a href="mailto:${site.email}">${site.email}</a></div>
<div class="f-list f-social"><h2>Follow us</h2>${social.map(([l, h, i]) => `<a href="${h}"><i>${i}</i>${l}</a>`).join('')}</div>
<div class="f-map"><iframe src="${site.mapEmbed}" title="Google map of Sukrawarpet, Coimbatore" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>
</div><div class="f-end"><div class="wrap"><p>Copyright © 2023 Aashaar Interior</p><a href="#top">Back to top</a></div></div></footer>`

const cta = () => `<section class="cta"><div class="wrap"><div class="cta-card">
<div class="cta-copy"><h2 data-lines>Looking for quality, affordable painting and interiors for your <b>next project?</b></h2>
<p>If you need any industrial solution, we are available for you too.</p>${btn('Let us know', 'contact.html#quote', 'amber')}</div>
<div class="cta-pic" data-wipe>${img('room-lamp', 'Freshly painted white wall with a lamp and a black chair')}</div></div></div></section>`

const compare = (a, b, altA, altB, ratio, id) => `<div class="compare" style="aspect-ratio:${ratio}" data-cursor="Drag">
${img(b, altB, 'after')}<div class="clip">${img(a, altA)}</div><span class="lab l">Before</span><span class="lab r">After</span><i class="line"></i>
<label class="sr" for="${id}">Compare before and after</label><input id="${id}" type="range" min="0" max="100" value="50"></div>`

/* ------------------------------------------------------------------ Home */
page({
  file: 'index.html', current: 'Home', title: 'Aashaar | Interior and exterior painting in Coimbatore',
  desc: 'Painting, wood polishing, waterproofing, wallpaper and interior works in Coimbatore, with a 1-year service warranty.',
  body: `
<section class="hero"><div class="peaks" aria-hidden="true"><svg viewBox="0 0 1440 960" preserveAspectRatio="xMidYMin slice"><path d="M-160 1010 330 130Q400 10 470 130L960 1010H690L455 580Q400 490 345 580L110 1010Z"/><path d="M640 1010 1030 300Q1090 200 1150 300L1540 1010H1310L1140 690Q1090 610 1040 690L870 1010Z"/></svg></div>
<img class="stroke tl" src="img/stroke-corner.webp" alt="" data-stroke>
<div class="wrap hero-in">
<div class="hero-copy"><p class="eyebrow" data-in>Painting, Interior and Exterior | Coimbatore</p>
<h1><span class="ln"><span>Your Home, Painted</span></span> <em class="ln paint"><span>with Precision</span></em></h1>
<p class="lede" data-in>Top-tier painting and interior services, marked by impeccable quality and a seamless follow-up from first visit to finished room.</p>
<div data-in>${btn('Start Your Project', 'contact.html#quote')}</div>
<ul class="proof" data-in><li><b>200+</b>Projects</li><li><b>15</b>Years of experience</li><li><b>1-year</b>Service warranty</li></ul></div>
<div class="hero-pic"><div class="stage" data-hero data-cursor="Next">
${c.heroSlides.map((s, i) => img(s.img, s.alt, i ? '' : 'on', i ? '' : 'fetchpriority="high"')).join('')}<canvas aria-hidden="true"></canvas></div>
<div class="trust"><strong>180+ clients</strong><div><ul aria-hidden="true"><li>G</li><li>A</li><li>R</li><li>T</li></ul><span>Happy customers and clients</span></div></div>
<a class="hero-label" href="${c.heroSlides[0].href}"><span>${c.heroSlides[0].label}</span><i>${arrow}</i></a>
<div class="hero-nav">${c.heroSlides.map((s, i) => `<button aria-label="Show ${s.label}"${i ? '' : ' aria-current="true"'}><i></i></button>`).join('')}<button class="pause" aria-label="Pause slides"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6v12M15 6v12"/></svg></button></div></div>
</div></section>
<script type="application/json" id="slides">${JSON.stringify(c.heroSlides)}</script>

<section class="about paper" id="about"><div class="wrap bento">
<div class="b-photo" data-wipe>${img('room-shelves', 'Pink wall with wooden box shelves, plants and hanging lamps', '', 'loading="lazy" data-parallax')}<div>${tag(2, 'About Us')}<p>Introduced in 2017 as Quest Home Solutions, for people who wanted their homes painted precisely and to the greatest standards.</p></div></div>
<div class="b-dark"><h2 data-lines>Painting first, and now <b>complete interiors</b></h2>
<p>As painting proved to be only part of what customers needed, we began to concentrate on interior design and development, alongside painting services of genuine quality, performed according to the right procedures. Today we have offered effective advice and painting services to nearly 200 clients.</p>${btn('See Our Works', 'works.html', 'soft')}</div>
<div class="b-small" data-wipe>${img('painter', 'Painter on a ladder in a half-prepared orange and yellow room')}</div>
<dl class="b-stats"><div><dd data-count>200+</dd><dt>Projects</dt></div><div><dd data-count>180+</dd><dt>Clients</dt></div><div><dd data-count>15</dd><dt>Years of experience</dt></div></dl>
</div></section>

<section class="vm"><div class="wrap vm-in"><div class="vm-head">${tag(3, 'Vision and Mission')}<div class="vm-thumb" data-wipe>${img('green-room', 'Room painted green and cream by Aashaar')}</div><h2 data-lines>What we <b>work towards</b></h2></div>
<article data-wipe data-tilt>${img('room-blue', 'Sky blue panelled wall with a wooden cabinet and lamp', '', 'loading="lazy" data-parallax')}<div><h3>Vision</h3><p>Providing top-tier painting and interior services, marked by impeccable quality and a seamless follow-up, is the true aspiration of Aashaar Painting Services.</p></div></article>
<article data-wipe data-tilt>${img('salon', 'Black and white salon interior completed by Aashaar', '', 'loading="lazy" data-parallax')}<div><h3>Mission</h3><p>To deliver a delightful service and a pleasant experience to each and every customer, by meticulously keeping to all the crucial service benchmarks.</p></div></article></div></section>

<section class="why ink"><div class="wrap"><div class="mid">${tag(4, 'Why Choose Us')}<h2 data-lines>Three things we <b>never skip</b></h2></div>
${c.why.map((w, i) => `<article class="why-row"><h3><small>${String(i + 1).padStart(2, '0')}</small>${w.t}</h3><div><p>${w.lead}</p><details><summary><span>More on ${w.t.toLowerCase()}</span><i></i></summary><dl>${w.points.map(([t, d]) => `<dt>${t}</dt><dd>${d}</dd>`).join('')}</dl></details></div><div class="why-pic" data-wipe>${img(w.img, w.alt)}</div></article>`).join('')}
</div></section>

<section class="serv" id="services"><div class="wrap split"><div class="stick">${tag(5, 'Services Offered')}<h2 data-lines>Everything a wall, floor or door <b>could need</b></h2><p>Painting, polishing, waterproofing, wallpaper and interiors, all from one company.</p>${btn('Explore Services', 'services.html', 'soft')}</div>
<div class="cards">${c.services.map((s, i) => `<a class="scard" href="${s.href}" data-cursor="Open"><small>${String(i + 1).padStart(2, '0')}</small><div><h3>${s.t}</h3><p>${s.d}</p><u>View details</u></div><span class="pic">${img(s.img, s.alt)}</span></a>`).join('')}</div></div></section>

<section class="prod paper"><div class="wrap prod-in"><div class="stick">${tag(6, 'Products Offered')}<h2 data-lines>Our own <b>Aashbond</b> range</h2>
<ul class="plist"><li><b>Adhesive tapes</b><span>Masking tape and film</span></li><li><b>Waterproofing chemicals</b><span>Ask us for the right one</span></li><li><b>Electrical lighting and fittings</b><span class="soon">Launching soon</span></li></ul></div>
<div class="pgrid">${c.products.map((p) => `<article class="pcard"><div data-wipe>${img(p.img, p.alt)}</div><h3>${p.t}</h3><p>${p.s}</p><footer><span>${p.tag}</span><a href="contact.html#quote" aria-label="Ask about ${p.t}" data-magnetic>${arrow}</a></footer></article>`).join('')}</div></div></section>

<section class="bene"><div class="wrap split rev"><div class="stick"><div class="bene-pic">${compare('door-before', 'door-after', 'Panelled front door in raw wood', 'The same door after polishing, a deep teak colour', '4/5', 'cmp-home')}</div></div>
<div>${tag(7, 'Benefits of Professional Services')}<h2 data-lines>The difference a <b>professional makes</b></h2><ol class="blist">${c.benefits.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></div></section>

<section class="test paper"><div class="wrap">${tag(8, 'Customers and Clients')}<div class="test-head"><h2 data-lines>Happy customers, <b>in their words</b></h2><p class="count" aria-live="polite"><b>01</b>/${String(c.testimonials.length).padStart(2, '0')}</p><div class="arrows"><button aria-label="Previous review">${chev('l')}</button><button aria-label="Next review" class="next">${chev('r')}</button></div></div></div>
<div class="rail" tabindex="0" role="region" aria-label="Customer reviews" data-cursor="Drag">${c.testimonials.map(([q, w, d]) => `<figure><blockquote>${q}</blockquote><figcaption><i aria-hidden="true">${w[0]}</i><span><b>${w}</b>${d}</span></figcaption></figure>`).join('')}</div></section>
${cta()}` })

const mini = (title, text, extra = '', centred = false) => `<section class="mini${centred ? ' mid-hero' : ''}"><div class="peaks" aria-hidden="true"><svg viewBox="0 0 1440 700" preserveAspectRatio="xMidYMin slice"><path d="M-60 760 390 60Q460 -40 530 60L980 760H730L515 400Q460 320 405 400L190 760Z"/><path d="M760 760 1090 200Q1150 110 1210 200L1540 760H1330L1200 540Q1150 470 1100 540L970 760Z"/></svg></div><img class="stroke tr" src="img/stroke-right.webp" alt="" data-stroke>${centred ? '<img class="stroke bl" src="img/stroke-corner.webp" alt="" data-stroke>' : ''}<div class="wrap">${title}<p class="lede" data-in>${text}</p>${extra}</div></section>`
const h1 = (a, b) => `<h1><span class="ln"><span>${a}</span></span> <em class="ln paint"><span>${b}</span></em></h1>`

/* ------------------------------------------------------------------ Works */
const cat = Object.fromEntries(c.workFilters)
page({
  file: 'works.html', current: 'Works', title: 'Our works | Aashaar', desc: 'Painting, wood polishing, waterproofing and interior projects by Aashaar, with before and after photos.',
  body: `${mini(h1('Our Works,', 'Before and After'), 'Doors, roofs, homes and shops we have painted, polished and protected. Drag the photos to see the change.')}
<section class="ba"><div class="wrap ba-in"><figure>${compare('carved-before', 'carved-after', 'Carved door in pale raw wood', 'The carved door after polishing', '4/5', 'cmp-1')}<figcaption><b>Carved flower door</b>Wood surface</figcaption></figure>
<div><figure>${compare('terrace-before', 'terrace-after', 'Terrace with worn red tiles', 'The terrace after a pale protective coating', '2/1', 'cmp-2')}<figcaption><b>Open terrace</b>Waterproofing</figcaption></figure>
<figure>${compare('roof-before', 'roof-after', 'Roof covered in dark stains', 'The roof after white waterproof coating', '2/1', 'cmp-3')}<figcaption><b>Flat roof</b>Waterproofing</figcaption></figure></div></div></section>
<section class="gal paper" id="gallery"><div class="wrap gal-in"><div class="stick">${tag(2, 'Gallery')}<h2 data-lines>Find work <b>like yours</b></h2>
<div class="filters" role="group" aria-label="Project type">${c.workFilters.map(([k, l], i) => `<button data-cat="${k}" aria-pressed="${!i}">${l}<small>${k === 'all' ? c.works.length : c.works.filter((w) => w.c === k).length}</small></button>`).join('')}</div>
<div class="kinds" role="group" aria-label="Media type">${[['any', 'Everything'], ['ba', 'Before and after'], ['video', 'Videos']].map(([k, l], i) => `<button data-kind="${k}" aria-pressed="${!i}">${l}</button>`).join('')}</div><p class="found" role="status"></p></div>
<div class="wall">${c.works.map((w, i) => `<button class="work" data-i="${i}" data-c="${w.c}" data-k="${w.k}" data-cursor="${w.v ? 'Play' : 'View'}"><img src="img/${w.f}.webp" alt="" width="${w.r[0]}" height="${w.r[1]}" loading="lazy">${w.v ? '<i class="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6.500v11l9-5.500Z"/></svg></i>' : ''}<span><b>${w.t}</b>${cat[w.c] ?? 'Company'}</span></button>`).join('')}</div></div></section>
<dialog class="box" aria-label="Project"><div class="box-media"></div><div class="box-bar"><p></p><div class="arrows"><button aria-label="Previous project">${chev('l')}</button><button aria-label="Next project" class="next">${chev('r')}</button><button class="close" aria-label="Close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div></div></dialog>
<script type="application/json" id="works">${JSON.stringify(c.works.map((w) => ({ f: w.f, v: w.v, t: w.t, c: cat[w.c] ?? 'Company' })))}</script>
${cta()}` })

/* ------------------------------------------------------------------ Services */
const defs = (l) => `<dl class="defs">${l.map(([t, d]) => `<div><dt>${t}</dt><dd>${d}</dd></div>`).join('')}</dl>`
page({
  file: 'services.html', current: 'Services', title: 'Services | Aashaar', desc: 'Types of paints, interior and exterior painting, wooden surface finishes, waterproofing and wallpaper.',
  body: `${mini(h1('Painting, Polish and', 'Protection'), 'What we use, how we apply it and where it works best, so you can choose with confidence.', `<div data-in>${btn('Get a Quote', 'contact.html#quote')}</div>`, true)}
<nav class="chips" aria-label="Services on this page"><div>${subs.map(([t, id]) => `<a href="#${id}">${t}</a>`).join('')}</div></nav>

<section class="s-paint" id="types-of-paints"><div class="wrap">${tag(2, 'Types of Paints and Painting')}<div class="two"><h2 data-lines>Water-based or <b>oil-based?</b></h2><div><p>Painting is an excellent way to revitalise your home, but choosing the right type of paint is crucial. Two categories dominate the market, each with its own characteristics, applications and considerations.</p></div></div>
<div class="duel">${Object.entries(c.paints).map(([k, p]) => `<article class="${k}"><h3>${p.t}</h3><p>${p.d}</p>${defs(p.p)}</article>`).join('')}</div>
<div class="chart"><figure>${img('paint-types', 'Chart of interior wall paints. Water based: cement paint, dry distemper, oil bound distemper, acrylic distemper, emulsion paint, plastic emulsion paint. Oil based: oil paint, luster paint, enamel paint, synthetic enamel paint.')}</figure><div><h3>Still uncertain?</h3><p>Both have their own advantages. The choice depends on the needs of your project, the surface you’re painting and your personal preferences. Our experts can guide you to the ideal paint for your project.</p>${btn('Ask an Expert', 'contact.html#quote')}</div></div></div></section>

<section class="s-wall paper" id="interior-exterior"><div class="wrap split rev"><div class="stick"><div class="tall" data-wipe>${img('interior', 'Living room with white walls, a large plant and wooden furniture', '', 'loading="lazy" data-parallax')}</div></div>
<div>${tag(3, 'Interior and Exterior Painting')}<h2 data-lines>The right paint, <b>the right technique</b></h2><p>Choosing the best product and technique for your walls means weighing surface texture, target finish, reliability and personal preference.</p>
<h3 class="sub-h">Paint varieties</h3>${defs(c.walls.materials)}<h3 class="sub-h">Ways to apply it</h3>${defs(c.walls.methods)}
<p class="callout">Cleaning the walls, patching any flaws and applying an appropriate primer are crucial steps before painting.</p></div></div>
<div class="wrap colour"><div><h3>Picking the ideal colour</h3><p>We assist you in picking the ideal colour, a crucial phase in every painting project. It should blend with the whole room while enhancing the colours already there. Before the final choice, try a broad range of colours and look at them in the light.</p></div><figure>${img('colour-rooms', 'Nine drawings of one room showing how darker walls, ceilings and floors can expand, stretch, close, highlight, decrease, elongate, lower or shorten the space')}<figcaption>How the placement of a darker shade changes a room</figcaption></figure></div></section>

<section class="s-wood ink" id="wooden-surface"><div class="wrap"><div class="two">${`<div>${tag(4, 'Wooden Surface')}<h2 data-lines>Ten finishes <b>for wood</b></h2></div>`}<div class="wood-pic" data-wipe>${img('wood', 'Three photos of wood being oiled, brushed and polished')}</div></div>
<div class="fin">${c.finishes.map(([t, d], i) => `<details name="finish"${i ? '' : ' open'}><summary><small>${String(i + 1).padStart(2, '0')}</small><span>${t}</span><i></i></summary><p>${d}</p></details>`).join('')}</div></div></section>

<section class="s-water" id="waterproofing"><div class="wrap"><div class="w-hero" data-wipe>${img('water', 'Roller spreading white waterproof coating across a roof', '', 'loading="lazy" data-parallax')}<div>${tag(5, 'Waterproofing')}<h2 data-lines>Six ways to keep <b>water out</b></h2></div></div>
<div class="w-grid">${c.waterproof.map(([t, d, u]) => `<article><h3>${t}</h3><p>${d}</p><small>Used on</small><span>${u}</span></article>`).join('')}</div>
<p class="callout">For effective and lasting protection, it is important to choose the method and materials that suit the specific structure and its requirements.</p></div></section>

<section class="s-paper paper" id="wallpaper"><div class="wrap"><div class="two">${`<div>${tag(6, 'Wallpaper')}<h2 data-lines>Pattern, colour <b>and texture</b></h2></div>`}<p>Wallpaper is a versatile and cost-effective way to add style to your home. It can change the look of a space, cover flaws, and add colour and texture, in a wide range of motifs to complement your interior.</p></div>
<div class="p-pics"><div data-wipe>${img('wallpaper', 'Wallpaper sample panels standing side by side')}</div><div data-wipe>${img('wallpaper-hands', 'Hands applying a striped wallpaper')}</div></div>
<div class="mats">${c.wallpaper.map(([t, d]) => `<div><h3>${t}</h3><p>${d}</p></div>`).join('')}</div>
<div class="two notes"><p><b>On design:</b> use bold colours and geometric patterns for a trendy look, or muted colours and floral designs for a traditional one.</p><p><b>On installation:</b> it is possible to do it yourself with the correct tools and guidance, but hiring an expert ensures an accurate result.</p></div></div></section>
<section class="cta"><div class="wrap"><div class="cta-card"><div class="cta-copy"><h2 data-lines>Get a quote with <b>expert advice</b></h2><p>Looking for quality and affordable painting services and interiors for your next project? Let us know.</p>${btn('Contact Us', 'contact.html#quote', 'amber')}</div><div class="cta-pic" data-wipe>${img('water-crew', 'Two workers rolling a coating over a rooftop')}</div></div></div></section>` })

/* ------------------------------------------------------------------ Contact */
const field = (id, label, input, cls = '') => `<div class="field ${cls}"><label for="${id}">${label}</label>${input}<p class="err" id="${id}-e"></p></div>`
const radios = (name, legend, list, type = 'radio') => `<fieldset class="field wide"><legend>${legend}</legend><div class="pick">${list.map((l, i) => `<label><input type="${type}" name="${name}" value="${l}" id="${name}-${i}"><span>${l}</span></label>`).join('')}</div></fieldset>`
page({
  file: 'contact.html', current: 'Contact', title: 'Contact us | Aashaar', desc: 'Contact Aashaar Trading and Services in Coimbatore for painting, polishing, waterproofing, wallpaper and interior works.',
  body: `${mini(h1('Contact Us About', 'Your Space'), 'Tell us what needs painting, polishing or protecting. The more you share, the better our first answer will be.')}
<section class="con" id="quote"><div class="wrap con-card"><aside><h2>Contact information</h2>
<dl><dt>Phone</dt><dd><a href="tel:${site.tel}">${site.phone}</a></dd><dt>Email</dt><dd><a href="mailto:${site.email}">${site.email}</a></dd><dt>Address</dt><dd>${site.name}<br>${site.address.join('<br>')}</dd><dt>Web</dt><dd>www.aashaar.in</dd></dl>
<div class="con-links">${btn('WhatsApp Us', site.whatsapp, 'soft')}<a class="under" href="${site.map}">View in Google Maps</a></div></aside>
<form class="quote" novalidate>
${field('name', 'Your name', '<input id="name" name="name" autocomplete="name" required aria-describedby="name-e">')}
${field('phone', 'Your phone number', '<input id="phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required aria-describedby="phone-e">')}
${field('email', 'Your email', '<input id="email" name="email" type="email" autocomplete="email" required aria-describedby="email-e">', 'wide')}
${radios('service', 'What do you need?', c.services.map((s) => s.t), 'checkbox')}
${radios('where', 'Where is the work?', ['Interior', 'Exterior', 'Both'])}
${field('area', 'Approximate area in sq ft <em>(optional)</em>', '<input id="area" name="area" inputmode="numeric" aria-describedby="area-e">', 'wide')}
${field('message', 'Your message', '<textarea id="message" name="message" rows="4" required aria-describedby="message-e"></textarea>', 'wide')}
<div class="wide send"><button class="btn" data-magnetic><span class="roll" data-text="Send Now"><span>Send Now</span></span><i>${arrow}</i></button><p class="note" role="status"></p></div>
</form></div></section>
<section class="faq paper" id="faqs"><div class="wrap">${tag(2, 'FAQs')}<h2 data-lines>Your questions, <b>answered</b></h2>
<div class="faq-list">${c.faqs.map(([q, a]) => `<details name="faq"><summary><i class="q" aria-hidden="true">?</i><span>${q}</span><i class="pm"></i></summary><p>${a}</p></details>`).join('')}</div></div></section>` })
console.log('4 pages written')
