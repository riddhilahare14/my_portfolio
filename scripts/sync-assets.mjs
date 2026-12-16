// Copies files from portfolio-content/ into public/ so Next.js can serve them.
// Runs automatically before `npm run dev` and `npm run build`. You never need to run it yourself.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const content = path.join(root, "portfolio-content");
const pub = path.join(root, "public");

const assetsFrom = path.join(content, "assets");
const assetsTo = path.join(pub, "content-assets");
fs.rmSync(assetsTo, { recursive: true, force: true });
if (fs.existsSync(assetsFrom)) {
  fs.cpSync(assetsFrom, assetsTo, {
    recursive: true,
    filter: (src) => !/README\.md$|\.gitkeep$/.test(src),
  });
}

const resumeFrom = path.join(content, "profile", "resume.pdf");
const resumeTo = path.join(pub, "resume.pdf");
fs.rmSync(resumeTo, { force: true });
if (fs.existsSync(resumeFrom)) fs.copyFileSync(resumeFrom, resumeTo);

console.log(
  `[sync-assets] assets copied; resume ${fs.existsSync(resumeFrom) ? "found" : "NOT found (add portfolio-content/profile/resume.pdf)"}`
);
