import PostPreview from 'components/PostPreview'
import type { Post } from 'lib/sanity.queries'

export default function MoreStories({ posts }: { posts: Post[] }) {
  return (
    <section>
      <div className="mb-32 columns-1 md:columns-2 gap-10">
        {posts.map((post, index: number) => (
          <PostPreview
            key={post._id}
            title={post.title}
            coverImage={post.coverImage}
            date={post.date}
            author={post.author}
            slug={post.slug}
            post_categories={post.post_categories}
            index={index}
          />
        ))}
      </div>
    </section>
  )
}
