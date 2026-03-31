import { allPosts } from 'contentlayer/generated'
import { compareDesc, format, parseISO } from 'date-fns'
import { StaggeredGrid } from '@/components/ui/staggered-grid'
import { BlogCard } from '@/components/ui/blog-card'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog — MIDLAJ THONIKKADAVAN',
  description: 'Articles on Next.js, AI, and modern web development.',
}

export default function BlogPage() {
  const posts = allPosts.sort((a, b) => compareDesc(parseISO(a.date), parseISO(b.date)))

  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12 bg-white dark:bg-[#030303]">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-6xl font-black tracking-tight">Writing</h1>
          <p className="text-xl text-neutral-500 max-w-2xl">
            Thoughts on code, design, and building products.
          </p>
        </div>

        <StaggeredGrid className="mt-12">
          {posts.map((post) => (
            <BlogCard key={post._id} post={{
              title: post.title,
              slug: post.slug,
              date: format(parseISO(post.date), 'LLLL d, yyyy'),
              readingTime: post.readingTime,
              tags: post.tags || [],
              excerpt: post.excerpt
            }} />
          ))}
        </StaggeredGrid>
      </div>
    </div>
  )
}
