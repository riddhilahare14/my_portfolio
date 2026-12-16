# How to customize your portfolio (beginner-friendly guide)

You never need to touch React or the `src/` folder. **Everything personal lives in this folder: `portfolio-content/`.**

```
portfolio-content/
├── README.md                  ← this guide
├── profile/
│   ├── profile.ts             ← your name, email, links, bio, skills, highlight numbers
│   └── resume.pdf             ← your resume (replace this file)
├── projects/
│   ├── index.ts               ← the list of projects (register new ones here)
│   ├── pictocreds.ts          ← one file per project
│   ├── pictofest.ts
│   ├── skill-sync.ts
│   └── ayutrace.ts
├── experience/
│   └── experience.ts          ← internships, leadership, achievements
└── assets/                    ← images
    ├── profile/               ← your photo
    ├── projects/<project>/    ← logo, cover and screenshots/ for each project
    └── companies/             ← optional company logos
```

> **Editing tip:** open the project folder in **VS Code**. Edit text *between the quotes* only. Keep the commas and quotes. If you break something, the terminal shows the error with the file name and line number; undo the last change and try again.

---

## 0. Run the website on your computer (do this first)

1. Install **Node.js 20 or newer** from <https://nodejs.org> (choose "LTS").
2. Open a terminal **inside the project folder** (the one containing `package.json`).
   In VS Code: *Terminal → New Terminal*.
3. Install everything (only the first time):
   ```bash
   npm install
   ```
4. Start the site:
   ```bash
   npm run dev
   ```
5. Open <http://localhost:3000>. Text changes appear instantly when you save a file.
   **After adding or replacing image/PDF files, stop the server (Ctrl + C) and run `npm run dev` again** so the files get copied.

Other commands:

| Command | What it does |
|---------|--------------|
| `npm run build` | Makes the production version and checks for errors (run this before deploying) |
| `npm run start` | Serves the production version locally |
| `npm run lint` | Checks code quality |

---

## 1. Add or replace your resume

1. Export your resume as a PDF.
2. Name it exactly **`resume.pdf`**.
3. Put it at **`portfolio-content/profile/resume.pdf`** (replace the existing file).
4. Restart `npm run dev`.

Every "Resume" button (navbar, hero, footer, About page) uses this one file. The visitor downloads it as `Riddhi_Lahare_Resume.pdf` (change that name in `profile.ts` → `resumeFileName`).

If the file is missing, the buttons show a grey "Resume coming soon" instead of a broken link.

> ⚠️ The `resume.pdf` included in this project was **auto-generated from the details you gave me** so the button works. Replace it with your real resume.

---

## 2. Add project screenshots

Put images in the project's `screenshots` folder:

```
portfolio-content/assets/projects/pictocreds/screenshots/
    dashboard.png
    attendance.png
    member-details.png
```

Then either:

- **Do nothing else.** With `screenshots: [],` in `portfolio-content/projects/pictocreds.ts`, every image in the folder is shown automatically (alphabetical order; name files `01-…`, `02-…` to control the order), **or**
- **Pick the order yourself** in the project file:
  ```ts
  screenshots: ["dashboard.png", "attendance.png", "member-details.png"],
  ```

Optional extras in the same project folder (`portfolio-content/assets/projects/pictocreds/`):

- `cover.png` + `cover: "cover.png",` in the project file → the image used on project cards (16:10, 1600 × 1000 px). If you skip it, the first screenshot is used.
- `logo.png` + `logo: "logo.png",` → logo badge on the card (shown on the illustrated placeholder).

Sizes: phone screenshots 1080 × 1920 (9:16), website screenshots 1600 × 1000 (16:10). Formats: png, jpg, webp. Keep each file under ~500 KB.
Every project folder has its own `README.md` with the same instructions.

With no images, a themed illustration is shown on cards and "Screenshots coming soon" on the case-study page (while running locally, that box also shows you the exact folder to use).

**Where to get real screenshots:** run your apps and take screenshots, or use the Play Store listing for PictoCreds (<https://play.google.com/store/apps/details?id=com.pictoreal.pictocreds>) and your live site <https://pictofest.in>.
I used the logos from your Pictofest, Skill Sync and AyuTrace repositories. PictoCreds has no logo file yet: add one as `logo.png` if you like.

---

## 3. Add GitHub repository links

Open the project file and replace `null` with the link in quotes:

`portfolio-content/projects/pictocreds.ts`
```ts
githubUrl: "https://github.com/YOUR-USERNAME/YOUR-REPO",
```

Already filled: Pictofest, Skill Sync and AyuTrace (from the links you shared). **PictoCreds is still `null`**, so its GitHub button is hidden until you add one.
The same applies to `liveUrl` (a website/demo) and `playStoreUrl`.

Your GitHub username and profile link live in `portfolio-content/profile/profile.ts`:
```ts
github: { username: "riddhilahare14", url: "https://github.com/riddhilahare14", showActivity: true, featuredRepos: [] },
```
- The home page's **GitHub Activity** section loads your public repos (and contribution calendar) automatically. If GitHub can't be reached, the site shows a clean fallback with your profile link; nothing breaks.
- To choose which repos appear: `featuredRepos: ["repo-one", "repo-two"]`.
- To turn the live data off: `showActivity: false`.
- Optional: put `GITHUB_TOKEN=...` in `.env.local` to avoid rate limits. It stays on the server and is never sent to visitors.

---

## 4. Update project descriptions

Open the project's file, e.g. `portfolio-content/projects/skill-sync.ts`. Every field is plain text:

| Field | What it controls |
|-------|------------------|
| `name`, `tagline` | Title and the line under it |
| `shortDescription` | Text on project cards (1–2 sentences) |
| `detailedDescription` | "Overview" on the case-study page |
| `status` | Small label, e.g. `"Live"`, `"On Google Play"`, `"In progress"` |
| `categories` | Filters: `"web"`, `"mobile"`, `"backend"`, `"other"` (can use several) |
| `technologies` | The technology tags |
| `features` | The "Key features" list |
| `problem`, `solution` | Optional two-column section |
| `architecture` | The flow diagram boxes (left to right) |
| `challenges` | `{ title, solution }` pairs |
| `contribution` | Bullet list of what **you** did |
| `stats` | Big numbers in the page header |
| `theme` | Colors/device of the illustrated placeholder |

**Honesty rule built into the site:** any section that is empty (`""` or `[]`) is **hidden** on the case-study page. Nothing fake is ever shown. To add a section, just fill it in:

```ts
problem: "Club attendance was tracked in spreadsheets, which was slow and error-prone.",
challenges: [
  { title: "Keeping 400+ members in sync", solution: "Used Firebase real-time updates so …" },
],
contribution: ["Built the Flutter UI", "Designed the REST API"],
```

> **Skill Sync and AyuTrace are marked `draft: true`.** I filled them from your repositories (AyuTrace from its README; Skill Sync from its folder names and dependencies), so **please read them and correct anything that is not exactly right.** Remove the `draft: true` line when you're happy.

---

## 5. Add another project

1. Copy `portfolio-content/projects/pictofest.ts` to `portfolio-content/projects/my-new-app.ts`.
2. Change the contents. Set a unique `slug`, e.g. `slug: "my-new-app"` (this becomes the web address `/projects/my-new-app`) and rename the variable on the first line: `export const myNewApp: Project = {`.
3. Create the image folder: `portfolio-content/assets/projects/my-new-app/screenshots/` (the folder name must equal the slug).
4. Register it in **`portfolio-content/projects/index.ts`**:
   ```ts
   import { myNewApp } from "./my-new-app";
   export const projects: Project[] = [pictocreds, pictofest, skillSync, ayutrace, myNewApp];
   ```
   It now appears on the Projects page, with its own case study and in the sitemap. To also put it in the home page's "Featured" grid, add its slug to `featuredSlugs` in the same file.

---

## 6. Change your LinkedIn, email or other links

Open **`portfolio-content/profile/profile.ts`**:

```ts
email: "lahare.riddhi14@gmail.com",
linkedin: "https://linkedin.com/in/riddhi-lahare",
github: { username: "riddhilahare14", url: "https://github.com/riddhilahare14", ... },
otherSocials: [{ label: "Instagram", url: "https://instagram.com/yourname" }],
```

The same file controls your bio, hero text, highlight numbers, education, skills (`skills`) and the "Currently exploring" list (`exploring`).
Your phone number is intentionally not used anywhere on the site.
Experience, leadership and achievements are in `portfolio-content/experience/experience.ts`.

---

## 7. Add your profile picture

1. Save a portrait photo as `portfolio-content/assets/profile/profile.jpg` (about 800 × 1000 px, under 500 KB).
2. Restart `npm run dev`.

It appears in the arched frame on the home page and the About page. For a different file name, change `profilePicture` in `profile.ts`. See `assets/profile/README.md`.

---

## 8. Contact form (optional email setup)

The form validates input in the browser. It sends mail through **Resend** (free tier) only when configured, and **never pretends** a message was sent.

1. Create a free account at <https://resend.com> and make an API key.
2. Copy `.env.example` to `.env.local` and fill in `RESEND_API_KEY=...`.
3. Restart `npm run dev`.

Until then, visitors see a clear note and your email address. With Resend's test sender (`onboarding@resend.dev`) mail can only be delivered to the address you signed up with; to send to other addresses, verify your own domain in Resend and set `CONTACT_FROM`.

---

## 9. Put it online (Vercel, free)

1. Push the project to a GitHub repository (`git init`, commit, push).
2. Go to <https://vercel.com> → **Add New → Project** → import the repository → **Deploy** (no settings needed).
3. After the first deploy, open *Project → Settings → Environment Variables* and add `NEXT_PUBLIC_SITE_URL` (your Vercel address, e.g. `https://riddhi.vercel.app`) and, if you want the contact form, `RESEND_API_KEY`. Then redeploy.

Every time you edit files and push to GitHub, Vercel updates the site automatically.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| New image not showing | Restart `npm run dev`; check the folder name equals the project `slug` and the file name matches exactly (case-sensitive) |
| "Resume coming soon" appears | The file must be exactly `portfolio-content/profile/resume.pdf`; restart the server |
| Red error after editing a `.ts` file | A quote, comma or bracket is missing near the line number shown; undo the last edit |
| `npm install` fails | Update Node.js to version 20 or newer |
| Port 3000 busy | `npm run dev -- -p 3001` |
