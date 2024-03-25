import {
  PortableText,
  type PortableTextReactComponents,
} from '@portabletext/react'
import { SanityImage } from './SanityImage'

const myPortableTextComponents: Partial<PortableTextReactComponents> = {
  types: {
    image: ({ value }) => {
      return <SanityImage {...value} alt={value.altText ?? 'Image'} />
    },
  },
}

export const PageComponent = ({ pageInfos }) => {
  const { title, content } = pageInfos
  return (
    <div className="mt-32 mb-20">
      <h1 className="mb-8 text-3xl font-bold leading-tight">{title}</h1>

      <PortableText value={content} components={myPortableTextComponents} />
    </div>
  )
}
