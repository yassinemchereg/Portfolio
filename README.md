# Yassine Mchereg — Software Engineering Portfolio

A bilingual portfolio built with Next.js App Router, TypeScript, Tailwind CSS, Motion, and Lucide. English opens at `/en` and French at `/fr`. The previous preview route, `/night`, redirects to the English page.

## Run locally

Use Node.js 22 or later.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. To check a production build and serve it locally:

```sh
npm run build
npm run typecheck
npm start
```

## Customize

- Edit `data/profile.ts` for your headline, availability, skills, and contact information. Add both English and French strings to each localized field.
- Edit `data/projects.ts` for the internship timeline and project index. Each full-width card shows its architecture on the right. Edit `diagram.stages` for the layout and use `diagram.caption` to identify a proposed flow. Keep `implemented` for functionality verified in source and `planned` for work still in progress. Add `repo`, `demo`, and `screenshot` only when they are ready to share. Place screenshot files under `public` and include English and French alt text and dimensions in the data.
- Replace the PDFs in `public/resume/` to update the CV downloads. The locale-specific file paths are configured in `profile.contact.resume`.
- Omit an optional entry from `profile.contact` to hide its links.
- Edit the color tokens in `app/globals.css` to adjust the dark and light themes. The theme preference is stored on the visitor’s device.

## Deploy to Vercel

1. Push this project to your repository, then import it into Vercel as a Next.js project. If the portfolio lives inside a larger repository, set its folder as the Root Directory.
2. Use `npm ci` for installation and the default `next build` command. No database, API keys, or credentials are required.
3. If you use a custom domain, set `NEXT_PUBLIC_SITE_URL` to the full HTTPS origin and redeploy. Otherwise Vercel’s production hostname supplies the default. This controls canonical URLs and the social preview image.
4. Check the English and French routes and contact links at the production URL.

## Project sources

- [EDIK Platform](https://github.com/EDIK-PFA/EDIK-Platform) · Document listing, gateway, chat contract, infrastructure, and worker skeleton are described as implemented. Upload, indexing, hybrid retrieval, citations and document permissions are listed as planned.
- [CI/CD Observability Platform](https://github.com/yassinemchereg/CICD-Observability-Platform) · The public evaluation branch informed the service, data ownership, and idempotency descriptions.
- [Memora](https://github.com/yassinemchereg/Memora) · The public repository uses native Kotlin and a Python retrieval backend, so the portfolio follows that stack.
- [EMSI Connect](https://github.com/yassinemchereg/EMSI_Connect) · The portfolio describes the Flutter screens and package dependencies present in source. Internship case studies use the supplied descriptions and show no company code or internal screenshots.
