import Avatar from 'components/AuthorAvatar'
import CoverImage from 'components/CoverImage'
import Date from 'components/PostDate'
import type { Post } from 'lib/sanity.queries'
import Link from 'next/link'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

export default function PostPreview({
  title,
  coverImage,
  date,
  author,
  slug,
  post_categories,
  index,
}: Omit<Post, '_id'>) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })
  return (
    <div
      className="postPreview flex flex-col w-full"
      style={{
        transform: isInView ? 'translateY(0px)' : 'translateY(200px)',
        opacity: isInView ? 1 : 0,
        transition: 'all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) .2s',
      }}
      ref={ref}
    >
      <div className="mb-1">
        <CoverImage
          slug={slug}
          title={title}
          image={coverImage}
          priority={false}
          post_categories={post_categories}
        />
      </div>
      <div className="flex items-center justify-between">
        <h3 className="mb-7 text-2xl font-bold leading-snug">
          <Link
            href={`/projects/${post_categories}/${slug}`}
            className="hover:underline"
          >
            {title}
          </Link>
        </h3>
      </div>
      {author && <Avatar name={author.name} picture={author.picture} />}
    </div>
  )
}
