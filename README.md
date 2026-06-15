# Noon — The Virtual Moral School

A modern, mobile-first **Learning Management System** for Islamic & moral education.
Built for students, teachers, parents, and admins — combining virtual classrooms,
moral-habit tracking, gamification, and an AI Moral Mentor.

> Quality Islamic learning through innovative ways.

---

## ✨ Features

| Area | Highlights |
|------|-----------|
| **Roles** | Student, Teacher, Parent, Admin — each with a dedicated dashboard |
| **Courses** | 10 categories, modules → lessons (video / notes / PDF / quiz / assignment) |
| **Habit Tracker** | Daily "Moral Diary": prayer, Qur'an, good deeds, charity… with streaks |
| **Gamification** | XP, levels, badges, leaderboards |
| **Assessments** | MCQ / True-False / Fill-blank / Essay, auto + teacher grading |
| **Live Classes** | Schedule + recordings + attendance (Zoom/Meet ready) |
| **AI Moral Mentor** | Chatbot via Vercel AI Gateway (graceful rule-based fallback offline) |
| **Parent Tools** | Link children, view progress, streaks, attendance |
| **Admin Analytics** | Users, revenue, enrollments-by-category charts |
| **Payments** | Razorpay / Stripe / UPI schema (Monthly / Quarterly / Annual) |
| **Certificates** | Auto-issued with unique serial for QR verification |

---

## 🧱 Tech Stack

- **Next.js 15** (App Router) · React 19 · TypeScript
- **Tailwind CSS** · Framer Motion · lucide-react · Recharts
- **Prisma ORM** + **PostgreSQL**
- **Auth:** JWT via `jose` (edge middleware) + `bcryptjs`. Google/OTP-ready.
- **Storage/video/payments/notifications:** env-configurable (AWS S3, Zoom, Razorpay, Stripe, SMTP, WhatsApp)

---

## 🚀 Getting started

```bash
# 1. Install
npm install

# 2. Configure environment
cp .env.example .env
#   → set DATABASE_URL (PostgreSQL) and JWT_SECRET (32+ chars)

# 3. Create the schema & seed demo data
npm run db:push
npm run db:seed

# 4. Run
npm run dev
# → http://localhost:3000
```

### Demo logins (password: `password123`)

| Role | Email |
|------|-------|
| Admin | `admin@noonschool.academy` |
| Teacher | `teacher@noonschool.academy` |
| Student | `student@noonschool.academy` |
| Parent | `parent@noonschool.academy` |

No PostgreSQL handy? Use a free **Neon** / **Supabase** database and paste its
connection string into `DATABASE_URL`.

---

## 🗂 Architecture

```
src/
├── app/
│   ├── (marketing)/        # public: home, about, courses, contact
│   ├── login, signup/      # auth pages
│   ├── dashboard/
│   │   ├── student/        # XP, habit tracker, AI mentor, courses
│   │   ├── teacher/        # courses, grading, live classes
│   │   ├── parent/         # linked children, progress
│   │   └── admin/          # analytics, users, payments
│   └── api/
│       ├── auth/           # signup · login · logout (JWT cookie)
│       ├── courses/        # public catalog + create
│       ├── habits/         # GET today · POST toggle (awards XP + streak)
│       └── ai/mentor/      # AI Moral Mentor (Gateway + fallback)
├── components/             # Logo, marketing, dashboard, auth
├── lib/                    # db, auth, gamification, utils, validators
├── content/                # real school program content
└── middleware.ts           # role-based route guards
prisma/
├── schema.prisma           # full data model
└── seed.ts                 # demo data
```

### Authentication flow

1. `POST /api/auth/signup|login` → verify credentials → sign a JWT (`jose`, HS256).
2. Token stored in an **httpOnly** cookie (`nvms_session`).
3. `middleware.ts` verifies the JWT on every `/dashboard/*` request and enforces
   role-appropriate access (e.g. a teacher hitting `/dashboard/admin` is redirected).
4. Server Components read the session via `getSession()`.

### Gamification

`lib/gamification.ts` — `awardXp()` recomputes level (quadratic curve) and unlocks
badges; `touchStreak()` increments/reset the daily streak. Both fire when a habit
is logged.

---

## ☁️ Deployment (Vercel)

1. Push to GitHub and **Import** into Vercel.
2. Add a Postgres database from the **Vercel Marketplace** (Neon / Supabase) — it
   auto-sets `DATABASE_URL`.
3. Add env vars: `JWT_SECRET`, and any of the optional integration keys.
   For the AI mentor, set `AI_GATEWAY_API_KEY` (Vercel AI Gateway).
4. Build command is `prisma generate && next build` (already in `package.json`).
5. After first deploy, run migrations: `npx prisma db push` against the prod DB,
   then `npm run db:seed` if you want demo data.

> Runs on Vercel **Fluid Compute** (Node.js 24) with no extra config.

---

## 🔌 Integration points (stubbed, env-driven)

These are wired in the schema/config and ready to connect:

- **AWS S3** — lesson video & resource uploads (`AWS_*`)
- **Zoom / Google Meet** — `LiveClass.meetingUrl` (`ZOOM_*`)
- **Razorpay / Stripe** — `Payment` model (`RAZORPAY_*`, `STRIPE_*`)
- **Email / SMS / WhatsApp** — `Notification` model (`SMTP_*`, `WHATSAPP_*`)

---

## 🗺 Roadmap

- Google & OTP login providers
- Live whiteboard + in-class chat
- Multi-school / multi-tenant support
- i18n (Arabic, Urdu, Malayalam)
- Native mobile app (Expo)

---

Built with care for the Noon community. 🌙
