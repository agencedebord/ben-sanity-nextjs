/**
 * This component uses Portable Text to render a post body.
 *
 * You can learn more about Portable Text on:
 * https://www.sanity.io/docs/block-content
 * https://github.com/portabletext/react-portabletext
 * https://portabletext.org/
 *
 */
import {
  PortableText,
  type PortableTextReactComponents,
} from '@portabletext/react'

import styles from './PostBody.module.css'
import PostInfos from './PostInfos'
import { SanityImage } from './SanityImage'
import { Subtitle } from './Subtitle'

const myPortableTextComponents: Partial<PortableTextReactComponents> = {
  types: {
    image: ({ value }) => {
      return <SanityImage {...value} />
    },
  },
}

export default function PostBody({
  content,
  director,
  urlEmbed,
  production,
  interpretation,
  synopsis,
  prix,
}) {
  const commonClasses = "bg-slate-50 rounded-lg p-4" 
  return (
    <div className={`mt-5`}>
      <div className={`${commonClasses}`}>
        <Subtitle text="General informations" />
        <PortableText value={content} />
      </div>
      <PostInfos
        commonClasses={commonClasses}
        director={director}
        urlEmbed={urlEmbed}
        production={production}
        interpretation={interpretation}
        synopsis={synopsis}
        prix={prix}
      />
    </div>
  )
}
