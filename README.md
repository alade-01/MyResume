# Responsive Portfolio Website

Personal portfolio and integrated resume website built with HTML, SCSS, TypeScript, Vite and Swiper. Includes skills, qualifications, services, project carousel, contact form and downloadable resume.

## Development

Use Node.js 22 LTS and npm.

```sh
npm ci
npm run dev
```

## Production

```sh
npm run build
npm run serve
```

Deploy the entire `dist/` directory, including `myResumeCv/index.html`. The relative Vite base supports subdirectory hosting.

## Structure

- `index.html`: portfolio page
- `res/ts/`: modular portfolio logic
- `res/scss/`: portfolio styling
- `res/img/`, `res/pdf/`: portfolio assets
- `myResumeCv/`: resume page, styles, assets and PDF export
- `vite.config.mjs`: two-page build

The contact form retains the original EmailJS public configuration. Configure allowed origins, abuse protection and quotas in EmailJS before publishing. The resume page retains its existing bundled PDF library, loaded only on export. Review its version and update it separately if needed.

## Verification

TypeScript checks on the four DOM modules and JavaScript syntax checks passed. Full Vite build and browser tests were not possible because the npm cache lacked required packages and the original archive contained macOS-only native dependencies. After installing dependencies, test both pages, carousel, mobile navigation, theme persistence, PDF export and contact delivery.

![Portfolio preview](imgReadme.svg)
