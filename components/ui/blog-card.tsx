import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";

interface BlogPost {
  title: string;
  slug: string;
  date: string;
  readingTime: string;
  tags: string[];
  excerpt: string;
}

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block h-full">
      <article className="flex flex-col h-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-neutral-300 dark:hover:border-neutral-700">
        <div className="flex items-center gap-4 text-xs font-medium text-neutral-500 mb-4">
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            {post.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" />
            {post.readingTime}
          </span>
        </div>
        
        <h3 className="text-xl font-bold text-neutral-900 dark:text-neutral-100 mb-3 group-hover:text-sky-500 transition-colors line-clamp-2">
          {post.title}
        </h3>
        
        <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-6 flex-grow line-clamp-3">
          {post.excerpt}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-neutral-100 dark:border-neutral-800">
          <div className="flex flex-wrap gap-2">
            {post.tags.slice(0, 2).map(tag => (
              <span key={tag} className="px-2.5 py-1 text-xs font-semibold bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 rounded-md">
                {tag}
              </span>
            ))}
            {post.tags.length > 2 && (
              <span className="px-2.5 py-1 text-xs font-semibold text-neutral-500">
                +{post.tags.length - 2}
              </span>
            )}
          </div>
          <ArrowRight className="w-5 h-5 text-neutral-400 group-hover:text-sky-500 group-hover:translate-x-1 transition-transform" />
        </div>
      </article>
    </Link>
  );
}
