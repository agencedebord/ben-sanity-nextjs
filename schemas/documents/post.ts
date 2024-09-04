import { PlayIcon } from '@sanity/icons'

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
      name: 'urlEmbed',
      title: 'URL embed',
      type: 'string',
      description:
        'Exemple : https://player.vimeo.com/video/546886338?h=ec7d0f7d3e (différent du lien vers la vidéo sur le site Vimeo)',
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
      title: 'Prix et festival',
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
  orderings: [
    {
      title: 'Date',
      name: 'date',
      by: [{ field: 'date', direction: 'desc' }],
      default: true,
    },
  ],
}
