# Anish Baniya — Portfolio

A recruiter-focused portfolio for a Senior .NET Backend Engineer, built with Next.js App Router, React 19, TypeScript, Tailwind CSS, Motion, GSAP ScrollTrigger, Lenis, and React Three Fiber.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Next.js generates the static site in `out/`. The build then mirrors it to `dist/` so the existing Cloudflare Pages output-directory configuration continues to work.

The production fallback URL is `https://portfolio.anishbaniya6.workers.dev`. Set `NEXT_PUBLIC_SITE_URL` only if the public domain changes later.

## Cloudflare deployment

This site is a static Next.js export, so it does not use the OpenNext Workers
adapter. In Cloudflare Pages, use these build settings:

- Framework preset: `Next.js (Static HTML Export)`
- Build command: `npm run build`
- Build output directory: `dist`
- Root directory: `/`

Do not use `npx opennextjs-cloudflare build` for this repository. That command
targets a Workers/OpenNext deployment and is not needed for a static export.
If the Pages project was created with the regular `Next.js` preset, change it to
`Next.js (Static HTML Export)` and redeploy.

## Updating CV content

All recruiter-facing facts live in [`app/content.ts`](app/content.ts):

- `profile` contains contact links and the resume path.
- `roles` contains employers, dates, summaries, and every experience bullet.
- `projects` contains each case study's architecture, outcome, contributions, and stack.
- `skillGroups` and `principles` control the technical-range cards.

Edit those arrays to update content without touching animation or Three.js code. Keep claims and metrics aligned with the source CV. Replace the PDF in `public/Anish_Baniya_Dotnet_Developer.pdf` while keeping the filename, or update `profile.resume` if the name changes.

## Interaction architecture

- `components/three/` owns the lazy-loaded systems-to-AI scene and mobile fallback.
- `components/ui/` contains reusable interaction primitives such as the theme switch and magnetic links.
- `components/SmoothExperience.tsx` coordinates Lenis, GSAP reveals, and the scroll value consumed by the 3D camera.
- `components/ProjectCaseStudy.tsx` owns expandable, cursor-responsive project cards.

The build is a static export and remains compatible with the existing Cloudflare deployment. No Vercel-specific runtime features are required.
