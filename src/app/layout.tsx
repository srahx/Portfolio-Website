import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { personalInfo } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const siteUrl = "https://sofiurrahaman.dev";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${personalInfo.name} | Software Engineer & AI/ML Developer`,
    template: `%s | ${personalInfo.name}`,
  },
  description: `${personalInfo.tagline} ${personalInfo.about}`,
  keywords: [
    "Sofiur Rahaman",
    "Software Engineer",
    "Full-Stack Developer",
    "AI/ML Engineer",
    "Machine Learning",
    "React",
    "Next.js",
    "Python",
    "Portfolio",
  ],
  authors: [{ name: personalInfo.name, url: siteUrl }],
  creator: personalInfo.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: personalInfo.name,
    title: `${personalInfo.name} | Software Engineer & AI/ML Developer`,
    description: personalInfo.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${personalInfo.name} | Software Engineer & AI/ML Developer`,
    description: personalInfo.tagline,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  jobTitle: "Software Engineer",
  description: personalInfo.about,
  url: siteUrl,
  sameAs: [personalInfo.github, personalInfo.linkedin],
  email: personalInfo.email,
  address: {
    "@type": "PostalAddress",
    addressCountry: personalInfo.location,
  },
  knowsAbout: [
    "Artificial Intelligence",
    "Machine Learning",
    "Full-Stack Development",
    "Cybersecurity",
    "Software Engineering",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen overflow-x-hidden font-sans antialiased bg-[#030712] text-gray-100 selection:bg-blue-500/30">
        <div className="fixed inset-0 z-50 pointer-events-none noise-overlay mix-blend-overlay opacity-[0.03]"></div>
        {children}
      </body>
    </html>
  );
}
