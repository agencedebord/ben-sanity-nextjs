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
  >,
) {
  const { title, coverImage, date, author, slug, gallery, post_categories } =
    props

  const galleryImages = gallery?.images
    ? [coverImage, ...gallery?.images]
    : [coverImage]
  return (
    <>
      <PostTitle>{title}</PostTitle>
      <div className="grid gap-10">
        <div className="gallery grid md:grid-cols-3 gap-10">
          {galleryImages &&
            galleryImages.map((image, index) => (
              <div
                key={image._key ?? index}
                className={
                  index === 0
                    ? 'row-start-1 row-end-4 col-start-1 col-end-4 min-w-full'
                    : 'md:row-auto md:col-auto row-span-3 col-span-3'
                }
              >
                <CoverImage
                  galleryIndex={index}
                  title={title}
                  image={image}
                  priority
                  gallery={galleryImages}
                />
              </div>
            ))}
        </div>
      </div>
    </>
  )
}
