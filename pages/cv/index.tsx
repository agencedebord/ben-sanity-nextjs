import Container from 'components/BlogContainer'
import BlogHeader from 'components/BlogHeader'
import Layout from 'components/BlogLayout'
import { CVList } from 'components/CVList'
import { Footer } from 'components/Footer'
import IndexPageHead from 'components/IndexPageHead'
import { description, title } from 'lib/demo.data'
import { readToken } from 'lib/sanity.api'
import { getClient, getCV, getFooterMenu, getMenu, getSettings } from 'lib/sanity.client'
import { CV, Menu, Settings } from 'lib/sanity.queries'

interface Props {
  menu: Menu
  settings: Settings
  cv: CV
  footerMenu: Menu
}

export default function IndexPage(props: Props) {
  const { cv, menu, settings, footerMenu } = props
  return (
    <>
    <IndexPageHead 
    settings={settings}
         meta_title={settings.site_title + ' - Contact'}
         meta_description={settings.description ?? settings.description}
    />
      <Layout preview={false}>
        <Container>
          <BlogHeader
            settings={settings} 
            level={1}
            menuItems={menu}
          />
          <CVList data={cv[0].cv} />
          <Footer menuItems={footerMenu} settings={settings} />
        </Container>
      </Layout>
    </>
  )
}

export const getStaticProps = async (ctx) => {
  const { draftMode = false } = ctx
  const client = getClient(draftMode ? { token: readToken } : undefined)

  const [cv, settings, menu, footerMenu] = await Promise.all([
    getCV(client),
    getSettings(client),
    getFooterMenu(client),
    getMenu(client),
  ])
  return {
    props: {
      cv,
      settings,
      menu,
      footerMenu,
      token: draftMode ? readToken : '',
    },
    // If webhooks isn't setup then attempt to re-generate in 1 minute intervals
    revalidate: process.env.SANITY_REVALIDATE_SECRET ? undefined : 60,
  }
}
