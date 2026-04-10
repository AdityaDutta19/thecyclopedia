// ─── Blogs Page ────────────────────────────────────────────────────────────
// Fetches blog posts from your Medium account via RSS → JSON proxy.
// Each card shows: thumbnail, title, author, date, tags, read more link.
// NOTE: Connect your Medium account in .env once it's ready.

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaExternalLinkAlt } from 'react-icons/fa'
import { HiClock, HiArrowRight } from 'react-icons/hi'
import { getMediumPosts } from '../lib/medium'
import {
  useScrollAnimation,
  staggerContainer,
  scaleIn,
  fadeUp,
} from '../hooks/useScrollAnimation'

const PageWrapper = ({ children }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.4 }}
  >
    {children}
  </motion.div>
)

function PageHero({ title, subtitle }) {
  return (
    <section className="bg-brand-secondary pt-32 pb-20 px-6 md:px-12 relative overflow-hidden">
      <span className="absolute right-0 bottom-0 font-display text-[15vw] leading-none
                       text-white/5 select-none pointer-events-none uppercase">
        {title}
      </span>
      <div className="max-w-screen-xl mx-auto relative">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="section-subtitle text-brand-primary"
        >
          {subtitle}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-white text-6xl md:text-8xl uppercase"
        >
          {title}
        </motion.h1>
      </div>
    </section>
  )
}

// Estimate reading time from HTML description
function estimateReadTime(html = '') {
  const words = html.replace(/<[^>]+>/g, '').split(/\s+/).length
  return Math.max(1, Math.ceil(words / 200))
}

function SkeletonCard() {
  return (
    <div className="card overflow-hidden animate-pulse">
      <div className="w-full h-48 bg-gray-200" />
      <div className="p-6">
        <div className="h-3 bg-gray-200 rounded w-1/3 mb-4" />
        <div className="h-5 bg-gray-200 rounded w-full mb-2" />
        <div className="h-5 bg-gray-200 rounded w-3/4 mb-4" />
        <div className="h-3 bg-gray-200 rounded w-full mb-2" />
        <div className="h-3 bg-gray-200 rounded w-4/5" />
      </div>
    </div>
  )
}

function BlogCard({ post }) {
  const date = new Date(post.pubDate).toLocaleDateString('en-IN', {
    year:  'numeric',
    month: 'long',
    day:   'numeric',
  })
  const readTime = estimateReadTime(post.description)

  return (
    <motion.article variants={scaleIn} className="card overflow-hidden flex flex-col group">
      {/* Thumbnail */}
      {post.thumbnail ? (
        <div className="overflow-hidden h-52">
          <img
            src={post.thumbnail}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105
                       transition-transform duration-500"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="h-52 bg-brand-light flex items-center justify-center">
          <span className="font-display text-5xl text-brand-primary/20 uppercase">
            Ride
          </span>
        </div>
      )}

      <div className="p-6 flex flex-col flex-1 gap-3">
        {/* Meta */}
        <div className="flex items-center gap-4 text-brand-muted font-body text-xs uppercase tracking-widest">
          <span>{date}</span>
          <span className="flex items-center gap-1">
            <HiClock size={12} /> {readTime} min read
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display text-2xl uppercase tracking-wide
                       text-brand-secondary leading-tight">
          {post.title}
        </h3>

        {/* Excerpt */}
        <p className="font-body text-sm text-brand-muted leading-relaxed line-clamp-3 flex-1"
          dangerouslySetInnerHTML={{
            __html: post.description?.replace(/<[^>]+>/g, '').slice(0, 160) + '…'
          }}
        />

        {/* Tags */}
        {post.categories?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {post.categories.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="font-body text-xs uppercase tracking-widest px-3 py-1
                           bg-brand-light text-brand-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Link */}
        <a
          href={post.link}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 flex items-center gap-2 text-brand-primary font-body
                     text-xs uppercase tracking-widest
                     hover:gap-4 transition-all duration-300 group/link"
        >
          Read on Medium
          <HiArrowRight className="group-hover/link:translate-x-1 transition-transform" />
        </a>
      </div>
    </motion.article>
  )
}

export default function Blogs() {
  const [posts,   setPosts]   = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  const { ref, controls } = useScrollAnimation()

  useEffect(() => {
    getMediumPosts(6)
      .then(setPosts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <PageWrapper>
      <PageHero title="Blogs" subtitle="Stories from the Saddle" />

      <section className="section-padding bg-brand-light">
        <div className="max-w-screen-xl mx-auto">

          {/* Medium not connected banner */}
          {!import.meta.env.VITE_MEDIUM_RSS_URL && !loading && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="bg-brand-primary/10 border border-brand-primary/30 p-6 mb-10 text-center"
            >
              <p className="font-body text-sm text-brand-secondary">
                📝 Medium account not connected yet. Add your Medium RSS URL to the{' '}
                <code className="bg-white px-2 py-0.5 font-mono text-xs">.env</code> file.
              </p>
            </motion.div>
          )}

          {/* Loading */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {/* Error */}
          {error && !loading && (
            <div className="text-center py-20">
              <FaExternalLinkAlt size={32} className="text-brand-muted mx-auto mb-4" />
              <p className="font-display text-3xl uppercase text-brand-secondary mb-2">
                Couldn't Load Blogs
              </p>
              <p className="font-body text-brand-muted text-sm">{error}</p>
            </div>
          )}

          {/* Blog grid */}
          {!loading && !error && posts.length > 0 && (
            <motion.div
              ref={ref}
              variants={staggerContainer}
              initial="hidden"
              animate={controls}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {posts.map((post, i) => (
                <BlogCard key={post.link || i} post={post} />
              ))}
            </motion.div>
          )}

          {/* Empty */}
          {!loading && !error && posts.length === 0 && (
            <div className="text-center py-20">
              <p className="font-display text-3xl uppercase text-brand-secondary">
                No Posts Yet
              </p>
              <p className="font-body text-brand-muted text-sm mt-2">
                Stories are coming soon. Stay tuned!
              </p>
            </div>
          )}
        </div>
      </section>
    </PageWrapper>
  )
}
