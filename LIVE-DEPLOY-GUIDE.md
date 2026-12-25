# Visual Vibe — Live Deployment & Admin Fix Checklist

> **IMPORTANT FOR YOUR COMPANY TEAM:**
> Visual Vibe is a **Node.js + Express + Vite** application (NOT PHP/MySQL like KOVIVA).
> Do **NOT** upload it as plain files into a PHP-only `public_html/` folder — `/admin` and `/api` require Node.js (or Vercel serverless).

## 1. Root Folder Fix
The zip contains an extra outer folder. **Always deploy the INNER folder** that directly contains `package.json` and `vercel.json`:
```text
E:\visual-vibe-website\visual-vibe\   <-- THIS is the project root!
```

## 2. Deploy Option A — Vercel (Recommended — Already Configured!)
1. Push **`E:\visual-vibe-website\visual-vibe\`** to a GitHub repo (make sure `package.json` is at the repo root!).
2. In **Vercel** → **Add New → Project** → import repo (`vercel.json` handles build & `/admin` routing automatically).
3. Under **Project → Storage**, connect:
   - **Upstash Redis** (adds `KV_REST_API_URL` & `KV_REST_API_TOKEN`)
   - **Vercel Blob** (adds `BLOB_READ_WRITE_TOKEN`)
4. Under **Project → Settings → Environment Variables**, add:
   - `ADMIN_USER` = `admin`
   - `ADMIN_PASSWORD` = *(at least 8 characters — **REQUIRED** or `/admin` login returns HTTP 500!)*
   - `SESSION_SECRET` = *(long random string, 24+ characters)*
   - `AUTO_PUBLISH_FEEDBACK` = `0` *(approve feedback in `/admin` first; use `1` for auto-publish)*
5. **Redeploy** the project, then connect your company domain in **Settings → Domains**.

## 3. Deploy Option B — Node.js Host (Render / Railway / VPS / cPanel Node App)
- **Root Directory:** `visual-vibe`
- **Build Command:** `npm install && npm run build`
- **Start Command:** `npm start`
- **Startup File (cPanel Node):** `server/index.js`
- **Node Version:** `18+`
- **Env Vars:** `ADMIN_USER`, `ADMIN_PASSWORD` (8+ chars), `SESSION_SECRET`, `NODE_ENV=production`, `TRUST_PROXY=1`, `DATA_DIR=/persistent/data`

## 4. Database Migration (Local `db.json` → Live Upstash Redis)
If you already have local data inside `server/data/db.json`:
1. Copy `.env.example` → `.env` inside `E:\visual-vibe-website\visual-vibe\`.
2. Paste your live `KV_REST_API_URL` and `KV_REST_API_TOKEN`.
3. Run:
   ```powershell
   cd E:\visual-vibe-website\visual-vibe
   npm run migrate:redis
   ```
*(Uploaded local images inside `server/data/uploads/` should be re-uploaded in `/admin` on the live site so they save to Vercel Blob.)*

## 5. Verify Everything Works in 5 Seconds
After deploying, open these 3 URLs:
- **Health Check:** `https://YOUR-DOMAIN/api/health`
  *(Confirm `adminPasswordConfigured: true` and `storage: "upstash-redis"` or `"local-json"`!)*
- **Website:** `https://YOUR-DOMAIN/`
- **Admin Panel:** `https://YOUR-DOMAIN/admin`
