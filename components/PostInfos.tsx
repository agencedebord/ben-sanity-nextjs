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
  url,
  post_categories,
  dop,
  production,
  interpretation,
  synopsis,
  commonClasses,
}) {
  console.log(post_categories)
  return (
    <div className="mt-4 gap-3 grid lg:grid-cols-2 grid-cols-1">
      <div className={`${commonClasses}`}>
        <Subtitle text="Synopsis" />
        <p>{synopsis ?? '/'}</p>
      </div>

      <div className={`${commonClasses}`}>
        <Subtitle text="Interpretation" />
        <p>{interpretation ?? '/'}</p>
      </div>

      <div className={`${commonClasses}`}>
        <Subtitle text="Production" />
        <p>{production ?? '/'}</p>
      </div>

      <div className={`${commonClasses}`}>
        <Subtitle text="DOP" />
        <p>{dop ?? '/'}</p>
      </div>

      <div className={`${commonClasses}`}>
        <Subtitle text="Date" />
        {date ? <Date dateString={date} /> : '/'}
      </div>

      <div className={`${commonClasses}`}>
        <Subtitle text="Director" />
        {director ? (
          <AuthorAvatar name={director.name} picture={director.picture} />
        ) : (
          '/'
        )}
      </div>

      <div className={`${commonClasses}`}>
        <Subtitle text="Lien du projet" />
        {url ? (
          <div className="flex items-center gap-3">
            {url.includes('youtube') && (
              <Image
                alt="Icone de YouTube"
                src="/icons/youtube.png"
                width={34}
                height={34}
              />
            )}
            {url.includes('netflix') && (
              <Image
                alt="Icone de Netflix"
                src="/icons/netflix.png"
                width={34}
                height={34}
              />
            )}
            <Link className=" text-blue-600 hover:opacity-50" href={url}>
              {url}
            </Link>
          </div>
        ) : (
          '/'
        )}
      </div>

      <div className={`${commonClasses}`}>
        <Subtitle text="Genre" />
        <Link
          className="bg-slate-900 text-white rounded-md p-1 px-3 hover:bg-gray-700"
          href={`/projects/${post_categories}`}
        >
          {post_categories.charAt(0).toUpperCase() + post_categories.slice(1)}
        </Link>
      </div>
    </div>
  )
}
