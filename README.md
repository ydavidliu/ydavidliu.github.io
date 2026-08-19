# David Yiyang Liu — Filmmaker Portfolio

Minimalist editorial portfolio website showcasing cinematography stills, narrative films, and video work.

## Run Locally

**Prerequisites:** Node.js (v18+)

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deploying to GitHub Pages

The site builds as a static export (`output: 'export'` in `next.config.ts`) and deploys automatically via [.github/workflows/deploy.yml](.github/workflows/deploy.yml) on every push to `main`.

One-time setup after pushing this repo to GitHub:

1. Go to the repo's **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` (or run the workflow manually from the **Actions** tab) — the site will be live at `https://<username>.github.io` (if the repo is named `<username>.github.io`) or `https://<username>.github.io/<repo-name>/` otherwise. The workflow detects which case applies and sets the base path automatically — no config changes needed either way.

To add a custom domain afterwards, add it under **Settings → Pages → Custom domain**; GitHub handles the DNS instructions and free SSL.