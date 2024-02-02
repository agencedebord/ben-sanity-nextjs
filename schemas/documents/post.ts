import { PlayIcon } from "@sanity/icons";
import { description } from 'lib/demo.data'

export const post = {
  name: 'post',
  title: 'Projects',
  type: 'document',
  icon: PlayIcon,
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },

    {
      name: 'slug',
      title: 'Slug',
      type: 'string',
      hidden: true,
    },
    
    {
      name: 'content',
      title: 'Informations générales',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'synopsis',
      title: 'Synopsis',
      type: 'text',
    },
    {
      name: 'interpretation',
      title: 'Interpretation',
      type: 'string',
    },
    {
      name: 'url',
      title: 'URL du projet (Netflix, Youtube, Vimeo, etc.)',
      type: 'string',
    },
    {
      name: 'urlEmbed',
      title: 'URL embed',
      type: 'string',
    },
    {
      name: 'post_categories',
      title: 'Categorie du projet',
      type: 'reference',
      to: [{ type: 'post_categories' }],
    },
    {
      name: 'director',
      title: 'Directeur',
      type: 'reference',
      to: [{ type: 'director' }],
    },
    {
      name: 'production',
      title: 'Production',
      type: 'string',
    },
    {
      name: 'prix',
      title: 'Prix',
      type: 'string',
    },
    {
      name: 'festival',
      title: 'Festival',
      type: 'string',
    },
    {
      name: 'excerpt',
      title: 'Excerpt',
      description: 'Extrait court du projet',
      type: 'text',
    },
    {
      name: 'coverImage',
      title: 'Cover Image',
      type: 'image',
      options: {
        hotspot: true,
      },

      fields: [
        {
          name: 'ratio',
          title: 'Ratio',
          type: 'reference',
          to: [{ type: 'ratio' }],
          // type: 'string',
          // options: {
          //   list: {
          //     title: 'Ratio',
          //     name: 'ratio',
          //     type: 'reference',
          //     to: [{ type: 'ratio' }],
          //   },
          //   layout: 'radio',
          //   direction: 'horizontal',
          // },
        },
      ],
    },

    {
      name: 'gallery',
      title: "Gallerie simple d'images",
      type: 'gallery',
      to: [{ type: 'gallery' }],
    },
    {
      name: 'date',
      title: 'Date',
      type: 'datetime',
    },
    {
      name: 'year',
      title: 'Année',
      type: 'string',
    },
    {
      name: 'meta_title',
      title: 'Meta title',
      type: 'string',
    },
    {
      name: 'meta_description',
      title: 'Meta description',
      type: 'string',
    },
  ],
}
