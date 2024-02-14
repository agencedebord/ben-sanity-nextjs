import AuthorAvatar from './AuthorAvatar'
import { Subtitle } from './Subtitle'

export default function PostInfos({
  director,
  production,
  interpretation,
  synopsis,
  commonClasses,
  urlEmbed,
  prix,
}) {
  return (
    <>
      <div className={`mt-4 ${commonClasses}`}>
        <Subtitle text="Synopsis" />
        <p>{synopsis ?? '/'}</p>
      </div>
      <div className={`${commonClasses} mt-4`}>
        {urlEmbed ? (
          <div className="flex flex-col">
            {urlEmbed && (
              <div className="mt-4 w-full">
                <iframe
                  src={urlEmbed}
                  width="100%"
                  height="600"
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
          <Subtitle text="Director" />
          {director ? (
            <AuthorAvatar name={director.name} picture={director.picture} />
          ) : (
            '/'
          )}
        </div>
        <div className={`${commonClasses}`}>
          <Subtitle text="Cast" />
          <p>{interpretation ?? '/'}</p>
        </div>
        <div className={`${commonClasses}`}>
          <Subtitle text="Festivals and awards" />
          <p>{prix ?? '/'}</p>
        </div>
        <div className={`${commonClasses}`}>
          <Subtitle text="Production company" />
          <p>{production ?? '/'}</p>
        </div>
      </div>
    </>
  )
}
