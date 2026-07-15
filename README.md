# Anish Baniya — Portfolio

A recruiter-focused portfolio for a Software Engineer, built with Next.js App Router, React 19, TypeScript, Tailwind CSS, Motion, GSAP ScrollTrigger, Lenis, and React Three Fiber.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

Next.js generates standalone server output for the Cloudflare OpenNext adapter.

The production fallback URL is `https://portfolio.anishbaniya6.workers.dev`. Set `NEXT_PUBLIC_SITE_URL` only if the public domain changes later.

## Cloudflare deployment

This site deploys to Cloudflare Workers through the OpenNext adapter. In the
Cloudflare Workers Builds settings, use:

- Build command: leave blank (the deploy script performs the build)
- Deploy command: `npm run deploy`
- Root directory: `/`

The `deploy` script runs the OpenNext build and deployment in one process. Do not
use `opennextjs-cloudflare deploy` by itself: that command expects the generated
`.open-next` build artifacts to already exist in the same environment.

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

The production build is packaged by OpenNext for the Cloudflare Workers runtime.
