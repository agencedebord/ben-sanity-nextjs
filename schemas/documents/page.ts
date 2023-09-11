export const page = {
  name: 'page',
  title: 'Page',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Title',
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
    {
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
      },
    },
    {
      name: 'mainImage',
      title: 'Main image',
      type: 'image',
      options: {
        hotspot: true,
      },
    },
    {
      name: 'PDF_file',
      title: 'PDF file',
      type: 'file',
    },
    {
      name: 'content',
      title: 'Content',
      type: 'array',
      of: [
        {
          type: 'block',
        },
        {
          type: 'image',
          fields: [
            {
              type: 'text',
              name: 'alt',
              title: 'Alternative text',
              description: `Some of your visitors cannot see images, 
                be they blind, color-blind, low-sighted; 
                alternative text is of great help for those 
                people that can rely on it to have a good idea of 
                what\'s on your page.`,
              options: {
                isHighlighted: true,
              },
            },
          ],
        },
      ],
    },
    {
      title: 'Do you want to display posts?',
      name: 'posts_boolean',
      type: 'boolean',
      initialValue: false,
    },
    {
      title: 'Posts to display',
      name: 'mainNav',
      description: 'Select posts for the top menu',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'post' }] }],
      hidden: ({ document }) => !document?.posts_boolean,
    },
    {
      title: "Do you to pick experiences from 'CV'?",
      name: 'experiences_boolean',
      type: 'boolean',
      initialValue: false,
    },
    {
      title: 'CV',
      name: 'cv',
      type: 'array',
      of: [{ type: 'reference', to: [{ type: 'cv' }] }],
      hidden: ({ document }) => !document?.experiences_boolean,
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'mainImage',
    },
  },
}
