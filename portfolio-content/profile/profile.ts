import type { Profile } from "../types";

// ─────────────────────────────────────────────────────────────
//  YOUR PERSONAL DETAILS — edit the text between the quotes.
// ─────────────────────────────────────────────────────────────
export const profile: Profile = {
  name: "Riddhi Lahare",
  firstName: "Riddhi",
  role: "Computer Engineer",
  location: "Pune, India",

  // Your public email (this is also where the contact form sends messages).
  // Your phone number is intentionally NOT used anywhere on the site.
  email: "lahare.riddhi14@gmail.com",

  // Your live website address. After deploying, either put it here or set NEXT_PUBLIC_SITE_URL.
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  // ── Home page hero ──
  heroTitle: "Building ideas into real-world software.",
  heroIntro:
    "Hi, I'm Riddhi. A Computer Engineer who enjoys building products, solving engineering problems, and turning ideas into working applications.",
  focus: ["Software Engineering", "Backend Development", "Full-stack Development"],
  status: "Previously Technology Intern at Barclays",

  // ── Short bio (home page card) and longer bio (About page) ──
  aboutShort:
    "Computer Engineering student at PICT, Pune. I like backend systems, full-stack products, and the satisfying moment when an idea starts working.",
  aboutLong:
    "I'm a Computer Engineering student at SCTR's Pune Institute of Computer Technology (PICT). I'm interested in software engineering, backend and full-stack development, and system design, and I like building software that people actually use — from a club-management app used by 400+ members to a festival platform used by 2,500+ visitors.",

  // ── Profile picture ──
  // Put a photo at portfolio-content/assets/profile/profile.jpg (or .png/.webp) and write its filename here.
  // Until the file exists, a friendly illustrated placeholder is shown.
  profilePicture: "profile.png",

  // ── Resume ──
  // The file itself lives at portfolio-content/profile/resume.pdf. This is just the name visitors will get.
  resumeFileName: "Riddhi_Lahare_Resume.pdf",

  // ── Links ──
  github: {
    username: "riddhilahare14",
    url: "https://github.com/riddhilahare14",
    // Set to false to hide the live GitHub activity section's data and show only links.
    showActivity: true,
    // Optional: exact names of your public repos to feature in "Selected repositories".
    // Leave empty [] to show your most recently updated repos automatically.
    featuredRepos: [],
  },
  linkedin: "https://linkedin.com/in/riddhi-lahare",
  // Add more like: { label: "Instagram", url: "https://instagram.com/yourname" }
  otherSocials: [],

  // ── Bento highlight numbers on the home page ──
  highlights: [
    { value: "9.88", label: "CGPA", detail: "B.E. Computer Engineering, PICT" },
    { value: "400+", label: "PictoCreds members", detail: "Attendance & contribution tracking" },
    { value: "2,500+", label: "Pictofest users", detail: "Annual art festival platform" },
    { value: "100+", label: "team members led", detail: "Technical Head, Pictoreal Vol. 28" },
    { value: "Barclays", label: "Technology Intern", detail: "June – August 2026" },
  ],

  education: {
    degree: "Bachelor of Engineering, Computer Engineering",
    school: "SCTR's Pune Institute of Computer Technology (PICT), Pune",
    scores: [
      { label: "CGPA", value: "9.88" },
      { label: "12th", value: "89.5%" },
      { label: "10th", value: "99.0%" },
    ],
  },

  interests: [
    "Software Engineering",
    "Backend Development",
    "Full-stack Development",
    "System Design",
    "Building practical software products",
  ],

  // ── "Currently exploring" card ──
  exploring: ["Backend Engineering", "System Design", "Software Architecture", "Building Useful Products"],

  languageLearning: "I'm learning Japanese and have reached JLPT N5.",

  // ── Technical toolkit (groups and items are fully editable) ──
  skills: {
    Languages: ["Java", "C++", "C", "Python", "JavaScript", "SQL"],
    Backend: ["Spring Boot", "Spring Data JPA", "Hibernate", "Node.js", "Express.js", "Prisma ORM"],
    "Frontend & Mobile": ["React.js", "Next.js", "React Native", "Flutter", "Tailwind CSS"],
    "Databases & Cloud": ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "AWS"],
    "Development Tools": ["Git", "Maven", "Postman", "Figma", "Photoshop"],
  },
};
