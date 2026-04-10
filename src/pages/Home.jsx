// ─── Home Page ─────────────────────────────────────────────────────────────
// Sections:
//  1. Hero        — Full screen bold headline + CTA
//  2. Stats Bar   — Quick community numbers
//  3. What We Do  — 4 feature cards linking to inner pages
//  4. Latest Ride — Preview of most recent Strava activity
//  5. CTA Banner  — Join the club call to action

import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaBiking, FaTrophy, FaImages, FaBookOpen } from 'react-icons/fa'
import { HiArrowRight } from 'react-icons/hi'
import {
  useScrollAnimation,
  fadeUp,
  fadeIn,
  staggerContainer,
  scaleIn,
  slideLeft,
  slideRight,
} from '../hooks/useScrollAnimation'

// ─── PAGE TRANSITION WRAPPER ───────────────────────────────────────────────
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

// ─── DUMMY DATA — REPLACE WITH REAL DATA ──────────────────────────────────
const STATS = [
  { value: '500+',  label: 'Riders'       },
  { value: '1200+', label: 'KM Covered'   },
  { value: '80+',   label: 'Events Done'  },
  { value: '12',    label: 'Cities'       },
]

const FEATURES = [
  {
    icon:  <FaBiking size={28} />,
    title: 'Events',
    desc:  'Join our upcoming group rides, races and cycling events from Strava.',
    path:  '/events',
  },
  {
    icon:  <FaTrophy size={28} />,
    title: 'Leaderboard',
    desc:  'See who is leading the pack. Rankings powered by Strava activities.',
    path:  '/leaderboard',
  },
  {
    icon:  <FaImages size={28} />,
    title: 'Gallery',
    desc:  'Moments from our rides. Photos straight from our Instagram.',
    path:  '/gallery',
  },
  {
    icon:  <FaBookOpen size={28} />,
    title: 'Blogs',
    desc:  'Stories, tips and routes from our riders. Published on Medium.',
    path:  '/blogs',
  },
]

// ─── HERO SECTION ─────────────────────────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-brand-secondary">
      {/* Background texture / replace with your hero image */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              #FF3D00 0px, #FF3D00 1px,
              transparent 1px, transparent 60px
            )`,
          }}
        />
      </div>

      {/* Large background word */}
      <span className="absolute right-0 bottom-0 font-display text-[20vw] leading-none
                       text-white/5 select-none pointer-events-none uppercase">
        RIDE
      </span>

      <div className="relative max-w-screen-xl mx-auto px-6 md:px-12 py-32">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-body text-brand-primary uppercase tracking-widest text-sm mb-4"
        >
          {/* REPLACE with your actual tagline */}
          Welcome to The Cyclopedia
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-white text-7xl md:text-[9rem] lg:text-[12rem]
                     leading-none uppercase mb-8 max-w-4xl"
        >
          {/* REPLACE with your actual hero headline */}
          We Ride.<br />
          <span className="text-brand-primary">Together.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="font-body text-gray-400 text-lg max-w-md mb-10 leading-relaxed"
        >
          {/* REPLACE with your actual description */}
          A global cycling community connecting riders through events,
          challenges, and the love of the open road.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="flex flex-wrap gap-4"
        >
          <Link to="/events" className="btn-primary">
            View Events <HiArrowRight className="inline ml-2" />
          </Link>
          <Link to="/about" className="border-2 border-white text-white font-body font-semibold
                                        px-8 py-3 uppercase tracking-widest text-sm
                                        hover:bg-white hover:text-brand-secondary
                                        transition-all duration-300 inline-block">
            About Us
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

// ─── STATS BAR ────────────────────────────────────────────────────────────
function StatsBar() {
  const { ref, controls } = useScrollAnimation()

  return (
    <section className="bg-brand-primary py-10">
      <motion.div
        ref={ref}
        variants={staggerContainer}
        initial="hidden"
        animate={controls}
        className="max-w-screen-xl mx-auto px-6 md:px-12
                   grid grid-cols-2 md:grid-cols-4 gap-8"
      >
        {STATS.map((stat) => (
          <motion.div
            key={stat.label}
            variants={fadeUp}
            className="text-center"
          >
            <p className="font-display text-white text-5xl md:text-6xl">
              {stat.value}
            </p>
            <p className="font-body text-white/70 uppercase tracking-widest text-xs mt-1">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}

// ─── WHAT WE DO ───────────────────────────────────────────────────────────
function WhatWeDo() {
  const { ref, controls } = useScrollAnimation()

  return (
    <section className="section-padding bg-brand-light">
      <div className="max-w-screen-xl mx-auto">
        <motion.div
          ref={ref}
          variants={fadeUp}
          initial="hidden"
          animate={controls}
          className="mb-14"
        >
          <p className="section-subtitle">What We Offer</p>
          <h2 className="section-title">Built for<br />Cyclists</h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {FEATURES.map((feature) => (
            <motion.div key={feature.title} variants={scaleIn}>
              <Link
                to={feature.path}
                className="card block p-8 group h-full"
              >
                <div className="text-brand-primary mb-5 group-hover:scale-110
                                transition-transform duration-300 inline-block">
                  {feature.icon}
                </div>
                <h3 className="font-display text-2xl text-brand-secondary
                               uppercase tracking-wider mb-3">
                  {feature.title}
                </h3>
                <p className="font-body text-brand-muted text-sm leading-relaxed">
                  {feature.desc}
                </p>
                <div className="mt-6 flex items-center gap-2 text-brand-primary
                                font-body text-xs uppercase tracking-widest
                                group-hover:gap-4 transition-all duration-300">
                  Explore <HiArrowRight />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ─── CTA BANNER ───────────────────────────────────────────────────────────
function CTABanner() {
  const { ref, controls } = useScrollAnimation()

  return (
    <section className="bg-brand-secondary section-padding overflow-hidden relative">
      {/* Decorative element */}
      <div className="absolute -right-20 -top-20 w-96 h-96 rounded-full
                      border border-brand-primary/20 pointer-events-none" />
      <div className="absolute -right-10 -top-10 w-64 h-64 rounded-full
                      border border-brand-primary/10 pointer-events-none" />

      <div className="max-w-screen-xl mx-auto relative">
        <motion.div
          ref={ref}
          variants={slideLeft}
          initial="hidden"
          animate={controls}
        >
          <p className="section-subtitle text-brand-primary">Join The Community</p>
          <h2 className="font-display text-white text-5xl md:text-7xl uppercase
                         tracking-wider max-w-2xl mb-8">
            {/* REPLACE with your actual CTA */}
            Ready to Clip In?
          </h2>
          <p className="font-body text-gray-400 max-w-lg mb-10 leading-relaxed">
            {/* REPLACE with your actual CTA description */}
            Join hundreds of cyclists across the globe. Follow us on Strava,
            ride together, and be part of something bigger.
          </p>
          <div className="flex flex-wrap gap-4">
            {/* REPLACE href with your actual Strava club link */}
            <a
              href="https://www.strava.com/clubs/YOUR_CLUB_ID"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Join on Strava
            </a>
            <Link to="/about" className="btn-outline border-white text-white
                                          hover:bg-white hover:text-brand-secondary">
              Learn More
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ─── HOME PAGE EXPORT ─────────────────────────────────────────────────────
export default function Home() {
  return (
    <PageWrapper>
      <Hero />
      <StatsBar />
      <WhatWeDo />
      <CTABanner />
    </PageWrapper>
  )
}
