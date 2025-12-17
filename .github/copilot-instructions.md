````markdown
# Copilot instructions — BuggyRiders (concise)

This Next.js v15 app uses the App Router (server & client components), Firebase (Firestore + Storage), Tailwind CSS, Cloudinary for image uploads, and Vitest for tests. The guidance below highlights project-specific patterns, important files, and concrete examples an AI agent should use.

Quick facts
- App router + SSR/CSR split. Server code in `app/*` route files; client UI and hooks use `"use client"` (see `app/ClientLayout.js`).
- Firebase config is present in `app/lib/firebase.js` (db + storage exported). Be careful: credentials are currently hard-coded there.
- Cloudinary uploads are used in `app/services/serviceapi.js` — env vars needed: `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`.
- Lead tracking: `app/utils/leadService.js` provides `addLeadIfAllowed(pageName)` which uses ipify and enforces a 10-minute cooldown. Leads are stored in Firestore `leads` collection with `createdAt: serverTimestamp()`.

Key files & what they mean (use these as reference examples)
- `app/ClientLayout.js` — global client wrapper: navigation, floating action buttons, lead tracking call (`addLeadIfAllowed(pathname)`), admin redirect logic (checks `sessionStorage.getItem('user')`). Excluded pages array controls where repeated sections render (e.g. `/contact`, `/blog`, `/gallery`).
- `app/lib/firebase.js` — Firebase initialization; exports `db` and `storage`. Use these for any Firestore or Storage work.
- `app/services/serviceapi.js` — Firestore CRUD helpers for `buggyServices` and a `uploadImage(file)` helper that posts to Cloudinary and returns `data.secure_url`.
- `app/admin/dashboard/page.js` — Admin UI: reads services via `getServices()`, edits/deletes via API functions, and uses `localStorage`/`sessionStorage` user state for auth flow.
- `public/gallery/` — static gallery images (numbered). Prefer using existing filenames when referencing gallery assets.

Concrete patterns to follow (do not invent alternatives)
- Use Firestore collection names exactly: `buggyServices` (services) and `leads` (lead tracking).
- For image uploads, call `uploadImage()` in `app/services/serviceapi.js` or mirror its form-data + Cloudinary URL shape (uses `NEXT_PUBLIC_CLOUDINARY_*` env vars).
- Add leads by calling `addLeadIfAllowed(pathname)` from client code (ClientLayout already does this on route change). Respect the IP-based 10-minute dedupe logic.
- Admin gating is client-side: check `sessionStorage.getItem('user')` and redirect to `/admin/dashboard` as existing code does. Do not change this convention without updating all admin pages.

Dev commands & tests
- Start dev: `npm run dev` (Next dev server).
- Build: `npm run build` and start: `npm start`.
- Tests: `npm run test` runs Vitest (see `vitest.config.mjs`). There's a sample test in `tests/` (e.g. `tests/seo.test.js`).

Tips for editing & PRs
- Keep server-only code in route files or server components. Client components must use `"use client"` and import browser-only APIs (window, sessionStorage) there.
- When editing Firebase usage, prefer reusing `db` and `storage` exports from `app/lib/firebase.js`.
- Don't remove the ipify call in `leadService` without preserving the 10-minute cooldown behavior — it's used to control spam/leads.

If you change configuration
- If you add or change env variables, update README and verify Cloudinary uploads (`uploadImage`) and any tests that touch network calls.

Files to check when adding features
- `app/ClientLayout.js`, `app/utils/leadService.js`, `app/services/serviceapi.js`, `app/lib/firebase.js`, `app/admin/dashboard/page.js`, `public/gallery/`, `tests/`.

If anything here looks incomplete or you want more examples (for example, the exact Firestore document shape for `buggyServices` or lead fields), tell me which file you want me to extract concrete JSON examples from and I’ll add them.
````