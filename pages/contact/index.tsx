import Container from 'components/BlogContainer'
import BlogHeader from 'components/BlogHeader'
import Layout from 'components/BlogLayout'
import { description, title } from 'lib/demo.data'
import { readToken } from 'lib/sanity.api'
import { getClient, getMenu, getSettings } from 'lib/sanity.client'
import { Menu } from 'lib/sanity.queries'
import { GetStaticProps } from 'next'
import { Settings } from 'sanity'

import Contact from '../../components/Contact'

interface Props {
  menu: Menu
  settings: Settings
}

interface Query {
  [key: string]: string
}

export default function IndexPage(props: Props) {
  const { settings } = props;
  return (
    <Layout preview={false}>
      <Container>
        <BlogHeader
          title={title}
          description={description}
          level={1}
          menuItems={props.menu}
        />
        <Contact infos={settings} />
      </Container>
    </Layout>
  )
}

export const getStaticProps = async (ctx) => {
  const { draftMode = false } = ctx
  const client = getClient(draftMode ? { token: readToken } : undefined)

  const [settings, menu] = await Promise.all([
    getSettings(client),
    getMenu(client),
  ])
  return {
    props: {
      menu,
      settings,
      draftMode,
      token: draftMode ? readToken : '',
    },
  }
}
