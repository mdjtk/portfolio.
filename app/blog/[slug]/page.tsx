import { allPosts, Post } from 'contentlayer/generated'
import { notFound } from 'next/navigation'
import { format, parseISO } from 'date-fns'
import { useMDXComponent } from 'next-contentlayer/hooks'
import { Metadata } from 'next'

// Contentlayer with Next.js 14 server components usually uses a separate component for MDX
// but for simplicity here we'll define it or just render it.

export const generateStaticParams = async () => allPosts.map((post) => ({ slug: post.slug }))

export const generateMetadata = ({ params }: { params: { slug: string } }): Metadata => {
  const post = allPosts.find((p) => p.slug === params.slug)
  if (!post) throw new Error(`Post not found for slug: ${params.slug}`)
  return { title: `${post.title} — Blog`, description: post.excerpt }
}

const PostLayout = ({ params }: { params: { slug: string } }) => {
  const post = allPosts.find((p) => p.slug === params.slug)
  if (!post) notFound()

  // We need to render the MDX. Since useMDXComponent is a hook, we need a client component.
  // I'll create a MdxContent component.

  return (
    <article className="min-h-screen pt-40 pb-32 px-6 md:px-12 bg-white dark:bg-[#030303]">
      <div className="max-w-3xl mx-auto">
        <div className="space-y-6 mb-16 text-center">
            <div className="flex justify-center gap-2 mb-4">
              {post.tags?.map((tag: string) => (
                <span key={tag} className="text-xs font-mono uppercase tracking-widest text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
          <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center justify-center gap-4 text-sm text-neutral-500 font-mono">
            <time dateTime={post.date}>
              {format(parseISO(post.date), 'LLLL d, yyyy')}
            </time>
            <span>•</span>
            <span>{post.readingTime}</span>
          </div>
        </div>

        {/* MDX Content would go here. I'll need a wrapper. */}
        <MdxWrapper post={post} />
      </div>
    </article>
  )
}

// Separate client component for rendering MDX
import { MdxWrapper } from './mdx-wrapper'

export default PostLayout
