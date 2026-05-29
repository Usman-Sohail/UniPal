# UniPal

A university student companion platform that consolidates peer-driven academic knowledge sharing. Students rate professors and courses with multi-axis scoring, browse mentors, exchange textbooks, and participate in discussions , all in one place.

> Screenshots and live demo coming soon.

---

## Features

- **Teacher Reviews:** multi-axis scoring (teaching methodology, clarity, grading style, etc.), tags, take-again indicator, and aggregated stats per teacher
- **Course Reviews:** difficulty, materials, practical application ratings, pros/cons, prerequisites
- **Mentorship:** browse active mentors, view full mentor profiles, mentor dashboard with profile setup and image upload
- **Book Donation:** donate and browse second-hand textbooks with contact details
- **Discussion Forum:** community Q&A (frontend complete; backend in progress)
- **Student Dashboard:** profile management, settings, book donation form
- **Auth:** separate email/password flows for students and mentors; JWT-protected routes
- **Chatbot Widget:** floating UI (AI backend in progress)

---

## Tech Stack

**Frontend**
- React 18 + Vite
- React Router DOM v6 (20+ routes, nested dashboards)
- Tailwind CSS with custom design tokens (The Ledger system)
- Framer Motion (page-entry animations only)
- Axios

**Backend**
- Node.js + Express
- PostgreSQL + Prisma (migrated from MongoDB)
- JWT + bcrypt
- Multer (local file uploads for mentor profiles)

---

## Architecture

```
Browser (React SPA / Vite)
        │  HTTP + axios
        ▼
Express Server (port 8000)
  ├── cors / body-parser
  ├── authenticateToken (JWT middleware)
  ├── multer (multipart → uploads/)
  └── Routes → Prisma Client → PostgreSQL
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

The services layer is the only layer that changes during the MongoDB to PostgreSQL migration. Routes, controllers, middleware, and validators stay untouched throughout all migration phases.

---

## Project Structure

```
unipal/
├── frontend/                      # React frontend (Vite)
│   └── src/
│       ├── components/            # Shared UI (Navbar, Footer, PrivateRoute, Chatbot)
│       ├── pages/                 # Route-level components, grouped by feature
│       │   ├── auth/              # Login, Signup, LoginMentor, SignupMentor
│       │   ├── teachers/          # List, detail, review form
│       │   ├── courses/           # List, detail, review form
│       │   ├── mentors/           # Browse, profile
│       │   ├── discussions/       # Forum UI (backend in progress)
│       │   ├── donations/         # Book listing and detail
│       │   ├── dashboard/         # Student dashboard pages
│       │   └── mentor-dashboard/  # Mentor dashboard pages
│       ├── App.jsx                # Router root
│       └── main.jsx               # Vite entry
│
└── backend/                       # Express backend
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
cd frontend && npm install

# Backend
cd ../backend && npm install
```

### Run

```bash
# Terminal 1 (backend)
cd backend && node index.js

# Terminal 2 (frontend)
cd frontend && npm run dev
```

Frontend: `http://localhost:5173` · Backend: `http://localhost:8000`

---

## Challenges

**Service layer as migration firewall:** the MongoDB to Postgres migration is structured so routes, controllers, middleware, and validators are untouched across all six phases. Only the services layer swaps , one domain at a time, with both databases live in parallel until Mongoose is removed in the final phase. Each phase is independently testable and rollback-safe without cross-domain coordination.

**UUID over cuid:** the original plan used `cuid()` strings. We went with `uuid()` and `@db.Uuid` (native Postgres 16-byte binary vs a 25-char string) for index efficiency and direct alignment with Supabase Auth's UUID-based user records. That matters for Google OAuth: Supabase user IDs map 1:1 to application user IDs without a lookup join.

**Two-query groupBy for enum aggregation:** teacher and course stat pages need average ratings and take-again percentages grouped by name. Prisma's `groupBy` can't count a specific enum value in a single pass, so it's two queries (`_avg` + `_count` filtered by `takeAgain: 'yes'`) merged in the service layer. `@@index([teacherName])` and `@@index([courseName])` keep both scans cheap as review volume grows.

**Backward-compatible response shapes across a flattening migration:** the Mongoose Mentor schema stored nested objects (`contact.website`, `mentorshipPlan.benefits`) that map to flat SQL columns (`contactWebsite`, `mentorshipBenefits`). Instead of a mid-migration breaking change, the service layer reconstructs the original nested shape in the response. One coordinated frontend PR handles the rename after the full migration is done.

---

## License

MIT
