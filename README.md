# UniPal

A university student companion platform that consolidates peer-driven academic knowledge sharing. Students rate professors and courses with multi-axis scoring, browse mentors, exchange textbooks, and participate in discussions — all in one place.

> Screenshots and live demo coming soon.

---

## Features

- **Teacher Reviews** — multi-axis scoring (teaching methodology, clarity, grading style, etc.), tags, take-again indicator, and aggregated stats per teacher
- **Course Reviews** — difficulty, materials, practical application ratings, pros/cons, prerequisites
- **Mentorship** — browse active mentors, view full mentor profiles, mentor dashboard with profile setup and image upload
- **Book Donation** — donate and browse second-hand textbooks with contact details
- **Discussion Forum** — community Q&A (frontend complete; backend in progress)
- **Student Dashboard** — profile management, settings, book donation form
- **Auth** — separate email/password flows for students and mentors; JWT-protected routes
- **Chatbot Widget** — floating UI (AI backend in progress)

---

## Tech Stack

**Frontend**
- React 18 + Vite
- React Router DOM v6 (20+ routes, nested dashboards)
- Tailwind CSS (primary) + MUI (student dashboard)
- Framer Motion (mentor browsing animations)
- Axios

**Backend**
- Node.js + Express
- PostgreSQL + Prisma (migrated from MongoDB)
- JWT + bcrypt
- Multer (local file uploads for mentor profiles, migrating to Supabase Storage)

**Planned**
- PostgreSQL + Prisma (replacing MongoDB — full migration plan written)
- Supabase (Postgres + Storage + Auth)
- Zustand + TanStack Query (replacing per-component axios + localStorage)

---

## Architecture

```
Browser (React SPA / Vite)
        │  HTTP + axios
        ▼
Express Server (port 5000)
  ├── cors / body-parser
  ├── authenticateToken (JWT middleware)
  ├── multer (multipart → uploads/)
  └── Routes → Mongoose Models → MongoDB (localhost:27017)
```

**Target (production):**

```
Vercel (React build)
        │  HTTPS + HttpOnly cookie (JWT)
        ▼
Express API
  ├── helmet / rate-limiter / Zod validation
  ├── Routes → Controllers → Services
  └── Prisma Client → PostgreSQL (Supabase)
                       Supabase Storage (replaces uploads/)
```

The services layer is the only layer that changes during the MongoDB → PostgreSQL migration. Routes, controllers, middleware, and validators stay untouched throughout all migration phases.

---

## Project Structure

```
unipal/
├── UniPal/                        # React frontend (Vite)
│   └── src/
│       ├── components/            # Shared/reusable UI (Navbar, Footer, PrivateRoute, Chatbot)
│       ├── pages/                 # Route-level components, grouped by feature
│       │   ├── auth/              # Login, Signup, LoginMentor, SignupMentor
│       │   ├── teachers/          # List, detail, review form
│       │   ├── courses/           # List, detail, review form
│       │   ├── mentors/           # Browse, profile
│       │   ├── discussions/       # Forum UI (backend in progress)
│       │   ├── donations/         # Book listing and detail
│       │   ├── dashboard/         # Student dashboard pages
│       │   └── mentor-dashboard/  # Mentor dashboard pages
│       ├── services/              # API call functions (axios)
│       ├── hooks/                 # Custom React hooks
│       ├── store/                 # Global state (Zustand)
│       ├── utils/                 # Shared helpers
│       ├── App.jsx                # Router root
│       └── main.jsx               # Vite entry
│
└── server/                        # Express backend
    ├── middleware/                # auth.js (JWT verification)
    ├── routes/                    # Express routers
    ├── prisma/                    # Prisma schema + migrations
    ├── lib/prisma.js              # PrismaClient singleton
    └── index.js                   # App bootstrap + route mounting
```

---

## API Endpoints

| Method | Endpoint | Auth |
|--------|----------|------|
| POST | `/api/login/register` | No |
| POST | `/api/login/login` | No |
| GET | `/api/teachers/getAllreviews` | No |
| GET | `/api/teachers/getTeacherDetails/:name` | No |
| POST | `/api/teachers/submit-review` | Yes |
| GET | `/api/courses/getAllCourseReviews` | No |
| POST | `/api/courses/submit-review` | Yes |
| GET | `/api/courses/getCourse/:name` | No |
| GET | `/api/dashboard/dashboard_data` | Yes |
| PUT | `/api/dashboard/profile` | Yes |
| POST | `/api/dashboard/DonateBook` | Yes |
| POST | `/api/mentor/register-mentor` | No |
| POST | `/api/mentor/login-mentor` | No |
| POST | `/api/mentor-update/profile` | Yes |
| GET | `/api/mentor-update/me/:id` | No |
| GET | `/api/mentor-update/all-mentors` | No |
| GET | `/api/donation/DonatedBooks` | No |
| GET | `/api/donation/DonatedBooks/:id` | No |
| GET | `/api/users/me` | Yes |

---

## Setup

### Prerequisites
- Node.js 18+

### Clone & Install

```bash
git clone <repo-url>
cd unipal

# Frontend
cd UniPal && npm install

# Backend
cd ../server && npm install
```

### Run

```bash
# Terminal 1 — backend
cd server && node index.js

# Terminal 2 — frontend
cd UniPal && npm run dev
```

Frontend: `http://localhost:5173` · Backend: `http://localhost:5000`

---

## Challenges

**Dual auth entity problem** — students and mentors are entirely separate user types with separate registration, login, and dashboard flows, but share the same JWT structure and localStorage key. The conflict between the two auth flows shaped most of the auth architecture decisions and informed the planned role-based access redesign.

**String-keyed reviews without canonical entities** — teacher and course reviews are grouped by name string (`teacherName`, `courseName`), not by a foreign key to a Teacher or Course entity. Aggregating stats, handling case-insensitive matches, and planning the Postgres migration all required working within this constraint without breaking the existing API surface.

**Incremental Postgres migration design** — the migration plan runs MongoDB and Postgres side-by-side, migrating one domain per phase (User → Mentor → TeacherReview → CourseReview → BookDonation → Dashboard). The services layer is the only layer that changes; routes, controllers, and validators stay untouched throughout, isolating migration risk to a single layer.

**Nested Mongoose objects → flat SQL columns** — the Mentor model uses nested objects (`mentorshipPlan.description`, `contact.website`) and review models use a `ratings: { ... }` sub-object. These are flattened to typed columns in the Prisma schema, requiring careful response-shape mapping to avoid breaking the frontend.

**File uploads on local disk** — mentor profile images live in `server/uploads/` and are served directly by Express. This works locally but doesn't survive a cloud redeploy. Supabase Storage is the planned fix, factored into the target architecture.

---

## License

MIT
