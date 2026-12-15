import AuthorAvatar from './AuthorAvatar'

// A picture counts only if it is a real image, not the 1x1 placeholder
// used in Sanity to hide the default avatar.
const hasRealPicture = (picture) => {
  const ref = picture?.asset?._ref
  return Boolean(ref) && !ref.includes('-1x1-')
}

export const CVList = ({ data: experiences }) => {
  return (
    // mt-32 keeps the first entry below the fixed header (same as the Bio page)
    <div className="mt-32 mb-20">
      {experiences.map((experience, index) => {
        const showYear =
          index === 0 || experience.year !== experiences[index - 1].year
        return (
          <div key={experience._id} className="border-b pb-10 mb-4">
            <div className="items-center mb-2 mt-10">
              {showYear && (
                <div className="font-extrabold text-7xl text-gray-200 tracking-[10px] mb-5">
                  {experience.year}
                </div>
              )}
              <div className="text-2xl font-bold ml-5">{experience.title}</div>
            </div>
            <div className="flex flex-col gap-4 ml-5">
              {experience.persons &&
                experience.persons.map((person) =>
                  hasRealPicture(person.picture) ? (
                    <div key={person._key} className="flex items-center gap-2">
                      {person.role}
                      <AuthorAvatar
                        name={person.full_name}
                        picture={person.picture}
                      />
                    </div>
                  ) : (
                    <div key={person._key} className="text-xl font-bold">
                      {person.role ? `${person.role} ` : ''}
                      {person.full_name}
                    </div>
                  ),
                )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
