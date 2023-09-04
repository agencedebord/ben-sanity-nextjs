import Container from 'components/BlogContainer'
import BlogHeader from 'components/BlogHeader'
import Layout from 'components/BlogLayout'
import { CVList } from 'components/CVList'
import { description, title } from 'lib/demo.data'
import { readToken } from 'lib/sanity.api'
import { getClient, getCV, getMenu, getSettings } from 'lib/sanity.client'
import { CV, Menu, Settings } from 'lib/sanity.queries'

interface Props {
  menu: Menu
  settings: Settings
  cv: CV
}

export default function IndexPage(props: Props) {
  const { cv, menu } = props
  return (
    <Layout preview={false}>
      <Container>
        <BlogHeader
          title={title}
          description={description}
          level={1}
          menuItems={menu}
        />
        <CVList data={cv[0].cv} />
      </Container>
    </Layout>
  )
}

export async function getStaticProps({ ctx }) {
  const { draftMode = false } = ctx
  const client = getClient(draftMode ? { token: readToken } : undefined)

  const [cv, settings, menu] = await Promise.all([
    getCV(client),
    getSettings(client),
    getMenu(client),
  ])
  return {
    props: {
      cv,
      settings,
      menu,
      token: draftMode ? readToken : '',
    },
    // If webhooks isn't setup then attempt to re-generate in 1 minute intervals
    revalidate: process.env.SANITY_REVALIDATE_SECRET ? undefined : 60,
  }
}
