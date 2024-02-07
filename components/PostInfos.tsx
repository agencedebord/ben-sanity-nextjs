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
  production,
  interpretation,
  synopsis,
  commonClasses,
  urlEmbed,
  prix,
  festival
}) {
  return (
    <>
      <div className="mt-4 gap-3 grid lg:grid-cols-2 grid-cols-1">
        <div className={`${commonClasses}`}>
          <Subtitle text="Synopsis" />
          <p>{synopsis ?? '/'}</p>
        </div>

        <div className={`${commonClasses}`}>
          <Subtitle text="Interpretation" />
          <p>{interpretation ?? '/'}</p>
        </div>
      </div>
      <div className={`${commonClasses} mt-4`}>
        <Subtitle text="Lien du projet" />
        {url ? (
          <div className="flex flex-col">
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
            {urlEmbed && (
              <div className="mt-4">
                <iframe
                  src={urlEmbed}
                  width="560"
                  height="315"
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
              </div>
            )}
          </div>
        ) : (
          '/'
        )}
      </div>
      <div className="mt-4 gap-3 grid lg:grid-cols-2 grid-cols-1">
        <div className={`${commonClasses}`}>
          <Subtitle text="Production" />
          <p>{production ?? '/'}</p>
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
          <Subtitle text="Prix et festival" />
          <p>{prix ?? '/'}</p>
        </div>
      </div>
    </>
  )
}
