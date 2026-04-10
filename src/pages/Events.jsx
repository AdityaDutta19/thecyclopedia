// ─── Events Page ───────────────────────────────────────────────────────────
// Fetches group events from your Strava Club.
// While loading → shows skeleton cards
// On error     → shows friendly error message
// Each card shows: event name, date, location, description, link to Strava

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaStrava, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'
import { HiArrowRight } from 'react-icons/hi'
import { getClubEvents } from '../lib/strava'
import {
  useScrollAnimation,
  fadeUp,
  staggerContainer,
  scaleIn,
} from '../hooks/useScrollAnimation'

// ─── PAGE TRANSITION ───────────────────────────────────────────────────────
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

// ─── PAGE HERO ─────────────────────────────────────────────────────────────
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

// ─── SKELETON CARD ─────────────────────────────────────────────────────────
function SkeletonCard() {
  return (
    <div className="card p-6 animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-1/3 mb-4" />
      <div className="h-6 bg-gray-200 rounded w-2/3 mb-3" />
      <div className="h-4 bg-gray-200 rounded w-full mb-2" />
      <div className="h-4 bg-gray-200 rounded w-4/5 mb-6" />
      <div className="h-4 bg-gray-200 rounded w-1/4" />
    </div>
  )
}

// ─── EVENT CARD ────────────────────────────────────────────────────────────
function EventCard({ event }) {
  // Strava event fields: title, start_date_local, address, description, url
  const date = event.start_date_local
    ? new Date(event.start_date_local).toLocaleDateString('en-IN', {
        weekday: 'short',
        year:    'numeric',
        month:   'long',
        day:     'numeric',
      })
    : 'Date TBD'

  return (
    <motion.div variants={scaleIn} className="card p-6 flex flex-col gap-4">
      <div className="flex items-center gap-2 text-brand-primary">
        <FaCalendarAlt size={14} />
        <span className="font-body text-xs uppercase tracking-widest">{date}</span>
      </div>

      <h3 className="font-display text-2xl uppercase tracking-wide text-brand-secondary">
        {event.title || 'Untitled Event'}
      </h3>

      {event.address && (
        <div className="flex items-center gap-2 text-brand-muted">
          <FaMapMarkerAlt size={13} />
          <span className="font-body text-sm">{event.address}</span>
        </div>
      )}

      {event.description && (
        <p className="font-body text-sm text-brand-muted leading-relaxed line-clamp-3">
          {event.description}
        </p>
      )}

      <a
        href={event.url || 'https://www.strava.com'}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto flex items-center gap-2 text-brand-primary
                   font-body text-xs uppercase tracking-widest
                   hover:gap-4 transition-all duration-300 group"
      >
        <FaStrava size={16} />
        View on Strava
        <HiArrowRight className="group-hover:translate-x-1 transition-transform" />
      </a>
    </motion.div>
  )
}

// ─── EVENTS PAGE EXPORT ────────────────────────────────────────────────────
export default function Events() {
  const [events,  setEvents]  = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  const { ref, controls } = useScrollAnimation()

  useEffect(() => {
    getClubEvents()
      .then(setEvents)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <PageWrapper>
      <PageHero title="Events" subtitle="Powered by Strava" />

      <section className="section-padding bg-brand-light">
        <div className="max-w-screen-xl mx-auto">

          {/* ── Loading State ── */}
          {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          )}

          {/* ── Error State ── */}
          {error && !loading && (
            <div className="text-center py-20">
              <FaStrava size={40} className="text-brand-primary mx-auto mb-4" />
              <p className="font-display text-3xl uppercase text-brand-secondary mb-2">
                Couldn't Load Events
              </p>
              <p className="font-body text-brand-muted text-sm mb-6">{error}</p>
              <p className="font-body text-brand-muted text-sm">
                Make sure your Strava API keys are set in your .env file.
              </p>
            </div>
          )}

          {/* ── Empty State ── */}
          {!loading && !error && events.length === 0 && (
            <div className="text-center py-20">
              <FaCalendarAlt size={40} className="text-brand-muted mx-auto mb-4" />
              <p className="font-display text-3xl uppercase text-brand-secondary">
                No Upcoming Events
              </p>
              <p className="font-body text-brand-muted text-sm mt-2">
                Check back soon or follow us on Strava!
              </p>
            </div>
          )}

          {/* ── Events Grid ── */}
          {!loading && !error && events.length > 0 && (
            <motion.div
              ref={ref}
              variants={staggerContainer}
              initial="hidden"
              animate={controls}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {events.map((event, i) => (
                <EventCard key={event.id || i} event={event} />
              ))}
            </motion.div>
          )}
        </div>
      </section>
    </PageWrapper>
  )
}
