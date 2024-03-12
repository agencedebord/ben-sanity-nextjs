import Avatar from 'components/AuthorAvatar'
import CoverImage from 'components/CoverImage'
import Date from 'components/PostDate'
import type { Post } from 'lib/sanity.queries'
import Link from 'next/link'

export default function PostPreview({
  title,
  coverImage,
  date,
  author,
  slug,
  post_categories,
}: Omit<Post, '_id'>) {
  return (
    <div className="postPreview flex h-auto flex-col">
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
