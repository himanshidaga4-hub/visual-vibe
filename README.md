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
- Team tab: add managers and team members (name, role, optional photo). The founder is fixed in `src/data.js`.
- Enquiries (with status New / Contacted / Closed, reply by email, CSV export), feedback, and gallery photo upload/delete.
- Data is stored in `server/data/` (db.json and uploads). Back this folder up.

## Putting it online
Forms and admin need a Node host (Render, Railway, a VPS). Static hosts such as Netlify or GitHub Pages cannot store form data.
Set the environment variables ADMIN_PASSWORD and SESSION_SECRET, build command `npm install && npm run build`, start command `npm start`,
and keep `server/data` on a persistent disk (or set DATA_DIR).

## Content
All text lives in `src/data.js` (services, expertise, sales stages) and `index.html`.

## Our Clients and feedback on the website
- Feedback sent through the "Give feedback" form is published automatically in the "Our clients" section (AUTO_PUBLISH_FEEDBACK=1 in `.env`). In `/admin` → Feedback you can press **Hide from website** on any review. Set AUTO_PUBLISH_FEEDBACK=0 if you want to approve each review first.
- To publish every feedback automatically, set `AUTO_PUBLISH_FEEDBACK=1` in `.env`.
- `/admin` → Clients lets you add client names and logos (shown in "Our clients").

## Our work, Brands and the other new parts

- **Our work** (dome of projects, after Expertise): add projects in the admin panel under **Our work** (title, category, description, optional link, cover image). Until you add some, the dome shows sample tiles from the services.
- **Brands who trust us**: add brands in the admin panel under **Brands**. Upload the logo as a **PNG** (transparent background looks best); it shows inside a rounded square tile.
- **Enquiry** (after Services): a full enquiry form on the page itself. Enquiries land in the admin panel.
- **Gallery**: 7-column mosaic; add photos in the admin panel under **Gallery**.
