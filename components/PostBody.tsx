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
  date,
  post_categories,
  youtube_url,
}) {
  return (
    <div className={`grid lg:grid-cols-2 gap-10 mt-5`}>
      <PortableText value={content} />
      <PostInfos
        director={director}
        date={date}
        post_categories={post_categories}
        youtube_url={youtube_url}
      />
    </div>
  )
}
