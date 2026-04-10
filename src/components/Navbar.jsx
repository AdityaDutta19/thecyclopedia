// ─── Navbar Component ──────────────────────────────────────────────────────
// Features:
//  • Desktop: horizontal links with active state
//  • Mobile: hamburger menu with animated drawer
//  • Scroll-aware: background appears after scrolling down
//  • REPLACE the logo src with your actual logo file from src/assets/

import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'

const NAV_LINKS = [
  { label: 'Home',        path: '/'           },
  { label: 'Events',      path: '/events'     },
  { label: 'Leaderboard', path: '/leaderboard'},
  { label: 'Gallery',     path: '/gallery'    },
  { label: 'Blogs',       path: '/blogs'      },
  { label: 'About Us',    path: '/about'      },
]

export default function Navbar() {
  const [menuOpen,   setMenuOpen]   = useState(false)
  const [scrolled,   setScrolled]   = useState(false)

  // Detect scroll to add background to navbar
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const activeLinkClass =
    'text-brand-primary border-b-2 border-brand-primary pb-0.5'
  const defaultLinkClass =
    'text-brand-secondary hover:text-brand-primary transition-colors duration-200 uppercase tracking-widest text-xs font-semibold font-body'

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300
        ${scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'}`}
    >
      <nav className="max-w-screen-xl mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">

        {/* ── Logo ── REPLACE src with your actual logo ── */}
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img
            src="/logo-placeholder.svg"
            alt="The Cyclopedia"
            className="h-8 md:h-10 w-auto"
          />
        </Link>

        {/* ── Desktop Links ── */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `${defaultLinkClass} ${isActive ? activeLinkClass : ''}`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* ── Hamburger Button (Mobile) ── */}
        <button
          className="md:hidden text-brand-secondary focus:outline-none"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle Menu"
        >
          {menuOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
        </button>
      </nav>

      {/* ── Mobile Drawer ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden overflow-hidden bg-white border-t border-gray-100"
          >
            <ul className="flex flex-col px-6 py-6 gap-6">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <NavLink
                    to={link.path}
                    end={link.path === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      `block text-base ${defaultLinkClass} ${isActive ? 'text-brand-primary' : ''}`
                    }
                  >
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
