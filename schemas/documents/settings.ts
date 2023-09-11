import { CogIcon } from "@sanity/icons";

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
  ],
}
