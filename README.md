# Krishna Pal Deora — portfolio

A static personal site for Krishna Pal Deora, Agentic AI Engineer in Mumbai, India, with 3.5+ years of experience. Education: B.Tech + M.Tech (Dual Degree, 5 years), Mathematics & Computing at IIT Dhanbad, 2018-2023, 8.12 CGPA. Dark theme by default, with a light theme toggle, responsive layout, and no backend.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

Production build:

```bash
npm run build
npm run preview
```

`npm run build` writes the static files to `dist/`.

## Edit the content

Every name, headline, section, project, and link lives in one file:

[`src/data/profile.ts`](src/data/profile.ts)

1. Open that file.
2. Change the text, add a project, or fill a placeholder.
3. Save. The dev server reloads.

`resumeUrl` is the public resume PDF. The hero, header, mobile menu, and Contact section link to it.

Contact is links only. There is no form. Call, email, WhatsApp, GitHub, LinkedIn, and X are listed in `profile.ts`.

The theme button in the header switches between dark and light. Dark is the default. The choice is saved in the browser.

Section links such as `/#projects` open on that section, including when the page is loaded fresh.

## What’s on the page

- Hero with name, headline, and profile links
- About
- Experience
- Projects: JioMemo, Indic Voice Stack, JioSign, JioVCIP, and selected public repositories
- Skills
- Education: B.Tech + M.Tech (Dual Degree, 5 years), Mathematics & Computing at IIT Dhanbad, 2018-2023, 8.12 CGPA
- Achievements
- Contact

## Stack

Vite, React, TypeScript, and Tailwind CSS. Fonts are self-hosted through Fontsource.
