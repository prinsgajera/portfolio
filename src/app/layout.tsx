import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ParticleBackground from "@/components/ParticleBackground";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Prins Gajera | Senior Full Stack Developer & Architect",
  description:
    "Portfolio of Prins Gajera, a Senior Full Stack Developer specializing in scaling Node.js, Next.js, Cloud Architectures, and AI-powered products. With 3+ years of expertise.",
  keywords: [
    "Prins Gajera",
    "Full Stack Developer",
    "Node.js Developer",
    "React Developer",
    "Next.js Developer",
    "NestJS Developer",
    "Backend Developer",
    "Software Engineer",
    "AI Developer",
    "Cloud Engineer",
    "TypeScript Architect",
  ],
  authors: [{ name: "Prins Gajera" }],
  creator: "Prins Gajera",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://prinsgajera.dev", // Replace with final URL when available
    title: "Prins Gajera | Senior Full Stack Developer & Architect",
    description:
      "Building scalable web applications, custom CRM architectures, and AI-powered products. Discover portfolios, technical blogs, and contact details.",
    siteName: "Prins Gajera Portfolio",
    images: [
      {
        url: "https://prinsgajera.dev/og-image.jpg", // Placeholder URL for share preview
        width: 1200,
        height: 630,
        alt: "Prins Gajera Portfolio Overview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prins Gajera | Senior Full Stack Developer & Architect",
    description:
      "Building Scalable Web Applications, Cloud Solutions & AI-Powered Products.",
    images: ["https://prinsgajera.dev/og-image.jpg"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured SEO data schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Prins Gajera",
    jobTitle: "Senior Full Stack Developer",
    url: "https://prinsgajera.dev",
    sameAs: [
      "https://github.com", // Will link to standard placeholders or user profiles
      "https://linkedin.com",
    ],
    knowsAbout: [
      "Full Stack Development",
      "Next.js",
      "Node.js",
      "NestJS",
      "AWS",
      "Docker",
      "Artificial Intelligence",
      "Database Systems",
    ],
  };

  return (
    <html
      lang="en"
      className="font-sans h-full scroll-smooth"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#0B0B0F] text-zinc-100 overflow-x-hidden antialiased">
        <SmoothScroll />
        <ParticleBackground />
        <Header />
        <main className="flex-1 z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
