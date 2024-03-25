import { apiVersion, dataset, projectId, useCdn } from 'lib/sanity.api'
import {
  CV,
  cvQuery,
  footerNavigationQuery,
  indexQuery,
  LegalNotice,
  legalNoticeQuery,
  Menu,
  navigationQuery,
  pageBySlugQuery,
  type Post,
  postAndMoreStoriesQuery,
  postCategoriesQuery,
  postSlugsQuery,
  type Settings,
  settingsQuery,
  Page,
  allPages,
} from 'lib/sanity.queries'
import { createClient, type SanityClient } from 'next-sanity'

export function getClient(preview?: { token: string }): SanityClient {
  const client = createClient({
    projectId,
    dataset,
    apiVersion,
    useCdn,
    perspective: 'published',
  })
  if (preview) {
    if (!preview.token) {
      throw new Error('You must provide a token to preview drafts')
    }
    return client.withConfig({
      token: preview.token,
      useCdn: false,
      ignoreBrowserTokenWarning: true,
      perspective: 'previewDrafts',
    })
  }
  return client
}

export const getSanityImageConfig = () => getClient()

export async function getSettings(client: SanityClient): Promise<Settings> {
  return (await client.fetch(settingsQuery)) || {}
}

export async function getCV(client: SanityClient): Promise<CV> {
  return (await client.fetch(cvQuery)) || {}
}

export async function getMenu(client: SanityClient): Promise<Menu> {
  return (await client.fetch(navigationQuery)) || {}
}
export async function getLegalNotice(
  client: SanityClient,
): Promise<LegalNotice> {
  return (await client.fetch(legalNoticeQuery)) || {}
}
export async function getFooterMenu(client: SanityClient): Promise<Menu> {
  return (await client.fetch(footerNavigationQuery)) || {}
}

export async function getAllPosts(client: SanityClient): Promise<Post[]> {
  return (await client.fetch(indexQuery)) || []
}

export async function getAllPostsSlugs(): Promise<Pick<Post, 'slug'>[]> {
  const client = getClient()
  const slugs = (await client.fetch<string[]>(postSlugsQuery)) || []
  return slugs.map((slug) => ({ slug }))
}
export async function getAllPageSlugs(): Promise<Pick<Page, 'slug'>[]> {
  const client = getClient()
  const pages = (await client.fetch(allPages)) || []
  return pages.map((page) => page.slug?.current)
}
export async function getAllPostsCategories(): Promise<
  Pick<Post, 'post_categories'>[]
> {
  const client = getClient()
  const categories = (await client.fetch(postCategoriesQuery)) || []
  return categories.map((category) => ({ category }))
}

export async function getPostBySlug(
  client: SanityClient,
  slug: string,
): Promise<Post> {
  return (await client.fetch(pageBySlugQuery, { slug })) || ({} as any)
}

export async function getPostAndMoreStories(
  client: SanityClient,
  slug: string,
): Promise<{ post: Post; morePosts: Post[] }> {
  return await client.fetch(postAndMoreStoriesQuery, { slug })
}
