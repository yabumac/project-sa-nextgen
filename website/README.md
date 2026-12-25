# Project SA: NextGen — Contributor Website

Static single-page contributor site built with **React 19, TypeScript, Vite, and Tailwind CSS v4**.

## Local Development

```bash
npm install
npm run dev
```

## Typecheck & Build

```bash
npm run typecheck
npm run build
npm run preview
```

## Vercel Deployment

1. Import `https://github.com/yabumac/project-sa-nextgen` into Vercel.
2. Set **Root Directory** to `website`.
3. Vercel detects Vite via `website/vercel.json` and deploys `website/dist/`.

## Updating Community Links

Update `LINKS.discord` in [`src/data/site.ts`](src/data/site.ts) once your Discord invite link is ready.
