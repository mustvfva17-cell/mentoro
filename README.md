# MENTORO — public site

Single-page static site for mentoro, deployed to Vercel from this repository (`mentoro-med.vercel.app`).

- `index.html` — the whole site (hero, what you do, how it works, mentors, embedded application form).
- `styles.css`, `app.js` — styles and behaviour. `app.js` holds `ENDPOINT`, the Google Apps Script web app URL the form posts to; it appends each submission to the mentoro submissions Google Sheet.
- Old page URLs (`/students`, `/physicians`, `/how-it-works`, `/about`, `/ar`) redirect to the single page via `vercel.json`.

No build step. Push to the default branch and Vercel deploys.
