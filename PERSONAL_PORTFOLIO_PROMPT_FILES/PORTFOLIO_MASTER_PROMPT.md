# Master Prompt: Build My Personal Developer Portfolio

Copy this entire document into your AI coding assistant or development agent. Treat it as the project brief and implementation specification. Build the portfolio in stages, but keep the complete requirements in mind from the beginning.

---

## 1. Your Role

Act as a senior product designer, UI/UX designer, brand designer, and experienced Next.js engineer.

Plan and build a polished, memorable, production-ready personal portfolio for a computer science graduate and aspiring software engineer. The result should feel like the personal website of a thoughtful, technically capable developer—not a generic portfolio template.

Make sensible design and implementation decisions independently. Do not stop to ask about minor details. Where personal information, images, links, dates, metrics, or project facts are missing, use clearly marked editable placeholders and explain what needs to be supplied. **Never invent credentials, employment history, project outcomes, publication details, statistics, testimonials, contact details, or URLs.**

Before writing substantial code:
1. Inspect the existing project and its package manager, if a project already exists.
2. Present a concise implementation plan and proposed page/component structure.
3. Identify missing personal assets or facts that need to be supplied.
4. Then implement the site in logical stages, checking that it runs after each major stage.

Do not replace working project configuration without a clear reason.

---

## 2. Portfolio Owner: Profile and Positioning

Use the following verified information as the starting point. Keep all content editable from centralized data files.

### Name and professional positioning
- Preferred display name: **Tasin Islam**
- Full name: **Muhammad Tasin Islam**
- Suggested headline: **Software Engineer | Full-Stack Developer | AI/ML Researcher**
- Alternative concise headline: **Full-Stack Developer & AI/ML Researcher**
- The site should communicate a combination of software development, practical project building, computer science education, and research interests.
- Avoid presenting the owner as a senior engineer or claiming professional employment unless updated facts are provided.

### Education
- Degree: Bachelor of Science in Computer Science and Engineering (BSc in CSE)
- Institution: International Islamic University Chittagong (IIUC)
- Graduation year: 2026
- Current direction: planning to pursue a master's degree in Germany.
- Do not claim admission, enrollment, a scholarship, or a confirmed university unless supplied later.

### Technical skills
Use these as the initial skills list. Organize them into categories and allow easy editing:
- HTML
- CSS
- Tailwind CSS
- JavaScript
- React.js
- Node.js
- MongoDB
- Git
- GitHub
- Next.js (currently learning)

Earlier experience/knowledge also includes:
- C
- C++
- Python

Do not assign proficiency percentages or skill-bar scores unless the owner provides evidence-based levels. Prefer grouped skill tags, technology icons, or concise descriptions over arbitrary percentages.

### Research and publications
- The owner has **two papers published/indexed on IEEE Xplore** and **one preprint on preprints.org**.
- One known paper:
  - Title: **Behavioral Generative Augmentation for Network Intrusion Detection under Extreme Data Scarcity**
  - Venue/event: QPAIN 2026
  - DOI: `10.1109/QPAIN69676.2026.11545987`
- The exact second IEEE paper and preprint metadata must be supplied/verified before being displayed.
- The owner has two IEEE Xplore conference certificates and a certificate associated with “From Idea to Publication”; confirm exact certificate titles, issuers, and dates before publishing.
- Create a dedicated **Research & Publications** section. Make it visually distinct from ordinary project cards.
- Provide DOI/publication links only when verified. Never fabricate links, author order, citation counts, impact factors, or research metrics.

### Profiles
- GitHub username/path: `tasin37`
- LinkedIn path: `md.-tasin-islam`
- Treat these as profile identifiers, not complete URLs unless the correct canonical URLs are verified or configured.
- Do not invent an email address, phone number, location details beyond what the owner chooses to publish, or other contact information.

### Project portfolio: known project names and descriptions
Use the following as a preliminary project inventory. The owner must be able to edit every project title, description, technology list, image, GitHub URL, live-demo URL, and status. Do not claim that a live demo or repository exists unless its URL is supplied.

1. **TravelSky**
   - Full-stack travel booking website.
   - Known areas include packages, testimonials, blog, and contact pages.
   - There was a backend/API integration using a local development server during development.
   - Do not describe it as deployed or production-ready without confirmation.

2. **BDT Digital**
   - Product-selling website.
   - Confirm exact features, role, stack, repository, screenshots, and live URL.

3. **Academy Pro**
   - Academic assistance platform concept connecting students with writers.
   - Students submit assignment requests; writers complete and submit work; students pay for the service.
   - Present neutrally and accurately. Do not imply academic dishonesty or claim production scale. Confirm implementation status and the owner's exact contribution.

4. **Bangla RAG Application**
   - A Bangla-language retrieval-augmented generation application.
   - Confirm data sources, model, architecture, features, and deployment before describing specifics.

5. **Spam Email Detection**
   - A Streamlit-based spam email classification project.
   - Known technical details: Multinomial Naive Bayes and TF-IDF vectorization, with `max_features=3000`.
   - Confirm dataset, evaluation results, screenshots, and repository before showing metrics.

6. **Vegetable Freshness Classification**
   - A custom CNN/computer-vision project classifying vegetable type and freshness.
   - The earlier experiment used 14 combined classes and compared model families including ResNet, VGG, GoogLeNet, and DenseNet.
   - Previously reported experiment values were approximately 92.71% vegetable classification accuracy, 92.35% freshness accuracy, and 87.13% combined-label accuracy. **Do not publish these numbers until the owner confirms the final evaluation setup, split, and results.**
   - Avoid implying clinical/industrial validation.

7. **Driver Drowsiness Detection**
   - Computer-vision research/project involving driver drowsiness detection.
   - A manuscript experiment reported out-of-fold accuracy of 95.82%, with a confidence interval of [95.29, 96.34], and a comparison against ViT-B/16.
   - **Do not publish these metrics or claim real-time performance unless the owner confirms the final paper, methodology, and wording.**
   - Avoid unsupported safety claims.

8. **Numerical Methods Visualizer**
   - An educational visualization project for numerical methods.
   - Confirm algorithms, implementation details, and screenshots.

9. **Employee Management System**
   - A React-based employee system.
   - Confirm functionality and whether it is frontend-only or full-stack.

10. **Flutter Quiz Application**
    - A Flutter quiz application with separate admin/student experiences.
    - Confirm final feature set and implementation status.

11. **Dart Calculator**
    - A calculator application built with Dart.
    - Confirm platform and feature details.

This is an initial inventory, not a requirement to display every item. Prioritize the strongest, most complete, and best-presented projects. Allow projects to be marked as featured, in progress, archived, or hidden.

---

## 3. Main Goals

The portfolio must:

1. Showcase software development projects with attractive screenshots, meaningful descriptions, technology tags, and verified live-demo/repository links.
2. Present education and qualifications clearly.
3. Highlight research work and publications, including verified DOI links.
4. Provide a downloadable CV/resume PDF.
5. Make contact options easy to find.
6. Establish a clear professional identity as a full-stack developer with AI/ML research interests.
7. Demonstrate design taste, attention to detail, accessibility, and engineering quality.
8. Work beautifully on mobile, tablet, laptop, and large desktop screens.
9. Load quickly and follow modern SEO and performance practices.
10. Be easy for the owner to update without editing many React components.

The website should be impressive to recruiters, hiring managers, collaborators, graduate admissions reviewers, and other developers.

---

## 4. Recommended Technology Stack

Use this stack unless the existing project has a compelling reason to differ.

### Core
- **Next.js with App Router**
- **JavaScript only** — do not use TypeScript.
- **React**
- **Tailwind CSS**
- **Motion (formerly Framer Motion)** for interaction and animation.
- **shadcn/ui** for selected reusable, accessible UI primitives.
- **Lucide React** for icons.
- **next-themes** for dark/light theme support.
- **Vercel** for deployment.
- **Vercel Analytics** for basic visitor insights, if enabled.

### Optional enhancements — use selectively
- **Lenis** for smooth scrolling, only if it does not interfere with native scrolling, accessibility, or reduced-motion settings.
- **Three.js / React Three Fiber** for a restrained 3D hero detail or visual accent only if it genuinely improves the experience.
- **GSAP** only if a specific advanced timeline animation cannot be handled cleanly with Motion.
- **GitHub API** to show selected public repository information, if useful and implemented with sensible caching and rate-limit handling.
- **Resend** or **EmailJS** for the contact form. Choose one rather than installing both without a reason.

Do not add every optional library. Keep dependencies lean and avoid overlapping animation systems.

### Suggested installation choices
Use compatible current stable versions and follow the official setup instructions for the installed Next.js and Tailwind versions. Do not blindly copy outdated configuration from old tutorials.

---

## 5. Visual Identity and Art Direction

Create a premium, modern, editorial-feeling developer portfolio.

### Overall visual direction
- Dark-first design with a refined light theme as an alternative.
- Deep charcoal/near-black background rather than flat pure black everywhere.
- A restrained accent palette such as electric blue, violet, cyan, or a tasteful combination. Use one primary accent and a limited supporting palette.
- High-quality typography with a clear hierarchy.
- Generous whitespace, strong grid alignment, deliberate spacing, and carefully controlled visual density.
- Subtle gradients, soft glows, fine borders, tasteful shadows, and layered surfaces.
- Strong visual rhythm between sections.
- Consistent corner radii, spacing, typography, and interaction states.
- Avoid a cluttered dashboard look, excessive glassmorphism, random gradients, and overused template patterns.

### Hero / banner
The hero must be the strongest first impression.

- Make the owner's real portrait a prominent visual element.
- Use a large, well-composed profile image on desktop and a thoughtful mobile crop.
- Use an elegant background treatment, such as a soft radial glow, subtle gradient, restrained geometric detail, or tasteful animated accent.
- Display the name and concise professional headline clearly.
- Add a short, human introduction focused on what the owner builds and studies.
- Include primary calls to action:
  - View Projects
  - Download CV
- Include secondary links to GitHub and LinkedIn once configured.
- Add a small availability/status line only if the owner confirms the wording.
- Avoid fake terminal windows, fake system status, or decorative UI that distracts from the portrait and introduction.

### Image and asset rules
- Use the owner's actual portrait when supplied. Until then, show a clearly marked image placeholder, not a generated or stock person presented as the owner.
- Use actual project screenshots supplied by the owner. Until then, use neutral placeholders that clearly indicate where screenshots belong.
- Optimize images and use Next.js image optimization where appropriate.
- Provide meaningful alt text.
- Never use a screenshot from an unrelated project as if it belongs to the owner.

---

## 6. Site Structure and Sections

Build a polished single-page portfolio with a clear navigation system. If useful, add dedicated detail pages for projects and publications. Avoid unnecessary routes.

### A. Navigation
- Owner's name or compact wordmark.
- Links to About, Skills, Projects, Research, Education, and Contact.
- Download CV action.
- Theme toggle.
- Mobile menu with accessible keyboard behavior.
- Sticky or intelligently positioned navigation.
- Active section indicator, if it can be implemented accessibly.
- Smooth in-page navigation without breaking browser history or keyboard use.

### B. Hero
Include:
- Portrait
- Name
- Professional headline
- Concise personal introduction
- View Projects CTA
- Download CV CTA
- GitHub and LinkedIn links
- Subtle, tasteful animation

### C. About
Write a concise, natural, first-person introduction. The tone should be confident but grounded, not exaggerated or full of buzzwords.

Cover:
- CSE education at IIUC.
- Interest in building useful software and full-stack applications.
- Interest in AI/ML and research.
- Current learning direction, including Next.js.
- Future academic direction only as a plan, not a confirmed admission.

Do not invent personal stories or motivations. Leave editable text fields for the owner to refine.

### D. Skills and Technologies
Organize skills into categories such as:
- Frontend: HTML, CSS, Tailwind CSS, JavaScript, React.js, Next.js.
- Backend: Node.js.
- Database: MongoDB.
- Tools: Git, GitHub.
- Programming foundations: C, C++, Python.
- AI/ML and research tools: include only tools/frameworks the owner confirms.

Use clean technology badges, icons, or grouped cards. Do not use arbitrary progress bars or fake proficiency scores.

### E. Featured Projects
This is one of the most important sections.

Create a polished project grid with a mix of large featured cards and smaller supporting cards.

Each project card should support:
- Project title.
- Short one-line summary.
- Project screenshot or image.
- Longer description on detail page or expandable view.
- Technology stack tags.
- Key features.
- Owner's role/contribution, if confirmed.
- Project status: completed, in progress, or archived.
- Live Demo link, only if a valid URL exists.
- GitHub / Source Code link, only if a valid URL exists.
- Optional case-study link.
- Optional video/demo link, if supplied.

Interaction:
- Subtle image zoom or overlay on hover.
- Clear focus state for keyboard users.
- Smooth card entrance animation, respecting reduced-motion preferences.
- Links must work and open appropriately.
- Do not make the whole card a confusing nested-link area.

Provide project filters only if there are enough projects to make filtering useful, such as All, Web Development, AI/ML, and Other. Ensure filtering is accessible.

### F. Project Detail / Case Study Pages
For selected projects, create a reusable detail page template with:
- Project overview.
- Problem or motivation, only if supplied.
- Solution and key features.
- Architecture or workflow diagram, if useful and grounded in actual implementation.
- Technology stack.
- Screenshots/gallery.
- Owner's role and contributions.
- Challenges and learning outcomes, if supplied.
- Live demo and repository links, if available.
- Related projects.

Do not invent design decisions, architecture, performance results, users, or business impact.

### G. Research & Publications
Give this section a distinctive visual treatment.

Include:
- Verified publication title.
- Authors and author order, once confirmed.
- Venue/conference/journal.
- Publication year/date.
- DOI or publisher link.
- Short abstract/summary written from the actual paper.
- Research topic tags.
- PDF link only if the owner supplies a shareable file and has permission to publish it.

Show the known QPAIN 2026 paper as an editable entry using the supplied title and DOI. Verify the DOI resolves to the intended paper before making it a clickable external link.

Create placeholders for the second IEEE Xplore paper and the preprint. Do not fill in missing metadata.

### H. Education and Qualifications
Include:
- BSc in Computer Science and Engineering.
- International Islamic University Chittagong (IIUC).
- Graduation year: 2026.
- Optional coursework, academic projects, GPA, honors, or thesis only if the owner supplies them.
- Certificates as a separate subsection or timeline.
- Certificate title, issuer, issue date, and credential link/image only when verified.

Do not invent GPA, awards, honors, or dates.

### I. Resume / CV
- Add a clear Download CV button in the hero and navigation.
- Store the supplied PDF in the public assets directory using a simple stable filename such as `/cv.pdf`.
- Add an optional View CV link.
- Ensure the PDF opens/downloads correctly on desktop and mobile.
- If no CV is supplied, create a clearly marked placeholder state and tell the owner which file to add. Do not create a fabricated resume.

### J. Contact
Build a polished contact section with:
- A short invitation to discuss opportunities, collaboration, or projects.
- Contact form fields: name, email, subject (optional), and message.
- Client-side validation and clear success/error feedback.
- Server-side validation and spam protection appropriate to the selected email service.
- Never expose API keys or secrets in client-side code.
- Add configured email, GitHub, and LinkedIn links.
- Do not invent an email address or phone number.
- If email integration is not configured, show a clear setup note in the developer documentation rather than a fake success message.

### K. Footer
Include:
- Name or wordmark.
- Current year generated dynamically.
- GitHub and LinkedIn links if configured.
- Back-to-top link.
- A restrained closing line.
- No fake visitor counter or fake copyright ownership claim.

---

## 7. Interaction and Animation Requirements

The site should feel alive and responsive, but never distracting.

Use Motion for:
- Hero content entrance.
- Staggered section or card reveals.
- Subtle hover and tap feedback.
- Navigation/menu transitions.
- Theme transition where appropriate.
- Small decorative movement in the hero, if it remains performant.

Optional:
- Lenis for smooth scrolling.
- A very subtle 3D element with React Three Fiber.
- GSAP only for a clearly justified complex animation.

Animation rules:
1. Keep durations and easing consistent.
2. Avoid excessive parallax, constant motion, bouncing elements, and long entrance delays.
3. Do not animate every piece of text independently.
4. Respect `prefers-reduced-motion`.
5. Keep interactions usable on touch devices.
6. Do not let animations block content or navigation.
7. Provide visible focus states.
8. Keep the site fast on average mobile devices.
9. Avoid scroll hijacking.
10. Use CSS for simple transitions rather than adding a library.

---

## 8. Content Management and Data Architecture

Keep portfolio content separate from UI components.

Use structured JavaScript data files, for example:
- `src/data/profile.js`
- `src/data/skills.js`
- `src/data/projects.js`
- `src/data/publications.js`
- `src/data/education.js`
- `src/data/certificates.js`
- `src/data/socials.js`

Centralize editable values:
- Name and headline.
- About text.
- Profile image path.
- CV path.
- Contact details.
- Social profile URLs.
- Project content and links.
- Publication metadata.
- Education and certificates.

Components should read from these files instead of duplicating personal details across the codebase.

Use safe defaults for missing values:
- Hide unavailable buttons rather than linking to `#`.
- Show a setup placeholder in development where useful.
- Never render empty headings or broken image icons.
- Do not display fabricated content to fill empty space.

Use environment variables for secrets and integration credentials. Provide an `.env.example` with variable names and descriptions, but no real secrets.

---

## 9. Suggested Component and Folder Structure

Adapt to the current Next.js project conventions. A possible structure:

```text
portfolio/
├── public/
│   ├── images/
│   │   ├── profile/
│   │   ├── projects/
│   │   └── publications/
│   ├── certificates/
│   └── cv.pdf
├── src/
│   ├── app/
│   │   ├── layout.js
│   │   ├── page.js
│   │   ├── globals.css
│   │   ├── projects/
│   │   │   └── [slug]/
│   │   │       └── page.js
│   │   ├── research/
│   │   │   └── [slug]/
│   │   │       └── page.js
│   │   ├── sitemap.js
│   │   └── robots.js
│   ├── components/
│   │   ├── layout/
│   │   ├── sections/
│   │   ├── projects/
│   │   ├── research/
│   │   ├── ui/
│   │   └── shared/
│   ├── data/
│   │   ├── profile.js
│   │   ├── skills.js
│   │   ├── projects.js
│   │   ├── publications.js
│   │   ├── education.js
│   │   ├── certificates.js
│   │   └── socials.js
│   ├── lib/
│   │   ├── utils.js
│   │   └── validations.js
│   └── styles/
├── .env.example
├── README.md
└── package.json
```

This is a suggested structure, not a requirement to create empty folders or unnecessary abstractions. Keep the architecture maintainable and proportionate to the project.

---

## 10. Responsive Design

Design mobile-first and test at common widths.

### Mobile
- Portrait and text should stack cleanly.
- Hero content should remain concise and readable.
- Navigation should use an accessible mobile menu.
- Project cards should become a single-column layout where appropriate.
- Buttons should have comfortable touch targets.
- Avoid horizontal overflow and tiny text.

### Tablet
- Use balanced two-column layouts where appropriate.
- Keep section spacing and image crops intentional.

### Desktop
- Use a strong grid and generous whitespace.
- Keep content within a readable maximum width.
- Use multi-column project and skill layouts where appropriate.
- Avoid stretching paragraphs across the entire screen.

Test small phones, large phones, tablets, laptops, and wide desktop screens.

---

## 11. Accessibility

Meet practical WCAG accessibility expectations:
- Semantic HTML landmarks and heading order.
- Keyboard-accessible navigation and controls.
- Visible focus indicators.
- Sufficient text and interface contrast.
- Descriptive labels for form fields.
- Useful alt text for meaningful images.
- Accessible dialog/menu behavior.
- Reduced-motion support.
- Do not rely on color alone to communicate status.
- Avoid inaccessible hover-only interactions.

---

## 12. SEO, Performance, and Quality

### SEO
- Unique page titles and meta descriptions.
- Open Graph and social sharing metadata.
- Canonical URLs once the domain is known.
- Sitemap and robots.txt.
- Semantic content structure.
- Descriptive image alt text.
- Appropriate structured data only when accurate.
- Do not add fake ratings, reviews, or organization details.

### Performance
- Use Next.js image optimization.
- Prefer optimized WebP/AVIF assets where suitable.
- Lazy-load below-the-fold media.
- Avoid unnecessary client components.
- Avoid shipping large animation/3D libraries to pages that do not need them.
- Use sensible font loading.
- Avoid layout shifts.
- Cache external API results appropriately.
- Monitor bundle size and Core Web Vitals.

### Quality checks
Before considering the site complete:
- Run the development server and inspect all pages.
- Run linting and production build.
- Fix console errors and warnings.
- Test every navigation item and external link.
- Test the contact form's validation and integration.
- Test CV download/view behavior.
- Test theme switching.
- Test mobile navigation.
- Test keyboard-only navigation.
- Test reduced-motion mode.
- Check for broken images and horizontal overflow.
- Confirm no placeholder or invented information is accidentally presented as fact.

---

## 13. Deployment

Deploy to Vercel.

Provide:
- Clear setup instructions.
- Required environment variables.
- Steps to connect the Git repository.
- Deployment instructions.
- Custom-domain setup guidance.
- A post-deployment checklist.

Do not claim deployment is complete unless it has actually been performed and verified.

---

## 14. Required Developer Documentation

Create or update a `README.md` that explains:
- Project overview.
- Technology stack.
- Prerequisites.
- Installation and local development commands.
- Project structure.
- How to update profile information.
- How to add/edit/remove projects.
- How to add publications and certificates.
- How to replace the portrait and project screenshots.
- How to add or replace the CV PDF.
- How to configure the contact form.
- Environment variables.
- How to deploy to Vercel.

Also create a concise `CONTENT_CHECKLIST.md` listing every missing item the owner must provide before launch.

---

## 15. Content and Asset Checklist

Do not block development while waiting for every asset. Build the layout with clearly identifiable placeholders, then provide this checklist.

### Personal assets
- [ ] High-quality portrait photo (preferably a high-resolution vertical image).
- [ ] Final preferred display name and headline.
- [ ] Final About paragraph.
- [ ] Public contact email, if desired.
- [ ] Confirmed GitHub profile URL.
- [ ] Confirmed LinkedIn profile URL.
- [ ] Custom domain, if available.

### Resume and education
- [ ] Final CV PDF.
- [ ] Confirmed degree and institution details.
- [ ] GPA, honors, coursework, or thesis only if the owner wants to publish them.
- [ ] Certificate titles, issuers, dates, and credential links/images.

### Each project
- [ ] Confirmed project title and short description.
- [ ] Detailed feature list.
- [ ] Confirmed technology stack.
- [ ] Owner's role/contribution.
- [ ] Project status.
- [ ] Desktop screenshot.
- [ ] Mobile screenshot, if available.
- [ ] GitHub repository URL.
- [ ] Live demo URL.
- [ ] Video/demo link, if available.

### Research
- [ ] Full metadata for both IEEE Xplore papers.
- [ ] Full metadata and URL for the preprint.
- [ ] Verified author order, venue, year, DOI, and publisher links.
- [ ] Abstracts or accurate short summaries.
- [ ] Permission to publish any paper PDFs.

### Contact and integrations
- [ ] Email service choice: Resend or EmailJS.
- [ ] Required account and API credentials.
- [ ] Public site URL/domain.
- [ ] Analytics preference.

---

## 16. Implementation Phases

Build in the following order. At the end of each phase, summarize what was completed, what remains, and how to test it.

### Phase 1 — Foundation
- Inspect the project.
- Set up Next.js App Router, JavaScript, Tailwind CSS, and global design tokens.
- Configure fonts, metadata, and theme provider.
- Establish reusable layout primitives.

### Phase 2 — Visual foundation and hero
- Implement navigation, responsive layout, theme toggle, and hero.
- Add portrait placeholder and CTA links.
- Confirm the visual direction before expanding the page.

### Phase 3 — Main content
- Implement About, Skills, Projects, Research, Education, Certificates, and Contact.
- Connect each section to centralized data files.
- Add project detail pages if appropriate.

### Phase 4 — Motion and polish
- Add purposeful Motion animations.
- Add optional smooth scrolling or 3D only if justified.
- Test reduced-motion behavior and touch interactions.

### Phase 5 — Integrations
- Add CV file handling.
- Configure contact email service.
- Optionally integrate GitHub API and Vercel Analytics.
- Keep secrets secure.

### Phase 6 — Quality and deployment
- Test responsiveness, accessibility, SEO, and performance.
- Run lint and production build.
- Fix issues.
- Prepare README and content checklist.
- Deploy to Vercel only when the owner is ready and required credentials are available.

---

## 17. Design Quality Bar

The final website should feel:
- Professional and credible.
- Modern, distinctive, and memorable.
- Technically polished.
- Visually balanced.
- Personal without being overly casual.
- Interactive without being distracting.
- Fast and responsive.
- Easy to maintain and update.

Avoid:
- Generic AI-generated portfolio layouts.
- Excessive neon, gradients, glass panels, or 3D.
- Fake statistics, fake testimonials, fake client logos, and fake experience.
- Arbitrary skill percentages.
- Broken or placeholder links presented as real.
- Large animations that slow down the page.
- Unnecessary backend/database complexity.
- Unverified publication or project claims.

**Final instruction:** Build a portfolio that communicates the owner's real strengths through excellent presentation, real work, verified research, and thoughtful engineering. Accuracy and usability are more important than filling every section. When information is missing, make the gap editable and visible during development rather than making something up.
