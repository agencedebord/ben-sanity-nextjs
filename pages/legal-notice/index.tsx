import Container from 'components/BlogContainer'
import BlogHeader from 'components/BlogHeader'
import Layout from 'components/BlogLayout'
import { description, title } from 'lib/demo.data'
import { readToken } from 'lib/sanity.api'
import {
  getClient,
  getLegalNotice,
  getMenu,
  getSettings,
} from 'lib/sanity.client'
import { LegalNotice, Menu } from 'lib/sanity.queries'
import { GetStaticProps } from 'next'
import { Settings } from 'sanity'

import Contact from '../../components/Contact'
import PostTitle from 'components/PostTitle'

interface Props {
  menu: Menu
  settings: Settings
  legalNoticeContent: LegalNotice
}

interface Query {
  [key: string]: string
}

export default function IndexPage(props: Props) {
  const { settings, legalNoticeContent } = props
  console.log(legalNoticeContent[0])
  return (
    <Layout preview={false}>
      <Container>
        <BlogHeader
          title={title}
          description={description}
          level={1}
          menuItems={props.menu}
        />
        <div>
          <h1 className="text-5xl font-bold mb-5">Legal notice</h1>
          <div>
            {legalNoticeContent[0]?.content.map((content, index: number) => (
              <div
                className={
                  content.style === 'h1'
                    ? 'text-3xl font-bold mb-5'
                    : content.style === 'h2'
                    ? 'text-2xl font-bold mb-5'
                    : content.style === 'h3'
                    ? 'text-1xl font-bold mb-5'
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
      </Container>
    </Layout>
  )
}

export const getStaticProps = async (ctx) => {
  const { draftMode = false } = ctx
  const client = getClient(draftMode ? { token: readToken } : undefined)

  const [settings, legalNoticeContent, menu] = await Promise.all([
    getSettings(client),
    getLegalNotice(client),
    getMenu(client),
  ])
  return {
    props: {
      menu,
      settings,
      legalNoticeContent,
      draftMode,
      token: draftMode ? readToken : '',
    },
  }
}
