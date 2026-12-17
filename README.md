# Ian-Spangler.github.io

Portfolio of Hyunwook (Ian) Park, built with [Astro](https://astro.build) and deployed to GitHub Pages.
Live at <https://ian-spangler.github.io>.

## Run locally

Requires Node.js 22 or newer.

```sh
npm install
npm run dev       # http://localhost:4321, reloads on save
npm run build     # production build into dist/
npm run preview   # serve dist/ to check the production build
```

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.

One-time setup: in the GitHub repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
You can also start a deploy by hand from the **Actions** tab ("Deploy to GitHub Pages" → *Run workflow*).

## Where content lives

Content is separate from layout. You should never need to edit `src/pages`, `src/components` or `src/styles` to add an entry.

| What | File |
|---|---|
| Projects (one file each) | `src/content/projects/*.md` |
| Experience | `src/data/experience.yaml` |
| Education | `src/data/education.yaml` |
| Certificates | `src/data/certificates.yaml` |
| Skills | `src/data/skills.yaml` |
| Volunteering | `src/data/volunteering.yaml` |
| Project images, diagrams | `src/assets/projects/`, `src/assets/diagrams/` |
| Resume, videos, favicon, social image | `public/` |

YAML entries appear on the page in the order they are written in the file. Every entry needs a unique `id`.
If a field is wrong or missing, `npm run build` fails and names the file and field (the schema is in `src/content.config.ts`).

## English and Korean

Every page exists in both languages. English is at `/`, Korean is under `/ko/`, and the button in the header
switches to the same page in the other language.

| What | English | Korean |
|---|---|---|
| Projects | `src/content/projects/<id>.md` | `src/content/projects/ko/<id>.md` (same file name) |
| Data | `src/data/<name>.yaml` | `src/data/ko/<name>.yaml` (same ids, same order) |
| Interface text (buttons, headings, captions) | `src/lib/i18n.ts`, `ui.en` | `src/lib/i18n.ts`, `ui.ko` |

When you add or change something, update both files. In a Korean project file, image paths need one more `../`
(for example `../../../assets/projects/my-photo.jpg`). The architecture diagrams and the resume PDF are English only.

## Add a project

1. Create `src/content/projects/<short-id>.md`. The file name becomes the URL: `/projects/<short-id>/`.
2. Fill in the front matter (copy an existing project as a starting point):

   ```yaml
   ---
   title: My Project
   shortTitle: Shorter card title    # optional, used on the home page if the title is long
   summary: One or two sentences shown on the card and in search results.
   category: personal-academic        # or: workplace
   org: Where it was done
   period: Jan – Mar 2027             # optional
   team: Team project · 4 people      # leave out for solo work
   status: done                       # or: upcoming
   order: 6                           # position on the home page
   tags: [ROS 2, Python]
   cover: ../../assets/projects/my-photo.jpg
   coverAlt: What the photo shows, for screen readers.
   youtube:
     - id: VIDEO_ID                   # from youtu.be/VIDEO_ID
       title: Demo run
       vertical: false                # true for Shorts
   links:
     - label: Code
       url: https://github.com/...
   ---
   ```

   On the home page, the project with the lowest `order` is shown as the large feature. Projects with a `cover` image
   become photo cards, and projects without one are listed as short text entries.
3. Write the body with only the sections that have real content, in this order:
   `## Problem`, `## System overview`, `## My role`, `## Approach`, `## Results`, `## What I learned`.
   For team projects, keep "What the team built" separate from "My role".
4. Optional fields: `gallery` (extra images with `src`, `alt`, `caption`), and `video` (a self-hosted MP4 in `public/media/` with a `poster` image and `caption`).
   Diagrams are SVG files placed in the body like an image: `![Describe the diagram](../../assets/diagrams/x.svg)`.

## Add a certificate

Add an entry to `src/data/certificates.yaml`:

```yaml
- id: short-unique-id
  title: Exact title as printed on the certificate
  issuer: Issuing organisation
  date: 1 Jan 2027
  credentialId: ABC-123                   # optional
  url: https://issuer.example/verify/...  # optional verification link
```

The site links to the issuer's verification page and doesn't host certificate images.

## Media rules

- Put raw files in `assets-inbox/`. It is git-ignored and must never be committed.
- Before adding an image to `src/assets/`, strip its metadata. Re-saving the pixels does this, e.g. with Python Pillow.
  Cover anything confidential with a flat patch.
- Videos: keep them short and compressed, remove the audio track, and strip metadata.
  Use `ffmpeg -i in.mp4 -an -map_metadata -1 -c:v libx264 -crf 26 -movflags +faststart out.mp4`.
  Prefer YouTube for anything long.
- Don't publish internship code, photos or video unless they have been cleared.
