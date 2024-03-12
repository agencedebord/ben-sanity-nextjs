// This plugin is responsible for adding a “Preview” tab to the document pane
// You can add any React component to `S.view.component` and it will be rendered in the pane
// and have access to content in the form in real-time.
// It's part of the Studio's “Structure Builder API” and is documented here:
// https://www.sanity.io/docs/structure-builder-reference

import { DRAFT_MODE_ROUTE, previewSecretId } from 'lib/sanity.api'
import { getClient } from 'lib/sanity.client'
import { projectCategoryByRefQuery } from 'lib/sanity.queries'
import { SanityDocument } from 'sanity'
import { DefaultDocumentNodeResolver } from 'sanity/desk'
import { Iframe } from 'sanity-plugin-iframe-pane'
import authorType from 'schemas/author'
import postType from 'schemas/post'

import AuthorAvatarPreviewPane from './AuthorAvatarPreviewPane'

// Customise this function to show the correct URL based on the current document
async function getProjectPreviewUrl(doc: SanityDocument) {
  const client = getClient()
  const post = await client.fetch(projectCategoryByRefQuery, {
    slug: doc.slug,
  })
  return doc?.slug ? `/projects/${post.post_categories}/${doc.slug}` : ``
}
function getPagePreviewUrl(doc: any) {
  return doc?.slug?.current
    ? `/${doc.slug?.current === 'home' ? '' : doc?.slug?.current}`
    : ``
}

export const previewDocumentNode = (): DefaultDocumentNodeResolver => {
  return (S, { schemaType }) => {
    switch (schemaType) {
      case authorType.name:
        return S.document().views([
          S.view.form(),
          S.view
            .component(({ document }) => (
              <AuthorAvatarPreviewPane
                name={document.displayed.name as any}
                picture={document.displayed.picture as any}
              />
            ))
            .title('Preview'),
        ])

      case postType.name:
        return S.document().views([
          S.view.form(),
          S.view
            .component(Iframe)
            .options({
              url: (doc: SanityDocument) => getProjectPreviewUrl(doc),
            })
            .title('Preview'),
        ])
      case 'page':
        return S.document().views([
          S.view.form(),
          S.view
            .component(Iframe)
            .options({
              url: (doc: SanityDocument) => getPagePreviewUrl(doc),
            })
            .title('Preview'),
        ])
      default:
        return null
    }
  }
}
