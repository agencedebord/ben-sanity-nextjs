
import React, { FC, ReactNode, Ref } from 'react'

type CustomSLiderProps = {
  children: ReactNode
  emblaRef: Ref<HTMLDivElement>
}
export const CustomSLider: FC<CustomSLiderProps> = ({ children, emblaRef }) => {

  return (
    <div className="embla" ref={emblaRef}>
      <div className="flex gap-10">{children}</div>
    </div>
  )
}
