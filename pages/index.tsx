import IndexPage from 'components/IndexPage'
import PreviewIndexPage from 'components/PreviewIndexPage'
import { readToken } from 'lib/sanity.api'
import { getAllPosts, getClient, getMenu, getSettings } from 'lib/sanity.client'
import { Menu, Post, Settings } from 'lib/sanity.queries'
import { GetStaticProps } from 'next'
import type { SharedPageProps } from 'pages/_app'

interface PageProps extends SharedPageProps {
  posts: Post[]
  settings: Settings
  menu: Menu
}

interface Query {
  [key: string]: string
}

export default function Page(props: PageProps) {
  const { posts, settings, draftMode, menu } = props

  if (draftMode) {
    return <PreviewIndexPage posts={posts} settings={settings} menu={menu} />
  }

  return <IndexPage posts={posts} settings={settings} menu={menu} />
}

export const getStaticProps: GetStaticProps<PageProps, Query> = async (ctx) => {
  const { draftMode = false } = ctx
  const client = getClient(draftMode ? { token: readToken } : undefined)

  const [settings, posts = [], menu] = await Promise.all([
    getSettings(client),
    getAllPosts(client),
    getMenu(client),
  ])

  return {
    props: {
      posts,
      settings,
      menu,
      draftMode,
      token: draftMode ? readToken : '',
    },
  }
}
