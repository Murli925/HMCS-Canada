import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { BlogPost } from '@/data/blogs'
import { formatBlogDate } from '@/data/blogs'

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="group flex h-full flex-col border-t border-[var(--color-border)] bg-white">
      <Link href={`/blogs/${post.slug}`} className="relative block aspect-[4/3] overflow-hidden bg-[var(--color-background-alternate)]" aria-label={`Read ${post.title}`}>
        <Image
          src={post.image}
          alt={post.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
        />
      </Link>
      <div className="flex flex-1 flex-col py-6 px-6">
        <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--color-muted)]">
          <span className="font-medium text-[var(--color-accent)]">{post.category}</span>
          <span aria-hidden="true">·</span>
          <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
        </div>
        <h2 className="blog-title mb-3 text-2xl leading-tight text-[var(--color-foreground)]">
          <Link href={`/blogs/${post.slug}`} className="hover:text-[var(--color-accent)]">
            {post.title}
          </Link>
        </h2>
        <p className="mb-6 flex-1 leading-7 text-[var(--color-muted)]">{post.excerpt}</p>
        <Link href={`/blogs/${post.slug}`} className="inline-flex w-fit items-center gap-2 font-medium text-[var(--color-foreground)] hover:text-[var(--color-accent)]">
          Read story <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}

export default BlogCard
