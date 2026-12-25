import type { Metadata } from 'next'
import Layout from './v3/layout'
import { NotFound } from '@/v3/pages/NotFound'

export const metadata: Metadata = { title: 'Page not found | Aashaar' }

export default function GlobalNotFound() {
  return (
    <Layout params={Promise.resolve({})}>
      <NotFound />
    </Layout>
  )
}
