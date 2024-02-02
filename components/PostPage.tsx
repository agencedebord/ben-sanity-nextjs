import Container from 'components/BlogContainer'
import BlogHeader from 'components/BlogHeader'
import Layout from 'components/BlogLayout'
import MoreStories from 'components/MoreStories'
import PostBody from 'components/PostBody'
import PostHeader from 'components/PostHeader'
import PostPageHead from 'components/PostPageHead'
import PostTitle from 'components/PostTitle'
import SectionSeparator from 'components/SectionSeparator'
import type { Menu, Post, Settings } from 'lib/sanity.queries'
import { notFound } from 'next/navigation'

import { Footer } from './Footer'

export interface PostPageProps {
  preview?: boolean
  loading?: boolean
  post: Post
  morePosts: Post[]
  settings: Settings
  menu: Menu
  footerMenu: Menu
}

const NO_POSTS: Post[] = []

export default function PostPage(props: PostPageProps) {
  const {
    preview,
    loading,
    morePosts = NO_POSTS,
    post,
    settings,
    menu,
    footerMenu,
  } = props
  const { site_title } = settings || {}

  const slug = post?.slug

  if (!slug && !preview) {
    notFound()
  }


  return (
    <>
      <PostPageHead settings={settings} post={post} />
      <Layout preview={preview} loading={loading}>
        <Container>
          <BlogHeader settings={settings} level={2} menuItems={menu} />
          {preview && !post ? (
            <PostTitle>Loading…</PostTitle>
          ) : (
            <>
              <article>
                <PostHeader
                  title={post.title}
                  coverImage={post.coverImage}
                  post_categories={post.post_categories}
                  date={post.date}
                  author={post.author}
                  gallery={post.gallery}
                />
                <PostBody
                  content={post.content}
                  production={post.production}
                  interpretation={post.interpretation}
                  synopsis={post.synopsis}
                  director={post.director}
                  date={post.date}
                  post_categories={post.post_categories}
                  url={post.url}
                  urlEmbed={post.urlEmbed}
                  prix={post.prix}
                  festival={post.festival}
                />
              </article>
              <SectionSeparator />
              {morePosts?.length > 0 && <MoreStories posts={morePosts} />}
            </>
          )}
          <Footer menuItems={footerMenu} settings={settings} />
        </Container>
      </Layout>
    </>
  )
}
