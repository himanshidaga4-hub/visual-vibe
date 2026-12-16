# Visual Vibe website

Scroll-driven site (Vite, GSAP, Lenis, Three.js) with an enquiry form, a feedback form, a gallery and an admin panel.

## Run it on your computer
```
npm install
npm run dev        # site on http://localhost:5173 , admin on http://localhost:5173/admin
```
Production-style (one server for site + forms + admin):
```
npm run build
npm start          # http://localhost:3210 , admin on http://localhost:3210/admin
```

## Admin panel
- Address: `/admin`
- Login details are in the `.env` file (`ADMIN_USER`, `ADMIN_PASSWORD`). Change the password before going online.
- Enquiries (with status New / Contacted / Closed, reply by email, CSV export), feedback, and gallery photo upload/delete.
- Data is stored in `server/data/` (db.json and uploads). Back this folder up.

## Putting it online
Forms and admin need a Node host (Render, Railway, a VPS). Static hosts such as Netlify or GitHub Pages cannot store form data.
Set the environment variables ADMIN_PASSWORD and SESSION_SECRET, build command `npm install && npm run build`, start command `npm start`,
and keep `server/data` on a persistent disk (or set DATA_DIR).

## Content
All text lives in `src/data.js` (services, expertise, sales stages) and `index.html`.
