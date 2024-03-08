import AuthorAvatar from 'components/AuthorAvatar'
import CoverImage from 'components/CoverImage'
import Date from 'components/PostDate'
import type { Post } from 'lib/sanity.queries'
import Link from 'next/link'

export default function HeroPost(
  props: Pick<
    Post,
    'title' | 'coverImage' | 'date' | 'author' | 'slug' | 'post_categories'
  >,
) {
  const { title, coverImage, slug, post_categories } = props
  return (
    <section className="mt-20">
      <div className="mb-8 ">
        <CoverImage
          slug={slug}
          title={title}
          image={coverImage}
          priority
          post_categories={post_categories}
        />
      </div>
      <div className="mx-auto xl:max-w-screen-2xl">
        <h3 className="mb-4 text-4xl font-bold leading-tight lg:text-6xl">
          <Link
            href={`/projects/${post_categories}/${slug}`}
            className="hover:underline"
          >
            {title || 'Untitled'}
          </Link>
        </h3>
      </div>
    </section>
  )
}
