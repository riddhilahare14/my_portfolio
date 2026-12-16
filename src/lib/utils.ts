export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

const PALETTE = ["#1B3F9B", "#3B82C4", "#7E6FDB", "#2F9E8F", "#E0774A", "#C2417A", "#3C8D2F", "#B7791F"];
const ABBR: Record<string, string> = {
  "C++": "C++", C: "C", Java: "Jv", Python: "Py", JavaScript: "JS", SQL: "SQL",
  "Spring Boot": "Sb", "Spring Data JPA": "JPA", Hibernate: "Hb", "Node.js": "No", "Express.js": "Ex",
  "Prisma ORM": "Pr", "React.js": "Re", "Next.js": "Nx", "React Native": "RN", Flutter: "Fl",
  "Tailwind CSS": "Tw", PostgreSQL: "Pg", MySQL: "My", MongoDB: "Mg", Firebase: "Fb", AWS: "AWS",
  Git: "Git", Maven: "Mv", Postman: "Pm", Figma: "Fg", Photoshop: "Ps",
};

export function skillBadge(name: string) {
  const abbr = ABBR[name] ?? name.replace(/[^A-Za-z]/g, "").slice(0, 2);
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return { abbr, color: PALETTE[h % PALETTE.length] };
}

export const hostLabel = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
