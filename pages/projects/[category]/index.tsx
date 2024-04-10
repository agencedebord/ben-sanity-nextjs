import Container from 'components/BlogContainer'
import BlogHeader from 'components/BlogHeader'
import Layout from 'components/BlogLayout'
import { Footer } from 'components/Footer'
import IndexPageHead from 'components/IndexPageHead'
import MoreStories from 'components/MoreStories'
import PostPage from 'components/PostPage'
import PreviewPostPage from 'components/PreviewPostPage'
import { SoftEaseIn } from 'components/animations/SoftEaseIn'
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

export default function AllProjectCategoriesRoute(props) {
  const { category, posts, menu, settings, footerMenu } = props
  const { site_title } = settings || {}
  return (
    <>
      <IndexPageHead
        settings={settings}
        meta_title={
          site_title +
          ' - ' +
          category.charAt(0).toUpperCase() +
          category.slice(1)
        }
        meta_description={settings.description}
      />
      <Layout preview={false} loading={false}>
        <Container>
          <BlogHeader settings={settings} level={2} menuItems={menu} />
          <SoftEaseIn>
            <h2 className="mt-32 mb-10 font-bold text-4xl">{category}</h2>
          </SoftEaseIn>
          {posts?.length > 0 && <MoreStories posts={posts} />}
          <Footer menuItems={footerMenu} settings={settings} />
        </Container>
      </Layout>
    </>
  )
}

export async function getStaticProps({ params }) {
  const client = getClient()
  const [settings, menu, footerMenu] = await Promise.all([
    getSettings(client),
    getMenu(client),
    getFooterMenu(client),
  ])
  const posts = await getAllPosts(client)
  const postsInSameCategory = posts.filter(
    (post) => post.post_categories === params.category,
  )

  return {
    props: {
      category: params.category,
      posts: postsInSameCategory,
      menu: menu,
      footerMenu: footerMenu,
      settings: settings,
    },
  }
}

export const getStaticPaths = async () => {
  const client = getClient()
  const posts = await getAllPosts(client)
  return {
    paths: posts.map((post) => ({
      params: {
        category: post.post_categories || [],
      },
    })),
    fallback: 'blocking',
  }
}
