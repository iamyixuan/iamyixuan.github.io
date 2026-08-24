# Personal Research Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the Jekyll/al-folio personal site with a modern Astro portfolio that presents research, current work, full publications, and a web CV with PDF download.

**Architecture:** An Astro static site owns all profile and research content in typed local files. A build-time BibTeX conversion produces the publication data, and GitHub Actions publishes the generated static output to GitHub Pages after a successful production build.

**Tech Stack:** Astro, TypeScript, CSS custom properties, Zod content validation, bibtex-parse-js, Vitest, GitHub Actions, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-08-24-personal-research-portfolio-design.md`

## Global Constraints

- Use Astro static output and TypeScript.
- Use a dark navy foundation, restrained teal accent, generous whitespace, and a technical contemporary visual system.
- Keep GitHub, LinkedIn, Google Scholar, and ORCID as outbound links; do not embed third-party profile widgets.
- Include current focus areas: energy-based models, generative modeling, and physics-informed learning.
- Render the complete locally stored publication record and retain a direct Google Scholar link.
- Provide a responsive web CV and the existing `Sun.Yixuan.pdf` download.
- Do not add CMS, authentication, analytics, comments, a blog migration, or live Scholar synchronization.
- Build must fail for invalid structured content or malformed publication input.

---

## File Structure

- Create: `package.json` — Astro scripts and dependencies.
- Create: `astro.config.mjs`, `tsconfig.json` — static build configuration.
- Create: `src/layouts/BaseLayout.astro` — document shell, metadata, navigation, and footer.
- Create: `src/styles/global.css` — tokens, responsive layout, typography, and shared components.
- Create: `src/content/config.ts` — Zod schemas for research, work, and CV collections.
- Create: `src/content/research/*.md`, `src/content/work/*.md`, `src/content/cv/*.md` — validated portfolio content.
- Create: `src/data/profile.ts` — identity, bio, focus areas, and outbound profile URLs.
- Create: `data/publications.bib` — complete Google Scholar BibTeX export.
- Create: `src/lib/publications.ts` — parse, normalize, sort, and group bibliography entries.
- Create: `src/lib/publications.test.ts` — parser and grouping unit tests.
- Create: `src/components/FocusArea.astro`, `ProjectCard.astro`, `PublicationList.astro`, `ProfileLinks.astro` — focused reusable UI components.
- Create: `src/pages/index.astro`, `src/pages/research.astro`, `src/pages/publications.astro`, `src/pages/cv.astro` — required routes.
- Create: `public/assets/cv/Sun.Yixuan.pdf` and `public/assets/images/profile_pic.jpeg` — retained user assets.
- Create: `.github/workflows/deploy.yml` — build and deploy workflow.
- Delete after route and asset parity are verified: Jekyll-specific root files, `_pages/`, `_news/`, `_projects/`, `_bibliography/`, `_config.yml`, and the former Jekyll deployment workflow.

### Task 1: Establish the Astro static-site foundation

**Files:**
- Create: `package.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/styles/global.css`
- Test: production build invoked by `npm run build`

**Interfaces:**
- Produces: an Astro static site that accepts page slots through `BaseLayout` props `title: string`, `description: string`, and `activePath: string`.
- Produces: `dist/` static output consumed by the deployment workflow.

- [ ] **Step 1: Create the package manifest and static Astro configuration**

```json
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "test": "vitest run"
  },
  "dependencies": {
    "@astrojs/sitemap": "latest",
    "astro": "latest",
    "bibtex-parse-js": "latest",
    "zod": "latest"
  },
  "devDependencies": {
    "typescript": "latest",
    "vitest": "latest"
  }
}
```

Configure `output: "static"`, `site: "https://iamyixuan.github.io"`, and the sitemap integration in `astro.config.mjs`.

- [ ] **Step 2: Implement the base layout and global design tokens**

Define `--color-background: #101827`, `--color-surface: #172235`, `--color-text: #f2f6ff`, and `--color-accent: #6de1c9` in `src/styles/global.css`. The layout must render the navigation labels Home, Research & Work, Publications, and CV, with the active route marked using `aria-current="page"`.

- [ ] **Step 3: Run the production build**

Run: `npm install && npm run build`

Expected: command exits 0 and creates `dist/index.html`.

- [ ] **Step 4: Commit the foundation**

```bash
git add package.json package-lock.json astro.config.mjs tsconfig.json src/layouts/BaseLayout.astro src/styles/global.css
git commit -m "feat: add Astro portfolio foundation"
```

### Task 2: Define validated portfolio content

**Files:**
- Create: `src/content/config.ts`
- Create: `src/data/profile.ts`
- Create: `src/content/research/energy-based-models.md`
- Create: `src/content/research/generative-modeling.md`
- Create: `src/content/research/physics-informed-learning.md`
- Create: `src/content/work/deephyper.md`
- Create: `src/content/cv/experience.md`
- Create: `src/content/cv/education.md`
- Test: production build invoked by `npm run build`

**Interfaces:**
- Produces: `research`, `work`, and `cv` Astro content collections.
- Produces: `profile` object with `name`, `role`, `summary`, `focusAreas`, and `links` fields used by all pages.

- [ ] **Step 1: Define failing invalid-content fixtures**

Create a temporary invalid research entry with no `summary` field and run:

```bash
npm run build
```

Expected: FAIL and report the missing `summary` front-matter field.

- [ ] **Step 2: Implement the collection schemas**

```ts
const research = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(40),
    order: z.number().int().nonnegative()
  })
});
```

Use analogous explicit schemas for work (`title`, `summary`, `status`, `order`, optional `codeUrl`, `paperUrl`, `demoUrl`) and CV (`section`, `title`, `organization`, `start`, optional `end`, and `order`).

- [ ] **Step 3: Add the approved profile, research, and CV content**

Set the profile role to “Postdoctoral Appointee, Argonne National Laboratory.” Add the approved focus areas verbatim and use the existing GitHub username `iamyixuan`, LinkedIn username `yixuan-sun-b62251139`, Scholar ID `1qUGa94AAAAJ`, and ORCID `0000-0003-1109-3380` to form profile links.

Extract each web-CV timeline entry from `public/assets/cv/Sun.Yixuan.pdf`; do not reuse `_data/cv.yml`, which contains template filler and inaccurate historical entries. Omit date of birth and any other unnecessary personal data. Store only confirmed education, appointments, open-source work, honors, and skills in the CV collection.

- [ ] **Step 4: Run the build with valid content**

Run: `npm run build`

Expected: PASS, with collection entries available to route pages.

- [ ] **Step 5: Commit the content model**

```bash
git add src/content src/data/profile.ts
git commit -m "feat: add validated portfolio content"
```

### Task 3: Build and verify the publication pipeline

**Files:**
- Create: `data/publications.bib`
- Create: `src/lib/publications.ts`
- Create: `src/lib/publications.test.ts`
- Create: `src/components/PublicationList.astro`
- Test: `src/lib/publications.test.ts`

**Interfaces:**
- Consumes: `data/publications.bib` in standard BibTeX.
- Produces: `parsePublications(bibtex: string): Publication[]`, where `Publication` contains `id`, `title`, `authors`, `venue`, `year`, `doi?`, `url?`, and `arxiv?`.
- Produces: `groupPublicationsByYear(publications: Publication[]): Map<number, Publication[]>`, sorted newest-first.

- [ ] **Step 1: Write the failing parser tests**

```ts
import { describe, expect, it } from "vitest";
import { groupPublicationsByYear, parsePublications } from "./publications";

const bib = "@article{sun2024, title={A paper}, author={Sun, Yixuan}, journal={Journal}, year={2024}, doi={10.1/example}}";

describe("parsePublications", () => {
  it("normalizes and sorts a BibTeX entry", () => {
    expect(parsePublications(bib)).toEqual([{
      id: "sun2024", title: "A paper", authors: "Sun, Yixuan",
      venue: "Journal", year: 2024, doi: "10.1/example"
    }]);
  });

  it("groups publications newest first", () => {
    const grouped = groupPublicationsByYear(parsePublications(bib));
    expect([...grouped.keys()]).toEqual([2024]);
  });
});
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm test -- src/lib/publications.test.ts`

Expected: FAIL because `./publications` does not exist.

- [ ] **Step 3: Implement the parser and grouping functions**

Use `bibtex-parse-js` to convert entries. Map `journal || booktitle || publisher || ""` into `venue`. Parse `year` with `Number.parseInt`; throw `new Error("Publication <id> has no valid year")` when it is not a four-digit integer. Sort by descending `year`, then ascending `title`.

- [ ] **Step 4: Replace the old sample bibliography with the complete Scholar export**

Export the public Google Scholar profile as BibTeX, save it to `data/publications.bib`, and remove the old Einstein placeholder entry. Run:

```bash
npm test -- src/lib/publications.test.ts && npm run build
```

Expected: PASS. Every exported entry appears in the generated publications data; malformed entries fail with their citation key in the message.

- [ ] **Step 5: Render accessible grouped publications**

`PublicationList.astro` must use an `h2` for each year and a semantic `ol` for entries. Render DOI as `https://doi.org/<doi>`, preserve direct `url` or `arxiv` links when present, and show a “Google Scholar” outbound link beside the page heading.

- [ ] **Step 6: Commit the publication pipeline**

```bash
git add data/publications.bib src/lib/publications.ts src/lib/publications.test.ts src/components/PublicationList.astro
git commit -m "feat: add complete publications pipeline"
```

### Task 4: Implement the portfolio routes and components

**Files:**
- Create: `src/components/FocusArea.astro`
- Create: `src/components/ProjectCard.astro`
- Create: `src/components/ProfileLinks.astro`
- Create: `src/pages/index.astro`
- Create: `src/pages/research.astro`
- Create: `src/pages/publications.astro`
- Create: `src/pages/cv.astro`
- Create: `public/assets/images/profile_pic.jpeg`
- Create: `public/assets/cv/Sun.Yixuan.pdf`
- Test: production build and static route checks

**Interfaces:**
- Consumes: content collections, `profile`, and `PublicationList`.
- Produces: `/`, `/research/`, `/publications/`, and `/cv/` routes.

- [ ] **Step 1: Add static route assertions**

After a successful build, run:

```bash
for file in dist/index.html dist/research/index.html dist/publications/index.html dist/cv/index.html; do test -f "$file"; done
```

Expected: FAIL before the routes are created.

- [ ] **Step 2: Implement the homepage**

Render the name, role, focused research statement, three focus-area cards, the newest three parsed publications, the newest three work entries, profile links, and a `/cv/` call to action. Use one `h1` and ordered heading levels.

- [ ] **Step 3: Implement research, publications, and CV pages**

Research must render all research entries plus all work cards. Publications must render the full grouped bibliography. CV must render chronological CV entries and include this exact download link:

```html
<a href="/assets/cv/Sun.Yixuan.pdf" download>Download CV (PDF)</a>
```

- [ ] **Step 4: Move the existing profile image and CV PDF**

Copy the existing Jekyll profile image and `Sun.Yixuan.pdf` into the specified `public/assets/` paths. Confirm both files are emitted under `dist/assets/` after the build.

- [ ] **Step 5: Run route and build verification**

Run:

```bash
npm run build
for file in dist/index.html dist/research/index.html dist/publications/index.html dist/cv/index.html; do test -f "$file"; done
```

Expected: PASS.

- [ ] **Step 6: Commit the portfolio routes**

```bash
git add src/components src/pages public/assets
git commit -m "feat: add research portfolio pages"
```

### Task 5: Deploy, remove the retired Jekyll site, and verify the published result

**Files:**
- Create: `.github/workflows/deploy.yml`
- Delete: Jekyll-only source and configuration listed in File Structure.
- Modify: `README.md` — replace template documentation with local Astro development and deployment commands.
- Test: GitHub Actions deployment workflow and live route checks.

**Interfaces:**
- Consumes: `npm ci` and `npm run build`.
- Produces: the `dist/` artifact deployed to GitHub Pages only after a successful build.

- [ ] **Step 1: Write the GitHub Pages workflow**

Use `actions/checkout@v4`, `actions/setup-node@v4` with Node 22 and `cache: npm`, then run `npm ci` and `npm run build`. Upload `./dist` with `actions/upload-pages-artifact@v3`, then deploy with `actions/deploy-pages@v4`. Configure `contents: read`, `pages: write`, and `id-token: write` permissions.

- [ ] **Step 2: Run the local production build before removing Jekyll**

Run: `npm ci && npm test && npm run build`

Expected: PASS.

- [ ] **Step 3: Remove retired Jekyll source only after asset parity is confirmed**

Remove `_config.yml`, Jekyll collections and layouts, Gemfiles, Jekyll Docker files, and the former workflow. Keep `CNAME` if it exists. Replace `README.md` with:

```md
# Yixuan Sun — research portfolio

## Local development
npm install
npm run dev

## Verification
npm test
npm run build

GitHub Actions deploys `dist/` to GitHub Pages after each successful push to `master`.
```

- [ ] **Step 4: Verify responsive and accessibility basics**

Use browser widths of 390px and 1440px. Confirm the navigation remains usable, focus indicators are visible, all images have meaningful `alt` text, and the CV download link works. Run:

```bash
npm run build
```

Expected: PASS.

- [ ] **Step 5: Commit the migration**

```bash
git add -A
git commit -m "feat: launch modern research portfolio"
```

- [ ] **Step 6: Verify deployment**

Push `master`, wait for the Pages workflow to succeed, then open `https://iamyixuan.github.io/`, `/research/`, `/publications/`, and `/cv/`. Confirm each returns the new portfolio page and no Jekyll page remains.
