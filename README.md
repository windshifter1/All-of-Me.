# Me. — All of Me.

Personal **Everything-About-Me** OS: a dark Obsidian bento board for memories, screenshots, daily pulse, projects, a macOS-style dock, and Spotlight capture (`⌘K` / `Ctrl+K`). Zero backend — everything lives in `localStorage`.

## Stack

- Next.js 15 (App Router) + TypeScript
- Tailwind CSS + Framer Motion + Lucide
- Static export (`output: 'export'`) for GitHub Pages
- PWA-ready (manifest, icons, Apple meta, service worker)

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build   # writes static site to ./out
npx serve out   # optional local preview of the export
```

## Modules

1. **Memories Canvas** — polaroid frames, lightbox, quick-add  
2. **Screenshot Stack** — fanned deck, cycle / pin  
3. **Daily Schedule & Pulse** — timeline + vibe / now playing / focus  
4. **Active Projects** — progress, tags, launch links  
5. **Floating Dock** — favorite tools  
6. **Spotlight** — filter, launch, capture memory / note / task  

Settings (⚙️): theme presets, Montage Chaos slider, typography & accents, module order, dock URLs, export / import JSON.

## GitHub Pages deploy

This repo is set up for **project pages** at:

`https://windshifter1.github.io/All-of-Me./`

### Option A — Actions (recommended)

1. Repo **Settings → Pages → Build and deployment → Source: GitHub Actions**
2. Merge to `main` (or run the **Deploy GitHub Pages** workflow manually)
3. The workflow builds with `GITHUB_PAGES=true` and `NEXT_PUBLIC_BASE_PATH=/All-of-Me.` then deploys `./out`

Workflow file: [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml)

### Option B — Publish `./out` manually

```bash
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/All-of-Me. npm run build
# Upload the contents of ./out to the gh-pages branch
# or point Pages at the /out folder if you commit it (not recommended)
```

`next.config.ts` enables `trailingSlash`, `basePath`, and `assetPrefix` when `GITHUB_PAGES=true` so assets resolve under `/All-of-Me./`.

## Data

- Storage key: `all-of-me:v1`
- Settings → **Export JSON** / **Import JSON** for full backup
- **Reset** restores seed placeholder data

## License

Personal project — use and fork freely.
