# Tasin Islam — Personal Developer Portfolio

A modern, editorial developer portfolio built with Next.js (App Router, JavaScript only), Tailwind CSS v4, Motion, and `next-themes`. Designed to showcase full-stack software engineering projects, AI/ML research publications, education, and contact options from centralized, easy-to-edit data files.

## Technology Stack

- **Framework:** Next.js 16 (App Router, JavaScript)
- **UI & Styling:** React 19, Tailwind CSS v4 (`@tailwindcss/turbopack`)
- **Animations:** Motion (`motion/react`) with `prefers-reduced-motion` support
- **Icons:** Lucide React
- **Theme:** `next-themes` (dark-first with light theme toggle)
- **Contact API:** Next.js Route Handler (`/api/contact`) with Resend REST API support

## Prerequisites

- Node.js `20.9+` (or `22.x`)
- `npm`

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Other useful scripts:

```bash
npm run lint    # Run ESLint
npm run build   # Create production build
npm run start   # Serve production build locally
```

## Project Structure

```text
portfolio/
├── public/
│   ├── images/
│   │   ├── profile/          # Place portrait photo here
│   │   └── projects/         # Place project screenshots here
│   └── cv.pdf                # Place final CV PDF here
├── src/
│   ├── app/
│   │   ├── api/contact/route.js
│   │   ├── projects/[slug]/page.js
│   │   ├── research/[slug]/page.js
│   │   ├── globals.css
│   │   ├── layout.js
│   │   ├── not-found.js
│   │   ├── page.js
│   │   ├── robots.js
│   │   └── sitemap.js
│   ├── components/
│   │   ├── layout/           # Navbar, Footer
│   │   ├── projects/         # Project preview media
│   │   ├── sections/         # Hero, About, Skills, Projects, Research, Education, Contact
│   │   ├── shared/           # ThemeProvider, ThemeToggle, CvActionButton, SocialLinks, Motion
│   │   └── ui/               # Container, SectionHeader, Badge, Button
│   ├── data/
│   │   ├── certificates.js
│   │   ├── education.js
│   │   ├── profile.js
│   │   ├── projects.js
│   │   ├── publications.js
│   │   ├── skills.js
│   │   └── socials.js
│   └── lib/
│       ├── utils.js
│       └── validations.js
├── .env.example
├── CONTENT_CHECKLIST.md
└── README.md
```

## How to Update Portfolio Content

All personal data lives in `src/data/` so you rarely need to edit React components:

### 1. Profile, About, Portrait, and CV (`src/data/profile.js`)
- Update `displayName`, `fullName`, `headline`, `heroIntro`, and `about.paragraphs`.
- **Portrait:** Save your portrait photo to `public/images/profile/portrait.jpg` (or `.webp`), then set `portrait.src: "/images/profile/portrait.jpg"`.
- **CV PDF:** Place your resume PDF at `public/cv.pdf` and set `cv.available: true`. Until then, the **Download CV** button displays a clear setup reminder instead of returning a 404.

### 2. Social Profiles & Email (`src/data/socials.js`)
- Verify and add your canonical `github.url`, `linkedin.url`, and public `email` (or configure `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `NEXT_PUBLIC_CONTACT_EMAIL` in `.env.local`).
- Unconfigured links appear as non-clickable handle chips instead of broken `#` links.

### 3. Skills (`src/data/skills.js`)
- Add, remove, or regroup skills under `skillGroups`.

### 4. Projects (`src/data/projects.js`)
- Edit existing entries or add new objects to `projects`.
- Use `featured: true` to highlight a project in the top two-column row, `hidden: true` to temporarily hide an item, and `status` (`"completed"`, `"in-progress"`, or `"archived"`).
- Add screenshots under `public/images/projects/` and reference them via `screenshot.src` (e.g. `"/images/projects/travelsky.png"`).
- Only add `repoUrl`, `liveUrl`, or `videoUrl` once verified.

### 5. Publications, Education & Certificates
- **Publications (`src/data/publications.js`):** Update the two placeholder entries once metadata for the second IEEE Xplore paper and the `preprints.org` preprint is confirmed.
- **Education (`src/data/education.js`):** Add optional verified GPA, thesis title, or coursework if desired.
- **Certificates (`src/data/certificates.js`):** Replace placeholder titles, issuers, dates, and `credentialUrl` values with confirmed details.

## Contact Form Configuration

Copy `.env.example` to `.env.local` and configure Resend:

```env
RESEND_API_KEY=re_xxxxxxxxx
CONTACT_TO_EMAIL=your-inbox@example.com
CONTACT_FROM_EMAIL="Portfolio Contact <onboarding@resend.dev>"
```

If `RESEND_API_KEY` or `CONTACT_TO_EMAIL` is missing, `/api/contact` returns HTTP `503` with a clear configuration message rather than faking a successful delivery.

## Environment Variables

See [`.env.example`](.env.example) for the complete list of supported variables (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_CONTACT_EMAIL`, `NEXT_PUBLIC_GITHUB_URL`, `NEXT_PUBLIC_LINKEDIN_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, `GITHUB_USERNAME`, `GITHUB_TOKEN`, `NEXT_PUBLIC_ENABLE_ANALYTICS`).

## Deploying to Vercel

1. Push your repository to GitHub.
2. Import the repository in [Vercel](https://vercel.com/new) (Framework Preset: **Next.js**).
3. Add your environment variables in **Project Settings → Environment Variables** (including `NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`).
4. Trigger a deployment.
5. (Optional) Add your custom domain in **Project Settings → Domains** and update `NEXT_PUBLIC_SITE_URL` so `sitemap.xml`, `robots.txt`, and `metadataBase` use your production domain.

### Post-Deployment Checklist
- Verify every project and social external link opens properly.
- Test the contact form end-to-end and confirm email delivery.
- Test **Download CV** and **View CV** on desktop and mobile.
- Verify dark/light mode, mobile menu, keyboard focus, and reduced motion.
- Confirm `/sitemap.xml` and `/robots.txt` resolve on your production domain.
