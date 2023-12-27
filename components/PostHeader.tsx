import Avatar from 'components/AuthorAvatar'
import CoverImage from 'components/CoverImage'
import Date from 'components/PostDate'
import PostTitle from 'components/PostTitle'
import type { Post } from 'lib/sanity.queries'

export default function PostHeader(
  props: Pick<
    Post,
    | 'title'
    | 'coverImage'
    | 'date'
    | 'author'
    | 'slug'
    | 'gallery'
    | 'content'
    | 'director'
    | 'post_categories'
    | 'youtube_url'
  >,
) {
  const { title, coverImage, date, author, slug, gallery, post_categories } =
    props
  return (
    <>
      <PostTitle>{title}</PostTitle>
      <div className="grid  gap-10">
        <div className="h-full">
          <CoverImage
            title={title}
            image={coverImage}
            priority
            handleViewImage
            post_categories={post_categories}
          />
        </div>
        <div className="gallery grid md:grid-cols-3 grid-cols-2  gap-10">
          {gallery?.images &&
            gallery.images.map((image) => (
              <div key={image._key}>
                <CoverImage
                  title={title}
                  image={image}
                  priority
                  handleViewImage
                />
              </div>
            ))}
        </div>
      </div>
    </>
  )
}
