<div align="center">

# NEXORA

**Class-Adaptive Student Management & Career Navigation Platform**

[![React](https://img.shields.io/badge/React-19.2-61DAFB?style=flat-square&logo=react&logoColor=000)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?style=flat-square&logo=typescript&logoColor=fff)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.2-646CFF?style=flat-square&logo=vite&logoColor=fff)](https://vite.dev/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=fff)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-0.187-000000?style=flat-square&logo=three.js&logoColor=fff)](https://threejs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?style=flat-square&logo=fastapi&logoColor=fff)](https://fastapi.tiangolo.com/)
[![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-2.0-D71F00?style=flat-square)](https://www.sqlalchemy.org/)

*One full-stack portal tailored to your exact class — **Class 10 (31 Indian Boards)**, **Class 12 / Inter (JEE & NEET)**, and **B.Tech (7 Engineering Domains)**.*

[Features](#features) · [Tech Stack](#tech-stack) · [Project Structure](#project-structure) · [Getting Started](#getting-started) · [API Overview](#api-overview) · [Security](#security)

</div>

---

## Overview

**NEXORA** is a full-stack, class-adaptive student management platform built with **React + TypeScript + Three.js** on the frontend and **FastAPI + SQLAlchemy + SQLite** on the backend. During registration, students choose their class, board/stream, or engineering domain, and NEXORA opens a focused workspace with interactive SVG flowcharts, curated free resources, exam and placement roadmaps, daily tasks, an ATS resume PDF checker, and a context-aware AI mentor.

The Sign In / Register front page features a real-time **Three.js 3D student preparation scene** (with `Auto 3D`, `10th`, `JEE / NEET`, and `B.Tech` modes), a full **Light / Dark theme toggle** carried through every dashboard and flowchart, and a scrollable **About NEXORA** guide.

---

## Features

### Class 10 — All-India State & National Boards
- Coverage for **31 Indian National & State boards** (including CBSE, ICSE, NIOS, and state boards such as SCERT Telangana, AP, Maharashtra, Tamil Nadu, Karnataka, Kerala, UP, Bihar, and more).
- Board-specific subjects, official textbook portals, and multilingual study resources.
- Interactive **Class 10 Journey Flowchart**, scholarships directory, and a **What Next?** guide covering post-10th stream choices and the impact of staying consistent.

### Class 12 / Inter — JEE & NEET
- Dedicated tracks for **MPC → JEE Main & Advanced (IIT / NIT)** and **BiPC → NEET UG (AIIMS / MBBS)**.
- Interactive **IIT/NIT & Medical Journey Flowcharts** clickable by stage.
- Syllabus & chapter tracker, curated free resources & PYQs, practice/mock test platforms, college target explorer, and a **What Next?** guide to avoid common post-12th mistakes.

### B.Tech — 7 Engineering Domains
- Domain-specific dashboards for:
  - **CSE / Software Engineering**
  - **AI / ML & Data Science**
  - **Cybersecurity & Cloud**
  - **ECE (Electronics & Communication)**
  - **EEE (Electrical Engineering)**
  - **Mechanical Engineering**
  - **Civil Engineering**
- Interactive **4-Year B.Tech Flowchart** (1st → 4th Year, **GATE**, **Study Abroad / MS**, and **Campus / Off-Campus Placements**).
- Connected **topic-level flowcharts** (DSA, SQL/DBMS, OS & Networks, Web Dev & System Design, AI/ML) linked to free sheets, lectures, and coding platforms.
- **Internships & Jobs** hub with application guidance and direct hiring portals.
- **Hackathons** directory featuring recurring annual flagship competitions and discovery platforms (`Unstop`, `Devfolio`, `MLH`, `Devpost`, `HackerEarth`).
- **ATS Resume Checker** — upload a real PDF resume (parsed in memory on the backend via `pypdf`, max 5 MB) to inspect ATS readiness, missing sections, and sample visual layouts.

### Shared Workspace Tools
- **Light & Dark Theme** toggle across the landing page, 3D scene, dashboards, and interactive SVG flowcharts.
- **AI Mentor** tailored to the student's active class, board, or engineering domain.
- **Synced Daily Tasks, Study Notes & Focus Timer** persisted through the FastAPI backend.
- **Profile & Security Settings** including in-app password change.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Frontend** | React 19.2, TypeScript 6.0, Vite 8.2, TailwindCSS 4.3, Lucide React |
| **3D & Documents** | Three.js (`^0.187.0`), jsPDF, jspdf-autotable |
| **Backend** | Python 3.13, FastAPI, Uvicorn, Pydantic v2, pydantic-settings |
| **Database** | SQLAlchemy 2.0, SQLite (`nexora.db`) with idempotent startup seeding |
| **Auth & Security** | bcrypt (12 rounds + SHA-256 pre-hash), PyJWT (`HS256`), rate limiting, account lockout, security headers |
| **PDF Parsing** | `pypdf` + `python-multipart` (in-memory PDF text extraction, never saved to disk) |

---

## Project Structure

```text
NEXORA/
├── backend/
│   ├── requirements.txt
│   └── app/
│       ├── main.py              # FastAPI app, lifespan seeding, CORS & security headers
│       ├── core/                # Settings (config.py) & auth/rate-limit helpers (security.py)
│       ├── database/            # SQLAlchemy engine & ORM models
│       ├── schemas/             # Pydantic v2 request/response schemas
│       ├── services/            # Business logic & idempotent seed_data.py
│       └── api/                 # 12 API routers (auth, dashboard, roadmap, resume, tasks, ...)
├── public/
│   └── nexora-3d-campus.jpg
├── src/
│   ├── api.ts                   # Typed backend API client
│   ├── config.ts                # Frontend API base configuration
│   ├── App.tsx                  # Auth gate, theme management & class-adaptive shell
│   ├── components/
│   │   ├── auth/                # StudentPortalFrontPage, StudentPrep3DScene, AuthModal
│   │   ├── dashboard/           # Class10Dashboard, InterDashboard, BTechDashboard, tasks & timer
│   │   ├── class10/             # State boards, resources & Class 10 flowchart
│   │   ├── inter/               # JEE/NEET syllabus, resources, practice, colleges & flowchart
│   │   ├── btech/               # B.Tech flowchart, learning hub, internships, hackathons, ATS checker
│   │   ├── guidance/            # What Next? consistency & stream guides
│   │   ├── ai/                  # Context-aware AI Mentor
│   │   └── profile/             # Profile & Change Password view
│   ├── data/                    # Structured Class 10, Class 12, B.Tech & platform datasets
│   ├── engine/                  # Types, profile factory & AI navigator engine
│   └── utils/                   # Theme persistence & hooks
├── package.json
└── vite.config.ts               # Proxies /api -> http://127.0.0.1:8000
```

---

## Getting Started

### Prerequisites
- **Node.js** 18+ and `npm`
- **Python** 3.11+ (tested on Python 3.13)

### 1. Clone the repository

```bash
git clone https://github.com/Sirivennela310505/NEXORA.git
cd NEXORA
```

### 2. Start the Backend (FastAPI)

```bash
python -m pip install -r backend/requirements.txt
python -m uvicorn app.main:app --app-dir backend --reload --host 127.0.0.1 --port 8000
```

On first startup, the backend automatically:
- Creates the SQLite database (`nexora.db`) with foreign keys enabled.
- Generates a local dev JWT secret at `backend/.jwt_secret` (ignored by Git) if `JWT_SECRET_KEY` is not set.
- Seeds initial datasets (`skills`, `resources`, `opportunities`, and `quiz questions`) idempotently.

Health check: `http://127.0.0.1:8000/api/health` · Interactive API docs (dev only): `http://127.0.0.1:8000/api/docs`

### 3. Start the Frontend (Vite + React)

Open a second terminal in the project root:

```bash
npm install
npm run dev
```

Open **`http://127.0.0.1:5173`** (or **`http://localhost:5173`**). Vite automatically proxies `/api` requests to the FastAPI backend on port `8000`.

### 4. Production Build & Lint

```bash
npm run build
npm run lint
```

### Environment Variables (Optional)

Create a `.env` file in the project root (already ignored by `.gitignore`) if you want to override defaults:

```env
# Optional: override auto-generated local dev JWT signing secret (min 32 chars)
JWT_SECRET_KEY=

# Optional: Gemini API key for live AI Mentor responses
VITE_GEMINI_API_KEY=

# Optional: database & CORS overrides
DATABASE_URL=sqlite:///./nexora.db
FRONTEND_URL=http://localhost:5173
```

---

## API Overview

| Prefix | Purpose |
| :--- | :--- |
| `/api/auth` | Registration, login, lockout enforcement, token refresh & password change |
| `/api/onboarding` | Initial academic profile & goal setup |
| `/api/dashboard` | Class-adaptive dashboard metrics and summaries |
| `/api/roadmap` | Personalized roadmap stages & topics |
| `/api/assessments` | Diagnostic quizzes (answers stripped on quiz start) |
| `/api/opportunities` | Curated internships, scholarships & hackathons |
| `/api/resume` | `POST /api/resume/extract-pdf` — in-memory ATS PDF text extraction (max 5 MB) |
| `/api/catalog` | Seeded skills and learning resources catalog |
| `/api/workspace` | Daily study tasks & notes CRUD |
| `/api/simulator` | Academic goal & progress simulation |
| `/api/ai-navigator` | Context-aware AI Mentor endpoint |
| `/api/profile` | Student profile management |
| `/api/health` | Service health check |

---

## Security

- Passwords hashed with **`bcrypt`** (12 rounds, SHA-256 pre-hashed for safe arbitrary length).
- Signed **HS256 JWT** access tokens with `exp`, `iat`, `jti`, and `type` claims (12-hour expiry).
- **Brute-force protection:** rate limiting plus automatic account lockout after 5 failed login attempts (15 minutes).
- **PDF upload hardening:** `%PDF-` magic-byte check, 5 MB limit, and strictly in-memory parsing.
- **Security headers middleware:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, and `Cache-Control: no-store` on auth routes.
- **Secret hygiene:** `.env`, `backend/.jwt_secret`, `*.db`, and `__pycache__/` are excluded via `.gitignore`.

---

<div align="center">
  <sub>Built by <strong>Sirivennela</strong> · NEXORA Student Management Platform</sub>
</div>
