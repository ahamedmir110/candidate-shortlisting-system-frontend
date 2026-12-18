# Candidate Shortlisting: React frontend

React 19 + Vite + React Router + Axios. Works with the Candidate Shortlisting Spring Boot API (HttpOnly JWT cookie + CSRF).

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173, forwards /api to http://localhost:8080
```
Other backend: `API_TARGET=https://your-backend.onrender.com npm run dev`

## Pages
| Route | Who | Purpose |
|---|---|---|
| /login, /register | public | Login; recruiter registration (HR accounts are created by the admin) |
| / | RECRUITER, HR | Stats, pipeline bar, recent candidates |
| /candidates | RECRUITER, HR | Search, filter by status; RECRUITER can add candidates and move status |
| /candidates/:id | RECRUITER, HR | Profile and status timeline |

Only the next valid step is offered (Applied → Shortlisted → Rejected). Rejected shows "Final". The server enforces the rule too.

## Deploy (Vercel)
Put your backend URL in `vercel.json`, then deploy this folder. The `/api` rewrite keeps cookies first-party, so no CORS setup is needed.
