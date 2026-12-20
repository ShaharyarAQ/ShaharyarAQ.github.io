# Shaharyar Ahmad Qureshi — portfolio
React, TypeScript, Vite, Bootstrap, React Bootstrap, Motion, Lucide and React Router.

## Run locally
Use Node.js 22. In this directory run `npm install`, then `npm run dev`. Open the URL printed in the terminal. Run `npm run build` for type checking and production build; `npm run preview` previews the build.

## Edit content
- `src/data/profile.ts`: contact links, introduction, roles and education.
- `src/data/experience.ts`: experience (Cinqd and DTGraph belong here).
- `src/data/skills.ts`: skills.
- `src/data/projects.ts`: project data. Add a new project object to the exported projects array (or append a row and matching details). IDs must be unique. Optional image, githubUrl and demoUrl fields are supported. Put images in public/images and use relative paths such as `./images/example.png`.
- `src/styles/global.css`: colors, typography and visual styling.
- `public/resumes`: replace the PDFs with updated versions. The supplied public copies have the phone number redacted; review before publishing.

## Deploy
Create a public GitHub repository named USERNAME.github.io (or any repository name). Push the contents of this folder to the main branch. In repository Settings > Pages, select GitHub Actions as the source. The included workflow builds and publishes the site. Vite uses a relative base and HashRouter avoids server-side route requirements. Future pushes deploy automatically.

## Before publishing
Add your GitHub profile and project URLs where available. Replace abstract project artwork with real screenshots if desired. Review the public CVs for personal information. No planned projects are listed as completed.
