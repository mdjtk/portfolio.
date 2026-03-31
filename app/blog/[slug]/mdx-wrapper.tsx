"use client"

import { useMDXComponent } from 'next-contentlayer/hooks'
import { Post } from 'contentlayer/generated'
import { cn } from '@/lib/utils'

interface MdxWrapperProps {
  post: Post
}

export function MdxWrapper({ post }: MdxWrapperProps) {
  const MDXContent = useMDXComponent(post.body.code)

  return (
    <div className={cn(
      "prose prose-neutral dark:prose-invert max-w-none",
      "prose-headings:font-black prose-headings:tracking-tight",
      "prose-p:text-neutral-600 dark:prose-p:text-neutral-400 prose-p:leading-relaxed",
      "prose-pre:bg-neutral-50 dark:prose-pre:bg-neutral-900 prose-pre:border prose-pre:border-neutral-200 dark:prose-pre:border-neutral-800",
      "prose-code:text-primary dark:prose-code:text-primary-foreground prose-code:bg-neutral-100 dark:prose-code:bg-neutral-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:before:content-none prose-code:after:content-none",
      "prose-a:text-primary hover:prose-a:underline",
    )}>
      <MDXContent />
    </div>
  )
}
