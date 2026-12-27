# Krishna Pal Deora — portfolio

A static personal site for Krishna Pal Deora, AI Engineer. Dark theme by default, with a light theme toggle, responsive layout, and no backend.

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

Placeholders to fill when you want them public:

- `email` — set a string to show an email link. Leave `null` to hide it.
- `resumeUrl` — set a URL to show a Resume link. Leave `null` to hide it.
- Microsoft internship — replace the placeholder highlight with the team, dates, and what you worked on.
- Skills — add frameworks or tools you want listed. The current list stays close to stated interests and public GitHub repositories.
- Projects — add or remove cards. Use `kind: 'product'` for work systems and `kind: 'opensource'` for GitHub repos.

Contact is links only. There is no form.

The theme button in the header switches between dark and light. Dark is the default. The choice is saved in the browser.

Section links such as `/#projects` open on that section, including when the page is loaded fresh.

## What’s on the page

- Hero with name, headline, and profile links
- About
- Experience
- Work: Voice Stack, Vyapar Sarthak, GST Sarthak, JioSign, and selected public repositories
- Education
- Skills
- Contact

## Stack

Vite, React, TypeScript, and Tailwind CSS. Fonts are self-hosted through Fontsource.
