# ary3ndra.github.io

Personal portfolio built with [Astro](https://astro.build) and deployed to GitHub Pages.

Live: https://ary3ndra.github.io

## Edit your content

Almost everything lives in one file: `src/data/profile.ts`. Change the text there, push to `main`, and the site redeploys in about a minute. Search for `TODO` to find the placeholders.

## Run it on your machine

Needs Node.js 22 or newer.

```bash
npm install
npm run dev      # http://localhost:4321, reloads as you edit
npm run build    # writes the static site to dist/
```

## Layout

| Path | What it is |
|------|-----------|
| `src/data/profile.ts` | Your name, about text, skills, projects, experience |
| `src/pages/` | One file per URL: `index.astro` is `/`, `projects.astro` is `/projects/` |
| `src/layouts/Base.astro` | The HTML shell shared by every page |
| `src/components/` | Header, footer, project card |
| `src/styles/global.css` | Colours, fonts, spacing (light and dark mode) |
| `public/` | Files served as-is: favicon, later `resume.pdf` and `CNAME` |
| `.github/workflows/deploy.yml` | Builds and deploys on every push to `main` |

## Custom domain later

1. Add `public/CNAME` containing `aryendra.dev`.
2. Set `site` in `astro.config.mjs` to `https://aryendra.dev`.
3. Point the domain's DNS at GitHub Pages and set the domain under Settings → Pages.
