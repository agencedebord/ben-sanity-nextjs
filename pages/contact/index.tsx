import Container from 'components/BlogContainer'
import BlogHeader from 'components/BlogHeader'
import Layout from 'components/BlogLayout'
import { Footer } from 'components/Footer'
import IndexPageHead from 'components/IndexPageHead'
import { description } from 'lib/demo.data'
import { readToken } from 'lib/sanity.api'
import {
  getClient,
  getFooterMenu,
  getMenu,
  getSettings,
} from 'lib/sanity.client'
import { Menu } from 'lib/sanity.queries'
import { Settings } from 'lib/sanity.queries'
import { GetStaticProps } from 'next'

import Contact from '../../components/Contact'

interface Props {
  menu: Menu
  settings: Settings
  footerMenu: Menu
}

interface Query {
  [key: string]: string
}

export default function IndexPage(props: Props) {
  const { settings, footerMenu } = props
  return (
    <>
      <IndexPageHead
        settings={settings}
        meta_title={settings.site_title + ' - Contact'}
        meta_description={settings.description ?? settings.description}
      />
      <Layout preview={false}>
        <Container>
          <BlogHeader settings={settings} level={1} menuItems={props.menu} />
          <Contact infos={settings} />
          <Footer menuItems={footerMenu} settings={settings} />
        </Container>
      </Layout>
    </>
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
