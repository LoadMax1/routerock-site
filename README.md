# RouteRock

Public website for [RouteRock](https://routerockhub.com/), construction hauling software for dump-truck fleets. The site is an Astro project. GitHub Pages serves the built `dist/` folder through the Actions workflow in `.github/workflows/pages.yml`.

Do not point Pages at the repository root. The root is source, not the site.

## Preview locally

```bash
npm ci
npm run build
npm run preview
```

`npm run dev` starts the dev server.

## Deploy

The workflow runs on `main` only. In the repository settings, Pages must use **GitHub Actions** as the source. `public/CNAME` keeps the custom domain `routerockhub.com`.

Merging this project while Pages is still set to “Deploy from a branch” / `main` / root will publish the source tree instead of the built site.

## Brand

Navy `#1F2A44`, orange `#F58220`, and neutral grays. Headings are self-hosted Montserrat. Body text is self-hosted Source Serif 4. Both are SIL Open Font License.

## Contact

Demo requests go to demo@routerockhub.com. Support is support@routerockhub.com.
