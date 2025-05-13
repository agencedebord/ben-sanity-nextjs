import AuthorAvatar from './AuthorAvatar'
import { PortableText } from '@portabletext/react'
import { Subtitle } from './Subtitle'
import { SoftEaseIn } from './animations/SoftEaseIn'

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
  const displayInfo = (info: string) => (info?.length >= 1 ? true : false)

  return (
    <>
      {displayInfo(urlEmbed) && (
        <SoftEaseIn>
          <div className={`${commonClasses} mt-4`}>
            <div className="flex flex-col">
              <div className="mt-4 w-full">
                <iframe
                  src={urlEmbed}
                  width="100%"
                  height="600"
                  className="lg:h-[600px] h-[180px]"
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </SoftEaseIn>
      )}
      {displayInfo(generalInformations) && (
        <SoftEaseIn>
          <div className={`${commonClasses}`}>
            <Subtitle text="General informations" />
            <PortableText value={generalInformations} />
          </div>
        </SoftEaseIn>
      )}
      {displayInfo(synopsis) && (
        <SoftEaseIn>
          <div className={`mt-4 ${commonClasses}`}>
            <Subtitle text="Synopsis" />
            <div className="whitespace-pre-wrap">{synopsis}</div>
          </div>
        </SoftEaseIn>
      )}

      <div className="mt-4 grid grid-cols-1 gap-3 lg:grid-cols-2">
        {displayInfo(director?.name) && (
          <SoftEaseIn>
            <div className={`${commonClasses}`}>
              <Subtitle text="Director" />
              {director ? (
                <AuthorAvatar name={director.name} picture={director.picture} />
              ) : (
                '/'
              )}
            </div>
          </SoftEaseIn>
        )}
        {displayInfo(interpretation) && (
          <SoftEaseIn>
            <div className={`${commonClasses}`}>
              <Subtitle text="Cast" />
              <p>{interpretation}</p>
            </div>
          </SoftEaseIn>
        )}
        {displayInfo(prix) && (
          <SoftEaseIn>
            <div className={`${commonClasses}`}>
              <Subtitle text="Festivals and awards" />
              <p>{prix}</p>
            </div>
          </SoftEaseIn>
        )}
        {displayInfo(production) && (
          <SoftEaseIn>
            <div className={`${commonClasses}`}>
              <Subtitle text="Production company" />
              <p>{production}</p>
            </div>
          </SoftEaseIn>
        )}
      </div>
    </>
  )
}
