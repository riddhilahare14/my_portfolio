// ─────────────────────────────────────────────────────────────
//  PROJECT INDEX — the list of projects shown on the website.
//
//  To add a new project:
//   1. Copy any file in this folder (e.g. pictofest.ts) and rename it, e.g. my-app.ts
//   2. Change the contents (and the `slug`, which becomes the web address)
//   3. Import it below and add it to the `projects` list.
//   4. Make a folder portfolio-content/assets/projects/<slug>/screenshots/
// ─────────────────────────────────────────────────────────────
import type { Project } from "../types";
import { pictocreds } from "./pictocreds";
import { pictofest } from "./pictofest";
import { skillSync } from "./skill-sync";
import { ayutrace } from "./ayutrace";

export const projects: Project[] = [pictocreds, pictofest, skillSync, ayutrace];

// Which projects appear in "Featured Projects" on the home page (by slug).
export const featuredSlugs: string[] = ["pictocreds", "pictofest", "skill-sync", "ayutrace"];
