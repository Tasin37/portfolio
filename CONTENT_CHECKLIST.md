# Portfolio Launch Content Checklist

This checklist lists the remaining real-world assets, verified facts, and integrations needed before deploying the portfolio publicly.

## 1. Identity & Personal Assets
- [ ] Supply a high-resolution vertical portrait photo at `public/images/profile/portrait.jpg` and set `portrait.src` in `src/data/profile.js`.
- [ ] Confirm final display name (`Tasin Islam` / `Muhammad Tasin Islam`), headline, and optional `availabilityNote`.
- [ ] Review and refine the About paragraphs in `src/data/profile.js`.
- [ ] Confirm canonical GitHub (`https://github.com/tasin37`) and LinkedIn (`https://www.linkedin.com/in/md.-tasin-islam`) URLs in `src/data/socials.js` or `.env.local`.
- [ ] Decide whether to publish a public contact email in `src/data/socials.js`.

## 2. CV & Education
- [ ] Export and place your final resume PDF at `public/cv.pdf` and set `cv.available: true` in `src/data/profile.js`.
- [ ] Confirm whether to include GPA, thesis title, coursework, or honors in `src/data/education.js`.
- [ ] Supply exact titles, issuing organizations, dates, and credential URLs for:
  - [ ] IEEE Xplore conference certificate #1
  - [ ] IEEE Xplore conference certificate #2
  - [ ] "From Idea to Publication" certificate

## 3. Projects (`src/data/projects.js`)
For each project you want featured at launch:
- [ ] Confirm exact role/contribution, final technology stack, and status (`completed`, `in-progress`, `archived`, or `hidden: true`).
- [ ] Supply desktop screenshots in `public/images/projects/` and set `screenshot.src`.
- [ ] Add verified `repoUrl`, `liveUrl`, and optional `videoUrl`.
- [ ] Confirm approved evaluation setup and metrics (if any) for **Spam Email Detection**, **Vegetable Freshness Classification**, and **Driver Drowsiness Detection** before publishing numerical scores.

## 4. Research & Publications (`src/data/publications.js`)
- [ ] Verify exact author order and abstract wording for **Behavioral Generative Augmentation for Network Intrusion Detection under Extreme Data Scarcity** (QPAIN 2026, DOI `10.1109/QPAIN69676.2026.11545987`).
- [ ] Supply full metadata (title, authors, venue, year, DOI/URL, summary) for the **second IEEE Xplore paper**.
- [ ] Supply full metadata and URL for the **preprints.org preprint**.
- [ ] Confirm whether shareable PDFs are permitted and add `pdfUrl` if applicable.

## 5. Contact, SEO & Deployment
- [ ] Configure `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, and `CONTACT_FROM_EMAIL` in `.env.local` and Vercel.
- [ ] Set `NEXT_PUBLIC_SITE_URL` once your production or custom domain is ready.
- [ ] Run final verification on mobile, tablet, desktop, keyboard navigation, and dark/light themes.
