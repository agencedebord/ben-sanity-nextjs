import Container from 'components/BlogContainer'
import BlogHeader from 'components/BlogHeader'
import Layout from 'components/BlogLayout'
import Contact from 'components/Contact'
import { CVList } from 'components/CVList'
import { Footer } from 'components/Footer'
import IndexPageHead from 'components/IndexPageHead'
import { LegalNoticeComponent } from 'components/LegalNoticeComponent'
import { PageComponent } from 'components/PageComponent'
import { readToken } from 'lib/sanity.api'
import {
  getAllPageSlugs,
  getAllPostsSlugs,
  getClient,
  getCV,
  getFooterMenu,
  getLegalNotice,
  getMenu,
  getPostBySlug,
  getSettings,
} from 'lib/sanity.client'
import { CV, LegalNotice, Menu, Page } from 'lib/sanity.queries'
import { Settings } from 'lib/sanity.queries'

interface Props {
  menu: Menu
  settings: Settings
  footerMenu: Menu
  pageInfos: Page
  legalNoticeContent: LegalNotice
  cv: CV
}

interface Query {
  [key: string]: string
}

export default function IndexPage(props: Props) {
  const { settings, footerMenu, pageInfos, legalNoticeContent, cv } = props
  return (
    <>
      <IndexPageHead
        settings={settings}
        meta_title={settings.site_title + ' - Contact'}
        meta_description={pageInfos.meta_description ?? settings.description}
      />
      <Layout preview={false}>
        <Container>
          <BlogHeader settings={settings} level={1} menuItems={props.menu} />
          {pageInfos.title === 'Contact' && <Contact infos={settings} />}
          {pageInfos.title === 'Legal notice' && legalNoticeContent && (
            <LegalNoticeComponent contents={legalNoticeContent[0]?.content} />
          )}
          {pageInfos.title === 'Biographie' && (
            <PageComponent pageInfos={pageInfos} />
          )}
          {pageInfos.title === 'CV' && cv[0].cv && <CVList data={cv[0].cv} />}
          <Footer menuItems={footerMenu} settings={settings} />
        </Container>
      </Layout>
    </>
  )
}

export const getStaticProps = async (ctx) => {
  const { draftMode = false, params } = ctx

  const client = getClient(draftMode ? { token: readToken } : undefined)

  const [settings, menu, footerMenu, pageInfos, legalNoticeContent, cv] =
    await Promise.all([
      getSettings(client),
      getMenu(client),
      getFooterMenu(client),
      getPostBySlug(client, params.slug),
      getLegalNotice(client),
      getCV(client),
    ])
  return {
    props: {
      menu,
      pageInfos,
      settings,
      footerMenu,
      draftMode,
      legalNoticeContent,
      cv,
      token: draftMode ? readToken : '',
    },
    revalidate: process.env.SANITY_REVALIDATE_SECRET ? undefined : 60,
  }
}

export const getStaticPaths = async () => {
  const pagesSlug = await getAllPageSlugs()
  return {
    paths: pagesSlug.map((currentSlug) => `/${currentSlug}`) || [],
    fallback: false,
  }
}
