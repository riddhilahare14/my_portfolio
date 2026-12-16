import type { Project } from "../types";

// Details below are taken from the README of your AyuTrace_flutter_app repository.
export const ayutrace: Project = {
  slug: "ayutrace",
  name: "AyuTrace",
  tagline: "Collect. Track. Verify.",
  shortDescription:
    "A Flutter app for farmers and collectors that records harvest collection events with photos and GPS, and generates QR codes for supply-chain traceability.",
  detailedDescription:
    "AyuTrace is a Flutter mobile app built for farmers and collectors in an agricultural supply chain. It records collection events, captures location and photos, and generates a QR code for each collection so produce can be traced from farm to final destination.",
  status: "Completed",
  categories: ["mobile"],
  technologies: ["Flutter", "Dart", "Provider", "REST API", "JWT", "Cloudinary"],
  githubUrl: "https://github.com/riddhilahare14/AyuTrace_flutter_app",
  liveUrl: null,

  logo: "logo.png",
  // cover: "cover.png",
  screenshots: [],

  theme: { accent: "#3C8D2F", soft: "#E3F4DD", device: "phone" },

  problem: "", // ← optional: what problem does AyuTrace solve?
  solution: "",
  features: [
    "Secure login and registration with JWT authentication",
    "Create and track harvest collection events",
    "Camera integration for photo documentation",
    "Automatic GPS location capture",
    "Instant QR code generation for each collection",
    "Automatic data sync with the backend",
    "Secure token storage on the device",
  ],
  architecture: [
    { label: "Flutter app", detail: "Provider state management" },
    { label: "Photo + GPS capture" },
    { label: "REST API", detail: "JWT authentication" },
    { label: "QR code", detail: "for traceability" },
  ],
  challenges: [],
  contribution: [],
  draft: true,
};
