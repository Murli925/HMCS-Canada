import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Clock3 } from 'lucide-react'
import { PageHero } from '@/components/common/PageHero'
import { findPostBySlug, formatBlogDate, posts } from '@/data/blogs'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = findPostBySlug(slug)
  if (!post) return { title: 'Blog' }
  return {
    title: post.title,
    description: post.excerpt,
  }
}

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }))
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params
  const post = findPostBySlug(slug)
  if (!post) return notFound()
  const relatedPosts = posts.filter((item) => item.slug !== post.slug).slice(0, 2)

  return (
    <main>
      <PageHero eyebrow="Expedition journal" title={post.title} image={post.image} imageAlt={post.title} description={post.excerpt} />
      <div className="mx-auto grid max-w-[var(--max-content-width)] gap-14 px-6 py-[var(--section-spacing)] lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-20 lg:px-8">
        <article>
          <div className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-2 border-b border-[var(--color-border)] pb-5 text-sm text-[var(--color-muted)]">
            <span className="font-medium text-[var(--color-accent)]">{post.category}</span>
            <time dateTime={post.date}>{formatBlogDate(post.date)}</time>
            <span className="inline-flex items-center gap-2"><Clock3 size={15} aria-hidden="true" />{post.readTime} min read</span>
          </div>
<div
  className="blog-content max-w-3xl text-lg leading-8 text-[var(--color-foreground)]"
  dangerouslySetInnerHTML={{ __html: post.content.replaceAll('className=', 'class=') }}
/>
          <Link href="/blogs" className="mt-12 inline-flex items-center gap-2 font-medium text-[var(--color-foreground)] hover:text-[var(--color-accent)]">
            <ArrowLeft size={18} aria-hidden="true" /> All stories
          </Link>
        </article>

        <aside className="border-t border-[var(--color-border)] pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <h2 className="mb-6 text-2xl text-[var(--color-foreground)]">Keep exploring</h2>
          <div className="space-y-6">
            {relatedPosts.map((relatedPost) => (
              <article key={relatedPost.slug} className="border-b border-[var(--color-border)] pb-6">
                <p className="mb-2 text-sm text-[var(--color-accent)]">{relatedPost.category}</p>
                <h3 className="text-xl leading-snug text-[var(--color-foreground)]">
                  <Link href={`/blogs/${relatedPost.slug}`} className="hover:text-[var(--color-accent)]">{relatedPost.title}</Link>
                </h3>
                <Link href={`/blogs/${relatedPost.slug}`} className="mt-3 inline-flex items-center gap-1 text-sm font-medium hover:text-[var(--color-accent)]">
                  Read story <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </aside>
      </div>
    </main>
  )
}
