import Container from 'components/BlogContainer'
import BlogHeader from 'components/BlogHeader'
import Layout from 'components/BlogLayout'
import { description, title } from 'lib/demo.data'
import { readToken } from 'lib/sanity.api'
import { getClient, getFooterMenu, getMenu, getSettings } from 'lib/sanity.client'
import { Menu } from 'lib/sanity.queries'
import { GetStaticProps } from 'next'
import { Settings } from 'sanity'

import Contact from '../../components/Contact'
import { Footer } from 'components/Footer'

interface Props {
  menu: Menu
  settings: Settings
  footerMenu: Menu
}

interface Query {
  [key: string]: string
}

export default function IndexPage(props: Props) {
  const { settings, footerMenu } = props;
  return (
    <Layout preview={false}>
      <Container>
        <BlogHeader
          settings={settings}
          title={title}
          description={description}
          level={1}
          menuItems={props.menu}
        />
        <Contact infos={settings} />
        <Footer menuItems={footerMenu} settings={settings}/>
      </Container>
    </Layout>
  )
}

export const getStaticProps = async (ctx) => {
  const { draftMode = false } = ctx
  const client = getClient(draftMode ? { token: readToken } : undefined)

  const [settings, menu, footerMenu] = await Promise.all([
    getSettings(client),
    getMenu(client),
    getFooterMenu(client),
  ])
  return {
    props: {
      menu,
      settings,
      footerMenu,
      draftMode,
      token: draftMode ? readToken : '',
    },
  }
}
