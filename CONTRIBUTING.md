# Contributing to CareFlow

Thank you for your interest in contributing to CareFlow.

## Getting Started

1. Fork the repository and create a branch from `main`.
2. Copy the example environment files and fill in your local values:
   - `backend/.env.example` -> `backend/.env`
   - `frontend/.env.example` -> `frontend/.env.local`
3. Install dependencies:
   - **Backend**: `cd backend && pip install -r requirements.txt`
   - **Frontend**: `cd frontend && npm ci`

## Development Workflow

- **Backend**: Run migrations with `alembic upgrade head`, then start with `uvicorn main:app --reload --port 8000`.
- **Frontend**: Start with `npm run dev` from `frontend/` (uses `proxy.ts` for Next.js 16 routing).
- Keep internal notes, specs, and local PDFs out of git history.

## Testing & Checks

Before opening a pull request, make sure local checks match CI:

- **Backend**:
  ```bash
  cd backend
  PYTHONPATH=. DATABASE_URL=sqlite:///./test.db pytest -q
  ```
- **Frontend**:
  ```bash
  cd frontend
  npm run build
  ```

## Commit Messages

Use short, single-line Conventional Commits (max 45 characters, no comma-separated lists), for example:

- `feat: add medication reminder filter`
- `fix: handle expired jwt refresh`
- `docs: clarify local env setup`

Avoid phase/section numbering in commit messages.

## Pull Requests

- Keep pull requests focused on a single change.
- Describe what changed, why, and how it was tested.
- Never commit secrets, `.env` files, database files, or patient/test report uploads.
