import { anime, createTimeline, stagger, animate, inView, scroll, WebGLRenderer, Scene, OrthographicCamera, PlaneGeometry, Mesh, ShaderMaterial, TextureLoader, Vector2, LinearFilter } from './vendor/libs.js'

const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]
const root = document.documentElement
const still = matchMedia('(prefers-reduced-motion: reduce)').matches
const fine = matchMedia('(hover: hover) and (pointer: fine)').matches
const ease = [0.22, 1, 0.36, 1]

/* ---------- Logo: each A is painted, the arrow shoots up, the letters rise ---------- */
function playLogo(svg, { speed = 1, only } = {}) {
  if (still || svg.classList.contains('drawing')) return Promise.resolve()
  const [a, b, arrow] = $$('[data-draw]', svg)
  const letters = $$('[data-letter]', svg)
  svg.classList.add('drawing')
  const t = createTimeline({ defaults: { ease: 'inOutCubic' }, playbackRate: speed })
  if (only === 'arrow') {
    t.add(arrow, { strokeDashoffset: [0, -1], duration: 380, ease: 'inQuad' }).add(arrow, { strokeDashoffset: [1, 0], duration: 720, ease: 'outQuart' })
  } else {
    t.add(a, { strokeDashoffset: [1, 0], duration: 850 }, 0)
      .add(b, { strokeDashoffset: [1, 0], duration: 800 }, 330)
      .add(arrow, { strokeDashoffset: [1, 0], duration: 800, ease: 'outQuart' }, 900)
      .add(letters, { translateY: [96, 0], duration: 760, ease: 'outExpo', delay: stagger(55) }, 760)
  }
  return t.then(() => svg.classList.remove('drawing')) // the untouched original takes over
}
const navLogo = $('.nav-logo')
$('.brand').addEventListener('pointerenter', () => playLogo(navLogo, { only: 'arrow' }))
inView('.foot-logo', (el) => { playLogo(el) }, { amount: 0.5 })
$('.f-logo').addEventListener('pointerenter', () => playLogo($('.foot-logo'), { only: 'arrow' }))

/* ---------- First visit: the logo is painted large, then settles into the bar ---------- */
async function intro() {
  if (!root.classList.contains('intro-on')) return
  const box = $('.intro'), big = $('.intro-logo')
  let skip
  const skipped = new Promise((r) => (skip = r))
  for (const e of ['pointerdown', 'keydown', 'wheel', 'touchmove']) addEventListener(e, skip, { once: true, passive: true })
  await Promise.race([playLogo(big).then(() => new Promise((r) => setTimeout(r, 260))), skipped])
  const from = big.getBoundingClientRect(), to = navLogo.getBoundingClientRect()
  const s = to.height / from.height
  const x = to.left + to.width / 2 - (from.left + from.width / 2), y = to.top + to.height / 2 - (from.top + from.height / 2)
  start()
  animate(box, { backgroundColor: ['rgba(245,244,239,1)', 'rgba(245,244,239,0)'] }, { duration: 0.7, ease: 'easeOut' })
  await animate(big, { x: [0, x], y: [0, y], scale: [1, s] }, { duration: 0.95, ease }).finished
  root.classList.remove('intro-on')
  try { sessionStorage.intro = 1 } catch {}
}

/* ---------- Entrances ---------- */
let started = false
function start() {
  if (started) return
  started = true
  if (still) return $$('[data-stroke],[data-wipe],[data-lines]').forEach((e) => e.classList.add('done'))
  const top = $('.hero, .mini')
  $$('.ln>span', top).forEach((el, i) => animate(el, { y: ['112%', '0%'] }, { duration: 1.1, delay: 0.08 + i * 0.13, ease }))
  $$('[data-in]', top).forEach((el, i) => animate(el, { opacity: [0, 1], y: [22, 0] }, { duration: 0.9, delay: 0.3 + i * 0.09, ease }))
  $$('[data-stroke]').forEach((el) => anime(el, { maskSize: ['0% 100%', '100% 100%'], webkitMaskSize: ['0% 100%', '100% 100%'], duration: 1500, ease: 'inOutQuart', onComplete: () => el.classList.add('done') }))
  const pic = $('.hero-pic')
  if (pic) {
    animate($('.stage', pic), { clipPath: ['inset(100% 0 0 0 round 12px)', 'inset(0% 0 0 0 round 12px)'] }, { duration: 1.2, delay: 0.15, ease }).finished.then(() => ($('.stage').style.clipPath = ''))
    animate($$('.trust,.hero-label,.hero-nav', pic), { opacity: [0, 1], y: [24, 0] }, { duration: 0.8, delay: 0.95, ease })
  }
}
// Headings: words rise out of their own line
for (const h of $$('[data-lines]')) {
  const wrap = (node) => {
    for (const c of [...node.childNodes]) {
      if (c.nodeType === 3) {
        const f = document.createDocumentFragment()
        c.data.split(/(\s+)/).forEach((w) => {
          if (!w.trim()) return f.append(w)
          const o = document.createElement('span'), i = document.createElement('span')
          o.className = 'wd'; i.textContent = w; o.append(i); f.append(o)
        })
        c.replaceWith(f)
      } else wrap(c)
    }
  }
  if (!still) wrap(h)
}
if (!still) {
  inView('[data-lines]', (h) => {
    const w = $$('.wd>span', h)
    w.forEach((s) => (s.style.transform = 'translateY(115%)'))
    h.classList.add('done')
    animate(w, { y: ['115%', '0%'] }, { duration: 0.95, ease, delay: (i) => i * 0.045 })
  }, { amount: 0.4 })
  // A fully clipped element never counts as on screen, so its parent is watched instead
  for (const box of new Set($$('[data-wipe]').map((e) => e.parentElement))) inView(box, () => {
    $$(':scope > [data-wipe]', box).forEach((el, i) => {
      const r = getComputedStyle(el).borderRadius
      animate(el, { clipPath: [`inset(0 100% 0 0 round ${r})`, `inset(0 0% 0 0 round ${r})`] }, { duration: 1.15, delay: i * 0.12, ease }).finished.then(() => { el.classList.add('done'); el.style.clipPath = '' })
    })
  }, { margin: '0px 0px -12% 0px' })
  for (const el of $$('[data-parallax]')) {
    el.style.scale = 1.14
    scroll(animate(el, { y: ['-6%', '6%'] }, { ease: 'linear' }), { target: el.parentElement, offset: ['start end', 'end start'] })
  }
  inView('[data-count]', (el) => {
    const [, n, tail] = el.textContent.match(/(\d+)(.*)/)
    animate(0, +n, { duration: 1.4, ease, onUpdate: (v) => (el.textContent = Math.round(v) + tail) })
  }, { amount: 1 })
}
root.classList.contains('intro-on') ? intro() : start()

/* ---------- Bar and mobile menu ---------- */
const burger = $('.burger'), menu = $('.menu')
const onScroll = () => root.classList.toggle('scrolled', scrollY > 40)
addEventListener('scroll', onScroll, { passive: true }); onScroll()
const setMenu = (on) => { menu.hidden = !on; burger.setAttribute('aria-expanded', on); document.body.style.overflow = on ? 'hidden' : '' }
burger.addEventListener('click', () => setMenu(menu.hidden))
menu.addEventListener('click', (e) => e.target.closest('a') && setMenu(false))
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus() } })
matchMedia('(min-width:1001px)').addEventListener('change', () => setMenu(false))

/* ---------- Hero: Three.js rolls each photo on like paint ---------- */
const stage = $('[data-hero]')
if (stage) {
  const slides = JSON.parse($('#slides').textContent)
  const imgs = $$('img', stage), label = $('.hero-label'), dots = $$('.hero-nav button:not(.pause)'), pause = $('.pause')
  let cur = 0, busy = false, paused = still, t = 0, seen = true, gl = null
  const LEN = 5200
  const go = async (i) => {
    i = (i + slides.length) % slides.length
    if (busy || i === cur) return
    busy = true
    const prev = cur; cur = i; t = 0
    dots.forEach((d, k) => { d.toggleAttribute('aria-current', k === i); if (k === i) d.setAttribute('aria-current', 'true'); d.style.setProperty('--p', 0) })
    imgs.forEach((m, k) => m.classList.toggle('on', k === i))
    const text = $('span', label)
    label.href = slides[i].href
    if (still) text.textContent = slides[i].label
    else animate(text, { opacity: [1, 0], y: [0, -10] }, { duration: 0.25 }).finished.then(() => { text.textContent = slides[i].label; animate(text, { opacity: [0, 1], y: [10, 0] }, { duration: 0.5, ease }) })
    if (gl) await gl(prev, i)
    busy = false
  }
  dots.forEach((d, i) => d.addEventListener('click', () => go(i)))
  stage.addEventListener('click', () => go(cur + 1))
  const setPause = (p) => { paused = p; pause.setAttribute('aria-label', p ? 'Play slides' : 'Pause slides'); $('path', pause).setAttribute('d', p ? 'M9 6.500v11l9-5.500Z' : 'M9 6v12M15 6v12') }
  pause.addEventListener('click', () => setPause(!paused)); setPause(paused)
  new IntersectionObserver(([e]) => (seen = e.isIntersecting)).observe(stage)
  let last = performance.now()
  const tick = (now) => {
    const dt = Math.min(now - last, 100); last = now
    if (!paused && !busy && seen && !root.classList.contains('intro-on')) { t += dt; dots[cur].style.setProperty('--p', Math.min(1, t / LEN)); if (t > LEN) go(cur + 1) }
    requestAnimationFrame(tick)
  }
  requestAnimationFrame(tick)
  if (!still) setupGL().catch(() => {})
  async function setupGL() {
    const canvas = $('canvas', stage)
    const r = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'low-power' })
    r.setPixelRatio(Math.min(devicePixelRatio, 2))
    const load = new TextureLoader()
    const tex = await Promise.all(imgs.map((m) => load.loadAsync(m.src)))
    tex.forEach((x) => { x.minFilter = LinearFilter; x.generateMipmaps = false })
    const u = { a: { value: tex[0] }, b: { value: tex[0] }, p: { value: 0 }, m: { value: new Vector2() }, box: { value: 1 }, pic: { value: 1000 / 1300 } }
    const scene = new Scene(), cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1)
    scene.add(new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
      uniforms: u, vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader: `varying vec2 v;uniform sampler2D a,b;uniform float p,box,pic;uniform vec2 m;
        float h(float n){return fract(sin(n*127.1)*43758.5453);}
        float n1(float x){float i=floor(x),f=fract(x);return mix(h(i),h(i+1.),f*f*(3.-2.*f));}
        vec2 fit(vec2 q){vec2 s=box>pic?vec2(1.,pic/box):vec2(box/pic,1.);return (q-.5)*s*.95+.5;}
        void main(){
          // four roller passes, alternating direction, each with a ragged wet edge
          float rows=4.,y=(1.-v.y)*rows,wob=(n1(v.x*9.)-.5)*.12,row=clamp(floor(y+wob),0.,rows-1.);
          float x=mod(row,2.)<.5?v.x:1.-v.x;
          float k=p*(rows+.9)-row*1.02;
          float bristle=(n1(v.y*210.)-.5)*.16+(n1(v.y*46.+row*9.)-.5)*.13;
          float d=k*1.35-.12-x+bristle;
          float on=smoothstep(0.,.012,d);
          float wet=on*(1.-smoothstep(0.,.42,d))*step(.001,p)*step(p,.999);
          vec2 q=fit(v)+m*.018;
          vec3 A=texture2D(a,q).rgb,B=texture2D(b,q+vec2(bristle*wet*.05,0.)).rgb;
          B=B*(1.-wet*.16)+wet*pow(n1(v.y*120.),3.)*.22;
          gl_FragColor=vec4(mix(A,B,on),1.);
        }`,
    })))
    const size = () => { const { clientWidth: w, clientHeight: h } = stage; r.setSize(w, h, false); u.box.value = w / h; draw() }
    const draw = () => r.render(scene, cam)
    new ResizeObserver(size).observe(stage); size()
    stage.classList.add('gl')
    const target = new Vector2()
    if (fine) stage.closest('.hero').addEventListener('pointermove', (e) => target.set(e.clientX / innerWidth - 0.5, 0.5 - e.clientY / innerHeight))
    const drift = () => { if (seen && u.m.value.distanceTo(target) > 0.002) { u.m.value.lerp(target, 0.07); draw() } requestAnimationFrame(drift) }
    drift()
    gl = (from, to) => { u.a.value = tex[from]; u.b.value = tex[to]; return animate(0, 1, { duration: 1.7, ease: [0.45, 0, 0.3, 1], onUpdate: (v) => { u.p.value = v; draw() } }).finished.then(() => { u.a.value = tex[to]; u.p.value = 0; draw() }) }
  }
}

/* ---------- Service cards ---------- */
const cards = $$('.scard')
if (cards.length) {
  const on = (c) => cards.forEach((x) => x.classList.toggle('on', x === c))
  on(cards[0])
  cards.forEach((c) => { c.addEventListener('focus', () => on(c)); if (fine) c.addEventListener('pointerenter', () => on(c)) })
  if (!fine) { const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && on(e.target)), { rootMargin: '-45% 0px -45%' }); cards.forEach((c) => io.observe(c)) }
}

/* ---------- Before and after ---------- */
for (const c of $$('.compare')) {
  const input = $('input', c), set = (v) => c.style.setProperty('--x', v + '%')
  input.addEventListener('input', () => set(input.value))
  if (!still) inView(c, () => { animate(50, [82, 28, 50], { duration: 2, delay: 0.3, ease: 'easeInOut', onUpdate: (v) => { if (document.activeElement !== input) { set(v); input.value = v } } }) }, { amount: 0.5 })
}

/* ---------- 3D tilt ---------- */
if (fine && !still) for (const el of $$('[data-tilt]')) {
  el.addEventListener('pointermove', (e) => { const b = el.getBoundingClientRect(); const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5; animate(el, { transform: `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg)` }, { duration: 0.5, ease: 'easeOut' }) })
  el.addEventListener('pointerleave', () => animate(el, { transform: 'perspective(900px) rotateX(0deg) rotateY(0deg)' }, { duration: 0.9, ease }))
}

/* ---------- Reviews ---------- */
const rail = $('.rail')
if (rail) {
  const items = $$('figure', rail), [prev, next] = $$('.test .arrows button'), num = $('.count b')
  const step = () => items[1].offsetLeft - items[0].offsetLeft
  const at = () => Math.round(rail.scrollLeft / step())
  const end = () => rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 4
  const sync = () => { num.textContent = String((end() ? items.length - 1 : at()) + 1).padStart(2, '0'); prev.disabled = rail.scrollLeft < 4; next.disabled = end() }
  const by = (d) => rail.scrollTo({ left: (at() + d) * step(), behavior: still ? 'auto' : 'smooth' })
  prev.addEventListener('click', () => by(-1)); next.addEventListener('click', () => by(1))
  rail.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); by(e.key === 'ArrowRight' ? 1 : -1) } })
  rail.addEventListener('scroll', sync, { passive: true }); sync()
  let down = null
  rail.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') { down = { x: e.clientX, l: rail.scrollLeft }; rail.style.scrollSnapType = 'none' } })
  addEventListener('pointermove', (e) => { if (down) rail.scrollLeft = down.l - (e.clientX - down.x) })
  addEventListener('pointerup', () => { if (!down) return; down = null; by(0); setTimeout(() => (rail.style.scrollSnapType = ''), 450) })
}

/* ---------- Gallery ---------- */
const wall = $('.wall')
if (wall) {
  const items = $$('.work', wall), data = JSON.parse($('#works').textContent), found = $('.found')
  let cat = 'all', kind = 'any'
  const names = Object.fromEntries($$('[data-cat]').map((b) => [b.dataset.cat, b.firstChild.data]))
  const apply = (move = true) => {
    const before = new Map(items.filter((i) => !i.hidden).map((i) => [i, i.getBoundingClientRect()]))
    items.forEach((i) => (i.hidden = !((cat === 'all' || i.dataset.c === cat) && (kind === 'any' || i.dataset.k === kind))))
    const shown = items.filter((i) => !i.hidden)
    found.textContent = shown.length ? `Showing ${shown.length} of ${items.length}` : `No ${kind === 'video' ? 'videos' : 'before and after photos'} in ${names[cat]} yet.`
    if (still || !move) return
    shown.forEach((i, n) => { const a = before.get(i), b = i.getBoundingClientRect(); a ? animate(i, { x: [a.left - b.left, 0], y: [a.top - b.top, 0] }, { duration: 0.7, ease }) : animate(i, { opacity: [0, 1], scale: [0.92, 1] }, { duration: 0.6, ease, delay: Math.min(n, 8) * 0.03 }) })
  }
  const press = (sel, b) => $$(sel).forEach((x) => x.setAttribute('aria-pressed', x === b))
  $$('[data-cat]').forEach((b) => b.addEventListener('click', () => { cat = b.dataset.cat; press('[data-cat]', b); history.replaceState(null, '', cat === 'all' ? location.pathname : '#' + cat); apply() }))
  $$('[data-kind]').forEach((b) => b.addEventListener('click', () => { kind = b.dataset.kind; press('[data-kind]', b); apply() }))
  const from = $(`[data-cat="${CSS.escape(location.hash.slice(1))}"]`)
  if (from) { cat = from.dataset.cat; press('[data-cat]', from) }
  apply(false)
  const box = $('.box'), media = $('.box-media'), cap = $('.box-bar p')
  let now = 0
  const list = () => items.filter((i) => !i.hidden).map((i) => +i.dataset.i)
  const show = (i) => {
    now = i; const w = data[i]
    const el = document.createElement(w.v ? 'video' : 'img')
    if (w.v) { el.controls = true; el.playsInline = true; el.poster = `img/${w.f}.webp`; el.autoplay = !still; el.muted = true; el.src = 'video/' + w.v } else { el.src = `img/${w.f}.webp`; el.alt = w.t }
    media.replaceChildren(el)
    const b = document.createElement('b'); b.textContent = w.t
    cap.replaceChildren(b, `${w.c}, ${list().indexOf(i) + 1} of ${list().length}`)
    if (!still) animate(el, { opacity: [0, 1], scale: [0.97, 1] }, { duration: 0.45, ease })
  }
  const move = (d) => { const l = list(); show(l[(l.indexOf(now) + d + l.length) % l.length]) }
  items.forEach((i) => i.addEventListener('click', () => { show(+i.dataset.i); box.showModal() }))
  const [p, n, x] = $$('button', box)
  p.addEventListener('click', () => move(-1)); n.addEventListener('click', () => move(1)); x.addEventListener('click', () => box.close())
  box.addEventListener('click', (e) => e.target === box && box.close())
  box.addEventListener('close', () => media.replaceChildren())
  box.addEventListener('keydown', (e) => { if (e.target.tagName !== 'VIDEO') { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1) } })
}

/* ---------- Service page links ---------- */
const chips = $$('.chips a')
if (chips.length) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) { const c = chips.find((x) => x.hash === '#' + e.target.id); c.classList.remove('on'); return c.removeAttribute('aria-current') } chips.forEach((c) => { const on = c.hash === '#' + e.target.id; c.classList.toggle('on', on); if (on) { c.setAttribute('aria-current', 'true'); const p = c.parentElement; p.scrollTo({ left: c.offsetLeft - p.offsetLeft - 40, behavior: still ? 'auto' : 'smooth' }) } else c.removeAttribute('aria-current') }) }), { rootMargin: '-35% 0px -60%' })
  chips.forEach((c) => io.observe($(c.hash)))
}

/* ---------- Forms: checked here, sent nowhere in this preview ---------- */
const form = $('.quote')
if (form) {
  const rules = { name: (v) => v.trim() ? '' : 'Please enter your name.', phone: (v) => /^\+?[\d\s-]{10,16}$/.test(v.trim()) ? '' : 'Please enter a phone number with at least 10 digits.', email: (v) => /^\S+@\S+\.\S+$/.test(v.trim()) ? '' : 'Please enter an email like name@example.com.', area: (v) => !v.trim() || /^[\d,.\s]+$/.test(v) ? '' : 'Please enter the area as a number.', message: (v) => v.trim() ? '' : 'Please tell us a little about the work.' }
  const check = (k) => { const el = form.elements[k], m = rules[k](el.value); $(`#${k}-e`).textContent = m; el.setAttribute('aria-invalid', !!m); return !m }
  Object.keys(rules).forEach((k) => form.elements[k].addEventListener('blur', () => form.elements[k].value && check(k)))
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const bad = Object.keys(rules).filter((k) => !check(k))
    if (bad.length) { $('.note', form).textContent = ''; return form.elements[bad[0]].focus() }
    $('.note', form).textContent = 'All details look right. This is a design preview, so nothing was sent.'
  })
}
$('.news').addEventListener('submit', (e) => { e.preventDefault(); const i = $('.news input'); $('.f-sub .note').textContent = i.checkValidity() ? 'Looks good. This is a design preview, so nothing was sent.' : 'Please enter an email like name@example.com.'; if (!i.checkValidity()) i.focus() })

/* ---------- Cursor and magnetic buttons (mouse only) ---------- */
if (fine) {
  const c = $('.cursor'), word = $('span', c), pos = { x: -100, y: -100, tx: -100, ty: -100 }
  let first = true
  addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return
    pos.tx = e.clientX; pos.ty = e.clientY
    if (first) { first = false; pos.x = pos.tx; pos.y = pos.ty; root.classList.add('has-cursor') }
    const t = e.target.closest?.('[data-cursor],a,button,summary,label,input,textarea,video')
    const dialog = $('dialog[open]')
    const w = t?.dataset.cursor
    const text = t?.matches('textarea,input:not([type=range],[type=checkbox],[type=radio]),video')
    // A range inside a compare slider reports itself, so look at its parent for the label
    const lab = w || (t?.matches('input[type=range]') && t.closest('[data-cursor]')?.dataset.cursor)
    if (lab) word.textContent = lab
    c.className = 'cursor' + (text ? ' text' : lab ? ' word' : t ? ' link' : '')
    if (dialog && c.parentElement !== dialog) dialog.append(c); else if (!dialog && c.parentElement !== document.body) document.body.append(c)
  }, { passive: true })
  document.addEventListener('pointerleave', () => c.classList.add('gone'))
  $('.f-map iframe').addEventListener('pointerenter', () => c.classList.add('gone')) // the map shows its own pointer
  const f = still ? 1 : 0.24
  const loop = () => { pos.x += (pos.tx - pos.x) * f; pos.y += (pos.ty - pos.y) * f; c.style.transform = `translate3d(${pos.x}px,${pos.y}px,0)`; requestAnimationFrame(loop) }
  loop()
  if (!still) for (const el of $$('[data-magnetic]')) {
    el.addEventListener('pointermove', (e) => { const b = el.getBoundingClientRect(); animate(el, { x: (e.clientX - b.left - b.width / 2) * 0.22, y: (e.clientY - b.top - b.height / 2) * 0.32 }, { duration: 0.4, ease: 'easeOut' }) })
    el.addEventListener('pointerleave', () => animate(el, { x: 0, y: 0 }, { type: 'spring', stiffness: 220, damping: 14 }))
  }
}
