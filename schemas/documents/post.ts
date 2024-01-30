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
      name: 'meta_title',
      title: 'Meta title',
      type: 'string',
    },
    {
      name: 'meta_description',
      title: 'Meta description',
      type: 'string',
    },
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'content',
      title: 'Informations générales',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'dop',
      title: 'DOP',
      type: 'string',
    },
    {
      name: 'production',
      title: 'Production',
      type: 'string',
    },
    {
      name: 'interpretation',
      title: 'Interpretation',
      type: 'string',
    },
    {
      name: 'synopsis',
      title: 'Synopsis',
      type: 'text',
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
      name: 'url',
      title: 'URL du projet (Netflix, Youtube, Vimeo, etc.)',
      type: 'string',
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
      name: 'director',
      title: 'Directeur',
      type: 'reference',
      to: [{ type: 'director' }],
    },
    {
      name: 'post_categories',
      title: 'Categorie du projet',
      type: 'reference',
      to: [{ type: 'post_categories' }],
    },
    // {
    //   name: 'post_categories',
    //   title: 'Categorie du projet 2',
    //   type: 'array',
    //   of: [{ type: 'reference', to: [{ type: 'post_categories' }] }],
    //   options: {
    //     layout: 'tags',
    //   },
    // },
  ],
}
