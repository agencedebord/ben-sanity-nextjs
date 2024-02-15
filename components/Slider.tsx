import useEmblaCarousel from 'embla-carousel-react'
import React, { FC, ReactNode, useEffect, useState } from 'react'

type CustomSLiderProps = {
  children: ReactNode
}
export const CustomSLider: FC<CustomSLiderProps> = ({ children }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel()

  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)

  const handleClick = (scrollDirection: 'prev' | 'next') => {
    if (emblaApi) {
      if (scrollDirection === 'prev') {
        emblaApi.scrollPrev()
      } else if (scrollDirection === 'next') {
        emblaApi.scrollNext()
      }
    }
  }
  useEffect(() => {
    if (emblaApi) {
      emblaApi.on('select', () => {
        !emblaApi.canScrollPrev()
          ? setCanScrollPrev(false)
          : setCanScrollPrev(true)

        !emblaApi.canScrollNext()
          ? setCanScrollNext(false)
          : setCanScrollNext(true)
      })
    }
  }, [emblaApi])

  return (
    <div className="embla relative" ref={emblaRef}>
      <div className="flex gap-10 ">{children}</div>
      {canScrollPrev && (
        <div className="absolute top-1/2 -left-16 transform -translate-y-1/2">
          <button
            className="prev-button bg-white text-black rounded-full flex items-center p-2"
            onClick={() => handleClick('prev')}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
        </div>
      )}
      {canScrollNext && (
        <div className="absolute top-1/2 -right-16 transform -translate-y-1/2">
          <button
            className="next-button bg-white text-black rounded-full flex items-center p-2"
            onClick={() => handleClick('next')}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  )
}
