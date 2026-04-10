// ─── Leaderboard Page ──────────────────────────────────────────────────────
// Fetches club members & recent activities from Strava.
// Ranks members by total distance covered in recent club activities.
// NOTE: Strava's free API does not provide full leaderboard data.
// This page aggregates from /clubs/:id/activities — the best available approach.

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FaStrava, FaMedal } from 'react-icons/fa'
import { HiTrendingUp } from 'react-icons/hi'
import { getClubActivities } from '../lib/strava'
import {
  useScrollAnimation,
  fadeUp,
  staggerContainer,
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

const MEDAL_COLORS = ['text-yellow-400', 'text-gray-400', 'text-amber-600']

// Build a simple leaderboard from raw club activities
function buildLeaderboard(activities) {
  const map = {}
  activities.forEach((act) => {
    const name = `${act.athlete?.firstname ?? ''} ${act.athlete?.lastname ?? ''}`.trim()
    if (!name) return
    if (!map[name]) map[name] = { name, distance: 0, rides: 0, elevGain: 0 }
    map[name].distance  += act.distance      || 0
    map[name].rides     += 1
    map[name].elevGain  += act.total_elevation_gain || 0
  })
  return Object.values(map)
    .sort((a, b) => b.distance - a.distance)
}

function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 p-5 border-b border-gray-100 animate-pulse">
      <div className="w-8 h-8 bg-gray-200 rounded-full shrink-0" />
      <div className="flex-1 h-4 bg-gray-200 rounded" />
      <div className="w-20 h-4 bg-gray-200 rounded" />
      <div className="w-16 h-4 bg-gray-200 rounded" />
    </div>
  )
}

export default function Leaderboard() {
  const [riders,  setRiders]  = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  const { ref, controls } = useScrollAnimation()

  useEffect(() => {
    getClubActivities()
      .then((acts) => setRiders(buildLeaderboard(acts)))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <PageWrapper>
      <PageHero title="Leaderboard" subtitle="Powered by Strava" />

      <section className="section-padding bg-brand-light">
        <div className="max-w-screen-xl mx-auto">

          {/* ── Top 3 Podium ── */}
          {!loading && !error && riders.length >= 3 && (
            <div className="grid grid-cols-3 gap-4 mb-12 max-w-2xl mx-auto">
              {[riders[1], riders[0], riders[2]].map((rider, i) => {
                const podiumIndex = [1, 0, 2][i]
                const heights     = ['h-28', 'h-40', 'h-24']
                return (
                  <motion.div
                    key={rider.name}
                    variants={fadeUp}
                    initial="hidden"
                    animate="visible"
                    transition={{ delay: i * 0.15 }}
                    className={`flex flex-col items-center justify-end bg-brand-secondary
                                ${heights[i]} rounded-t-sm pt-4 pb-3 px-2`}
                  >
                    <FaMedal className={`${MEDAL_COLORS[podiumIndex]} mb-1`} size={20} />
                    <p className="font-body text-white text-xs text-center leading-tight truncate w-full text-center">
                      {rider.name.split(' ')[0]}
                    </p>
                    <p className="font-display text-brand-primary text-sm">
                      {(rider.distance / 1000).toFixed(1)} km
                    </p>
                  </motion.div>
                )
              })}
            </div>
          )}

          {/* ── Full Table ── */}
          <motion.div
            ref={ref}
            variants={staggerContainer}
            initial="hidden"
            animate={controls}
            className="bg-white border border-gray-100 overflow-hidden"
          >
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-brand-secondary
                            font-body text-xs uppercase tracking-widest text-gray-400">
              <span className="col-span-1">#</span>
              <span className="col-span-5">Rider</span>
              <span className="col-span-2 text-right">Distance</span>
              <span className="col-span-2 text-right">Rides</span>
              <span className="col-span-2 text-right">Elevation</span>
            </div>

            {/* Loading */}
            {loading && [...Array(8)].map((_, i) => <SkeletonRow key={i} />)}

            {/* Error */}
            {error && !loading && (
              <div className="text-center py-16">
                <FaStrava size={32} className="text-brand-primary mx-auto mb-3" />
                <p className="font-body text-brand-muted text-sm">{error}</p>
              </div>
            )}

            {/* Rows */}
            {!loading && !error && riders.map((rider, i) => (
              <motion.div
                key={rider.name}
                variants={fadeUp}
                className={`grid grid-cols-12 gap-4 px-6 py-4 items-center
                            border-b border-gray-50 last:border-none
                            hover:bg-brand-light transition-colors duration-150
                            ${i < 3 ? 'bg-brand-light/50' : ''}`}
              >
                <span className={`col-span-1 font-display text-lg
                  ${i < 3 ? MEDAL_COLORS[i] : 'text-brand-muted'}`}>
                  {i + 1}
                </span>
                <div className="col-span-5 flex items-center gap-3">
                  {/* Avatar placeholder — Strava doesn't expose profile pics via club API */}
                  <div className="w-8 h-8 rounded-full bg-brand-primary/10 flex items-center
                                  justify-center font-display text-brand-primary text-sm shrink-0">
                    {rider.name.charAt(0)}
                  </div>
                  <span className="font-body font-semibold text-brand-secondary text-sm truncate">
                    {rider.name}
                  </span>
                </div>
                <span className="col-span-2 text-right font-body text-sm text-brand-secondary font-semibold">
                  {(rider.distance / 1000).toFixed(1)} km
                </span>
                <span className="col-span-2 text-right font-body text-sm text-brand-muted">
                  {rider.rides}
                </span>
                <span className="col-span-2 text-right font-body text-sm text-brand-muted">
                  {rider.elevGain.toFixed(0)} m
                </span>
              </motion.div>
            ))}

            {/* Empty */}
            {!loading && !error && riders.length === 0 && (
              <div className="text-center py-16">
                <HiTrendingUp size={32} className="text-brand-muted mx-auto mb-3" />
                <p className="font-body text-brand-muted text-sm">
                  No recent activity data found.
                </p>
              </div>
            )}
          </motion.div>

          {/* Attribution */}
          <p className="font-body text-xs text-brand-muted mt-4 text-center">
            Rankings based on recent club activities via Strava API.
            Data refreshes on each page load.
          </p>
        </div>
      </section>
    </PageWrapper>
  )
}
