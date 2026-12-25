import type { Metadata } from 'next'
import { ServicePage } from '@/v4/pages/ServicePage'
import { services } from '@/v4/services'

/** Only the six services exist. Any other address is a 404. */
export const dynamicParams = false
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }))

type Props = PageProps<'/v4/services/[slug]'>
const find = async ({ params }: Props) => {
  const { slug } = await params
  return services.find((s) => s.slug === slug)!
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { name, text } = await find(props)
  return { title: name, description: `${text} By Aashaar in Coimbatore, with a 1-year service warranty.` }
}

export default async function Page(props: Props) {
  return <ServicePage name={(await find(props)).name} />
}
