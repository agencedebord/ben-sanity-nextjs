// https://www.sanity.io/guides/crafting-a-theme-engine

// https://icons.sanity.build/all?scheme=dark&value=eJyrrgUAAXUA+Q==
import { MenuIcon } from "@sanity/icons";

// https://www.sanity.io/guides/creating-navigation-schema

export const header = {
  name: 'navigation',
  title: 'Navigation',
  icon: MenuIcon,
  type: 'document',
  fields: [
    {
      name: 'title',
      type: 'string',
      title: 'Title',
    },
    {
      name: 'navId',
      type: 'slug',
      title: 'Navigation Id',
      hidden: true,
    },
    {
      title: 'Page navigation',
      name: 'pageNav',
      description: 'Select page for the top menu',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'page' }] }],
    },
    {
      title: 'Posts categories',
      name: 'mainNav',
      description: 'Select posts categories to display in menu',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'post_categories' }] }],
    },
  ],
}
