import { PlayIcon } from "@sanity/icons";
import { description } from 'lib/demo.data'
import ImageSize from 'lib/utils'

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
      name: 'contenus',
      title: 'Contenus',
      type: 'object',
      fields: [
        {
          name: 'items',
          type: 'array',
          title: 'Items',
          of: [
            {
              type: 'object',
              fields: [
                {
                  name: 'titre',
                  type: 'string',
                  title: 'Titre',
                  description: 'Titre en gris au dessus',
                },
                {
                  name: 'description',
                  type: 'text',
                  title: 'Description',
                  description:
                    'Description. Ex: DOP: John Doe => DOP = titre, John Doe = description',
                },
              ],
            },
          ],
        },
      ],
    },
    {
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [{ type: 'block' }],
    },
    {
      name: 'excerpt',
      title: 'Excerpt',
      description:
        'This ends up on summary pages, on Google, when people share your post in social media.',
      type: 'string',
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
          name: 'height',
          title: 'Hauteur',
          type: 'number',
          placeholder: '1000',
          initialValue: () => 1000,
        },
        {
          name: 'width',
          title: 'Largeur',
          type: 'number',
          initialValue: () => 2000,
          placeholder: '2000',
        },
      ],
    },
    {
      name: 'youtube_url',
      title: 'Youtube URL',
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
      title: 'Year',
      type: 'string',
    },
    {
      name: 'director',
      title: 'Director',
      type: 'reference',
      to: [{ type: 'director' }],
    },
    {
      name: 'post_categories',
      title: 'Projects categories',
      type: 'reference',
      to: [{ type: 'post_categories' }],
    },
  ],
}
