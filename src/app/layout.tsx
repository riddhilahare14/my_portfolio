import type { Metadata, Viewport } from "next";
import "@fontsource-variable/sora";
import "@fontsource-variable/inter";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/allura";
import "./globals.css";
import { profile } from "@content/profile/profile";
import { hasResume } from "@/lib/assets";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const description = `${profile.name} is a ${profile.role} from ${profile.location} focused on software engineering, backend and full-stack development. Explore projects, experience and contact details.`;

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: { default: `${profile.name} | ${profile.role} & Software Developer`, template: `%s | ${profile.name}` },
  description,
  authors: [{ name: profile.name }],
  openGraph: { type: "website", siteName: `${profile.name} Portfolio`, title: `${profile.name} | Portfolio`, description, locale: "en_IN" },
  twitter: { card: "summary_large_image", title: `${profile.name} | Portfolio`, description },
};
export const viewport: Viewport = { themeColor: "#F5F7FA" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-royal focus:px-5 focus:py-3 focus:text-white">Skip to content</a>
        <Navbar name={profile.name} resumeAvailable={hasResume()} resumeFileName={profile.resumeFileName} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
