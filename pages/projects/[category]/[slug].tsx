import PostPage from 'components/PostPage'
import PostPageHead from 'components/PostPageHead'
import PreviewPostPage from 'components/PreviewPostPage'
import { readToken } from 'lib/sanity.api'
import {
  getAllPosts,
  getAllPostsCategories,
  getAllPostsSlugs,
  getClient,
  getFooterMenu,
  getMenu,
  getPostAndMoreStories,
  getSettings,
} from 'lib/sanity.client'
import { Menu, Post, Settings } from 'lib/sanity.queries'
import { GetStaticProps } from 'next'
import type { SharedPageProps } from 'pages/_app'

interface PageProps extends SharedPageProps {
  post: Post
  morePosts: Post[]
  settings?: Settings
  menu: Menu
  footerMenu: Menu
}

interface Query {
  [key: string]: string
}

export default function ProjectSlugRoute(props: PageProps) {
  const { settings, post, morePosts, menu, draftMode, footerMenu } = props

  if (draftMode) {
    return (
      <PreviewPostPage
        post={post}
        morePosts={morePosts}
        settings={settings}
        menu={menu}
        footerMenu={footerMenu}
      />
    )
  }

  return (
    <PostPage
      post={post}
      morePosts={morePosts}
      settings={settings}
      menu={menu}
      footerMenu={footerMenu}
    />
  )
}

export const getStaticProps: GetStaticProps<PageProps, Query> = async (ctx) => {
  const { draftMode = false, params = {} } = ctx
  const client = getClient(draftMode ? { token: readToken } : undefined)

  const [settings, { post, morePosts }, menu, footerMenu] = await Promise.all([
    getSettings(client),
    getPostAndMoreStories(client, params.slug),
    getMenu(client),
    getFooterMenu(client),
  ])

  if (!post) {
    return {
      notFound: true,
    }
  }

  return {
    props: {
      post,
      morePosts,
      settings,
      menu,
      footerMenu,
      draftMode,
      token: draftMode ? readToken : '',
    },
  }
}

export const getStaticPaths = async () => {
  const client = getClient()
  const posts = await getAllPosts(client)
  return {
    paths:
      posts?.map(
        ({ slug, post_categories }) => `/projects/${post_categories}/${slug}`,
      ) || [],
    fallback: 'blocking',
  }
}
