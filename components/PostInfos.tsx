import Image from 'next/image'
import Link from 'next/link'

import AuthorAvatar from './AuthorAvatar'
import CoverImage from './CoverImage'
import Date from './Date'
import PostTitle from './PostTitle'
import { Subtitle } from './Subtitle'

export default function PostInfos({
  date,
  director,
  youtube_url,
  post_categories,
}) {
  return (
    <div className="mt-5  gap-3 grid lg:grid-cols-2 grid-cols-1">
      {date && (
        <div>
          <Subtitle text="Date" />
          <Date dateString={date} />
        </div>
      )}
      {director && (
        <div>
          <Subtitle text="Director" />
          <AuthorAvatar name={director.name} picture={director.picture} />
        </div>
      )}
      {youtube_url && (
        <div>
          <Subtitle text="Infos" />
          <Link href={youtube_url}>{youtube_url}</Link>
        </div>
      )}
      {post_categories && (
        <div>
          <Subtitle text="Genre" />
          {post_categories.charAt(0).toUpperCase() + post_categories.slice(1)}
        </div>
      )}
    </div>
  )
}
