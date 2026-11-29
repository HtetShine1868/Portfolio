# Htet Aung Shine — portfolio

React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, Three.js (React Three Fiber and Drei), Lenis, React Router.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm test          # form validation, email sending, data integrity
npm run build     # type check and production build into dist/
npm run preview   # serve the production build
```

On Windows, run `npm test` from a path with an upper-case drive letter (`C:\...`). Vitest fails to start from `c:\...`.

## Before you publish

| Item | Where |
|---|---|
| Email, LinkedIn, CV link | `src/data/profile.ts` (put the CV in `public/`, set `cvUrl: '/cv.pdf'`). Each button appears once its value is set |
| First-screen highlights | `heroHighlights` in `src/data/achievements.ts` |
| "Open to opportunities" status | `src/data/profile.ts`. Change it if it is not true |
| About story and principles | `src/data/about.ts`. This is draft copy written from your project files |
| Hackathon and education facts | `src/data/achievements.ts`. Add years, project names or your degree if you want them shown, and confirm your teams are happy to be mentioned |
| Journey descriptions | `src/data/journey.ts` |
| Live demo links | `demoUrl` in each project file |
| Mira AI: text input, VirusTotal, URL extraction | Described in `mira.md`. The local `mira-ai` code that was checked accepts images only and has no VirusTotal call |
| SkillHub: roadmap phases | Described in `skillhub.md`. No "phase" appears in the local SkillHub code that was checked |
| RentEase role count | `rentease.md` says four roles and lists five. The site lists five |
| Repository links | Check each repository is public and contains no committed secrets |
| Contact form | See below |

Case study text lives in `src/data/projects/`. It was written from `ecommerce.md`, `mira.md`, `skillhub.md` and `rentease.md`; editing those notes does not change the site.

Empty values never turn into invented content. Missing contact links are hidden, and a project without screenshots shows a placeholder.

## Contact form (EmailJS)

1. Create a service and a template at emailjs.com. The template uses `{{from_name}}`, `{{reply_to}}`, `{{subject}}` and `{{message}}`.
2. Copy `.env.example` to `.env.local` and fill in the service ID, template ID and **public** key.
3. In EmailJS, restrict allowed origins to your domain.
4. Add the same three variables in your host's settings and redeploy.

Never put a private key in a `VITE_` variable: everything with that prefix ships to the browser. Until the values exist, the form validates and then says that nothing was sent.

## Deploy

- **Vercel:** import the folder. `vercel.json` already handles deep links such as `/work/mira-ai`.
- **Netlify:** build command `npm run build`, publish `dist/`. `public/_redirects` handles deep links.

After you have a domain, add `og:image` and `og:url` tags to `index.html` so shared links get a preview.

## How it is organised

```
src/
  components/   layout, hero, three, about, skills, projects, journey, achievements, contact, ui
  data/         all content, separate from the UI
  hooks/        scrolling, media queries, active section
  pages/        home, case study, not found
  styles/       design tokens and section styles
  types/  utils/
```

## Design notes

- **The sculpture** is a twisted stack of 38 metal plates, one for each layer of a full stack. A lime plate travels through it like a request. Reflections are generated locally, so no HDR file is downloaded.
- **Fallbacks:** screens under 1024 px, reduced-motion users and browsers without WebGL get the same shape drawn in CSS. three.js is not downloaded for them.
- **Skill highlighting** shows which case study uses a technology (`projectSkills` in `src/data/skills.ts`). It does not rate skill levels.
- **GSAP was left out:** nothing on the site needs it.
- **Accessibility:** keyboard navigation, skip link, visible focus, `prefers-reduced-motion` support.
