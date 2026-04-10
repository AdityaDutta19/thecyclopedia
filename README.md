# 🚴 The Cyclopedia — React Website

A global cycling community website built with **React + Vite + Tailwind CSS + Framer Motion**.

---

## 🗂️ Project Structure

```
src/
├── assets/          → Your logo and static images
├── components/
│   ├── Navbar.jsx   → Top navigation (desktop + mobile hamburger)
│   └── Footer.jsx   → Footer with social links
├── hooks/
│   └── useScrollAnimation.js  → Scroll-triggered animation hook + variants
├── lib/
│   ├── supabase.js  → Supabase client
│   ├── strava.js    → Strava API (events + leaderboard)
│   ├── instagram.js → Instagram Graph API (gallery)
│   └── medium.js    → Medium RSS → JSON (blogs)
├── pages/
│   ├── Home.jsx
│   ├── Events.jsx
│   ├── Leaderboard.jsx
│   ├── Gallery.jsx
│   ├── Blogs.jsx
│   └── AboutUs.jsx
├── App.jsx          → Router + layout
├── main.jsx         → Entry point
└── index.css        → Tailwind + global styles
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
```bash
cp .env.example .env
```
Open `.env` and fill in all your API keys (see guide below).

### 3. Run the development server
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

---

## 🔑 API Keys Setup Guide

### Strava
1. Go to https://www.strava.com/settings/api
2. Create an application → get Client ID + Client Secret
3. Follow https://developers.strava.com/docs/getting-started/ to get a Refresh Token
4. Find your Club ID from your Strava club URL

### Instagram
1. Go to https://developers.facebook.com → Create App
2. Add Instagram Graph API
3. Generate a Long-Lived Access Token
4. Full guide: https://developers.facebook.com/docs/instagram-api/getting-started

### Supabase
1. Go to https://supabase.com → New Project
2. Settings → API → copy URL and anon key
3. Create a table called `contact_submissions` with columns:
   - `id` (int8, primary key, auto-increment)
   - `name` (text)
   - `email` (text)
   - `message` (text)
   - `created_at` (timestamptz, default: now())

### Medium
1. Create your Medium account
2. Your RSS URL will be: `https://medium.com/feed/@yourusername`

---

## 🎨 Customization Checklist

- [ ] Replace brand colors in `tailwind.config.js`
- [ ] Replace fonts in `tailwind.config.js` + `index.html`
- [ ] Replace logo: put your file in `public/` and update `src` in Navbar + Footer
- [ ] Replace dummy content in `Home.jsx` (headline, tagline, stats)
- [ ] Replace team members in `AboutUs.jsx`
- [ ] Replace contact details in `.env`
- [ ] Replace Strava club URL in `Footer.jsx` and `Home.jsx`

---

## 📦 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 + Vite | Frontend framework |
| React Router v6 | Multi-page routing |
| Tailwind CSS | Styling |
| Framer Motion | Scroll animations |
| Strava API | Events + Leaderboard |
| Instagram Graph API | Gallery |
| Medium RSS | Blogs |
| Supabase | Contact form storage |
| Vercel | Hosting |

---

## 🌐 Deploying to Vercel

1. Push this project to GitHub
2. Go to https://vercel.com → Add New Project → Import your repo
3. Add all your `.env` variables in Vercel → Project Settings → Environment Variables
4. Click Deploy ✅
