import Link from 'next/link'
import { Compare } from '@/components/ui/Compare'
import { Photo } from '@/components/ui/Photo'
import { process } from '@/content/services'
import type { ServiceName } from '@/lib/routes'
import { to } from '@/lib/routes'
import { quote } from '../links'
import { RiseText } from '../motion/RiseText'
import { servicePages, type ServicePageContent } from '../service-pages'
import { service, services } from '../services'
import { ButtonLink } from '../ui/Button'
import { PageIntro } from '../ui/PageIntro'
import { Pic } from '../ui/Pic'
import { Questions } from '../ui/Questions'
import { PhotoReveal, Reveal } from '../ui/Reveal'
import { ServicesNav } from '../ui/ServicesNav'

const two = (n: number) => String(n).padStart(2, '0')
const slug = (title: string) => title.toLowerCase().replace(/\W+/g, '-')

export const H2 = ({ id, children }: { id: string; children: string }) => (
  <h2 id={id} className="mb-6 text-[1.75rem] leading-9 font-bold tracking-[-0.02em] text-ink lg:text-4xl lg:leading-11">
    <RiseText text={children} />
  </h2>
)

function Group({ title, intro, items, look, note }: ServicePageContent['groups'][number]) {
  const id = slug(title)
  // Threes and sixes stand in rows of three, everything else in pairs
  const columns = items.length % 3 ? '' : 'lg:grid-cols-3'
  return (
    <section aria-labelledby={id}>
      <H2 id={id}>{title}</H2>
      {intro && <p className="-mt-2 mb-7 max-w-[51.25rem] text-[1.0625rem] leading-7 text-pretty">{intro}</p>}
      {look === 'questions' ? (
        <Questions items={items.map(([t, d]) => [t, d])} ringed />
      ) : (
        <ul className={`grid gap-4 sm:grid-cols-2 sm:gap-6 ${columns}`}>
          {items.map(([t, d, usedOn], i) => (
            <Reveal as="li" key={t} delay={(i % 3) * 0.08} className="flex flex-col border-t-2 border-amber bg-white p-7">
              <h3 className="text-xl leading-7 font-semibold text-ink">{t}</h3>
              <p className="mt-2 text-[0.9375rem] leading-6 text-pretty">{d}</p>
              {usedOn && (
                <p className="mt-auto pt-5 text-[0.9375rem] leading-6 font-medium text-ink">
                  <span className="block text-xs leading-4 font-semibold tracking-[0.08em] text-body uppercase">Used on</span>
                  <span className="mt-1 block">{usedOn}</span>
                </p>
              )}
            </Reveal>
          ))}
        </ul>
      )}
      {note && <p className="mt-6 border-l-4 border-amber pl-5 text-lg leading-7 font-medium text-pretty text-ink">{note}</p>}
    </section>
  )
}

export function ServicePage({ name }: { name: ServiceName }) {
  const current = service(name)
  const index = services.indexOf(current)
  const page = servicePages[name]
  const { figure } = page
  const previous = services.at(index - 1)!
  const next = services[(index + 1) % services.length]
  const pager = 'py-2 leading-6 font-semibold text-ink transition-colors hover:text-blue'

  return (
    <div className="bg-paper [--card:#fff]">
      <ServicesNav current={current.slug} tone="bg-paper" />
      <PageIntro
        label={`Service ${two(index + 1)} of ${two(services.length)}`}
        title={name}
        text={current.text}
        facts={page.facts}
      >
        <ButtonLink href={quote(name)} arrow="→">
          Get a Quote
        </ButtonLink>
        <ButtonLink href={to('/services')} look="outline">
          All services
        </ButtonLink>
      </PageIntro>

      <div className="wrap flex flex-col gap-14 lg:gap-22">
        <section aria-labelledby="overview">
          <PhotoReveal className="mb-10 aspect-[4/3] bg-white sm:aspect-video">
            <Pic {...page.photo} sizes="(min-width: 1280px) 1440px, 125vw" loading="eager" fetchPriority="high" />
          </PhotoReveal>
          <H2 id="overview">Overview</H2>
          <div className="max-w-[51.25rem] space-y-4 text-[1.0625rem] leading-7 text-pretty">
            {page.overview.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        {page.groups.map((group) => (
          <Group key={group.title} {...group} />
        ))}

        {figure && (
          <section aria-labelledby="figure" className="grid items-center gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <div>
              <H2 id="figure">{figure.title}</H2>
              <p className="text-[1.0625rem] leading-7 text-pretty">{figure.text}</p>
              {figure.ask && (
                <ButtonLink href={quote(name)} className="mt-7">
                  Ask an Expert
                </ButtonLink>
              )}
            </div>
            <figure className="bg-white p-4 sm:p-6">
              <Photo {...figure.photo} sizes="(min-width: 1024px) 40rem, 100vw" className="h-auto w-full" />
              {figure.caption && <figcaption className="pt-4 text-sm leading-5">{figure.caption}</figcaption>}
            </figure>
          </section>
        )}

        {(page.compare || page.shots) && (
          <section aria-labelledby="our-work">
            <H2 id="our-work">From our own work</H2>
            <ul
              className={`grid gap-6 ${page.compare || page.shots!.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3'}`}
            >
              {page.compare?.map(({ title, before, after }) => (
                <li key={title}>
                  <Compare ratio="1.25" before={before} after={after} sizes="(min-width: 768px) 45vw, 125vw" />
                  <p className="mt-3 font-semibold text-ink">{title}</p>
                </li>
              ))}
              {page.shots?.map((shot, i) => (
                <li key={shot.name} className={page.shots!.length === 3 && i === 2 ? 'sm:max-lg:col-span-2' : ''}>
                  <PhotoReveal className="aspect-[4/3]">
                    <Pic {...shot} sizes="(min-width: 640px) 60vw, 125vw" />
                  </PhotoReveal>
                </li>
              ))}
            </ul>
          </section>
        )}

        {page.picture && (
          <PhotoReveal className="aspect-[4/3] bg-white sm:aspect-[5/2]">
            <Pic {...page.picture} sizes="(min-width: 1280px) 1280px, 125vw" />
          </PhotoReveal>
        )}

        <section aria-labelledby="steps">
          <H2 id="steps">How it works</H2>
          <ol className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {process.map((s, i) => (
              <Reveal as="li" key={s.t} delay={i * 0.08} className="bg-white px-6 py-7">
                <span aria-hidden className="numeral block text-[2.5rem]! leading-11!">
                  {i + 1}
                </span>
                <h3 className="mt-2.5 text-lg leading-[1.625rem] font-semibold text-ink">{s.t}</h3>
                <p className="mt-2.5 text-[0.9375rem] leading-6 text-pretty">{s.d}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        <section aria-labelledby="questions">
          <H2 id="questions">Questions</H2>
          <Questions items={page.questions} ringed />
        </section>

        <section
          aria-labelledby="ask"
          className="on-dark flex flex-col items-start justify-between gap-8 bg-ink px-6 py-10 sm:px-10 sm:py-14 lg:flex-row lg:items-center lg:px-16 lg:py-18"
        >
          <div className="max-w-[38.75rem]">
            <h2 id="ask" className="text-h2 text-balance text-white">
              Talk to us about {name}
            </h2>
            <p className="mt-3 text-[1.0625rem] leading-[1.625rem] text-mist">
              Tell us a little about what you need. Your message opens in your own WhatsApp or email, ready to send.
            </p>
          </div>
          <ButtonLink href={quote(name)} look="amber" arrow="→" className="shrink-0">
            Get a Quote
          </ButtonLink>
        </section>
      </div>

      <nav aria-label="Other services" className="wrap flex flex-col justify-between gap-2 py-10 sm:flex-row sm:gap-6">
        <Link href={previous.href} className={pager}>
          <span aria-hidden>← </span>
          <span className="sr-only">Previous: </span>
          {previous.name}
        </Link>
        <Link href={next.href} className={`${pager} text-right`}>
          <span className="sr-only">Next: </span>
          {next.name}
          <span aria-hidden> →</span>
        </Link>
      </nav>
    </div>
  )
}
