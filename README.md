# David Yiyang Liu — Filmmaker & Researcher Portfolio

Portfolio website for David Yiyang Liu, combining filmmaking work with research in narrative theory, natural language processing, and large language models. The landing page links the two sections; the filmmaker and researcher pages can also be opened directly.

## Routes

- `/` — animated landing page connecting the filmmaker and researcher portfolios.
- `/filmmaker` — film stills, filmography, video links, biography, and contact information.
- `/researcher` — publications, MPhil thesis, ongoing work, recognition, experience, and contact information.

Film projects are defined in `lib/data.ts` and their stills are discovered from `public/david-liu-cinematography-stills/` at build time. Research content is defined in `lib/publications-data.ts`.

## Run Locally

**Prerequisites:** Node.js 20+ and npm

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Media workflow

The static export serves files from `public/` without Next.js image optimization. After adding or replacing JPEGs in `public/david-liu-cinematography-stills/` or `public/researcher/`, optimize them before building:

```bash
node scripts/optimize-images.mjs
```

The script caps JPEGs at 2000px wide and applies compression in place. It does not process PNG, WebP, or video files.

To check the codebase locally, run:

```bash
npm run lint
npm run build
```

## Deploying to GitHub Pages

The site builds as a static export (`output: 'export'` in `next.config.ts`) and deploys automatically via [.github/workflows/deploy.yml](.github/workflows/deploy.yml) on every push to `main`.

One-time setup after pushing this repo to GitHub:

1. Go to the repo's **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab) — the site will be live at `https://<username>.github.io` if the repository is named `<username>.github.io`, or at `https://<username>.github.io/<repo-name>/` otherwise. The workflow detects which case applies and sets the base path automatically; no config changes are needed either way.

To add a custom domain afterwards, add it under **Settings → Pages → Custom domain**; GitHub handles the DNS instructions and free SSL.