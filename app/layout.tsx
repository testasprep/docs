import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090d16" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://testasprepdocs.vercel.app"),
  title: "TestAS Exam Free Prep for German University Admission: The Complete TestAS Mastery Guide",
  description:
    "Official publication-grade SaaS documentation for TestAS Mastery: Digital TestAS Core & 6 Subject Modules (Engineering, Medicine, Life Sciences, Economics, Humanities, MIN), Bavarian Formula Grade Converter, 32-Book Encrypted Library, AI Tutor, Exam Simulator, and Platform Architecture.",
  keywords: [
    "TestAS Exam Prep",
    "Digital TestAS 2026",
    "TestAS Mastery",
    "German University Admission",
    "Latin Square TestAS",
    "Figure Sequences TestAS",
    "TestAS Engineering Lab",
    "TestAS Medicine Lab",
    "TestAS Life Sciences",
    "TestAS MIN Module",
    "TestAS Economics Module",
    "TestAS Humanities Module",
    "Bavarian Formula Grade Converter",
    "TestDAF German Prep",
    "TestAS User History",
    "TestAS Exam Simulator",
    "TestAS Telegram Channel",
    "TestAS Free Preparation",
  ],
  authors: [{ name: "TestAS Mastery Academic & Engineering Team" }],
  alternates: {
    canonical: "https://testasprepdocs.vercel.app/",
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
  verification: {
    google: "PeH1E27I1jfbs8x9ORupiu9rOpVcUaYEAzaKX_dz0zU",
  },
  other: {
    "google-adsense-account": "ca-pub-8423250547987564",
  },
  openGraph: {
    title: "TestAS Exam Free Prep: The Complete TestAS Mastery Guide",
    description:
      "Official SaaS documentation covering Digital TestAS Core & 6 Subject Modules, Bavarian Formula Grade Converter, 32-book AES-256 library, AI neural tutor, and exam simulator.",
    url: "https://testasprepdocs.vercel.app/",
    siteName: "TestAS Mastery Official Documentation",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/testas_hero_banner.jpg",
        width: 1200,
        height: 630,
        alt: "TestAS Mastery Official Documentation Portal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TestAS Mastery — Official Documentation & Exam Reference",
    description:
      "Complete Digital TestAS preparation guide, 6 subject modules, Bavarian Formula converter, AI tutor, and platform architecture.",
    images: ["/images/testas_hero_banner.jpg"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://testasprepdocs.vercel.app/#website",
      url: "https://testasprepdocs.vercel.app/",
      name: "TestAS Mastery Official Documentation",
      description:
        "Publication-grade documentation and preparation guide for the Digital TestAS exam and German university admissions.",
      publisher: {
        "@type": "Organization",
        name: "TestAS Mastery",
        url: "https://testasprep.netlify.app/",
        logo: "https://testasprepdocs.vercel.app/logo.png",
      },
    },
    {
      "@type": "TechArticle",
      headline: "TestAS Mastery Official Documentation & Complete Digital TestAS Guide",
      description:
        "Comprehensive technical and academic documentation for TestAS Mastery: Core Module labs, 6 Subject Modules, 0-200 Digital & 70-130 Paper scoring, Bavarian Formula, AI Tutor, and SaaS architecture.",
      author: {
        "@type": "Organization",
        name: "TestAS Mastery",
      },
      publisher: {
        "@type": "Organization",
        name: "TestAS Mastery",
      },
      mainEntityOfPage: "https://testasprepdocs.vercel.app/",
    },
    {
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the Digital TestAS exam structure and timing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The Digital TestAS takes approximately 3.5 hours: a 90-minute Core Module (three 25-minute subtests of 20 items each: Figure Sequences, Mathematical Equations, and Latin Squares), a 30-minute break, and a 90-minute Subject Module consisting of 10 to 15 testlets with 4 to 8 questions each.",
          },
        },
        {
          "@type": "Question",
          name: "How is the Digital TestAS scored compared to the paper-based TestAS?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The Digital TestAS uses a 0–200 scale per module (0–400 overall) where 100 is the mean, scores above 150 indicate above-average performance, and 200 represents the top ~2%. The legacy paper-based TestAS uses a 70–130 standard score scale, convertible via Digital = (Paper - 80) * 5.",
          },
        },
        {
          "@type": "Question",
          name: "Which subject modules are supported in TestAS Mastery?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "TestAS Mastery supports all six official Digital TestAS Subject Modules: Engineering, Medicine, Life Sciences, Economics, Humanities/Cultural & Social Sciences, and MIN (Mathematics, Computer Science, and Natural Sciences).",
          },
        },
        {
          "@type": "Question",
          name: "What is included in the free trial vs. paid subscription plans?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Free accounts include 5 daily procedural practice puzzles in each Core subtest (Latin Squares, Figure Sequences, Math Reasoning), plus free access to the Bavarian Formula Grade Converter, Application Hub, and Study Plan Wizard. Paid 1-month, 2-month, and 3-month plans unlock full-length timed Exam Simulations, up to 3 Subject Modules, the 32-book encrypted PDF library, and (on 2-month and 3-month plans) the AI Neural Tutor.",
          },
        },
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark">
      <head>
        <meta name="google-site-verification" content="PeH1E27I1jfbs8x9ORupiu9rOpVcUaYEAzaKX_dz0zU" />
        <meta name="google-adsense-account" content="ca-pub-8423250547987564" />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8423250547987564"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
