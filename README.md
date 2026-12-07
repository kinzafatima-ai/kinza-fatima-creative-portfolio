# Kinza Fatima — Creative Portfolio

A hand-built static site: plain HTML, CSS and a little vanilla JavaScript. There is no build step and nothing to install.

```
index.html          the whole page
css/styles.css      all styles (design tokens at the top)
js/main.js          menu, project modal, portal transition, scroll effects
assets/design/      graphic design work
assets/posters/     video thumbnails
assets/tool-logos/  toolkit icons
assets/videos/      (create this) local MP4 files, if you don't use YouTube/Vimeo
assets/og-image.jpg the image shown when the link is shared
vercel.json         cache headers for /assets
```

## Preview locally

Run a small local server from this folder, then open http://localhost:8000.

```bash
python3 -m http.server 8000
```

Or, with Node installed:

```bash
npx serve .
```

You can also open `index.html` directly in a browser, but a local server is closer to how Vercel serves the site.

## Deploy on Vercel

1. Push this folder to a GitHub repository. `index.html` must be at the repository root.
2. On vercel.com, choose **Add New → Project** and import the repository.
3. Set **Framework Preset** to **Other**. Leave **Build Command** and **Output Directory** empty.
4. Click **Deploy**.
5. Once you know the live address, replace `YOUR-DOMAIN.vercel.app` in `index.html` (it appears 3 times: `og:url`, `og:image`, `twitter:image`), commit, and push. Vercel redeploys on every push.

Vercel runs on Linux, so file names are **case-sensitive**. Keep new file names lowercase-kebab-case (`my-new-poster.jpg`) with no spaces.

## Adding the videos

None of the 20 video files are in this folder yet. Each video card looks for its clip in one of two places.

### Option A: YouTube or Vimeo (recommended)

Upload the clip and find its project in `index.html`, then fill in `data-embed`:

```html
<button class="project-open" … data-embed="https://www.youtube.com/embed/VIDEO_ID">
<!-- or -->
<button class="project-open" … data-embed="https://player.vimeo.com/video/VIDEO_ID">
```

This keeps the repository small and gives visitors adaptive streaming.

### Option B: Local MP4 files

Create `assets/videos/` and save each clip under the name below. Use H.264 MP4, ideally under about 10 MB each. GitHub rejects any file over 100 MB and warns above 50 MB.

| Original file       | Save as                          |
| ------------------- | -------------------------------- |
| `Koffia.mp4`        | `assets/videos/koffia.mp4`        |
| `baking .mp4`       | `assets/videos/baking.mp4`        |
| `EID 1.mp4`         | `assets/videos/eid-1.mp4`         |
| `EID 2.mp4`         | `assets/videos/eid-2.mp4`         |
| `EID 3.mp4`         | `assets/videos/eid-3.mp4`         |
| `Ramdan 1.mp4`      | `assets/videos/ramdan-1.mp4`      |
| `Ramdan 2.mp4`      | `assets/videos/ramdan-2.mp4`      |
| `lipgloss ad 1.mp4` | `assets/videos/lipgloss-ad-1.mp4` |
| `lipgloss ad 2.mp4` | `assets/videos/lipgloss-ad-2.mp4` |
| `product video.mp4` | `assets/videos/product-video.mp4` |
| `clothing ad.mp4`   | `assets/videos/clothing-ad.mp4`   |
| `clothing shoot.mp4`| `assets/videos/clothing-shoot.mp4`|
| `libraglam.mp4`     | `assets/videos/libraglam.mp4`     |
| `Gym Fit.mp4`       | `assets/videos/gym-fit.mp4`       |
| `story telling.mp4` | `assets/videos/story-telling.mp4` |
| `Umrah.mp4`         | `assets/videos/umrah.mp4`         |
| `Hajj.mp4`          | `assets/videos/hajj.mp4`          |
| `Auckland .mp4`     | `assets/videos/auckland.mp4`      |
| `cities.mp4`        | `assets/videos/cities.mp4`        |
| `wedding card.mp4`  | `assets/videos/wedding-card.mp4`  |

Until a clip exists, its card shows the poster and a note explaining where the file goes.

## Adding or editing a project

Projects are plain HTML inside `#videoGallery` and `#designGallery` in `index.html`. To add one, copy an existing `<article class="project">…</article>` block into the right group and change:

- the image `src`, `alt`, `width` and `height` (the image's real pixel size)
- the `<small>` category and the title text
- the button's `data-title` and `data-src` (plus `data-poster`, `data-ratio` and `data-embed` for videos; `data-ratio` is `0.5625` for vertical 9:16 clips and `1.7778` for 16:9)

Then update the count line under the group heading ("3 design projects").

## Styling

The colours, fonts, label sizes and spacing are CSS custom properties at the top of `css/styles.css` (`:root`). Change them there and the whole site follows. The stylesheet is mobile-first and split into numbered sections.

## Performance note

Most images in `assets/design/` are 1–3 MB PNGs (about 33 MB in total), but they're shown as small thumbnails. Exporting about 800 px wide WebP/JPEG thumbnails, and keeping the originals for the full-size view, would make the design gallery load much faster on phones.
