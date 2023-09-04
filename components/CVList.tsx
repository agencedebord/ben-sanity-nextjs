import AuthorAvatar from './AuthorAvatar'

export const CVList = ({ data: experiences }) => {
  return (
    <>
      {experiences.map((experience, index) => (
        <div key={experience._id} className="border-b pb-4 mb-4">
          <div key={experience._id} className="flex gap-2 items-center mb-2">
            <div>{experience.year}</div>
            <div className="text-2xl font-bold">{experience.title}</div>
          </div>
          <div className="flex flex-col">
            {experience.persons &&
              experience.persons.map((person) => (
                <div key={person._key} className="flex items-center gap-2">
                  {person.role}
                  <AuthorAvatar
                    name={person.full_name}
                    picture={person.picture}
                  />
                </div>
              ))}
          </div>
        </div>
      ))}
    </>
  )
}
