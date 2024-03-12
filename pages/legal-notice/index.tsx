import Container from 'components/BlogContainer'
import BlogHeader from 'components/BlogHeader'
import Layout from 'components/BlogLayout'
import { Footer } from 'components/Footer'
import IndexPageHead from 'components/IndexPageHead'
import PostTitle from 'components/PostTitle'
import { readToken } from 'lib/sanity.api'
import {
  getClient,
  getFooterMenu,
  getLegalNotice,
  getMenu,
  getSettings,
} from 'lib/sanity.client'
import { LegalNotice, Menu, Settings } from 'lib/sanity.queries'
import { GetStaticProps } from 'next'

import Contact from '../../components/Contact'

interface Props {
  menu: Menu
  settings: Settings
  legalNoticeContent: LegalNotice
  footerMenu: Menu
}

interface Query {
  [key: string]: string
}

export default function IndexPage(props: Props) {
  const { menu, settings, legalNoticeContent, footerMenu } = props

  return (
    <>
      <IndexPageHead
        settings={settings}
        meta_title={settings.site_title + ' - Legal notice'}
        meta_description={
          legalNoticeContent[0].meta_description || 'Legal notice description'
        }
      />
      <Layout preview={false}>
        <Container>
          <BlogHeader settings={settings} level={1} menuItems={menu} />
          <div className="mb-20">
            <h1 className="mb-5 text-5xl font-bold">Legal notice</h1>
            <div>
              {legalNoticeContent[0]?.content.map((content, index: number) => (
                <div
                  className={
                    content.style === 'h1'
                      ? 'mb-5 text-3xl font-bold'
                      : content.style === 'h2'
                      ? 'mb-5 text-2xl font-bold'
                      : content.style === 'h3'
                      ? 'text-1xl mb-5 font-bold'
                      : ''
                  }
                  key={index}
                >
                  {content.children.map((contentItem, index: number) => (
                    <div key={index}>{contentItem.text}</div>
                  ))}
                </div>
              ))}
            </div>
          </div>
          <Footer menuItems={footerMenu} settings={settings} />
        </Container>
      </Layout>
    </>
  )
}

export const getStaticProps = async (ctx) => {
  const { draftMode = false } = ctx
  const client = getClient(draftMode ? { token: readToken } : undefined)

  const [settings, legalNoticeContent, menu, footerMenu] = await Promise.all([
    getSettings(client),
    getLegalNotice(client),
    getMenu(client),
    getFooterMenu(client),
  ])
  return {
    props: {
      menu,
      settings,
      legalNoticeContent,
      footerMenu,
      draftMode,
      token: draftMode ? readToken : '',
    },
  }
}
