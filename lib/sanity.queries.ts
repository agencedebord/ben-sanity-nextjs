import { groq } from 'next-sanity'

const postFields = groq`
  _id,
  title,
  meta_description,
  meta_title,
  date,
  _updatedAt,
  excerpt,
  "coverImage": coverImage{asset, ratio->{name}},
  gallery,
  slug,
  "post_categories": post_categories->name,
  urlEmbed,
  content,
  prix,
  production,
  interpretation,
  synopsis,
  "director": director->{name, picture},
  "author": author->{name, picture},
`
export const posts = groq`*[_type == "navigation"]{
  mainNav[]->{
  _id,
  slug,
  title
  }
}`

export const navigationQuery = groq`*[_type == "navigation" && title == "Menu principal"] {
  pageNav[]->{
  _id,
  slug,
  title,
  "file": PDF_file.asset->url
  },
  mainNav[]->{
    _id,
    name,
  }
}`
export const footerNavigationQuery = groq`*[_type == "navigation" && title == "Menu footer"] {
  pageNav[]->{
  _id,
  slug,
  title
  },
  mainNav[]->{
    _id,
    name,
  }
}`

export const landingQuery = groq`*[_type == "page" && title == "Home"]`
// export const cvQuery = groq`*[_type == "page" && title == "CV"]`
export const cvQuery = groq`*[_type == "page" && title == "CV"]{
  cv[]->{
      _id,
    year,
    title,
    persons
  }
}`
export const allPosts = groq`*[_type == "post"]`
export const allPages = groq`*[_type == "page"]`

export const settingsQuery = groq`*[_type == "settings"][0]{
    "file": PDF_file.asset->url,
    vimeo_url, phone2, phone, email, address, imbd, site_subtitle, site_title, description
  }
`
export const legalNoticeQuery = groq`*[_type == "page" && title == "Legal notice"]`

export const indexQuery = groq`
*[_type == "post"] | order(date desc, _updatedAt desc) {
  ${postFields}
}`

export const postAndMoreStoriesQuery = groq`
{
  "post": *[_type == "post" && slug == $slug] | order(_updatedAt desc) [0] {
    ${postFields}
  },
  "morePosts": *[_type == "post" && slug != $slug] | order(date desc, _updatedAt desc) [0...2] {
    ${postFields}
  }
}`

export const postSlugsQuery = groq`
*[_type == "page" && defined(slug)][].slug
`
export const postCategoriesQuery = groq`*[_type == "post_categories"]`

export const projectBySlugQuery = groq`
*[_type == "post" && slug == $slug][0] {
  ${postFields}
}
`
export const projectCategoryByRefQuery = groq`
*[_type == "post" && slug == $slug][0] {
  "post_categories": post_categories->name,
}
`
export const pageBySlugQuery = groq`
*[_type == "page" && slug.current == $slug][0] {
  ${postFields}
}
`

export interface Author {
  name?: string
  picture?: any
}

export interface Page {
  slug: {
    current: string
    _type: string
  }
  title?: string
  meta_description?: string
  meta_title?: string
  content?: any
}
export interface Post {
  _id: string
  title?: string
  index?: number
  meta_description?: string
  meta_title?: string
  coverImage?: any
  date?: string
  _updatedAt?: string
  excerpt?: string
  author?: Author
  slug?: string
  content?: any
  gallery?: any
  director?: string
  url?: string
  urlEmbed?: string
  post_categories?: string
  production?: string
  interpretation?: string
  synopsis?: string
  prix?: string
  festival?: string
}

export interface Settings {
  site_title?: string
  site_subtitle?: string
  email?: string
  phone?: string
  phone2?: string
  address?: string
  description?: string
}

export interface Menu {
  _id?: number | string
  slug?: string
  title?: string
}
export interface CV {
  _id?: number | string
  slug?: string
  title?: string
}
export interface LegalNotice {
  _id?: number | string
  slug?: string
  title?: string
  content?: string
}
