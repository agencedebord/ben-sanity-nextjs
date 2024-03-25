import useEmblaCarousel from 'embla-carousel-react'
import { urlForImage } from 'lib/sanity.image'
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import { CustomSLider } from './Slider'

interface CoverImageProps {
  title: string
  slug?: string
  image: any
  priority?: boolean
  post_categories?: string
  gallery?: any
  galleryIndex?: number
}

export default function CoverImage(props: CoverImageProps) {
  const {
    title,
    slug,
    image: source,
    priority,
    post_categories,
    gallery,
    galleryIndex,
  } = props
  const [viewCarousel, setViewCarousel] = useState(false)

  const sourceWidth = 2000
  const sourceHeight = 857
  const [emblaRef, emblaApi] = useEmblaCarousel()

  emblaApi?.scrollTo(galleryIndex)

  const image = source?.asset?._ref ? (
    <div className="group h-full overflow-hidden">
      {viewCarousel && (
        <div className="fixed left-1/2 top-1/2 z-50 flex h-screen w-screen -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-black/75 p-40">
          <CustomSLider emblaRef={emblaRef} emblaApi={emblaApi}>
            {gallery?.map((image, index) => (
              <Image
                key={image._key ?? index}
                className="max-h-[70vh]"
                width={sourceWidth}
                height={sourceHeight}
                alt={`Cover Image for ${title}`}
                src={urlForImage(image).url()}
                priority={priority}
                style={{
                  aspectRatio: source?.ratio?.name,
                }}
              />
            ))}
          </CustomSLider>
          <div
            onClick={() => setViewCarousel(false)}
            className="absolute right-10 top-10 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border-2 border-white text-3xl font-medium text-white transition-all duration-300 hover:bg-white hover:text-black"
          >
            &#10005;
          </div>
        </div>
      )}
      <Image
        className="h-auto w-full cursor-pointer shadow-lg transition-all duration-300 group-hover:opacity-75 group-hover:shadow-2xl"
        width={sourceWidth}
        height={sourceHeight}
        onClick={() => setViewCarousel(true)}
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
