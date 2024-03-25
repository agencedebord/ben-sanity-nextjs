/**
 * This component uses Portable Text to render a post body.
 *
 * You can learn more about Portable Text on:
 * https://www.sanity.io/docs/block-content
 * https://github.com/portabletext/react-portabletext
 * https://portabletext.org/
 *
 */

import PostInfos from './PostInfos'

export default function PostBody({
  content,
  director,
  urlEmbed,
  production,
  interpretation,
  synopsis,
  prix,
}) {
  return (
    <div className={`mt-5`}>
      <PostInfos
        generalInformations={content}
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
