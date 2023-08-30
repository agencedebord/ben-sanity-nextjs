import { CaseIcon } from '@sanity/icons'

export const cv = {
  name: 'cv',
  title: 'CV',
  type: 'document',
  icon: CaseIcon,
  fields: [
    { type: 'string', name: 'year', title: 'Year' },
    { type: 'string', name: 'title', title: 'Title' },
    {
      name: 'persons',
      type: 'array',
      title: 'In collaboration with',
      of: [
        {
          type: 'object',
          name: 'person',
          title: 'Person',
          fields: [
            { type: 'string', name: 'full_name', title: 'Full name' },
            {
              name: 'picture',
              title: 'Picture',
              type: 'image',
            },
            {
              title: 'Role',
              name: 'role',
              type: 'string',
              initialValue: 'Directed by',
              options: {
                list: [
                  { title: 'Directed by', value: 'Directed by' },
                  { title: 'Produced by', value: 'Produced by' },
                ],
              },
            },
          ],
        },
      ],
    },
  ],
}
