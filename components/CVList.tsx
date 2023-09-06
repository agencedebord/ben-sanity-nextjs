import AuthorAvatar from './AuthorAvatar'

export const CVList = ({ data: experiences }) => {
  return (
    <>
      {experiences.map((experience, index) => (
        <div key={experience._id} className="border-b pb-10 mb-4">
          <div key={experience._id} className="items-center mb-2 mt-10">
            <div className="font-extrabold text-7xl text-gray-200 tracking-[10px] mb-5">
              {experience.year}
            </div>
            <div className="text-2xl font-bold ml-5">{experience.title}</div>
          </div>
          <div className="flex flex-col gap-4 ml-5">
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
