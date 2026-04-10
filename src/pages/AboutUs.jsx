// ─── About Us Page ─────────────────────────────────────────────────────────
// Sections:
//  1. Hero        — Page intro
//  2. Our Story   — Community backstory
//  3. Our Team    — Team members (dummy data, replace with real)
//  4. Contact Us  — Email / Instagram DM / WhatsApp + Contact Form (Supabase)

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  FaInstagram, FaWhatsapp, FaEnvelope, FaStrava,
} from 'react-icons/fa'
import { HiCheckCircle, HiExclamationCircle } from 'react-icons/hi'
import { supabase } from '../lib/supabase'
import {
  useScrollAnimation,
  fadeUp,
  slideLeft,
  slideRight,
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

// ─── REPLACE WITH YOUR REAL TEAM MEMBERS ──────────────────────────────────
const TEAM = [
  {
    name:  'Rider One',
    role:  'Founder & Lead Cyclist',
    // Replace with real photo URLs or import from src/assets/
    photo: 'https://placehold.co/300x300/1A1A1A/FF3D00?text=R1&font=oswald',
  },
  {
    name:  'Rider Two',
    role:  'Community Manager',
    photo: 'https://placehold.co/300x300/1A1A1A/FF3D00?text=R2&font=oswald',
  },
  {
    name:  'Rider Three',
    role:  'Route Planner',
    photo: 'https://placehold.co/300x300/1A1A1A/FF3D00?text=R3&font=oswald',
  },
]

// ─── CONTACT CHANNELS ─────────────────────────────────────────────────────
const CONTACT_CHANNELS = [
  {
    icon:  <FaEnvelope size={22} />,
    label: 'Email Us',
    value: import.meta.env.VITE_CONTACT_EMAIL || 'hello@thecyclopedia.com',
    href:  `mailto:${import.meta.env.VITE_CONTACT_EMAIL || 'hello@thecyclopedia.com'}`,
    desc:  'We reply within 24 hours.',
  },
  {
    icon:  <FaInstagram size={22} />,
    label: 'Instagram DM',
    value: `@${import.meta.env.VITE_INSTAGRAM_HANDLE || 'thecyclopedia'}`,
    href:  `https://instagram.com/${import.meta.env.VITE_INSTAGRAM_HANDLE || 'thecyclopedia'}`,
    desc:  'Slide into our DMs anytime.',
  },
  {
    icon:  <FaWhatsapp size={22} />,
    label: 'WhatsApp',
    value: `+${import.meta.env.VITE_WHATSAPP_NUMBER || '91XXXXXXXXXX'}`,
    href:  `https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || '91XXXXXXXXXX'}`,
    desc:  'Chat with us directly.',
  },
]

// ─── HERO ──────────────────────────────────────────────────────────────────
function PageHero() {
  return (
    <section className="bg-brand-secondary pt-32 pb-20 px-6 md:px-12 relative overflow-hidden">
      <span className="absolute right-0 bottom-0 font-display text-[15vw] leading-none
                       text-white/5 select-none pointer-events-none uppercase">
        About
      </span>
      <div className="max-w-screen-xl mx-auto relative">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="section-subtitle text-brand-primary"
        >
          Who We Are
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-white text-6xl md:text-8xl uppercase"
        >
          About Us
        </motion.h1>
      </div>
    </section>
  )
}

// ─── OUR STORY ─────────────────────────────────────────────────────────────
function OurStory() {
  const left  = useScrollAnimation()
  const right = useScrollAnimation()

  return (
    <section className="section-padding bg-white">
      <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          ref={left.ref}
          variants={slideLeft}
          initial="hidden"
          animate={left.controls}
        >
          <p className="section-subtitle">Our Story</p>
          <h2 className="section-title mb-6">Born on Two Wheels</h2>
          {/* REPLACE with your actual story */}
          <p className="font-body text-brand-muted leading-relaxed mb-4">
            The Cyclopedia started as a small group of passionate riders who believed
            that cycling is more than a sport — it's a way of life. What began as
            weekend rides has grown into a global community of hundreds of cyclists.
          </p>
          <p className="font-body text-brand-muted leading-relaxed">
            We believe in open roads, shared routes, and the power of community.
            Whether you're a beginner or a seasoned racer — if you love cycling,
            you belong here.
          </p>
        </motion.div>

        {/* REPLACE this placeholder with your actual community image */}
        <motion.div
          ref={right.ref}
          variants={slideRight}
          initial="hidden"
          animate={right.controls}
          className="relative"
        >
          <div className="aspect-square bg-brand-light flex items-center justify-center overflow-hidden">
            <img
              src="https://placehold.co/600x600/1A1A1A/FF3D00?text=YOUR+PHOTO+HERE&font=oswald"
              alt="The Cyclopedia Community"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Decorative accent */}
          <div className="absolute -bottom-4 -right-4 w-32 h-32
                          border-4 border-brand-primary pointer-events-none" />
        </motion.div>
      </div>
    </section>
  )
}

// ─── TEAM ──────────────────────────────────────────────────────────────────
function Team() {
  const { ref, controls } = useScrollAnimation()

  return (
    <section className="section-padding bg-brand-light">
      <div className="max-w-screen-xl mx-auto">
        <motion.div variants={fadeUp} initial="hidden" animate={controls} className="mb-14">
          <p className="section-subtitle">The People</p>
          <h2 className="section-title">Meet the Team</h2>
        </motion.div>

        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={controls}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
        >
          {TEAM.map((member) => (
            <motion.div key={member.name} variants={scaleIn} className="text-center group">
              <div className="overflow-hidden mb-5 mx-auto w-48 h-48">
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105
                             transition-transform duration-500"
                />
              </div>
              <h3 className="font-display text-2xl uppercase tracking-wide text-brand-secondary">
                {member.name}
              </h3>
              <p className="font-body text-brand-muted text-sm uppercase tracking-widest mt-1">
                {member.role}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

// ─── CONTACT FORM ─────────────────────────────────────────────────────────
// Saves submission to Supabase table: "contact_submissions"
// Create this table in Supabase with columns:
//   id (int8, primary key), name (text), email (text),
//   message (text), created_at (timestamptz, default now())

function ContactForm() {
  const [form,    setForm]    = useState({ name: '', email: '', message: '' })
  const [status,  setStatus]  = useState(null) // 'success' | 'error' | null
  const [loading, setLoading] = useState(false)

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setStatus(null)

    try {
      const { error } = await supabase
        .from('contact_submissions')   // Make sure this table exists in Supabase
        .insert([{ name: form.name, email: form.email, message: form.message }])

      if (error) throw error

      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    } finally {
      setLoading(false)
    }
  }

  const inputClass = `w-full border border-gray-200 bg-white px-4 py-3 font-body text-sm
    text-brand-secondary placeholder:text-brand-muted
    focus:outline-none focus:border-brand-primary transition-colors duration-200`

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input
        name="name"
        type="text"
        placeholder="Your Name"
        value={form.name}
        onChange={handleChange}
        required
        className={inputClass}
      />
      <input
        name="email"
        type="email"
        placeholder="Your Email"
        value={form.email}
        onChange={handleChange}
        required
        className={inputClass}
      />
      <textarea
        name="message"
        placeholder="Your Message"
        rows={5}
        value={form.message}
        onChange={handleChange}
        required
        className={`${inputClass} resize-none`}
      />

      <button
        type="submit"
        disabled={loading}
        className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Sending…' : 'Send Message'}
      </button>

      {status === 'success' && (
        <div className="flex items-center gap-2 text-green-600 font-body text-sm">
          <HiCheckCircle size={18} /> Message sent! We'll get back to you soon.
        </div>
      )}
      {status === 'error' && (
        <div className="flex items-center gap-2 text-red-500 font-body text-sm">
          <HiExclamationCircle size={18} /> Something went wrong. Please try again.
        </div>
      )}
    </form>
  )
}

// ─── CONTACT SECTION ───────────────────────────────────────────────────────
function ContactSection() {
  const left  = useScrollAnimation()
  const right = useScrollAnimation()

  return (
    <section className="section-padding bg-white">
      <div className="max-w-screen-xl mx-auto">
        <motion.div variants={fadeUp} initial="hidden" animate={left.controls} className="mb-14">
          <p className="section-subtitle">Get in Touch</p>
          <h2 className="section-title">Contact Us</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">

          {/* Left — Channels */}
          <motion.div
            ref={left.ref}
            variants={slideLeft}
            initial="hidden"
            animate={left.controls}
            className="flex flex-col gap-8"
          >
            <p className="font-body text-brand-muted leading-relaxed">
              Have a question, want to collaborate, or just want to say hello?
              Reach out through any of the channels below — we'd love to hear from you.
            </p>

            {CONTACT_CHANNELS.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-5 group"
              >
                <div className="text-brand-primary mt-1 group-hover:scale-110
                                transition-transform duration-200 shrink-0">
                  {channel.icon}
                </div>
                <div>
                  <p className="font-body font-semibold text-brand-secondary
                                uppercase tracking-widest text-xs mb-1">
                    {channel.label}
                  </p>
                  <p className="font-display text-xl text-brand-secondary group-hover:text-brand-primary
                                transition-colors duration-200">
                    {channel.value}
                  </p>
                  <p className="font-body text-brand-muted text-sm mt-1">{channel.desc}</p>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Right — Form */}
          <motion.div
            ref={right.ref}
            variants={slideRight}
            initial="hidden"
            animate={right.controls}
          >
            <p className="font-body font-semibold uppercase tracking-widest text-xs
                          text-brand-muted mb-6">
              Or fill in the form below
            </p>
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// ─── ABOUT US PAGE EXPORT ──────────────────────────────────────────────────
export default function AboutUs() {
  return (
    <PageWrapper>
      <PageHero />
      <OurStory />
      <Team />
      <ContactSection />
    </PageWrapper>
  )
}
