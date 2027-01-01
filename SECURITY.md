# Security Policy

## Supported Versions

Security fixes are applied to the latest state of the `main` branch.

| Branch | Supported |
| :--- | :--- |
| `main` | Yes |

## Reporting a Vulnerability

If you discover a security vulnerability in CareFlow, please do **not** open a public GitHub issue.

Instead, report it privately via GitHub Security Advisories on the repository:
`https://github.com/ahmwx/CareFlow/security/advisories/new`

Please include:
- A clear description of the vulnerability and potential impact.
- Steps to reproduce or a proof of concept.
- Any suggested fix or mitigation, if available.

We will acknowledge your report as soon as possible and coordinate a fix before public disclosure.

## Secrets & Data Handling

- Never commit `.env` files, API keys, JWT secrets, VAPID keys, or real medical records.
- Use `backend/.env.example` and `frontend/.env.example` as templates for local configuration.
