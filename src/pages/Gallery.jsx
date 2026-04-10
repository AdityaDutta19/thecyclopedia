// ─── Gallery Page ──────────────────────────────────────────────────────────
// Fetches latest posts from your Instagram Business account.
// Displays in a responsive masonry-style grid.
// Clicking a photo opens the original Instagram post.

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaInstagram, FaTimes } from 'react-icons/fa'
import { HiExternalLink } from 'react-icons/hi'
import { getInstagramPosts } from '../lib/instagram'
import {
  useScrollAnimation,
  staggerContainer,
  scaleIn,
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

// ─── LIGHTBOX ─────────────────────────────────────────────────────────────
function Lightbox({ post, onClose }) {
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.85, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="relative max-w-2xl w-full bg-white"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-10 text-white bg-brand-secondary
                       p-2 hover:bg-brand-primary transition-colors duration-200"
          >
            <FaTimes size={16} />
          </button>

          <img
            src={post.media_url}
            alt={post.caption || 'Cycling photo'}
            className="w-full object-cover max-h-[70vh]"
          />

          {(post.caption || post.permalink) && (
            <div className="p-5">
              {post.caption && (
                <p className="font-body text-sm text-brand-secondary line-clamp-3 mb-4">
                  {post.caption}
                </p>
              )}
              {post.permalink && (
                <a
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-brand-primary font-body
                             text-xs uppercase tracking-widest hover:underline"
                >
                  <FaInstagram /> View on Instagram <HiExternalLink />
                </a>
              )}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// ─── PHOTO CARD ────────────────────────────────────────────────────────────
function PhotoCard({ post, onClick }) {
  return (
    <motion.div
      variants={scaleIn}
      className="relative overflow-hidden cursor-pointer group aspect-square"
      onClick={() => onClick(post)}
    >
      <img
        src={post.media_url}
        alt={post.caption || 'Gallery image'}
        className="w-full h-full object-cover group-hover:scale-105
                   transition-transform duration-500"
        loading="lazy"
      />
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-brand-secondary/0 group-hover:bg-brand-secondary/60
                      transition-all duration-300 flex items-center justify-center">
        <FaInstagram
          size={28}
          className="text-white opacity-0 group-hover:opacity-100
                     transition-opacity duration-300 scale-75 group-hover:scale-100"
        />
      </div>
    </motion.div>
  )
}

// ─── GALLERY PAGE EXPORT ───────────────────────────────────────────────────
export default function Gallery() {
  const [posts,     setPosts]     = useState([])
  const [loading,   setLoading]   = useState(true)
  const [error,     setError]     = useState(null)
  const [selected,  setSelected]  = useState(null)

  const { ref, controls } = useScrollAnimation()

  useEffect(() => {
    getInstagramPosts(12)
      .then(setPosts)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <PageWrapper>
      <PageHero title="Gallery" subtitle="From Our Instagram" />

      <section className="section-padding bg-brand-light">
        <div className="max-w-screen-xl mx-auto">

          {/* Loading skeleton grid */}
          {loading && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {[...Array(12)].map((_, i) => (
                <div key={i} className="aspect-square bg-gray-200 animate-pulse" />
              ))}
            </div>
          )}

          {/* Error state */}
          {error && !loading && (
            <div className="text-center py-20">
              <FaInstagram size={40} className="text-brand-primary mx-auto mb-4" />
              <p className="font-display text-3xl uppercase text-brand-secondary mb-2">
                Couldn't Load Photos
              </p>
              <p className="font-body text-brand-muted text-sm">{error}</p>
              <p className="font-body text-brand-muted text-sm mt-2">
                Check your Instagram API credentials in the .env file.
              </p>
            </div>
          )}

          {/* Photo grid */}
          {!loading && !error && (
            <motion.div
              ref={ref}
              variants={staggerContainer}
              initial="hidden"
              animate={controls}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2"
            >
              {posts.map((post) => (
                <PhotoCard
                  key={post.id}
                  post={post}
                  onClick={setSelected}
                />
              ))}
            </motion.div>
          )}

          {/* Follow CTA */}
          {!loading && !error && (
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              className="text-center mt-12"
            >
              <a
                href={`https://instagram.com/${import.meta.env.VITE_INSTAGRAM_HANDLE || 'thecyclopedia'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex items-center gap-2"
              >
                <FaInstagram /> Follow Us on Instagram
              </a>
            </motion.div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      {selected && <Lightbox post={selected} onClose={() => setSelected(null)} />}
    </PageWrapper>
  )
}
