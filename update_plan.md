# Portfolio Redesign & Next.js Migration Plan

## Goal Description

Migrate the portfolio from the current static HTML/SCSS/JS setup (`index.html`, `css/style.scss`, `js/script.js`, `js/form.js`) to **Next.js 16 (Pages Router) + React 19 + Tailwind CSS 3.4**, reusing the useful conventions and assets from `origin/update`.

Execute a full UI and content redesign for two audiences: recruiters evaluating engineering experience and local small businesses looking for web development or IT support. The design direction, package manager, framework, and CSS architecture are confirmed below; they are not open decisions.

The site will use only genuine portfolio material. Include **Green Habits** at `https://greenhabitske.org/` as a published project. Its screenshot is pending from the user; do not fabricate one or use an unrelated stock image. Only include project dates, roles, stacks, outcomes, service promises, credentials, or other claims that are confirmed in the resume or by the user.

Replace the placeholder project cards, repeated copy, forced viewport-height sections, glowing pill buttons, floating portrait, decorative logo font, and cartoon avatar with a warm editorial design system. Keep semantic landmarks, keyboard-operable navigation, visible focus, persistent form labels, reduced-motion support, descriptive image text, and optimized assets.

## Confirmed Decisions

- **Audience and purpose:** Recruiters/hiring managers and local SME/freelance clients; show engineering credibility and make it easy to enquire.
- **Framework:** Next.js 16 with the Pages Router and React 19.
- **Styling:** Tailwind CSS **3.4.x**, not v4. Use the `tailwind.config.mjs` and `postcss.config.mjs` configuration format.
- **Package manager:** **pnpm exclusively** for install, development, lint, build, start, and documentation commands. Commit `pnpm-lock.yaml`; do not add `package-lock.json` or use npm/yarn commands.
- **Branch:** Continue on the current `feat/Refine` branch. Do not switch branches or merge to `main` as part of this implementation.
- **Visual direction:** Option A — Warm Editorial Light + Pine, specified in the design-token section below.
- **Typography:** Fraunces for display headings and Inter for body text, loaded with `next/font/google` and exposed as CSS variables.
- **Green Habits:** Include the published URL now; add the user's screenshot when they provide it. Until then, render the project as text and links without a fabricated or unrelated image.

---

## User Review Required

> [!WARNING]
> **EmailJS Configuration:** Currently the public key (`lh61egYcGlO3Btri-`), service ID (`service_3xjwv3m`), and template ID (`contact_form`) are hardcoded in `index.html` and `js/form.js`. In Next.js we will move them into `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`, `NEXT_PUBLIC_EMAILJS_SERVICE_ID`, and `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` (with a documented `.env.example`), so you'll want to configure those env vars on Vercel/deployment.

---

## Inputs Still Pending

1. **Green Habits screenshot:** The user will provide a screenshot later. Keep the image optional until then; the project URL can be listed before the image arrives.
2. **Other project material:** Confirm Cozy Qejani and ParkPave destinations, and verify any project dates, roles, stacks, and outcomes before publishing them. Do not block the migration on missing screenshots; do not fill gaps with invented content.
3. **EmailJS deployment configuration:** Configure the public key, service ID, and template ID in the deployment environment. Keep local values in an ignored `.env.local`; commit placeholders only in `.env.example`.

---

## Architecture Overview

```mermaid
flowchart TD
  Data["data/portfolio.js (Single source of truth)"] --> Hero["components/Hero.js"]
  Data --> Projects["components/Projects.js"]
  Data --> Services["components/Services.js"]
  Data --> Experience["components/Experience.js"]
  Data --> Contact["components/Contact.js"]
  Data --> Footer["components/Footer.js"]

  App["pages/_app.js + styles/globals.css"] --> Index["pages/index.js"]
  Header["components/Header.js"] --> Index
  Hero --> Index
  Projects --> Index
  Services --> Index
  Experience --> Index
  Contact --> Index
  Footer --> Index
```

---

## Proposed Changes

### 1. Next.js Project Configuration (Matches `origin/update`)

#### [NEW] `package.json`
Use pnpm, mirror the compatible Next.js 16 / React 19 core versions from `origin/update`, and omit unused animation/alert packages (`gsap`, `react-scroll`, `sweetalert2`, `typed.js`, `scrollreveal`). Use ESLint directly rather than the removed `next lint` command:
```json
{
  "name": "samlwanga",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint ."
  },
  "dependencies": {
    "@emailjs/browser": "^4.4.1",
    "framer-motion": "^11.15.0",
    "next": "^16.1.3",
    "react": "^19.0.0",
    "react-dom": "^19.0.0",
    "react-icons": "^5.4.0"
  },
  "devDependencies": {
    "eslint": "^9",
    "eslint-config-next": "^16.1.3",
    "postcss": "^8",
    "autoprefixer": "^10",
    "tailwindcss": "^3.4.1"
  }
}
```
Record the exact pnpm version used for the migration in `packageManager`, then generate/commit `pnpm-lock.yaml` with that version. Use `pnpm install` for the initial dependency install; use the frozen-lockfile install for repeatable verification.

#### [NEW] `next.config.mjs`
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
};

export default nextConfig;
```

#### [NEW] `postcss.config.mjs`, `jsconfig.json`, `eslint.config.mjs`, `.env.example`
Use Next.js 16 and Tailwind 3.4-compatible ES-module configuration, the `@/*` path alias, a working flat ESLint configuration, and empty EmailJS environment placeholders. Add `.env.local` to `.gitignore`; never commit its values.

---

### 2. Design System & Typography

#### [NEW] `tailwind.config.mjs`
This is the Tailwind CSS **3.4** configuration; do not migrate to Tailwind v4. Map semantic utility colors and font names to CSS custom properties so switching palettes later is a single edit in `styles/globals.css`:
```js
const tailwindConfig = {
  content: [
    "./pages/**/*.{js,jsx,ts,tsx,mdx}",
    "./components/**/*.{js,jsx,ts,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "var(--color-bg)",
        surface: "var(--color-surface)",
        ink: "var(--color-ink)",
        muted: "var(--color-muted)",
        accent: "var(--color-accent)",
        accentInk: "var(--color-accent-ink)",
        line: "var(--color-line)",
        danger: "var(--color-danger)",
      },
      fontFamily: {
        display: ["var(--font-display)", "var(--font-fallback-display)"],
        body: ["var(--font-body)", "var(--font-fallback-body)"],
      },
    },
  },
  plugins: [],
};

export default tailwindConfig;
```

#### [NEW] `styles/globals.css`
- Define the confirmed Option A tokens; keep all literal colors and font-family declarations inside the token block:
  ```css
  :root {
    --color-bg: #f6f4ef;
    --color-surface: #edeae3;
    --color-ink: #141413;
    --color-muted: #5c5a54;
    --color-accent: #1c5d4e;
    --color-accent-ink: #f6f4ef;
    --color-line: #dedad0;
    --color-danger: #b42318;
    --font-fallback-display: Georgia, serif;
    --font-fallback-body: Arial, sans-serif;
  }
  ```
- Load Fraunces and Inter through `next/font/google` in `_app.js`; apply their generated `--font-display` and `--font-body` variables to the app wrapper so Tailwind's font utilities consume them. Do not declare the font-family names manually or use CSS `@import`.
- The selected palette has been contrast-checked: ink on paper 16.77:1, muted on paper 6.27:1, accent-ink on pine 7.01:1, and pine focus ring on surface 6.41:1. Preserve these pairings and verify actual rendered states.
- Global accessible `:focus-visible` ring (replacing `outline: none`).
- `@media (prefers-reduced-motion: reduce)` reset for smooth scrolling and animations.
- Smooth scroll with `scroll-padding-top` so sticky header never covers anchor targets.

---

### 3. Content Data Layer

#### [NEW] `data/portfolio.js`
Single source of truth for all site copy—eliminating duplication between components:
- `profile`: Name, role (*Web Developer & IT Support Specialist*), concise value proposition, location (*Kiambu / Nairobi, Kenya*), availability status, email, phone, social links, CV path (`/resume.pdf`).
- `projects`: Array of **Kuza Beyond**, **Cozy Qejani**, **ParkPave**, and **Green Habits** with `slug`, `title`, verified `year`/`role`/`summary`/`stack[]`, optional verified `impact`, optional `image`/`imageAlt`, `liveUrl`, `repoUrl`, and `isPrivateRepo`. Include Green Habits' published URL (`https://greenhabitske.org/`). Do not invent metrics, role details, dates, or technologies; omit unknown optional fields.
- `services`: Two distinct, owner-confirmed service areas—**Web Development** and **IT Support**—with specific copy/deliverables only where confirmed. Do not add SEO, e-commerce, or other promises without confirmation.
- `experience`: **Kuza Beyond** (Sep 2025 – Present), **Nairobi City County Hall** (Jun – Jul 2024).
- `education`: **Diploma in Computer Science — Zetech University** (2022 – 2025).
- `certifications`: Cisco Skills For All (Linux Essentials, Intro to Cybersecurity, Intro to Networks, Network Security) + Awards (1st Position STEM CS Competition, Kids Can Code Kenya).
- `skills`: Grouped cleanly (`Frontend & Web`, `IT & Systems`, `Tools & Platforms`).

---

### 4. UI Components

#### [NEW] `components/Header.js`
- Minimal sticky header (`backdrop-blur`, hairline bottom border on scroll).
- Clean typographic wordmark `Samuel Lwanga` (no `Cinzel Decorative`).
- Desktop links: `Work`, `Services`, `About`, `Contact` + subtle `Resume` link.
- Mobile menu implemented as a real `<button type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label="Toggle navigation menu">` with Escape-key dismissal and active section highlight via `IntersectionObserver`.

#### [NEW] `components/Hero.js`
- Split layout: strong left-aligned headline & concise intro; thoughtfully cropped, static portrait (`images/profile.jpg`) on the right (no float animation, no harsh circular glow).
- Clear hierarchy: availability as a short sentence (not an eyebrow) → `<h1>` name & positioning → concise value proposition → primary CTA (`View Selected Work`) + secondary CTA (`Download CV`).
- Subtle social icon row with `aria-label`s.

#### [NEW] `components/Projects.js`
- Asymmetric editorial project rows (alternating media/details on desktop, stacked on mobile) instead of equal hover-overlay cards.
- Uses `next/image` with proper aspect ratio container (`aspect-[16/10]`) so screenshots never distort or cause layout shift.
- Shows verified **role**, **year**, and outcomes only when supplied; never use sample or invented metrics. Include stack tags and explicit links (`Visit site`, `View code`, or a clear `Private repository` label—no dead `#` links).
- Support a missing project image without a broken-image icon or unrelated stock photo. For Green Habits, show the project name, description, and live link until the user's screenshot is supplied.

#### [NEW] `components/Services.js`
- Use a clean typographic layout with hairline rules (avoid a grid of identical boxed cards) for local SME clients.
- Present **Web Development** and **IT Support** as separate, plain-language offers. List only confirmed services and deliverables; omit generic or unverified promises.

#### [NEW] `components/Experience.js`
- Recruiter-focused section pairing a clean **Experience & Education** timeline with grouped **Skills & Certifications**.
- Drops the cartoon `aboutpic.png` avatar completely.
- Includes a concise CTA row linking to `/resume.pdf` for quick recruiter download.

#### [NEW] `components/Contact.js`
- Two-column layout: left side has direct contact details (email copy/mailto, phone, location, LinkedIn/GitHub/Linktree) for quick outreach; right side has the EmailJS form.
- Proper `<label htmlFor="...">` for every input (`Full name`, `Email`, `Phone (optional)`, `Subject`, `Message`).
- Accessible inline validation (`aria-invalid`, `aria-describedby`) and a live-region status banner (`role="status"`) replacing browser `alert()`.
- Disabled loading state while submitting to prevent duplicate sends; announce success and failure clearly, and never show success if EmailJS is unavailable or rejects the request.

#### [NEW] `components/Footer.js`
- Dynamic year (`new Date().getFullYear()`), concise copyright, key links, and accessible back-to-top anchor.
- Removes the outdated `2024` date and `*some sections of this page are still in development` notice.

---

### 5. Pages & SEO

#### [NEW] `pages/_app.js`
- Wraps app with `next/font/google` font variables, `<MotionConfig reducedMotion="user">`, and `styles/globals.css`.

#### [NEW] `pages/_document.js`
- Sets `<Html lang="en">`, favicon, and semantic body classes.

#### [NEW] `pages/index.js`
- Renders `<Head>` with descriptive `<title>`, `<meta name="description">`, and Open Graph tags.
- Includes a skip-to-content link (`<a href="#main-content">`).
- Composes `<Header />`, `<main id="main-content">` (`Hero`, `Projects`, `Services`, `Experience`, `Contact`), and `<Footer />`.

---

### 6. Assets & Legacy Cleanup

- **Copy** `docs/resume.pdf` → `public/resume.pdf` and `images/profile.jpg` → `public/images/profile.jpg` (optimize/crop the portrait if needed).
- **Copy** the chosen favicon/logo asset into `public/`; verify which existing file is the intended favicon before removing either.
- **Seed** `public/images/kuza-beyond.png` from the verified `origin/update:public/images/kuza.png`. Replace it with a user-provided screenshot when available.
- **Add later** the user-provided Green Habits screenshot at `public/images/green-habits.png`; until then keep its project image optional and show truthful text/link content.
- Add verified Cozy Qejani and ParkPave screenshots only if available. A missing screenshot is not a reason to use unrelated stock imagery.
- **Delete** legacy static files after verifying the Next.js build:
  - `index.html`
  - `css/style.scss`, `css/style.css`, `css/style.css.map`
  - `js/script.js`, `js/form.js`
  - Unused heavy placeholder images `images/1.jpg`–`6.jpg`, `images/aboutpic.png`, `images/aboutpic2.jpg`, `images/aboutpic2-removebg-preview.png`, `images/th.jpeg`
- **Update** `README.md` with pnpm setup/commands, EmailJS `.env.local` instructions, and screenshot replacement paths. Keep `.env.local` out of version control.

---

## Implementation Sequence

1. **Baseline and branch safety**
   - Stay on `feat/Refine`; inspect `origin/update` for compatible Next.js/Tailwind configuration and reuse the verified Kuza image.
   - Keep the existing static site intact while creating and validating the new app. Do not delete the original entry point or assets before the replacement builds and has been inspected.
   - Before removing legacy files, check the exact paths and ensure no user-provided changes will be lost.

2. **Create the Next.js 16 / Tailwind 3.4 foundation**
   - Add the Pages Router, configuration files, package scripts, ESLint setup, and `.env.example`.
   - Set `packageManager` to the pnpm version in use, run `pnpm install`, and commit the generated `pnpm-lock.yaml`.
   - Confirm Tailwind 3.4 is installed and the `.mjs` configuration is actually loaded. Do not mix in v4 syntax.

3. **Establish the warm editorial system**
   - Add the confirmed paper/pine token block, Fraunces/Inter font variables, container and spacing rules, button/input styles, focus states, and reduced-motion behavior.
   - Verify text, button, error, and focus colors against their rendered surfaces; preserve at least WCAG AA contrast for normal text.

4. **Populate verified content and assets**
   - Build the data module (plain JavaScript) for profile, projects, services, experience, education, credentials, and skills.
   - Add Green Habits and its live URL now. Treat its screenshot as a known pending user asset, not a blocker for the project entry or production build.
   - Copy the Kuza seed image from `origin/update`; ensure all other project content is factual and all project links have meaningful destinations.

5. **Build the page in dependency order**
   - Implement the shared header and hero first, then projects, services, experience, contact, and footer.
   - Use real buttons for menu controls, real labels for all form fields, descriptive alt text, keyboard focus, and clear form status messages.
   - Keep the visual hierarchy legible for both audiences; avoid repeating service copy or inventing evidence to fill empty space.

6. **Integrate, verify, then retire the legacy page**
   - Add metadata, CV path, EmailJS environment handling, and README instructions.
   - Run the production build and lint, inspect desktop/mobile and reduced-motion states, and verify links and form failure/success states.
   - Only after these checks pass, remove the old static HTML/SCSS/JS and unused placeholder images. Preserve the resume and all assets still referenced by the new app.
   - Do not merge to `main` as part of this plan; leave the validated implementation on `feat/Refine` for review.

---

## Verification Plan

### Automated Tests & Checks
1. Initial setup: `pnpm install` — create `pnpm-lock.yaml` and install the pinned Next.js 16 / React 19 / Tailwind 3.4 dependencies.
2. Clean-install production verification: `pnpm install --frozen-lockfile && pnpm build` — verify a clean Next.js 16 production build with zero errors.
3. `pnpm lint` — verify ESLint / `eslint-config-next` passes cleanly.
4. Run Hallmark's static check against the rendered HTML output (or built page) if available.

### Manual Verification
1. Start `pnpm start` after building (or `pnpm dev` during development) and inspect in desktop (`1440×900`) and mobile (`390×844`) viewports:
   - Hero hierarchy, portrait crop, and contrast.
   - Project screenshots aspect ratios, stack tags, and link destinations (no `#` dead links).
   - Services & Experience readability for both clients and recruiters.
   - Mobile menu toggle via click, keyboard `Enter`/`Space`, and `Escape`.
   - Tab through the entire page verifying visible `:focus-visible` indicators and skip link.
   - Submit the contact form with empty/invalid fields to confirm inline errors; with valid fields, verify EmailJS payload structure and visible success/failure states. Do not report a successful send when the service is unconfigured.
   - Verify `/resume.pdf` opens/downloads cleanly.
   - Verify reduced-motion preference disables transform animations.
