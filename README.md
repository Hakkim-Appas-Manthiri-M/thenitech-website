# TheniTech — IT Services & Consultancy Platform

**Tagline:** *Engineering Digital Possibilities. Building Tomorrow.*

A full-stack, production-ready corporate IT services, software development, and digital consultancy platform built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **GSAP**, **Three.js / React Three Fiber**, **Express.js**, and **MongoDB Atlas**.

---

## 1. Project Architecture

```text
/
├── client/                  # Next.js 15 App Router Frontend
│   ├── public/              # Brand logo SVGs, social card, project & workspace visuals
│   ├── src/
│   │   ├── app/             # App Router pages (/, /about, /services, /it-solutions, /projects, /contact, /get-started, /admin, /privacy-policy, /terms, sitemap.ts, robots.ts)
│   │   ├── components/      # Brand logo, header/footer, homepage sections, motion/3D, inquiry form, admin dashboard
│   │   ├── hooks/           # Media & reduced-motion preference hooks
│   │   ├── lib/             # API client & safe fallback data
│   │   └── types/           # Shared TypeScript interfaces
│   ├── .env.example
│   └── package.json
│
├── server/                  # Standalone Express.js + TypeScript REST API
│   ├── src/
│   │   ├── config/          # Environment loader & MongoDB Atlas connection
│   │   ├── controllers/     # Auth, inquiries, services, projects, FAQs, testimonials, site content
│   │   ├── middleware/      # JWT auth guard, rate limiters, centralized error handler
│   │   ├── models/          # Mongoose models (ContactInquiry, Project, Service, Testimonial, FAQ, AdminUser, SiteContent)
│   │   ├── routes/          # /api/health, /api/auth, /api/admin, /api (public)
│   │   ├── services/        # Nodemailer SMTP service
│   │   ├── utils/           # Zod validation schemas, AppError, asyncHandler, defaultData, seed.ts
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 2. Local Setup Instructions

### Prerequisites
- **Node.js** 20+ (tested on Node v26.13.1)
- **npm** 10+
- A **MongoDB Atlas** cluster (free M0 tier works)
- Optional: SMTP credentials for email notifications

### Step 1: Install Dependencies
```bash
# Backend dependencies
cd server
npm install

# Frontend dependencies
cd ../client
npm install
```

### Step 2: Configure Environment Files
Copy `.env.example` to `.env` in `server/`, and `.env.example` to `.env.local` in `client/`:

```bash
# Windows PowerShell
Copy-Item server\.env.example server\.env
Copy-Item client\.env.example client\.env.local
```

Update `server/.env` with your MongoDB Atlas URI, strong `JWT_SECRET`, and initial admin seed credentials.

---

## 3. MongoDB Atlas Configuration

1. Create an account or sign in at [MongoDB Atlas](https://www.mongodb.com/atlas).
2. Create a new Cluster (e.g., `M0` free tier) in your preferred region.
3. Under **Database Access**, create a database user with **Read and write to any database** permissions and store the username/password securely.
4. Under **Network Access**, allow your current IP address (or `0.0.0.0/0` when deploying to Render/cloud platforms with dynamic outbound IPs).
5. Click **Connect -> Drivers**, copy your connection string, and place it into `server/.env`:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@<cluster-url>/thenitech?retryWrites=true&w=majority
   ```
6. Seed initial proposed services, sample demo projects, FAQs, placeholder testimonials, default homepage content, and your initial admin user:
   ```bash
   cd server
   npm run seed
   ```

---

## 4. SMTP Email Configuration (Nodemailer)

Update the SMTP block in `server/.env`:

```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=your-notifications@yourdomain.com
SMTP_PASS=your-smtp-app-password
SMTP_FROM_NAME=TheniTech IT Services
SMTP_FROM_EMAIL=your-notifications@yourdomain.com
COMPANY_NOTIFICATION_EMAIL=inquiries@yourdomain.com
```

- **Note:** If SMTP is left unconfigured (or uses `example.com` placeholders), inquiries are still validated and stored in MongoDB Atlas, and the server logs `skipped_not_configured` clearly without failing the form submission.

---

## 5. Local Development Commands

Run the Express backend and Next.js frontend in two terminals:

```bash
# Terminal 1 — Express Backend (http://localhost:5000)
cd server
npm run dev

# Terminal 2 — Next.js Frontend (http://localhost:3000)
cd client
npm run dev
```

Verify the backend health endpoint at: `http://localhost:5000/api/health`

---

## 6. Production Deployment Guide

### Frontend Deployment (Vercel)
1. Push your repository to GitHub/GitLab/Bitbucket.
2. Import the repository in **Vercel**.
3. Set **Root Directory** to `client`.
4. Add Environment Variables in Vercel:
   - `NEXT_PUBLIC_SITE_URL` = `https://your-frontend-domain.vercel.app`
   - `NEXT_PUBLIC_API_URL` = `https://your-backend-service.onrender.com/api`
   - `NEXT_PUBLIC_SITE_NAME` = `TheniTech`
   - `NEXT_PUBLIC_COMPANY_EMAIL`, `NEXT_PUBLIC_COMPANY_PHONE`, `NEXT_PUBLIC_COMPANY_ADDRESS`
5. Deploy (`npm run build` runs automatically).

### Backend Deployment (Render or Equivalent Node Host)
1. Create a new **Web Service** on **Render**.
2. Set **Root Directory** to `server`.
3. **Build Command:** `npm install && npm run build`
4. **Start Command:** `npm start`
5. Configure Environment Variables on Render:
   - `NODE_ENV` = `production`
   - `PORT` = `5000` (or Render-provided `PORT`)
   - `MONGODB_URI` = your MongoDB Atlas SRV string
   - `CLIENT_URL` = `https://your-frontend-domain.vercel.app` (comma-separated if you also use a custom domain)
   - `JWT_SECRET` = strong 64+ character random string
   - `JWT_EXPIRES_IN` = `7d`
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM_NAME`, `SMTP_FROM_EMAIL`, `COMPANY_NOTIFICATION_EMAIL`
6. Run `npm run seed` once via Render Shell (or locally pointing at the production `MONGODB_URI`) to create your initial Admin user and seed collections.

---

## 7. Security & Content Notes

- **Admin Panel (`/admin`)**: Protected by JWT HTTP-only cookies + Bearer header verification, `bcryptjs` password hashing, Helmet security headers, strict CORS origin checking, and rate limiting on `/api/auth/login` and `/api/inquiries`.
- **Content Integrity**: Sample demo projects and sample testimonials are explicitly marked (`isSample: true`) until replaced with real approved client projects and genuine testimonials via `/admin`. No unverified statistics, founding years, or customer metrics are fabricated.

---

## 8. Final Testing Checklist

- [ ] `server`: `npm run typecheck` and `npm run build` pass cleanly
- [ ] `client`: `npm run typecheck`, `npm run lint`, and `npm run build` pass cleanly
- [ ] `GET /api/health` returns `{ status: "ok" }` and accurate DB/SMTP status
- [ ] All public routes render cleanly on desktop, tablet, and mobile: `/`, `/about`, `/services`, `/services/[slug]`, `/it-solutions`, `/projects`, `/projects/[slug]`, `/contact`, `/get-started`, `/privacy-policy`, `/terms`
- [ ] `/sitemap.xml` and `/robots.txt` resolve properly
- [ ] Contact & Consultation forms validate inputs, store records in MongoDB, and trigger Nodemailer when SMTP is configured
- [ ] `/admin` rejects unauthenticated requests (`401`) and allows signed-in admins to manage inquiries, services, projects, FAQs, testimonials, and homepage settings
- [ ] Reduced-motion preference (`prefers-reduced-motion: reduce`) disables heavy motion and WebGL smoothly
