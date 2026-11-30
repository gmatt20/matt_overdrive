import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Outfit } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  weight: ["400", "500"],
  display: "swap",
});

const description =
  "Software engineer building AI products end to end — voice agents, agentic systems, and shipped web applications. MSWE @ UC Irvine, seeking Summer 2027 software engineering internships.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Matthew Garcia — Software Engineer",
    template: "%s — Matthew Garcia",
  },
  description,
  applicationName: "Matthew Garcia",
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Matthew Garcia",
    "software engineer",
    "software engineering intern",
    "Summer 2027 internship",
    "AI engineer",
    "voice AI",
    "agentic systems",
    "UC Irvine",
    "full-stack engineer",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: site.url,
    siteName: site.name,
    title: "Matthew Garcia — Software Engineer",
    description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Matthew Garcia — Software Engineer",
    description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url,
  jobTitle: "Software Engineer",
  description,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Anaheim",
    addressRegion: "CA",
    addressCountry: "US",
  },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "University of California, Irvine" },
    {
      "@type": "CollegeOrUniversity",
      name: "University of California, Riverside",
    },
  ],
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jetbrains.variable} dark`}
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground antialiased">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
