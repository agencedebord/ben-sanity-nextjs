import Avatar from 'components/AuthorAvatar'
import CoverImage from 'components/CoverImage'
import Date from 'components/PostDate'
import type { Post } from 'lib/sanity.queries'
import Link from 'next/link'

export default function PostPreview({
  title,
  coverImage,
  date,
  excerpt,
  author,
  slug,
  post_categories,
}: Omit<Post, '_id'>) {

  return (
    <div className="postPreview">
      <div className="mb-5">
        <CoverImage
          slug={slug}
          title={title}
          image={coverImage}
          priority={false}
          post_categories={post_categories}
          disableGallery
        />
      </div>
      <div className="flex justify-between items-center">
        <h3 className="mb-3 text-3xl font-bold leading-snug">
          <Link
            href={`/projects/${post_categories}/${slug}`}
            className="hover:underline"
          >
            {title}
          </Link>
        </h3>
      </div>
      {excerpt && <p className="mb-4 text-lg leading-relaxed">{excerpt}</p>}
      {author && <Avatar name={author.name} picture={author.picture} />}
    </div>
  )
}
