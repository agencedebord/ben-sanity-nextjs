import { toPlainText } from '@portabletext/react'
import BlogMeta from 'components/BlogMeta'
import * as demo from 'lib/demo.data'
import { Settings } from 'lib/sanity.queries'
import Head from 'next/head'

export interface IndexPageHeadProps {
  settings: Settings
  meta_title?: string
  meta_description?: string
}

export default function IndexPageHead({
  settings,
  meta_title,
  meta_description,
}: IndexPageHeadProps) {
  const { site_title, site_subtitle, description } = settings

  return (
    <Head>
      <title>{meta_title ?? site_title + ' | ' + site_subtitle}</title>
      <BlogMeta />
      <meta key="description" name="description" content={meta_description ?? description} />
      <meta
        property="og:image"
        // Because OG images must have a absolute URL, we use the
        // `VERCEL_URL` environment variable to get the deployment’s URL.
        // More info:
        // https://vercel.com/docs/concepts/projects/environment-variables
        content={`${'https://' + process.env.VERCEL_URL}`}
      />
    </Head>
  )
}
