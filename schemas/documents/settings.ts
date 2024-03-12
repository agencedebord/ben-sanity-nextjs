import { CogIcon } from '@sanity/icons'

export const settings = {
  name: 'settings',
  title: 'Settings',
  type: 'document',
  icon: CogIcon,
  fields: [
    {
      name: 'site_title',
      title: 'Site title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'site_subtitle',
      title: 'Site subtitle',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Meta description (default)',
      type: 'string',
      validation: (Rule) => [
        Rule.required()
          .min(50)
          .error('A title of min. 10 characters is required'),
        Rule.max(160).warning('Shorter titles are usually better'),
      ],
    },
    {
      name: 'email',
      title: 'Email',
      type: 'string',
    },
    {
      name: 'phone',
      title: 'Phone',
      type: 'string',
    },
    {
      name: 'phone2',
      title: 'Phone',
      type: 'string',
    },
    {
      name: 'address',
      title: 'Address',
      type: 'string',
    },
    {
      name: 'vimeo_url',
      title: 'URL Vimeo',
      type: 'string',
    },
    {
      name: 'imbd',
      title: 'URL IMBD',
      type: 'string',
    },
    {
      name: 'PDF_file',
      title: 'PDF file',
      type: 'file',
    },
  ],
}
