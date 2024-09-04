import PostPreview from 'components/PostPreview'
import { useState, useEffect } from 'react'
import type { Post } from 'lib/sanity.queries'

export default function MoreStories({ posts }: { posts: Post[] }) {
  const [columns, setColumns] = useState(
    typeof window !== 'undefined' && window.innerWidth < 900 ? 1 : 2,
  )

  useEffect(() => {
    const handleResize = () => {
      setColumns(window.innerWidth < 900 ? 1 : 2)
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const columnWrappers = Array.from({ length: columns }, () => [])

  posts.forEach((post, index) => {
    columnWrappers[index % columns].push(post)
  })

  return (
    <section>
      <div className="mb-32 flex flex-wrap items-start gap-8">
        {columnWrappers.map((column, columnIndex) => (
          <div key={columnIndex} className="flex-1 flex flex-col gap-6">
            {column.map((post) => (
              <PostPreview
                key={post._id}
                title={post.title}
                coverImage={post.coverImage}
                date={post.date}
                author={post.author}
                slug={post.slug}
                post_categories={post.post_categories}
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
