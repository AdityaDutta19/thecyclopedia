// ─── App.jsx — Root Layout & Router ───────────────────────────────────────
import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'

import Navbar   from './components/Navbar'
import Footer   from './components/Footer'
import Home        from './pages/Home'
import Events      from './pages/Events'
import Leaderboard from './pages/Leaderboard'
import Gallery     from './pages/Gallery'
import Blogs       from './pages/Blogs'
import AboutUs     from './pages/AboutUs'

// Scroll to top on every page navigation
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()

  return (
    <>
      <ScrollToTop />
      <Navbar />

      <main className="min-h-screen pt-16 md:pt-20">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/"            element={<Home />}        />
            <Route path="/events"      element={<Events />}      />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/gallery"     element={<Gallery />}     />
            <Route path="/blogs"       element={<Blogs />}       />
            <Route path="/about"       element={<AboutUs />}     />
          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </>
  )
}
