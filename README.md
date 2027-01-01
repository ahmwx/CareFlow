<p align="center">
  <img src="assets/logo.svg" alt="CareFlow Logo" width="180">
</p>

<h1 align="center">CareFlow</h1>

<p align="center">
  <strong>AI-Assisted Health Management Platform</strong><br>
  <em>Centralized medical records, report analysis, medication tracking, and provider coordination.</em>
</p>

<p align="center">
  <a href="https://github.com/ahmwx/CareFlow/actions/workflows/ci-backend.yml"><img src="https://img.shields.io/github/actions/workflow/status/ahmwx/CareFlow/ci-backend.yml?branch=main&style=flat&logo=githubactions&logoColor=white&label=Backend%20CI" alt="Backend CI"></a>
  <a href="https://github.com/ahmwx/CareFlow/actions/workflows/ci-frontend.yml"><img src="https://img.shields.io/github/actions/workflow/status/ahmwx/CareFlow/ci-frontend.yml?branch=main&style=flat&logo=githubactions&logoColor=white&label=Frontend%20CI" alt="Frontend CI"></a>
  <a href="https://github.com/ahmwx/CareFlow/blob/main/LICENSE"><img src="https://img.shields.io/github/license/ahmwx/CareFlow?style=flat&logo=opensourceinitiative&logoColor=white&color=blue" alt="MIT License"></a>
</p>

<p align="center">
  <a href="https://nextjs.org/"><img src="https://img.shields.io/github/package-json/dependency-version/ahmwx/CareFlow/next?filename=frontend%2Fpackage.json&style=flat&logo=nextdotjs&logoColor=white&label=Next.js&color=000000" alt="Next.js"></a>
  <a href="https://fastapi.tiangolo.com/"><img src="https://img.shields.io/badge/FastAPI-009688?style=flat&logo=fastapi&logoColor=white" alt="FastAPI"></a>
  <a href="https://neon.tech/"><img src="https://img.shields.io/badge/NeonDB-00E599?style=flat&logo=neon&logoColor=white" alt="NeonDB"></a>
  <a href="https://groq.com/"><img src="https://img.shields.io/badge/Groq-F55036?style=flat&logo=groq&logoColor=white" alt="Groq"></a>
  <a href="https://cloudinary.com/"><img src="https://img.shields.io/badge/Cloudinary-3448C5?style=flat&logo=cloudinary&logoColor=white" alt="Cloudinary"></a>
  <a href="https://vercel.com/"><img src="https://img.shields.io/badge/Vercel-000000?style=flat&logo=vercel&logoColor=white" alt="Vercel"></a>
</p>

---

## Overview

> [!NOTE]
> Development of this platform is continuing in **CareFlow Kin** (private repository), an Expo mobile application extending CareFlow specifically centered around elderly care to both iOS and Android.

**CareFlow** is a privacy-focused health management platform that centralizes medical timelines, extracts structured data from uploaded medical reports using OCR and LLMs, tracks medication adherence, and provides a context-aware assistant (CareBot) grounded in the user's medical history.

### Problem
Healthcare records are frequently fragmented across providers and documents. Patients often have difficulty interpreting lab reports, maintaining consistent medication schedules, and keeping a single chronological view of their medical history.

### Solution
CareFlow combines automated document analysis with a unified patient and provider portal. Raw medical reports are converted into structured, readable summaries, while appointments, prescriptions, and adherence records stay synchronized in one place.

---

## Features

- **Patient & Provider Portals:**
  - **Patients:** Request appointments, track prescribed medications and adherence, review reports, and query CareBot.
  - **Doctors:** Review and manage appointment requests, inspect patient histories, and prescribe medications synced directly to the patient portal.
- **CareBot Assistant:** Context-aware chat backed by a FAISS vector store of the patient's medical records and timeline.
- **Medical Report Analyzer:** Upload PDF or image lab reports for Vision OCR extraction (via Groq), metric flagging, and suggested follow-up questions.
- **Health Timeline:** Chronological view of appointments, uploaded reports, and medication history.
- **Web Push Notifications:** VAPID-based push alerts for medication reminders and appointment updates.
- **Authentication & Access Control:** JWT authentication with Role-Based Access Control (RBAC) for patient and provider data isolation.

---

## Architecture

CareFlow uses a decoupled frontend and backend architecture combining a Next.js web application with a FastAPI service for clinical workflows and AI processing.

```mermaid
graph TD
    subgraph Frontend ["Next.js (Edge-Rendered UI)"]
        direction TB
        PatientUI["Patient Portal<br/>(Dashboard, Insurance, Timeline)"]
        ProviderUI["Provider Portal<br/>(Patient List, Adherence Analytics)"]
        State["Zustand + SWR"]
        PatientUI -.-> State
        ProviderUI -.-> State
    end

    subgraph Backend ["FastAPI (Python 3.11+ Core)"]
        direction TB
        Auth["JWT & RBAC Middleware"]
        API_Patient["Patient & Insurance Routers"]
        API_Provider["Dashboard & Provider Routers"]
        Auth --> API_Patient
        Auth --> API_Provider
    end

    subgraph AI_Engine ["LangChain AI Engine"]
        direction TB
        OCR["Vision OCR<br/>(Medical Reports)"]
        Bot["CareBot LLM<br/>(Contextual Chat)"]
        InsuranceAI["Insurance Chain<br/>(Coverage Analysis)"]
        VectorDB[("FAISS Vector Store")]
        
        OCR --> Bot
        Bot <--> VectorDB
        InsuranceAI <--> VectorDB
    end

    subgraph Database ["Persistence Layer"]
        direction TB
        NeonDB[("NeonDB (Serverless Postgres)")]
        ORM["SQLAlchemy & Alembic"]
        ORM --> NeonDB
    end

    %% Flow connections
    State <-->|REST API| Auth
    API_Patient <--> OCR
    API_Patient <--> InsuranceAI
    API_Patient <--> ORM
    API_Provider <--> ORM
```

---

## Tech Stack

| Category | Technologies Used |
| :--- | :--- |
| **Frontend UI/UX** | Next.js 16, React 19, TypeScript 5, Tailwind CSS 4, Shadcn UI 4, Framer Motion 12 |
| **State & Data** | Zustand 5, SWR 2, Axios |
| **Backend API** | Python 3.11+, FastAPI 0.111, Pydantic 2 |
| **AI & NLP** | Groq (Llama 3 / Qwen Vision), LangChain 0.2, FAISS |
| **Database & ORM** | NeonDB (PostgreSQL), SQLAlchemy 2, Alembic 1.13 |
| **Cloud Services** | Cloudinary, Web Push (VAPID), APScheduler |
| **Deployment** | Vercel (Frontend), Render (Backend) |

---

## Environment Variables Setup

To run CareFlow locally, configure environment variables for both services using the provided templates:

- Copy `backend/.env.example` to `backend/.env`
- Copy `frontend/.env.example` to `frontend/.env.local`

```env
# Database Configuration (NeonDB recommended for serverless Postgres)
DATABASE_URL=postgresql://[user]:[password]@[neon_hostname]/[dbname]?sslmode=require

# Security
SECRET_KEY=replace_with_a_strong_random_secret

# AI & LLM (Groq)
GROQ_API_KEY=your_groq_api_key

# Cloudinary (Medical Report PDF / Image Uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Web Push Notifications (Generate via `vapid --generate`)
VAPID_PRIVATE_KEY=your_vapid_private_key
VAPID_SUBJECT=mailto:admin@yourdomain.com
```

---

## Local Development

Follow the steps below to run the backend and frontend services locally.

### Prerequisites
- Node.js >= 20.x
- Python >= 3.11

### 1. Clone the Repository
```bash
git clone https://github.com/ahmwx/CareFlow.git
cd CareFlow
```

### 2. Backend & Database Setup
CareFlow uses **Alembic** to manage database migrations. Make sure your `DATABASE_URL` is set in the `.env` file first.

```bash
# Set up the python virtual environment
cd backend
python -m venv venv

# Activate on Windows:
.\venv\Scripts\activate
# Activate on Mac/Linux:
source venv/bin/activate

# Install requirements
pip install -r requirements.txt

# Initialize the Database Schema (CRITICAL STEP)
alembic upgrade head

# Start the FastAPI Server (runs on http://localhost:8000)
uvicorn main:app --reload --port 8000
```

### 3. Frontend Setup
Open a new terminal window:
```bash
# Install dependencies
cd frontend
npm install

# Start the Next.js development server (runs on http://localhost:3000)
npm run dev
```

---

## Contributors

<table align="center" border="0" cellspacing="0" cellpadding="20">
  <tr border="0">
    <td align="center" border="0">
      <a href="https://github.com/sharayu-ctrl">
        <img src="https://images.weserv.nl/?url=github.com/sharayu-ctrl.png&mask=circle" width="100" alt="Sharayu"/>
      </a>
      <br />
      <sub><b>Sharayu</b></sub>
    </td>
    <td align="center" border="0">
      <a href="https://github.com/Shweta-sketch52">
        <img src="https://images.weserv.nl/?url=github.com/Shweta-sketch52.png&mask=circle" width="100" alt="Shweta"/>
      </a>
      <br />
      <sub><b>Shweta</b></sub>
    </td>
    <td align="center" border="0">
      <a href="https://github.com/ronitjain7">
        <img src="https://images.weserv.nl/?url=github.com/ronitjain7.png&mask=circle" width="100" alt="Ronit"/>
      </a>
      <br />
      <sub><b>Ronit</b></sub>
    </td>
    <td align="center" border="0">
      <a href="https://github.com/ahmwx">
        <img src="https://images.weserv.nl/?url=github.com/ahmwx.png&mask=circle" width="100" alt="Ashraf"/>
      </a>
      <br />
      <sub><b>Ashraf</b></sub>
    </td>
  </tr>
</table>

---

## Contributing & Security

- See [CONTRIBUTING.md](CONTRIBUTING.md) for local workflow, testing, and commit guidelines.
- See [SECURITY.md](SECURITY.md) for reporting vulnerabilities.

---

## License

Distributed under the MIT License. See `LICENSE` for more information.
