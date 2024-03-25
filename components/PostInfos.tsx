import AuthorAvatar from './AuthorAvatar'
import { PortableText } from '@portabletext/react'
import { Subtitle } from './Subtitle'

export default function PostInfos({
  director,
  production,
  interpretation,
  synopsis,
  urlEmbed,
  prix,
  generalInformations,
}) {
  const commonClasses = 'bg-slate-50 rounded-lg p-4'
  const displayInfo = (info: string) => (info?.length > 1 ? true : false)
  return (
    <>
      {displayInfo(urlEmbed) && (
        <div className={`${commonClasses} mt-4`}>
          <div className="flex flex-col">
            <div className="mt-4 w-full">
              <iframe
                src={urlEmbed}
                width="100%"
                height="600"
                frameBorder="0"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}
      {displayInfo(generalInformations) && (
        <div className={`${commonClasses}`}>
          <Subtitle text="General informations" />
          <PortableText value={generalInformations} />
        </div>
      )}
      {displayInfo(synopsis) && (
        <div className={`mt-4 ${commonClasses}`}>
          <Subtitle text="Synopsis" />
          <p>{synopsis}</p>
        </div>
      )}

      <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
        {displayInfo(director?.name) && (
          <div className={`${commonClasses}`}>
            <Subtitle text="Director" />
            {director ? (
              <AuthorAvatar name={director.name} picture={director.picture} />
            ) : (
              '/'
            )}
          </div>
        )}
        {displayInfo(interpretation) && (
          <div className={`${commonClasses}`}>
            <Subtitle text="Cast" />
            <p>{interpretation}</p>
          </div>
        )}
        {displayInfo(prix) && (
          <div className={`${commonClasses}`}>
            <Subtitle text="Festivals and awards" />
            <p>{prix}</p>
          </div>
        )}
        {displayInfo(production) && (
          <div className={`${commonClasses}`}>
            <Subtitle text="Production company" />
            <p>{production}</p>
          </div>
        )}
      </div>
    </>
  )
}
