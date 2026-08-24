# Personal research portfolio redesign

## Goal
Replace the existing al-folio/Jekyll site with a modern, clean Astro static site for a broad technical audience. The site will foreground Yixuan Sun's research, current work, selected open-source activity, complete publication record, and CV.

## Audience and visual direction
The primary audience includes academic collaborators, hiring committees, and technical or industry readers. The visual language is technical and contemporary: dark navy foundations, restrained teal accents, strong typographic hierarchy, generous whitespace, and no decorative third-party widgets.

## Information architecture
- **Home:** research statement, three current-focus areas (energy-based models, generative modeling, and physics-informed learning), selected publications, selected work, and profile links.
- **Research & Work:** concise research-direction sections and project cards with status, description, and optional paper, code, and demo links.
- **Publications:** complete locally stored bibliography, with filters and direct links where available. Google Scholar remains a visible outbound reference.
- **CV:** responsive web CV plus a prominent download for the canonical PDF.

## Technical architecture
- Astro with TypeScript and static output, deployed through GitHub Pages.
- Content collections validate profile, research, work, and CV entries during the build.
- A local BibTeX bibliography powers the publications listing. This is imported and maintained in the repository rather than embedded from Google Scholar.
- Static assets include the profile image and CV PDF.
- GitHub, LinkedIn, Google Scholar, and ORCID are standard outbound links.

## Content flow
1. Repository content files define the profile, current research areas, work cards, CV timeline, and bibliography.
2. Astro validates and renders that content into responsive static pages.
3. GitHub Actions runs the production build and deploys only on success to GitHub Pages.

## Reliability and verification
- Invalid structured content or BibTeX stops the build with a useful error.
- No third-party embeds are required for core content.
- Verification includes the production build, route checks, mobile and desktop visual review, and GitHub Pages workflow confirmation.

## Scope boundaries
- No CMS, authentication, blog migration, analytics, comments, or live Scholar synchronization in this redesign.
- Existing public-profile links are retained and refreshed.
