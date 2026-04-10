// ─── Footer Component ──────────────────────────────────────────────────────
// REPLACE:
//  • Email, WhatsApp number, Instagram handle with real values
//  • Logo src with your actual logo

import { Link } from 'react-router-dom'
import { FaInstagram, FaWhatsapp, FaEnvelope, FaStrava } from 'react-icons/fa'
import { motion } from 'framer-motion'

// ─── REPLACE THESE WITH YOUR REAL CONTACT DETAILS ───
const CONTACT = {
  email:     import.meta.env.VITE_CONTACT_EMAIL     || 'hello@thecyclopedia.com',
  whatsapp:  import.meta.env.VITE_WHATSAPP_NUMBER   || '919999999999',
  instagram: import.meta.env.VITE_INSTAGRAM_HANDLE  || 'thecyclopedia',
}

const NAV_LINKS = [
  { label: 'Home',        path: '/'           },
  { label: 'Events',      path: '/events'     },
  { label: 'Leaderboard', path: '/leaderboard'},
  { label: 'Gallery',     path: '/gallery'    },
  { label: 'Blogs',       path: '/blogs'      },
  { label: 'About Us',    path: '/about'      },
]

const SOCIAL_LINKS = [
  {
    icon: <FaInstagram size={20} />,
    href: `https://instagram.com/${CONTACT.instagram}`,
    label: 'Instagram',
  },
  {
    icon: <FaWhatsapp size={20} />,
    href: `https://wa.me/${CONTACT.whatsapp}`,
    label: 'WhatsApp',
  },
  {
    icon: <FaEnvelope size={20} />,
    href: `mailto:${CONTACT.email}`,
    label: 'Email',
  },
  {
    icon: <FaStrava size={20} />,
    href: 'https://www.strava.com/clubs/YOUR_CLUB_ID', // REPLACE with your Strava club URL
    label: 'Strava',
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brand-secondary text-white">
      <div className="max-w-screen-xl mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* ── Brand Column ── */}
          <div className="flex flex-col gap-4">
            {/* REPLACE with your actual logo (white version recommended for dark background) */}
            <img
              src="/logo-placeholder.svg"
              alt="The Cyclopedia"
              className="h-10 w-auto brightness-0 invert"
            />
            <p className="font-body text-sm text-gray-400 leading-relaxed max-w-xs">
              {/* REPLACE with your actual tagline */}
              A global cycling community built on sweat, speed, and shared roads.
            </p>
          </div>

          {/* ── Quick Links ── */}
          <div>
            <h4 className="font-display text-lg tracking-widest mb-6 text-white uppercase">
              Navigate
            </h4>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="font-body text-sm text-gray-400 hover:text-brand-primary
                               transition-colors duration-200 uppercase tracking-widest"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Connect Column ── */}
          <div>
            <h4 className="font-display text-lg tracking-widest mb-6 text-white uppercase">
              Connect
            </h4>
            <div className="flex gap-4 mb-6">
              {SOCIAL_LINKS.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  whileHover={{ scale: 1.2, color: '#FF3D00' }}
                  className="text-gray-400 hover:text-brand-primary transition-colors duration-200"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
            <p className="font-body text-sm text-gray-400">
              {/* REPLACE with your email */}
              {CONTACT.email}
            </p>
          </div>
        </div>

        {/* ── Bottom Bar ── */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-gray-500 uppercase tracking-widest">
            © {year} The Cyclopedia. All rights reserved.
          </p>
          <p className="font-body text-xs text-gray-500 uppercase tracking-widest">
            Built with ❤️ for cyclists worldwide
          </p>
        </div>
      </div>
    </footer>
  )
}
