import useEmblaCarousel from 'embla-carousel-react'
import React, { FC, ReactNode } from 'react'

type CustomSLiderProps = {
  children: ReactNode
}
export const CustomSLider: FC<CustomSLiderProps> = ({ children }) => {
  const [emblaRef] = useEmblaCarousel()

  return (
    <div className="embla" ref={emblaRef}>
      <div className="flex gap-10">{children}</div>
    </div>
  )
}
