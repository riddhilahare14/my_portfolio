# Pictofest — images

Browser screenshots (landscape) of pages on https://pictofest.in plus a couple of phone-size shots.

## What to add

| What | Where | Size / ratio | Formats |
|------|-------|--------------|---------|
| Screenshots (3–8 recommended) | `screenshots/` | Phone: 1080 × 1920 (9:16) · Browser: 1600 × 1000 (16:10) | png, jpg, webp |
| Cover image (optional, used on cards) | this folder, e.g. `cover.png` | 1600 × 1000 (16:10) | png, jpg, webp |
| Logo (optional) | this folder, e.g. `logo.png` | about 600 px wide, transparent background | png, svg, webp |

Keep each file under ~500 KB for a fast site.

## How to show them

**Easiest:** copy your screenshots into the `screenshots/` folder. Leave `screenshots: []` in
`portfolio-content/projects/pictofest.ts` and every image in the folder appears automatically (sorted by file name — name them `01-home.png`, `02-details.png` to control the order).

**Choose the order yourself:** list the file names in `portfolio-content/projects/pictofest.ts`:

```ts
screenshots: ["dashboard.png", "attendance.png", "member-details.png"],
```

**Cover image:** add `cover: "cover.png",` in the same file. If you don't, the first screenshot is used. With no images at all, an illustrated placeholder is shown.

After adding files, restart `npm run dev` (the images are copied when it starts).
