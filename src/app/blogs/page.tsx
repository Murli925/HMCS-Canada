import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight, Clock3 } from 'lucide-react'
import { PageHero } from '@/components/common/PageHero'
import BlogCard from '@/components/common/BlogCard'
import { formatBlogDate, posts } from '@/data/blogs'

export const metadata: Metadata = {
  title: 'Blogs',
  description: 'Latest updates and expedition stories from HMCS Canada.',
}

export default function BlogsPage() {
  const [featuredPost, ...morePosts] = posts

  return (
    <main>
      <PageHero
        title="Stories from the expedition"
        description="Field notes, research updates, and the people and technology behind the HMCS Canada project."
        image="/images/CGS-Canada.jpg"
        imageAlt="HMCS Canada at sea"
      />
      <section className="bg-[var(--color-background-alternate)] py-[var(--section-spacing)]">
        <div className="mx-auto max-w-[var(--max-content-width)] px-6 lg:px-8">
          {featuredPost ? (
            <article className="grid overflow-hidden bg-white md:grid-cols-2">
              <Link href={`/blogs/${featuredPost.slug}`} className="relative block min-h-72 overflow-hidden bg-[var(--color-dark)] md:min-h-[30rem]" aria-label={`Read ${featuredPost.title}`}>
                <Image
                  src={featuredPost.image}
                  alt={featuredPost.title}
                  fill
                  priority
                  className="object-cover transition-transform duration-500 hover:scale-[1.03]"
                  sizes="(max-width: 767px) 100vw, 50vw"
                />
              </Link>
              <div className="flex flex-col justify-center px-7 py-9 sm:px-10 lg:px-14">
                <p className="mb-5 text-sm font-medium uppercase tracking-[0.12em] text-[var(--color-accent)]">Latest story</p>
                <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--color-muted)]">
                  <span>{featuredPost.category}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={featuredPost.date}>{formatBlogDate(featuredPost.date)}</time>
                </div>
                <h2 className="blog-title mb-5 text-3xl leading-tight text-[var(--color-foreground)] sm:text-4xl">
                  <Link href={`/blogs/${featuredPost.slug}`} className="hover:text-[var(--color-accent)]">
                    {featuredPost.title}
                  </Link>
                </h2>
                <p className="mb-7 max-w-xl leading-7 text-[var(--color-muted)]">{featuredPost.excerpt}</p>
                <div className="flex flex-wrap items-center gap-6">
                  <Link href={`/blogs/${featuredPost.slug}`} className="inline-flex items-center gap-2 font-medium text-[var(--color-foreground)] hover:text-[var(--color-accent)]">
                    Read the story <ArrowUpRight size={18} aria-hidden="true" />
                  </Link>
                  <span className="inline-flex items-center gap-2 text-sm text-[var(--color-muted)]">
                    <Clock3 size={16} aria-hidden="true" /> {featuredPost.readTime} min read
                  </span>
                </div>
              </div>
            </article>
          ) : null}

          {morePosts.length > 0 ? (
            <div className="pt-16">
              <div className="mb-8 flex items-end justify-between gap-6 border-b border-[var(--color-border)] pb-4">
                <div>
                  <p className="mb-2 text-sm font-medium uppercase tracking-[0.12em] text-[var(--color-accent)]">From the archive</p>
                  <h2 className="text-3xl text-[var(--color-foreground)]">More stories</h2>
                </div>
                <span className="pb-1 text-sm text-[var(--color-muted)]">{morePosts.length} stories</span>
              </div>
              <div className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2">
                {morePosts.map((post) => (
                  <BlogCard key={post.slug} post={post} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  )
}
