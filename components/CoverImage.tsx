import cn from 'classnames'
import { urlForImage } from 'lib/sanity.image'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

interface CoverImageProps {
  title: string
  slug?: string
  image: any
  priority?: boolean
  handleViewImage?: boolean
  post_categories?: string
}

export default function CoverImage(props: CoverImageProps) {
  const {
    title,
    slug,
    image: source,
    priority,
    handleViewImage,
    post_categories,
  } = props
  const handleView = (image) => setViewImage(image)
  const [viewImage, setViewImage] = useState(undefined)

  const sourceWidth = 2000
  const sourceHeight = 857

  const image = source?.asset?._ref ? (
    <div className="group h-full overflow-hidden">
      {viewImage && (
        <div className="h-screen w-screen p-40 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-black/75 flex items-center justify-center">
          <Image
            className="max-h-[70vh]"
            width={sourceWidth}
            height={sourceHeight}
            alt={`Cover Image for ${title}`}
            src={urlForImage(viewImage).url()}
            priority={priority}
            style={{
              aspectRatio: source?.ratio?.name,
            }}
          />
          <div
            onClick={() => setViewImage(undefined)}
            className="text-white hover:bg-white hover:text-black transition-all duration-300 font-medium text-3xl absolute right-10 cursor-pointer top-10 rounded-full border-2 border-white w-12 h-12 flex justify-center items-center"
          >
            &#10005;
          </div>
        </div>
      )}
      <Image
        className="w-full h-auto shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:opacity-75 cursor-pointer"
        width={sourceWidth}
        height={sourceHeight}
        onClick={() => handleViewImage && handleView(source)}
        alt={`Cover Image for ${title}`}
        src={urlForImage(source).url()}
        priority={priority}
        style={{
          aspectRatio: source?.ratio?.name,
        }}
      />
    </div>
  ) : (
    <div style={{ paddingTop: '50%', backgroundColor: '#ddd' }} />
  )

  return (
    <div className="h-full">
      {slug ? (
        <Link href={`/projects/${post_categories}/${slug}`} aria-label={title}>
          {image}
        </Link>
      ) : (
        image
      )}
    </div>
  )
}
