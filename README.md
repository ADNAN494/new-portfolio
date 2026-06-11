# MERN Developer Portfolio

A dark, animated portfolio for a MERN stack developer — built with **Next.js 14 (App Router)**, **Tailwind CSS** and **Framer Motion**.

## Features
- Hero with staggered name reveal + a self-typing MongoDB document card (`db.developers.findOne()`)
- Magnetic buttons, scroll-triggered reveals, infinite tech marquee
- Sections: Hero, About (with stats), Skills (M·E·R·N pillars), Experience timeline, Projects, Contact, Footer
- Fully responsive + respects `prefers-reduced-motion`
- All your info lives in **one file**: `lib/content.js`

## Getting started
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Customize
1. Edit `lib/content.js` — name, email, socials, skills, experience, projects.
2. Update the typed JSON card in `components/Hero.jsx` (the `DOC` array).
3. Colors & fonts: `tailwind.config.js` (palette) and `app/layout.js` (Google fonts).
4. Replace the CSS project "screenshots" in `components/Projects.jsx` with real images when ready.

## Deploy
Push to GitHub → import on [Vercel](https://vercel.com) → done.
