import PostPreview from 'components/PostPreview'
import type { Post } from 'lib/sanity.queries'

export default function MoreStories({ posts }: { posts: Post[] }) {
  
  const column1 = posts.filter((_, index) => index % 2 === 0)
  const column2 = posts.filter((_, index) => index % 2 !== 0)
  return (
    <section>
      <div className="mb-32 columns-1 lg:columns-2">
        <div className="px-2">
          {column1.map((post) => (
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
        <div className="px-2">
          {column2.map((post) => (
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
      </div>
    </section>
  )
}
