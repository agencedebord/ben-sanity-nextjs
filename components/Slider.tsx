import { EmblaCarouselType, EmblaOptionsType } from 'embla-carousel'
import Image from 'next/image'
import React, { FC, ReactNode, Ref, useEffect, useState } from 'react'

type CustomSLiderProps = {
  children: ReactNode
  emblaRef: Ref<HTMLDivElement>
  emblaApi: EmblaCarouselType
  enableButtons?: boolean
  fullWidth?: boolean
  overflowHidden?: boolean
  slidesToScroll?: number
  buttonsPositionsClasses?: string
  options?: EmblaOptionsType
}
export const CustomSLider: FC<CustomSLiderProps> = ({
  children,
  emblaRef,
  enableButtons = true,
  fullWidth = false,
  overflowHidden = true,
  slidesToScroll,
  buttonsPositionsClasses,
  options,
  emblaApi,
}) => {
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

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
    const handleSelect = () => {
      if (emblaApi) {
        const canScrollPrev = emblaApi.canScrollPrev()
        const canScrollNext = emblaApi.canScrollNext()
        setCanScrollPrev(canScrollPrev)
        setCanScrollNext(canScrollNext)
      }
    }

    if (emblaApi) {
      emblaApi.on('select', handleSelect)
      handleSelect() // Call the function on slider load
    }
  }, [emblaApi])
  return (
    <div className="relative">
      {enableButtons && (
        <div className={`${buttonsPositionsClasses}`}>
          {canScrollPrev && (
            <div
              className="embla-prev absolute left-0 top-1/2 z-10 flex h-[50px] w-[50px] -translate-y-1/2 transform cursor-pointer items-center justify-center rounded-full border border-white bg-black shadow-xl"
              onClick={() => handleClick('prev')}
            >
              <Chevron direction="left" />
            </div>
          )}

          {canScrollNext && (
            <div
              className="embla-next absolute right-0 top-1/2 z-10 flex h-[50px] w-[50px] -translate-y-1/2 transform cursor-pointer items-center justify-center rounded-full border border-white bg-black shadow-xl"
              onClick={() => handleClick('next')}
            >
              <Chevron direction="right" />
            </div>
          )}
        </div>
      )}
      <div className="embla relative" ref={emblaRef}>
        <div className="flex gap-10">{children}</div>
      </div>
    </div>
  )
}

type ChevronProps = {
  direction: string
}

export const Chevron: FC<ChevronProps> = ({ direction = 'left' }) => {
  return (
    <Image
      src={`/svg/${
        direction === 'left' ? 'chevron-left.svg' : 'chevron-right.svg'
      }`}
      alt="chevron-left"
      width="25"
      height="25"
    />
  )
}
