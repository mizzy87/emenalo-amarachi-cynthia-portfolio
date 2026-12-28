# Emenalo Amarachi Cynthia — Data Analyst Portfolio

A timeless, Swiss-editorial personal portfolio website designed for **Emenalo Amarachi Cynthia**, an aspiring Data Analyst.

**Live Site:** https://mizzy87.github.io/emenalo-amarachi-cynthia-portfolio/

## Design Direction & Image Architecture

- **Palette:** Classic monochrome black and white — Pure Black (`#000000`), Soft Black (`#171717`), White (`#FFFFFF`), Off White (`#F8F8F8`), Light Grey (`#EAEAEA`), and Medium Grey (`#777777`).
- **Typography:** Cormorant Garamond for display headings paired with Inter (tabular numerals) for body copy and analytical tables.
- **Dedicated Image Spaces (JPG, PNG, WebP):**
  - **Homepage Portrait:** ~40% right-hand editorial portrait frame mounted on Soft Black (`4:5` proportional crop).
  - **About Me Photograph:** Editorial two-column layout with a `3:4` portrait plate alongside the biography.
  - **Project Screenshots:** Dedicated `16:10` archival image spaces for Excel spreadsheet screenshots, SQL query screenshots, Power BI dashboards, and data visualization reports (both on Selected Work previews and multi-exhibit Study detail pages), preserving original proportions without distortion.
  - **Built-In Media Manager:** Upload, replace, or remove photographs and screenshots directly in the browser for instant preview, or place finalized files in [`public/images/`](./public/images/README.md) and link them in [`src/data/portfolio.js`](./src/data/portfolio.js).

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```
