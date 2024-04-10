import Container from 'components/BlogContainer'
import BlogHeader from 'components/BlogHeader'
import Layout from 'components/BlogLayout'
import HeroPost from 'components/HeroPost'
import IndexPageHead from 'components/IndexPageHead'
import MoreStories from 'components/MoreStories'
import type { Menu, Post, Settings } from 'lib/sanity.queries'
import { Footer } from './Footer'
import { SoftEaseIn } from './animations/SoftEaseIn'

export interface IndexPageProps {
  preview?: boolean
  loading?: boolean
  posts: Post[]
  settings: Settings
  menu: Menu
  footerMenu: Menu
}

export default function IndexPage(props: IndexPageProps) {
  const { preview, loading, posts, settings, menu, footerMenu } = props
  const [heroPost, ...morePosts] = posts || []
  const { site_title, description } = settings || {}

  return (
    <>
      <IndexPageHead settings={settings} />
      <Layout preview={preview} loading={loading}>
        <BlogHeader settings={settings} level={1} menuItems={menu} />
        {heroPost && (
          <SoftEaseIn>
            <HeroPost
              title={heroPost.title}
              coverImage={heroPost.coverImage}
              date={heroPost.date}
              author={heroPost.author}
              slug={heroPost.slug}
              post_categories={heroPost.post_categories}
            />
          </SoftEaseIn>
        )}
        <Container>
          {morePosts.length > 0 && <MoreStories posts={morePosts} />}
          <Footer menuItems={footerMenu} settings={settings} />
        </Container>
      </Layout>
    </>
  )
}
