"use client";

// ============================================================================
// TestAS Mastery — Official Documentation & Publication Guide (Ultra-Modern 2026 Edition)
// Enhanced with rich visual design, glowing cards, 3D artwork showcases,
// stat metrics counters, conversion ribbons, and interactive screenshot gallery.
// ============================================================================

import React, { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Grid,
  Activity,
  Cpu,
  Flame,
  Timer,
  Library,
  Bot,
  Trophy,
  Globe,
  ArrowRight,
  Shield,
  ChevronRight,
  Layers,
  Search,
  Moon,
  Sun,
  Maximize2,
  X,
  ExternalLink,
  CheckCircle2,
  Zap,
  Brain,
  Clock,
  BarChart3,
  Lock,
  Volume2,
  Stethoscope,
  Wrench,
  FileText,
  LayoutDashboard,
  Copy,
  Check,
  Share2,
  Sparkle,
  Send,
  UserCheck,
  History,
  Languages,
  Award,
  LogIn,
  KeyRound,
  FileCheck,
  CheckSquare,
  Sparkles as SparkleIcon,
  HelpCircle,
  Info,
  TrendingUp,
  Star,
  ShieldCheck,
  Lightbulb,
  Gift,
  Menu,
  Database,
  Code2,
  Server,
  Calculator,
  Dna,
  ChevronDown,
} from "lucide-react";

const CONFIG = {
  liveAppUrl: "https://testasprep.netlify.app",
  officialDocsUrl: "https://testasprepdocs.vercel.app",
  githubOrgUrl: "https://github.com/testasprep",
  repoUrl: "https://github.com/testasprep/docs",
  mediumBlogUrl: "https://testasprep.blogspot.com/2026/07/testas-exam-free-prep-for-german.html",
  contactEmail: "testasprepsupport@gmail.com",
  privacyUrl: "https://testasprep.netlify.app/privacy",
  termsUrl: "https://testasprep.netlify.app/terms",
  telegramUrl: "https://t.me/testasprep",
  loginUrl: "https://testasprep.netlify.app/login",
  registerUrl: "https://testasprep.netlify.app/register",
};

interface ScreenshotItem {
  id: string;
  title: string;
  src: string;
  caption: string;
  badge: string;
  url: string;
}

const GALLERY_IMAGES: ScreenshotItem[] = [
  {
    id: "hero_banner",
    title: "TestAS Mastery 3D Academic Logic Portal",
    src: "/images/testas_hero_banner.jpg",
    caption: "Ultra-modern 3D academic portal overview showcasing Latin square matrices, figure sequence spatial labs, and non-calculator math logic.",
    badge: "Platform Showcase",
    url: "https://testasprep.netlify.app",
  },
  {
    id: "ai_tutor_showcase",
    title: "AI Neural Network Tutor & Cognitive Radar",
    src: "/images/ai_tutor_showcase.jpg",
    caption: "Enterprise AI tutor interface delivering step-by-step neural reasoning breakdowns and 6-axis cognitive profile radar analytics.",
    badge: "AI Infrastructure",
    url: "https://testasprep.netlify.app/ai-tutor",
  },
  {
    id: "latinsquare",
    title: "Latin Square Solver & Quiz Sandbox",
    src: "/images/latinsquare.png",
    caption: "Procedural logic matrix generator with backtracking verification, variable grid sizes (4x4 to 7x7), and dual practice/quiz modes.",
    badge: "Core Module",
    url: "https://testasprep.netlify.app/latin-square",
  },
  {
    id: "figuresequences",
    title: "Figure Sequences Subtest Generator",
    src: "/images/figuresequences.png",
    caption: "Spatial reasoning laboratory with dynamic shape rotation, scaling, shading, mirroring, and duplicate-suppression filters.",
    badge: "Core Module",
    url: "https://testasprep.netlify.app/figure-sequence",
  },
  {
    id: "math",
    title: "Mathematical & Quantitative Reasoning Lab",
    src: "/images/math.png",
    caption: "Non-calculator math lab covering linear systems, quantitative relationships, and higher-order numeric sequence patterns.",
    badge: "Core Module",
    url: "https://testasprep.netlify.app/math",
  },
  {
    id: "engineering",
    title: "Engineering Stream Module & Interactive Schematics",
    src: "/images/engineering.png",
    caption: "Technical statics, thermodynamics, electrical circuit loops, material science, and interactive engineering case study schematics.",
    badge: "Engineering Core",
    url: "https://testasprep.netlify.app/engineering",
  },
  {
    id: "medicine",
    title: "Medicine & Life Sciences Module",
    src: "/images/medicine.png",
    caption: "Human anatomy, cardiovascular mechanics, biochemistry pathways, SA node rhythm simulator, and oxygen dissociation curves.",
    badge: "Medicine Core",
    url: "https://testasprep.netlify.app/medicine",
  },
  {
    id: "economics",
    title: "Economics & Business Administration Module",
    src: "/images/economics.png",
    caption: "Supply-demand elasticity analysis, market equilibrium, micro/macro economic process flowcharts, and financial decision trees.",
    badge: "Economics Core",
    url: "https://testasprep.netlify.app/economics",
  },
  {
    id: "humanities",
    title: "Humanities, Cultural & Social Sciences Module",
    src: "/images/humanities.png",
    caption: "Text passage comprehension, historical source analysis, linguistic logic deduction, and philosophy/sociology case studies.",
    badge: "Humanities Core",
    url: "https://testasprep.netlify.app/humanities",
  },
  {
    id: "german",
    title: "German Language Mastery & TestAS German Prep",
    src: "/images/german.png",
    caption: "German academic vocabulary drills, grammar comprehension, audio pronunciation cues, and TestAS German subtest practice.",
    badge: "Language Core",
    url: "https://testasprep.netlify.app/german-mastery",
  },
  {
    id: "exam",
    title: "Full-Length Time-Bound TestAS Exam Simulator",
    src: "/images/exam.png",
    caption: "Official exam timing constraints (25 min Core / 90 min Subject), flashing low-time warning state, and speed-per-question analytics.",
    badge: "Exam Simulator",
    url: "https://testasprep.netlify.app/exam",
  },
  {
    id: "dashboard",
    title: "Analytics Dashboard & 6-Axis Cognitive Radar",
    src: "/images/dashboard.png",
    caption: "Real-time user stats, XP level ranking (Novice to Grandmaster), daily streak tracking, and 6-axis cognitive profile radar.",
    badge: "Analytics Hub",
    url: "https://testasprep.netlify.app/dashboard",
  },
  {
    id: "about_us",
    title: "Platform Mission & Academic Standards",
    src: "/images/about-us-banner.png",
    caption: "Official platform overview detailing TestAS Mastery's academic mission, procedural generation logic, and German university preparation standards.",
    badge: "Platform Mission",
    url: "https://testasprep.netlify.app",
  },
  {
    id: "contact_us",
    title: "Global Student Support & Community Portal",
    src: "/images/contact-us-banner.png",
    caption: "Direct support channels, official Telegram community group, candidate consultation, and platform feedback hub.",
    badge: "Support Hub",
    url: "https://testasprep.netlify.app",
  },
  {
    id: "disclaimer",
    title: "Academic Integrity & Independent Platform Disclaimer",
    src: "/images/disclaimer-banner.png",
    caption: "Official legal disclaimer confirming TestAS Mastery as an independent preparation platform for international candidates.",
    badge: "Legal Notice",
    url: "https://testasprep.netlify.app",
  },
  {
    id: "privacy_policy",
    title: "Data Protection & Privacy Compliance Standards",
    src: "/images/privacy-policy-banner.png",
    caption: "Comprehensive breakdown of user privacy protections, 256-bit encryption standards, and GDPR-compliant data policies.",
    badge: "Data Privacy",
    url: "https://testasprep.netlify.app/privacy",
  },
  {
    id: "terms_of_use",
    title: "Terms of Use & Platform Service Agreement",
    src: "/images/terms-of-use-banner.png",
    caption: "Official service agreement, acceptable usage rules, account subscription terms, and candidate rights.",
    badge: "Terms of Service",
    url: "https://testasprep.netlify.app/terms",
  },
];

interface DocSection {
  id: string;
  title: string;
  shortTitle: string;
  icon: React.ComponentType<any>;
  badge?: string;
  summary: string;
  image?: ScreenshotItem;
}

export default function DocsPage() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSection, setActiveSection] = useState("overview");
  const [lightboxImage, setLightboxImage] = useState<ScreenshotItem | null>(null);
  const [subjectTab, setSubjectTab] = useState<"humanities" | "economics" | "engineering" | "medicine" | "math_nat">("humanities");
  const [copiedLink, setCopiedLink] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Initialize theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  // Scroll spy & reading progress
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setScrollProgress(totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0);

      const sectionIds = [
        "overview",
        "philosophy",
        "auth-trial",
        "latin-square",
        "figure-sequences",
        "math-reasoning",
        "math-svg-diagrams",
        "animated-gif-showcase",
        "subject-modules",
        "testdaf-module",
        "everyday-task",
        "user-history",
        "dashboard-analytics",
        "analytics-graphs",
        "exam-simulator",
        "ai-tutor",
        "study-library",
        "application-grade-tools",
        "global-settings",
        "platform-benefits",
        "accounts-pricing",
        "telegram-hub",
        "gallery",
        "legal-privacy",
        "walkthrough-links",
        "official-blueprint",
        "life-sciences-min",
        "saas-architecture",
        "faq-reference",
      ];

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const copyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const sectionsList: DocSection[] = useMemo(
    () => [
      {
        id: "overview",
        title: "Platform Overview & Mission",
        shortTitle: "Overview",
        icon: GraduationCap,
        badge: "Intro",
        summary: "Introduction to TestAS Mastery — the all-in-one preparation engine built to empower international candidates.",
      },
      {
        id: "philosophy",
        title: "Design Philosophy: Cognitive Training Over Memorization",
        shortTitle: "Design Philosophy",
        icon: Brain,
        badge: "Pedagogy",
        summary: "Why procedural question generation beats static question banks for standardized logic exams.",
      },
      {
        id: "auth-trial",
        title: "Authentication, Trial & Login Options",
        shortTitle: "Auth & Login",
        icon: UserCheck,
        badge: "Security",
        summary: "Google OAuth 2.0, OTP verification, password reset, and 3-day full access free trial details.",
      },
      {
        id: "latin-square",
        title: "Latin Square Practice & Solver",
        shortTitle: "Latin Squares",
        icon: Grid,
        badge: "Core Subtest",
        summary: "Row-column symbol matrices powered by backtracking validation engines.",
        image: GALLERY_IMAGES[2],
      },
      {
        id: "figure-sequences",
        title: "Figure Sequences Subtest",
        shortTitle: "Figure Sequences",
        icon: Layers,
        badge: "Core Subtest",
        summary: "Visual transformations, multi-tier spatial reasoning rules, and duplicate-suppression.",
        image: GALLERY_IMAGES[3],
      },
      {
        id: "math-reasoning",
        title: "Mathematical & Quantitative Reasoning",
        shortTitle: "Math Reasoning",
        icon: Activity,
        badge: "Core Subtest",
        summary: "Non-calculator math lab covering linear systems, quantitative relationships, and sequence patterns.",
        image: GALLERY_IMAGES[4],
      },
      {
        id: "math-svg-diagrams",
        title: "Mathematical & Spatial SVG Logic Diagrams",
        shortTitle: "Math SVGs",
        icon: Activity,
        badge: "Vector Diagrams",
        summary: "High-precision SVG vector diagrams for mathematical formulas, 5x5 Latin square cross-hatching, and spatial figure sequence rotation.",
      },
      {
        id: "animated-gif-showcase",
        title: "Dynamic Logic Solver & GIF Showcase",
        shortTitle: "GIF Showcase",
        icon: Sparkles,
        badge: "GIF & Animation",
        summary: "Interactive GIF and animated keyframe showcase of live neural logic solvers, matrix elimination, and exam stress timer loops.",
      },
      {
        id: "subject-modules",
        title: "Subject-Specific Modules: Interactive Labs",
        shortTitle: "Subject Labs",
        icon: Cpu,
        badge: "Engineering & Med",
        summary: "Dedicated lab environments for Engineering and Medicine streams with dynamic case studies.",
        image: GALLERY_IMAGES[5],
      },
      {
        id: "testdaf-module",
        title: "TestDAF German Language Guide & Recommended Books Hub",
        shortTitle: "TestDAF Guide",
        icon: Languages,
        badge: "Guide & Books",
        summary: "Comprehensive TestDAF exam format guide, TDN target strategies, recommended textbooks, and curated official resources.",
        image: GALLERY_IMAGES[9],
      },
      {
        id: "everyday-task",
        title: "Everyday Task Module & Streak Engine",
        shortTitle: "Everyday Task",
        icon: Flame,
        badge: "Habit Engine",
        summary: "Exactly 30 daily cognitive tasks across math, figures, and Latin squares with XP bonus incentives.",
      },
      {
        id: "user-history",
        title: "User Exam History & Diagnostic Tracking",
        shortTitle: "User History",
        icon: History,
        badge: "Diagnostics",
        summary: "Complete log of exam sessions, per-question timing breakdown, percentile scoring, and attempt reviews.",
      },
      {
        id: "dashboard-analytics",
        title: "Dashboard & Cognitive Profile Analytics",
        shortTitle: "Dashboard Analytics",
        icon: BarChart3,
        badge: "Progress",
        summary: "Real-time accuracy tracking, XP levels (Novice to Grandmaster), and 6-dimensional cognitive profile radar.",
        image: GALLERY_IMAGES[11],
      },
      {
        id: "analytics-graphs",
        title: "Interactive TestAS Score Bell Curve & Cognitive Radar",
        shortTitle: "Score Graphs",
        icon: BarChart3,
        badge: "Interactive Graphs",
        summary: "Interactive Digital TestAS 0-200 standard score bell curve, 6-axis cognitive radar chart, and speed vs accuracy analytics.",
      },
      {
        id: "exam-simulator",
        title: "Time-Bound Exam Simulator",
        shortTitle: "Exam Simulator",
        icon: Timer,
        badge: "Exam Replica",
        summary: "High-pressure timed testing environment with low-time warning system and post-exam diagnostics.",
        image: GALLERY_IMAGES[10],
      },
      {
        id: "ai-tutor",
        title: "Premium AI Tutor & Study Buddy",
        shortTitle: "AI Tutor",
        icon: Bot,
        badge: "AI Infrastructure",
        summary: "Step-by-step logic breakdown and global chat assistant running on paid production AI pipelines.",
        image: GALLERY_IMAGES[1],
      },
      {
        id: "study-library",
        title: "Secure DRM Study Library",
        shortTitle: "Study Library",
        icon: Library,
        badge: "Resources",
        summary: "Encrypted streaming document reader with mobile panning, keyword search, and favorite bookmarks.",
      },
      {
        id: "application-grade-tools",
        title: "German Application Hub & Grade Converter Tools",
        shortTitle: "App Hub & Tools",
        icon: Wrench,
        badge: "German Tools",
        summary: "Bavarian formula grade converter (1.0-4.0), German university application hub, and TestDaF score calculator.",
      },
      {
        id: "global-settings",
        title: "Global Accessibility & Settings Engine",
        shortTitle: "Global Settings",
        icon: Globe,
        badge: "Localization",
        summary: "100+ language selector, dual dark/light themes, sound effects, and server-side profile syncing.",
      },
      {
        id: "platform-benefits",
        title: "Key Benefits & Why Choose TestAS Mastery",
        shortTitle: "Platform Benefits",
        icon: Award,
        badge: "Advantages",
        summary: "Visual breakdown comparing TestAS Mastery against traditional static question books and PDFs.",
      },
      {
        id: "accounts-pricing",
        title: "Accounts & Pricing Tiers",
        shortTitle: "Accounts & Pricing",
        icon: Shield,
        badge: "Tiers",
        summary: "Free trial access and simple, nominal non-recurring premium passes starting at ₹499.",
      },
      {
        id: "telegram-hub",
        title: "Official Telegram Community Channel",
        shortTitle: "Telegram Channel",
        icon: Send,
        badge: "Community",
        summary: "Join t.me/testasprep for daily practice questions, study material drops, and live test updates.",
      },
      {
        id: "gallery",
        title: "Interactive Platform Visual Gallery",
        shortTitle: "Visual Gallery",
        icon: Maximize2,
        badge: "Screenshots",
        summary: "Explore high-resolution screenshots of every subtest and feature inside TestAS Mastery.",
      },
      {
        id: "legal-privacy",
        title: "Legal, Privacy Policy & Terms of Service",
        shortTitle: "Privacy & Terms",
        icon: FileCheck,
        badge: "Legal",
        summary: "Direct access to official privacy policy, terms of use, data security standards, and disclaimers.",
      },
      {
        id: "walkthrough-links",
        title: "Video Walkthrough & Resource Hub",
        shortTitle: "Resource Hub",
        icon: FileText,
        badge: "Links",
        summary: "Official links, Netlify live app, Telegram channel, docs portal, GitHub repository, and video tutorial.",
      },
      {
        id: "official-blueprint",
        title: "Official Digital TestAS Blueprint & Scoring",
        shortTitle: "Exam Blueprint",
        icon: Calculator,
        badge: "2026 Spec",
        summary: "Official 3.5-hour Digital TestAS structure, 0–200 vs 70–130 score conversion formula, and Gaussian percentile rank.",
      },
      {
        id: "life-sciences-min",
        title: "All 6 Subject Modules & 32-Book AES Library",
        shortTitle: "6 Modules & Library",
        icon: Dna,
        badge: "Full Syllabus",
        summary: "Complete topic breakdown for Life Sciences, MIN, Engineering, Medicine, Economics, Humanities, and 32 encrypted books.",
      },
      {
        id: "saas-architecture",
        title: "SaaS Architecture, Security & API Reference",
        shortTitle: "Architecture & API",
        icon: Server,
        badge: "Engineering",
        summary: "React 19 + Vite 8 frontend, PostgreSQL 9-table schema, Razorpay geo-pricing, Brevo OTP, and NVIDIA NIM/OpenRouter AI.",
      },
      {
        id: "faq-reference",
        title: "Comprehensive Candidate & Technical FAQ",
        shortTitle: "FAQ Reference",
        icon: HelpCircle,
        badge: "Q&A",
        summary: "Answers on Digital vs Paper TestAS, Bavarian Formula, APS/Uni-Assist VPD, trial limits, and AI Tutor access.",
      },
    ],
    []
  );

  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return sectionsList;
    const q = searchQuery.toLowerCase();
    return sectionsList.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.shortTitle.toLowerCase().includes(q)
    );
  }, [searchQuery, sectionsList]);

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      {/* Scroll Progress Bar */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: "linear-gradient(90deg, #6366f1 0%, #a855f7 50%, #14b8a6 100%)",
          width: `${scrollProgress}%`,
          zIndex: 100,
          transition: "width 0.1s ease-out",
        }}
      />

      {/* Top Navbar Header */}
      <header className="glass-panel docs-header">
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <button
            type="button"
            className="mobile-toc-btn"
            onClick={() => setMobileTocOpen(true)}
            aria-label="Open documentation navigation"
          >
            <Menu size={16} /> Index
          </button>
          <AnimatedLogo size={42} />
          <div>
            <div style={{ fontWeight: 800, fontSize: 17, letterSpacing: "-0.01em", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: 8 }}>
              TestAS Mastery
              <span className="glow-pulse-badge" style={{ fontSize: 10, fontWeight: 800, padding: "3px 8px", borderRadius: 999, background: "linear-gradient(135deg, rgba(99, 102, 241, 0.25) 0%, rgba(168, 85, 247, 0.25) 100%)", color: "var(--accent-primary)", border: "1px solid var(--accent-border)" }}>
                DOCS 2026
              </span>
            </div>
            <div className="hide-on-mobile" style={{ fontSize: 11, color: "var(--text-tertiary)" }}>Official Preparation Guide & SaaS Reference</div>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="docs-search-wrap">
          <Search size={15} style={{ position: "absolute", left: 12, color: "var(--text-tertiary)" }} />
          <input
            type="text"
            placeholder="Search docs (e.g. Latin Square, History, Auth, TestDAF, Telegram)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: "100%",
              padding: "8px 12px 8px 36px",
              borderRadius: 8,
              border: "1px solid var(--border-subtle)",
              background: "var(--bg-subtle)",
              color: "var(--text-primary)",
              fontSize: 13,
              outline: "none",
              transition: "border-color 0.2s ease, background 0.2s ease",
            }}
            onFocus={(e) => (e.target.style.borderColor = "var(--border-focus)")}
            onBlur={(e) => (e.target.style.borderColor = "var(--border-subtle)")}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              style={{
                position: "absolute",
                right: 10,
                background: "none",
                border: "none",
                color: "var(--text-tertiary)",
                cursor: "pointer",
                padding: 2,
              }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Quick Nav Links & Actions */}
        <div className="docs-nav-actions">
          {/* Telegram Channel Pill */}
          <a
            href={CONFIG.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Join Official Telegram Channel"
            className="btn-glow-telegram hide-on-mobile"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 14px",
              borderRadius: 8,
              fontSize: 12.5,
              fontWeight: 700,
            }}
          >
            <Send size={14} /> Telegram
          </a>

          {/* Privacy Link */}
          <a
            href={CONFIG.privacyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hide-on-mobile"
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "var(--text-secondary)",
              padding: "6px 8px",
            }}
          >
            Privacy
          </a>

          {/* Terms Link */}
          <a
            href={CONFIG.termsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hide-on-mobile"
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: "var(--text-secondary)",
              padding: "6px 8px",
            }}
          >
            Terms
          </a>

          {/* Login Action */}
          <a
            href={CONFIG.loginUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hide-on-mobile"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 5,
              padding: "7px 14px",
              borderRadius: 8,
              border: "1px solid var(--border-strong)",
              background: "var(--bg-surface)",
              color: "var(--text-primary)",
              fontSize: 12.5,
              fontWeight: 700,
            }}
          >
            <LogIn size={14} /> Login
          </a>

          {/* Open App Primary CTA */}
          <a
            href={CONFIG.liveAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow-primary"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              padding: "7px 16px",
              borderRadius: 8,
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            Open App <ExternalLink size={14} />
          </a>

          {/* Share Button */}
          <button
            onClick={copyShareLink}
            title="Share documentation link"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 36,
              height: 36,
              borderRadius: 8,
              border: "1px solid var(--border-subtle)",
              background: "var(--bg-surface)",
              color: "var(--text-secondary)",
              cursor: "pointer",
            }}
          >
            {copiedLink ? <Check size={16} style={{ color: "var(--emerald-primary)" }} /> : <Share2 size={16} />}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 36,
              height: 36,
              borderRadius: 8,
              border: "1px solid var(--border-subtle)",
              background: "var(--bg-surface)",
              color: "var(--text-secondary)",
              cursor: "pointer",
              transition: "color 0.2s ease, background 0.2s ease",
            }}
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over TOC Drawer */}
      <AnimatePresence>
        {mobileTocOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mobile-drawer-backdrop"
            onClick={() => setMobileTocOpen(false)}
          >
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="mobile-drawer-panel"
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                <span style={{ fontSize: 12, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-tertiary)" }}>
                  Documentation Index
                </span>
                <button
                  type="button"
                  onClick={() => setMobileTocOpen(false)}
                  aria-label="Close navigation"
                  style={{ background: "none", border: "none", color: "var(--text-secondary)", cursor: "pointer", padding: 4 }}
                >
                  <X size={18} />
                </button>
              </div>
              <nav style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                {filteredSections.map((sec) => {
                  const IconComp = sec.icon;
                  const isActive = activeSection === sec.id;
                  return (
                    <a
                      key={`mob-${sec.id}`}
                      href={`#${sec.id}`}
                      onClick={() => setMobileTocOpen(false)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "9px 10px",
                        borderRadius: 8,
                        fontSize: 13,
                        fontWeight: isActive ? 700 : 500,
                        color: isActive ? "var(--accent-primary)" : "var(--text-secondary)",
                        background: isActive ? "var(--accent-light)" : "transparent",
                        borderLeft: isActive ? "3px solid var(--accent-primary)" : "3px solid transparent",
                      }}
                    >
                      <IconComp size={14} style={{ color: isActive ? "var(--accent-primary)" : "var(--text-tertiary)", flexShrink: 0 }} />
                      <span style={{ flex: 1 }}>{sec.shortTitle}</span>
                    </a>
                  );
                })}
              </nav>
              <div style={{ marginTop: 20, paddingTop: 16, borderTop: "1px solid var(--border-subtle)", display: "flex", flexDirection: "column", gap: 8 }}>
                <a href={CONFIG.telegramUrl} target="_blank" rel="noopener noreferrer" className="btn-glow-telegram" style={{ display: "block", textAlign: "center", padding: "9px 12px", borderRadius: 8, fontSize: 12.5, fontWeight: 700 }}>
                  Join t.me/testasprep
                </a>
                <a href={CONFIG.loginUrl} target="_blank" rel="noopener noreferrer" style={{ display: "block", textAlign: "center", padding: "8px 12px", borderRadius: 8, fontSize: 12.5, fontWeight: 700, border: "1px solid var(--border-strong)", color: "var(--text-primary)" }}>
                  Login to Platform
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Layout Container: Sidebar + Content */}
      <div className="docs-layout">

        {/* Sticky Table of Contents Sidebar */}
        <aside className="docs-sidebar">
          <div style={{ fontSize: 11, fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--text-tertiary)", marginBottom: 14 }}>
            Documentation Index
          </div>

          <nav style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {filteredSections.map((sec) => {
              const IconComp = sec.icon;
              const isActive = activeSection === sec.id;
              return (
                <a
                  key={sec.id}
                  href={`#${sec.id}`}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    padding: "7px 10px",
                    borderRadius: 8,
                    fontSize: 12.5,
                    fontWeight: isActive ? 700 : 500,
                    color: isActive ? "var(--accent-primary)" : "var(--text-secondary)",
                    background: isActive ? "var(--accent-light)" : "transparent",
                    borderLeft: isActive ? "3px solid var(--accent-primary)" : "3px solid transparent",
                    transition: "all 0.15s ease",
                  }}
                >
                  <IconComp size={14} style={{ color: isActive ? "var(--accent-primary)" : "var(--text-tertiary)", flexShrink: 0 }} />
                  <span style={{ flex: 1, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {sec.shortTitle}
                  </span>
                  {sec.badge && (
                    <span
                      style={{
                        fontSize: 9,
                        fontWeight: 700,
                        padding: "2px 5px",
                        borderRadius: 4,
                        background: isActive ? "rgba(99, 102, 241, 0.2)" : "var(--bg-subtle)",
                        color: isActive ? "var(--accent-primary)" : "var(--text-tertiary)",
                      }}
                    >
                      {sec.badge}
                    </span>
                  )}
                </a>
              );
            })}
          </nav>

          {/* Telegram Promo Sidebar Widget */}
          <div
            className="modern-card"
            style={{
              marginTop: 24,
              padding: 16,
              borderRadius: 14,
              border: "1px solid rgba(56, 189, 248, 0.4)",
              background: "linear-gradient(135deg, rgba(14, 165, 233, 0.12) 0%, rgba(99, 102, 241, 0.1) 100%)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 800, color: "#38bdf8", marginBottom: 6 }}>
              <Send size={15} /> Telegram Community
            </div>
            <p style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.5, margin: "0 0 12px 0" }}>
              Get daily practice questions, German university admission tips, and live platform updates!
            </p>
            <a
              href={CONFIG.telegramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow-telegram"
              style={{
                display: "block",
                textAlign: "center",
                padding: "8px 12px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 700,
              }}
            >
              Join t.me/testasprep
            </a>
          </div>
        </aside>

        {/* Main Article & Content Container */}
        <main style={{ minWidth: 0 }}>

          {/* Hero Article Header */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              marginBottom: 48,
              paddingBottom: 32,
              borderBottom: "1px solid var(--border-subtle)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16, flexWrap: "wrap" }}>
              <AnimatedLogo size={56} />
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--accent-primary)",
                  background: "var(--accent-light)",
                  border: "1px solid var(--accent-border)",
                  padding: "6px 16px",
                  borderRadius: 999,
                }}
              >
                <Sparkles size={14} /> Official Brand Portal & Complete Guide (2026 Edition)
              </div>
            </div>

            <h1
              style={{
                fontSize: 42,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                lineHeight: 1.15,
                margin: "0 0 16px 0",
                color: "var(--text-primary)",
              }}
            >
              TestAS Exam Free Prep for German University Admission: The Complete TestAS Mastery Guide
            </h1>

            <p
              style={{
                fontSize: 18,
                lineHeight: 1.6,
                color: "var(--text-secondary)",
                fontStyle: "italic",
                margin: "0 0 24px 0",
              }}
            >
              A complete walkthrough of every procedural logic module, authentication workflow, user history diagnostic, TestDAF preparation suite, AI tutor, and Telegram community channel powering TestAS Mastery.
            </p>

            {/* Publication Metadata & Author Bar */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 16,
                padding: "12px 18px",
                borderRadius: 12,
                background: "var(--bg-subtle)",
                border: "1px solid var(--border-subtle)",
                fontSize: 13,
                color: "var(--text-secondary)",
                marginBottom: 28,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 6, fontWeight: 700, color: "var(--accent-primary)" }}>
                <Brain size={15} />
                By TestAS Mastery Academic Team
              </div>
              <span style={{ color: "var(--border-strong)" }}>•</span>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Clock size={15} style={{ color: "var(--emerald-primary)" }} />
                15 min read
              </div>
              <span style={{ color: "var(--border-strong)" }}>•</span>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <CheckCircle2 size={15} style={{ color: "var(--emerald-primary)" }} />
                Verified 2026 Edition
              </div>
            </div>

            {/* Hero Showcase Image */}
            <div className="browser-window" style={{ marginBottom: 28 }}>
              <div className="browser-header">
                <div className="browser-dot red" />
                <div className="browser-dot yellow" />
                <div className="browser-dot green" />
                <div className="browser-url-bar">https://testasprep.netlify.app</div>
              </div>
              <div
                onClick={() => setLightboxImage(GALLERY_IMAGES[0])}
                className="zoomable-img"
                style={{ position: "relative", overflow: "hidden" }}
              >
                <img
                  src={GALLERY_IMAGES[0].src}
                  alt="TestAS Mastery 3D Logic & Academic Engine"
                  style={{ width: "100%", display: "block", height: "auto", borderRadius: "0 0 14px 14px" }}
                />
                <div
                  style={{
                    position: "absolute",
                    bottom: 16,
                    right: 16,
                    background: "rgba(15, 23, 42, 0.82)",
                    backdropFilter: "blur(8px)",
                    color: "#fff",
                    padding: "8px 14px",
                    borderRadius: 8,
                    fontSize: 12,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    boxShadow: "0 4px 14px rgba(0,0,0,0.5)",
                  }}
                >
                  <Maximize2 size={14} /> Click to View Showcase Fullscreen
                </div>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a
                href={CONFIG.liveAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow-primary"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "14px 28px",
                  borderRadius: 12,
                  fontWeight: 800,
                  fontSize: 16,
                }}
              >
                👉 Start Practicing Today (testasprep.netlify.app) <ArrowRight size={18} />
              </a>

              <a
                href={CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow-telegram"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "14px 22px",
                  borderRadius: 12,
                  fontWeight: 800,
                  fontSize: 15,
                }}
              >
                <Send size={18} /> Join Official Telegram (t.me/testasprep)
              </a>

              <a
                href={CONFIG.loginUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "14px 22px",
                  borderRadius: 12,
                  border: "1px solid var(--border-strong)",
                  background: "var(--bg-surface)",
                  color: "var(--text-primary)",
                  fontWeight: 700,
                  fontSize: 15,
                }}
              >
                <LogIn size={16} /> Login / Register
              </a>
            </div>
          </motion.header>

          {/* Stat Metrics Banner Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: 16,
              marginBottom: 48,
            }}
          >
            {[
              { label: "Practice Logic Questions", val: "10,000+", icon: Grid, color: "var(--accent-primary)" },
              { label: "Language Translations", val: "100+ Flags", icon: Globe, color: "var(--emerald-primary)" },
              { label: "Target Pass Score", val: "110+ Percentile", icon: Award, color: "var(--amber-primary)" },
              { label: "Enterprise AI Tutor", val: "24/7 Live Logic", icon: Bot, color: "var(--rose-primary)" },
            ].map((stat) => {
              const StatIcon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="modern-card"
                  style={{
                    padding: 20,
                    borderRadius: 14,
                    border: "1px solid var(--border-subtle)",
                    background: "var(--bg-surface)",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: 10,
                      background: "var(--bg-subtle)",
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: stat.color,
                      marginBottom: 10,
                    }}
                  >
                    <StatIcon size={22} />
                  </div>
                  <div style={{ fontSize: 24, fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
                    {stat.val}
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text-tertiary)", marginTop: 4 }}>
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Highlight Feature Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 16,
              marginBottom: 48,
            }}
          >
            {[
              { title: "Core Subtests", desc: "Latin Square, Figures & Quantitative Math", icon: Grid, color: "var(--accent-primary)" },
              { title: "Subject Labs", desc: "Engineering & Medicine Interactive Cases", icon: Cpu, color: "var(--emerald-primary)" },
              { title: "TestDAF Guide", desc: "Exam format guide & recommended books", icon: Languages, color: "#8b5cf6" },
              { title: "User History", desc: "Detailed attempt logs & per-question timing", icon: History, color: "var(--amber-primary)" },
              { title: "Exam Simulator", desc: "Timed standard test replica with analytics", icon: Timer, color: "var(--amber-primary)" },
              { title: "Enterprise AI", desc: "Step-by-step logic breakdown & chat buddy", icon: Bot, color: "var(--rose-primary)" },
            ].map((card) => {
              const CardIcon = card.icon;
              return (
                <div
                  key={card.title}
                  className="modern-card"
                  style={{
                    padding: 18,
                    borderRadius: 14,
                    border: "1px solid var(--border-subtle)",
                    background: "var(--bg-surface)",
                    boxShadow: "var(--shadow-sm)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 8,
                        background: "var(--bg-subtle)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: card.color,
                      }}
                    >
                      <CardIcon size={18} />
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 14, color: "var(--text-primary)" }}>{card.title}</div>
                  </div>
                  <p style={{ fontSize: 12, color: "var(--text-secondary)", margin: 0, lineHeight: 1.4 }}>
                    {card.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Section 1: Intro Text Section */}
          <section id="overview" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <GraduationCap size={24} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                1. Platform Overview & Background
              </h2>
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 16 }}>
              Preparing for the <b>TestAS (Test for Academic Studies)</b> exam can be a daunting barrier for international students aiming to study in Germany. The exam is demanding, highly competitive, and unique. Traditional preparation methods fall short: static PDFs quickly become repetitive, question banks are often recycle-heavy, and high-quality simulation tools are locked behind expensive paywalls.
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)" }}>
              <b>TestAS Mastery</b> was built from the ground up to solve this. It is a full-stack, browser-based preparation suite covering all Core Module subtests, both major Subject-Specific Modules (Engineering and Medicine), a dedicated <b>TestDAF German language guide & recommended books hub</b>, a real exam simulator, full <b>User History diagnostic logs</b>, an AI-guided tutor, and an active <b>Telegram community hub (<a href={CONFIG.telegramUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent-primary)", fontWeight: 600 }}>t.me/testasprep</a>)</b>.
            </p>
          </section>

          {/* Section 2: Design Philosophy */}
          <section id="philosophy" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Brain size={24} style={{ color: "var(--emerald-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                2. Design Philosophy: Cognitive Training Over Memorization
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 20 }}>
              Many test-takers make the mistake of memorizing questions. However, the official TestAS exam uses dynamic logic where sequence types and grid parameters shift. If you practice with static resources, you train <em>pattern recall</em> rather than <em>pattern recognition</em>.
            </p>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 24 }}>
              TestAS Mastery addresses this by using <b>procedural question generation</b>. Rather than pulling from a static database, the core logic engines generate fresh, unique problems in real-time, verifying solvability through backtracking algorithms. You never solve the same puzzle twice, ensuring that you build authentic, exam-ready logic skills.
            </p>

            <div
              style={{
                padding: 24,
                borderRadius: 16,
                borderLeft: "4px solid var(--accent-primary)",
                background: "var(--accent-light)",
                borderTop: "1px solid var(--accent-border)",
                borderRight: "1px solid var(--accent-border)",
                borderBottom: "1px solid var(--accent-border)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 15, fontWeight: 700, color: "var(--accent-primary)", marginBottom: 8 }}>
                <Zap size={18} /> Why this matters for your TestAS score:
              </div>
              <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--text-primary)", margin: 0 }}>
                Cognitive scientists have long distinguished between <em>recognition memory</em> (spotting something you&apos;ve seen before) and <em>transferable skill</em> (applying a rule to something new). Standardized reasoning tests like the TestAS are explicitly designed to measure the latter — which is exactly why cramming a fixed question bank produces diminishing returns after the first pass.
              </p>
            </div>
          </section>

          {/* Section 3: Authentication, Trial & Login Options [NEW] */}
          <section id="auth-trial" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <UserCheck size={24} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                3. Authentication, Trial & Login Options
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 20 }}>
              TestAS Mastery provides a frictionless account onboarding experience, ensuring students worldwide can sign up, save their progress, and test out full functionality with zero upfront commitment:
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 }}>
              <div className="modern-card" style={{ padding: 22, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 16, color: "var(--accent-primary)", marginBottom: 8 }}>
                  <LogIn size={18} /> Google OAuth 2.0 Sign-In
                </div>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
                  One-click instant login via Google Account. No manual password creation required; automatically syncs profile preferences across desktop and mobile.
                </p>
              </div>

              <div className="modern-card" style={{ padding: 22, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 16, color: "var(--emerald-primary)", marginBottom: 8 }}>
                  <KeyRound size={18} /> Email & 6-Digit OTP Verification
                </div>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
                  Secure registration using standard email and password with instant 6-digit OTP verification codes sent via automated email services.
                </p>
              </div>

              <div className="modern-card" style={{ padding: 22, borderRadius: 16, background: "var(--emerald-light)", border: "1px solid var(--emerald-primary)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 16, color: "var(--emerald-primary)", marginBottom: 8 }}>
                  <CheckCircle2 size={18} /> 3-Day Full Access Free Trial
                </div>
                <p style={{ fontSize: 14, color: "var(--text-primary)", lineHeight: 1.6, margin: 0 }}>
                  Every new registered student instantly receives a 3-day un-throttled free access pass to explore all Core subtests, subject labs, DRM library, and AI tutor features. No credit card required.
                </p>
              </div>

              <div className="modern-card" style={{ padding: 22, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 16, color: "var(--amber-primary)", marginBottom: 8 }}>
                  <Lock size={18} /> Password Recovery & Reset
                </div>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
                  Dedicated self-service password recovery workflows (<code>/forgot-password</code> and <code>/reset-password</code>) allowing instant account recovery via time-sensitive email verification links.
                </p>
              </div>
            </div>
          </section>

          {/* Section 4: Core Subtest Modules */}
          <section id="latin-square" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Grid size={24} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                4. Deep Dive: Core Subtest Modules
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 24 }}>
              The Core Module is mandatory for all TestAS candidates. TestAS Mastery breaks it down into three specialized practice labs equipped with procedural parameters.
            </p>

            {/* Subtest 1: Latin Square */}
            <div className="modern-card" style={{ marginBottom: 40, padding: 26, borderRadius: 18, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                <div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "var(--accent-primary)", letterSpacing: "0.05em", textTransform: "uppercase" }}>Core Subtest 01</span>
                  <h3 style={{ fontSize: 22, fontWeight: 800, margin: "4px 0 0 0", color: "var(--text-primary)" }}>1. Latin Square Practice & Quiz</h3>
                </div>
                <span style={{ padding: "4px 12px", borderRadius: 999, background: "var(--accent-light)", color: "var(--accent-primary)", fontSize: 12, fontWeight: 700, border: "1px solid var(--accent-border)" }}>
                  Backtracking Engine Validated
                </span>
              </div>

              <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--text-secondary)", marginBottom: 16 }}>
                Latin Squares are logic grids filled with symbols where each symbol must appear exactly once in each row and column (similar to Sudoku, but utilizing letters or shapes). It is widely regarded as one of the most challenging parts of the Core Module.
              </p>

              <ul style={{ paddingLeft: 20, color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.7, marginBottom: 20 }}>
                <li><b>Procedural Grid Generation</b>: Grids are generated on the fly, scaling cell complexity and constraints dynamically.</li>
                <li><b>Two Core Modes</b>:
                  <ul style={{ marginTop: 6, marginBottom: 6 }}>
                    <li><b>Practice Mode</b>: An untimed, open sandbox. You choose board size and difficulty tier to experiment with elimination chains at your own pace.</li>
                    <li><b>Quiz Mode</b>: Standardized exam format. Instead of completing the whole grid, you are presented with a partially filled board and must identify the value of a single designated cell under strict time limits.</li>
                  </ul>
                </li>
                <li><b>Difficulty Selector</b>: Features four levels — <b>Easy, Medium, Hard, and Expert</b>. The selector dynamically dictates grid sizes (scaling from 4×4 up to 7×7) and determines clue density, adjusting the ratio of visible clues to empty spaces.</li>
              </ul>

              <ScreenshotWindow
                item={GALLERY_IMAGES[2]}
                onZoom={() => setLightboxImage(GALLERY_IMAGES[2])}
              />
            </div>

            {/* Subtest 2: Figure Sequences */}
            <div id="figure-sequences" className="modern-card" style={{ scrollMarginTop: 100, marginBottom: 40, padding: 26, borderRadius: 18, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                <div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "var(--emerald-primary)", letterSpacing: "0.05em", textTransform: "uppercase" }}>Core Subtest 02</span>
                  <h3 style={{ fontSize: 22, fontWeight: 800, margin: "4px 0 0 0", color: "var(--text-primary)" }}>2. Figure Sequences</h3>
                </div>
                <span style={{ padding: "4px 12px", borderRadius: 999, background: "var(--emerald-light)", color: "var(--emerald-primary)", fontSize: 12, fontWeight: 700 }}>
                  Spatial Reasoning Lab
                </span>
              </div>

              <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--text-secondary)", marginBottom: 16 }}>
                This subtest evaluates visual pattern recognition and spatial reasoning under time pressure. The engine combines multiple transformation rules:
              </p>

              <ul style={{ paddingLeft: 20, color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.7, marginBottom: 20 }}>
                <li><b>Dynamic Transformations</b>: Shapes are rotated, scaled, mirrored, shaded, or translated according to complex interleaved patterns.</li>
                <li><b>Difficulty Selector</b>: Features five tiers — <b>Easy, Medium, Hard, Expert, and Master</b>. Difficulty configurations control active simultaneous transformations.</li>
                <li><b>Duplicate-Suppression Logic</b>: The generator ensures that rule combinations do not repeat during a single session, keeping your brain searching for new visual rules.</li>
              </ul>

              <ScreenshotWindow
                item={GALLERY_IMAGES[3]}
                onZoom={() => setLightboxImage(GALLERY_IMAGES[3])}
              />
            </div>

            {/* Subtest 3: Math Reasoning */}
            <div id="math-reasoning" className="modern-card" style={{ scrollMarginTop: 100, padding: 26, borderRadius: 18, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
                <div>
                  <span style={{ fontSize: 11, fontWeight: 700, color: "var(--amber-primary)", letterSpacing: "0.05em", textTransform: "uppercase" }}>Core Subtest 03</span>
                  <h3 style={{ fontSize: 22, fontWeight: 800, margin: "4px 0 0 0", color: "var(--text-primary)" }}>3. Mathematical / Quantitative Reasoning</h3>
                </div>
                <span style={{ padding: "4px 12px", borderRadius: 999, background: "var(--amber-light)", color: "var(--amber-primary)", fontSize: 12, fontWeight: 700 }}>
                  Non-Calculator Environment
                </span>
              </div>

              <p style={{ fontSize: 15, lineHeight: 1.7, color: "var(--text-secondary)", marginBottom: 16 }}>
                A math logic lab focused on solving quantitative problems without calculators, exactly like the real exam. It integrates:
              </p>

              <ul style={{ paddingLeft: 20, color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.7, marginBottom: 20 }}>
                <li><b>Core Categories</b>:
                  <ul style={{ marginTop: 6, marginBottom: 6 }}>
                    <li><em>Equations & Systems</em>: Solve linear systems, quadratics, and algebraic unknowns.</li>
                    <li><em>Quantitative Logic</em>: Multi-variable relationships and logic word problems.</li>
                    <li><em>Sequences & Patterns</em>: High-order numerical sequences and series.</li>
                  </ul>
                </li>
                <li><b>Difficulty Selector</b>: Features five distinct tiers — <b>Easy, Medium, Advanced, Expert, and Master</b> (with a comprehensive &apos;All&apos; option). Includes live per-session accuracy tracking.</li>
              </ul>

              <ScreenshotWindow
                item={GALLERY_IMAGES[4]}
                onZoom={() => setLightboxImage(GALLERY_IMAGES[4])}
              />
            </div>
          </section>

          {/* Section 4B: High-Precision Math & Spatial SVG Diagrams */}
          <section id="math-svg-diagrams" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Activity size={24} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                4B. High-Precision Mathematical & Spatial SVG Diagrams
              </h2>
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 24 }}>
              Interactive vector SVG graphics illustrating non-calculator linear algebra systems, 5×5 Latin square cross-hatching elimination rules, and spatial shape sequence transformations:
            </p>
            <MathLogicSVG />
          </section>

          {/* Section 4C: Dynamic Logic Solver & Animated GIF Showcase */}
          <section id="animated-gif-showcase" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Sparkles size={24} style={{ color: "var(--emerald-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                4C. Dynamic Logic Solver & Animated Visual Showcase
              </h2>
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 24 }}>
              Live interactive GIF animation showcase demonstrating real-time neural matrix elimination, spatial shape rotator engines, and high-pressure exam stress alerts:
            </p>
            <GifAnimationShowcase />
          </section>

          {/* Section 5: Subject-Specific Modules */}
          <section id="subject-modules" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Cpu size={24} style={{ color: "var(--rose-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                5. Subject-Specific Modules: Interactive Labs
              </h2>
            </div>

            <div
              style={{
                padding: 18,
                borderRadius: 14,
                background: "var(--amber-light)",
                border: "1px solid var(--amber-primary)",
                color: "var(--text-primary)",
                fontSize: 14,
                marginBottom: 24,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <Zap size={18} style={{ color: "var(--amber-primary)", flexShrink: 0 }} />
              <div>
                <b>Important Architectural Distinction:</b> Unlike the Core Module logic labs, Subject-Specific Modules do <em>not</em> feature manual difficulty selectors. Instead, they are organized directly into structured academic topics and dynamic case study simulations.
              </div>
            </div>

            {/* Interactive Tab Switcher for All 5 Subject Modules */}
            <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
              <button
                onClick={() => setSubjectTab("humanities")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 16px",
                  borderRadius: 10,
                  border: subjectTab === "humanities" ? "2px solid #a855f7" : "1px solid var(--border-subtle)",
                  background: subjectTab === "humanities" ? "rgba(168, 85, 247, 0.15)" : "var(--bg-surface)",
                  color: subjectTab === "humanities" ? "#a855f7" : "var(--text-secondary)",
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                🏛️ Humanities & Social Sciences
              </button>

              <button
                onClick={() => setSubjectTab("economics")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 16px",
                  borderRadius: 10,
                  border: subjectTab === "economics" ? "2px solid #f59e0b" : "1px solid var(--border-subtle)",
                  background: subjectTab === "economics" ? "rgba(245, 158, 11, 0.15)" : "var(--bg-surface)",
                  color: subjectTab === "economics" ? "#f59e0b" : "var(--text-secondary)",
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                📊 Economics & Business Studies
              </button>

              <button
                onClick={() => setSubjectTab("engineering")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 16px",
                  borderRadius: 10,
                  border: subjectTab === "engineering" ? "2px solid var(--accent-primary)" : "1px solid var(--border-subtle)",
                  background: subjectTab === "engineering" ? "var(--accent-light)" : "var(--bg-surface)",
                  color: subjectTab === "engineering" ? "var(--accent-primary)" : "var(--text-secondary)",
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                <Wrench size={15} /> 🛠️ Engineering Stream
              </button>

              <button
                onClick={() => setSubjectTab("medicine")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 16px",
                  borderRadius: 10,
                  border: subjectTab === "medicine" ? "2px solid var(--emerald-primary)" : "1px solid var(--border-subtle)",
                  background: subjectTab === "medicine" ? "var(--emerald-light)" : "var(--bg-surface)",
                  color: subjectTab === "medicine" ? "var(--emerald-primary)" : "var(--text-secondary)",
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                <Stethoscope size={15} /> 🧪 Medicine & Life Sciences
              </button>

              <button
                onClick={() => setSubjectTab("math_nat")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 16px",
                  borderRadius: 10,
                  border: subjectTab === "math_nat" ? "2px solid #06b6d4" : "1px solid var(--border-subtle)",
                  background: subjectTab === "math_nat" ? "rgba(6, 182, 212, 0.15)" : "var(--bg-surface)",
                  color: subjectTab === "math_nat" ? "#06b6d4" : "var(--text-secondary)",
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: "pointer",
                }}
              >
                📐 Math, CS & Natural Sciences
              </button>
            </div>

            {/* Humanities Tab Panel */}
            {subjectTab === "humanities" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="modern-card"
                style={{ padding: 24, borderRadius: 18, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}
              >
                <h3 style={{ fontSize: 20, fontWeight: 800, margin: "0 0 12px 0", color: "var(--text-primary)" }}>
                  🏛️ Humanities & Social Sciences Stream
                </h3>
                <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 16 }}>
                  Covers official TestAS Humanities & Cultural Subtests with 200 comprehensive Case Study Passages and 1,100+ MCQs across 10 core domains:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
                  {[
                    { title: "Philosophy & Epistemology", text: "Kant's Categorical Imperative, Descartes' Skepticism, Kuhn's Paradigm Shifts." },
                    { title: "Sociology & Social Structure", text: "Pierre Bourdieu's Forms of Capital, Max Weber's Bureaucracy, Baudrillard's Simulacra." },
                    { title: "History & Historiography", text: "Primary vs secondary source methodology, Industrial Revolution, Microhistory." },
                    { title: "Linguistics & Semiotics", text: "Ferdinand de Saussure's Signifier/Signified, Peirce's Triad, Chomsky's Universal Grammar." },
                    { title: "Political Science & Governance", text: "Hobbes vs Rousseau, Democratic Backsliding, Nuclear Deterrence." },
                    { title: "Ethics & Moral Philosophy", text: "Trolley Problem Dilemmas, Bioethics, Intergenerational Climate Justice." },
                    { title: "Cognitive & Social Psychology", text: "Gestalt Principles of Perception, Asch Conformity Experiments, Bystander Effect." },
                    { title: "Art History & Hermeneutics", text: "Panofsky's Iconography, Postmodern Architecture, Performance & Digital NFT Art." },
                  ].map((item) => (
                    <div key={item.title} style={{ padding: 14, borderRadius: 10, background: "var(--bg-subtle)", border: "1px solid var(--border-subtle)" }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#a855f7", marginBottom: 4 }}>{item.title}</div>
                      <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>{item.text}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Economics Tab Panel */}
            {subjectTab === "economics" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="modern-card"
                style={{ padding: 24, borderRadius: 18, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}
              >
                <h3 style={{ fontSize: 20, fontWeight: 800, margin: "0 0 12px 0", color: "var(--text-primary)" }}>
                  📊 Economics & Business Studies Stream
                </h3>
                <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 16 }}>
                  Simulates official TestAS Economics Subtests (Analyzing Economic Relations & Analyzing Processes):
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
                  {[
                    { title: "Analyzing Economic Relations", text: "Interpreting supply-demand curves, price elasticity graphs, and market equilibrium." },
                    { title: "Analyzing Processes", text: "Flowcharts, business process diagrams, queueing models, and decision trees." },
                    { title: "Macroeconomic Systems", text: "GDP growth curves, inflation rate dynamics, monetary policy impact models." },
                    { title: "Microeconomic Decisions", text: "Utility maximization curves, marginal cost analysis, consumer surplus calculations." },
                  ].map((item) => (
                    <div key={item.title} style={{ padding: 14, borderRadius: 10, background: "var(--bg-subtle)", border: "1px solid var(--border-subtle)" }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#f59e0b", marginBottom: 4 }}>{item.title}</div>
                      <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>{item.text}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Engineering Tab Panel */}
            {subjectTab === "engineering" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="modern-card"
                style={{ padding: 24, borderRadius: 18, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}
              >
                <h3 style={{ fontSize: 20, fontWeight: 800, margin: "0 0 12px 0", color: "var(--text-primary)" }}>
                  🛠️ Engineering Stream Preparation
                </h3>
                <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 16 }}>
                  Tailored for students entering technical, mechanical, and computer engineering fields in Germany:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
                  {[
                    { title: "Vector Mechanics", text: "Static force systems, mechanical structures, loading calculations." },
                    { title: "Thermodynamics", text: "Temperature scales, thermal expansion, gas laws, cyclic processes." },
                    { title: "Electrical Circuits", text: "DC/AC networks, voltage divider rules, signals, transient states." },
                    { title: "Material Science", text: "Stress, strain, shear modulus, material property diagrams." },
                    { title: "Dynamic Case Studies", text: "Generates interactive loading schematics under exam timing." },
                  ].map((item) => (
                    <div key={item.title} style={{ padding: 14, borderRadius: 10, background: "var(--bg-subtle)", border: "1px solid var(--border-subtle)" }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "var(--accent-primary)", marginBottom: 4 }}>{item.title}</div>
                      <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>{item.text}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Medicine Tab Panel */}
            {subjectTab === "medicine" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="modern-card"
                style={{ padding: 24, borderRadius: 18, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}
              >
                <h3 style={{ fontSize: 20, fontWeight: 800, margin: "0 0 12px 0", color: "var(--text-primary)" }}>
                  🧪 Medicine & Life Sciences Stream
                </h3>
                <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 16 }}>
                  Simulates scientific comprehension for prospective medical candidates:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
                  {[
                    { title: "Human Anatomy", text: "Organ structures, cardiovascular system mechanics, skeletal frame." },
                    { title: "Physiology & Endocrine", text: "Respiratory cycles, central nervous system, hormone pathways." },
                    { title: "Cell Biology & Genetics", text: "Inheritance grids, DNA replication, immunology pathways." },
                    { title: "Biochemistry", text: "Enzyme kinetics, ATP metabolic synthesis cycles." },
                    { title: "Medical Physics & Fluidics", text: "Blood pressure fluid dynamics, radiation physics, ECG signals." },
                    { title: "Interactive Case Studies", text: "SA Node cardiac rhythm simulator, oxygen dissociation curves." },
                  ].map((item) => (
                    <div key={item.title} style={{ padding: 14, borderRadius: 10, background: "var(--bg-subtle)", border: "1px solid var(--border-subtle)" }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "var(--emerald-primary)", marginBottom: 4 }}>{item.title}</div>
                      <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>{item.text}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Math / CS & Natural Sciences Tab Panel */}
            {subjectTab === "math_nat" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="modern-card"
                style={{ padding: 24, borderRadius: 18, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}
              >
                <h3 style={{ fontSize: 20, fontWeight: 800, margin: "0 0 12px 0", color: "var(--text-primary)" }}>
                  📐 Mathematics, Computer Science & Natural Sciences Stream
                </h3>
                <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 16 }}>
                  Covers formal mathematical reasoning, algorithmic logic, and natural science problem solving:
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
                  {[
                    { title: "Formal Mathematics", text: "Linear algebra, matrix operations, calculus limits, probability distributions." },
                    { title: "Algorithmic Logic & CS", text: "Flowchart execution, binary search trees, boolean logic gates, algorithmic complexity." },
                    { title: "Physics Problems", text: "Kinematics, Newton's laws, optics, electromagnetic wave equations." },
                    { title: "Chemistry Reasoning", text: "Stoichiometry, chemical equilibrium, acid-base titration, organic structures." },
                  ].map((item) => (
                    <div key={item.title} style={{ padding: 14, borderRadius: 10, background: "var(--bg-subtle)", border: "1px solid var(--border-subtle)" }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: "#06b6d4", marginBottom: 4 }}>{item.title}</div>
                      <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>{item.text}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </section>

          {/* Section 6: TestDAF Prep Module [NEW] */}
          <section id="testdaf-module" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Languages size={24} style={{ color: "#8b5cf6" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                6. TestDAF German Language Guide & Recommended Books Hub
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 20 }}>
              German university admissions often require demonstrating language proficiency (TestDAF) alongside TestAS scores. TestAS Mastery includes a dedicated <b>TestDAF Guide & Recommended Books Hub</b> to help candidates understand the exam structure and access top preparation resources:
            </p>

            <div
              style={{
                padding: 16,
                borderRadius: 14,
                background: "rgba(139, 92, 246, 0.12)",
                border: "1px solid rgba(139, 92, 246, 0.3)",
                color: "var(--text-primary)",
                fontSize: 14,
                marginBottom: 24,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <Info size={18} style={{ color: "#8b5cf6", flexShrink: 0 }} />
              <div>
                <b>Important Distinction:</b> While TestAS features interactive procedural practice generators and exam simulators, TestDAF on our platform provides structured <b>academic study guides, exam format blueprints (Digital vs. Paper), TDN 4/5 target strategies, and recommended textbook resources</b> (no interactive practice quizzes).
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
              <div className="modern-card" style={{ padding: 20, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: "#8b5cf6", marginBottom: 6 }}>📚 Recommended Textbooks & Study Materials</div>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5, margin: 0 }}>
                  Curated list of top TestDAF preparation books (e.g. <em>Mit Erfolg zum TestDaF</em>, <em>TestDaF-Training 20.15</em>, official sample sets) and strategy guides available in our DRM study library reference.
                </p>
              </div>

              <div className="modern-card" style={{ padding: 20, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: "#8b5cf6", marginBottom: 6 }}>📋 Digital vs. Paper Format Blueprint</div>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5, margin: 0 }}>
                  In-depth breakdown of the 4 exam sections (<em>Lesen, Hören, Schreiben, Sprechen</em>) comparing Digital TestDAF vs. traditional Paper-based TestDAF timings and task structures.
                </p>
              </div>

              <div className="modern-card" style={{ padding: 20, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: "#8b5cf6", marginBottom: 6 }}>🎯 Target Level Strategies (TDN 4 / TDN 5)</div>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5, margin: 0 }}>
                  Strategic guidance on achieving TDN 4/5 levels required for unconditional admission to German universities, including essay frameworks and oral exam tips.
                </p>
              </div>

              <div className="modern-card" style={{ padding: 20, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: "#8b5cf6", marginBottom: 6 }}>🌐 Official Resource & Registration Hub</div>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5, margin: 0 }}>
                  Direct links to g.a.s.t. official sample tests, registration deadlines, exam center locators, and authentic preparation resources.
                </p>
              </div>
            </div>

            <div style={{ marginTop: 24 }}>
              <ScreenshotWindow
                item={GALLERY_IMAGES[9]}
                onZoom={() => setLightboxImage(GALLERY_IMAGES[9])}
              />
            </div>
          </section>

          {/* Section 7: Everyday Task Module */}
          <section id="everyday-task" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Flame size={24} style={{ color: "var(--amber-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                7. Everyday Task Module & Streak Engine
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 20 }}>
              Consistency is the key to memory retention. The <b>Everyday Task Module</b> serves as a balanced daily check, presenting exactly <b>30 cognitive tasks</b> distributed across various difficulties to maintain a steady habit:
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 24 }}>
              <div className="modern-card" style={{ padding: 18, borderRadius: 14, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: "var(--accent-primary)" }}>10 Math Tasks</div>
                <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 6, lineHeight: 1.5 }}>
                  1 easy, 2 medium, 3 advanced, 2 expert, 2 master problems.
                </div>
              </div>
              <div className="modern-card" style={{ padding: 18, borderRadius: 14, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: "var(--emerald-primary)" }}>10 Figure Sequences</div>
                <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 6, lineHeight: 1.5 }}>
                  1 easy, 2 medium, 3 advanced, 2 expert, 2 master spatial rules.
                </div>
              </div>
              <div className="modern-card" style={{ padding: 18, borderRadius: 14, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontSize: 16, fontWeight: 800, color: "var(--amber-primary)" }}>10 Latin Squares</div>
                <div style={{ fontSize: 12, color: "var(--text-secondary)", marginTop: 6, lineHeight: 1.5 }}>
                  1 easy (4×4), 2 medium (5×5), 4 hard (5×5), 3 expert (6×6 / 7×7).
                </div>
              </div>
            </div>

            <ScreenshotWindow
              item={GALLERY_IMAGES[5]}
              onZoom={() => setLightboxImage(GALLERY_IMAGES[5])}
            />
          </section>

          {/* Section 8: User History & Exam Diagnostics [NEW] */}
          <section id="user-history" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <History size={24} style={{ color: "var(--amber-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                8. User Exam History & Diagnostic Tracking
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 20 }}>
              Every exam simulator attempt, practice quiz, and daily task session is automatically archived in your account&apos;s <b>User History Database</b>, providing actionable insights into your preparation progress over time:
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 }}>
              <div className="modern-card" style={{ padding: 20, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)", marginBottom: 6 }}>⏱️ Per-Question Speed Analytics</div>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5, margin: 0 }}>
                  Logs exact response latency (in seconds) per question to pinpoint bottlenecks where hesitation occurs under exam pressure.
                </p>
              </div>

              <div className="modern-card" style={{ padding: 20, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: "var(--accent-primary)", marginBottom: 6 }}>🔍 Attempt Review & Answer Keys</div>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5, margin: 0 }}>
                  Revisit past exam submissions to review selected answers, correct solutions, and AI step-by-step logic breakdowns.
                </p>
              </div>

              <div className="modern-card" style={{ padding: 20, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: "var(--emerald-primary)", marginBottom: 6 }}>📈 Percentile Trajectory Graph</div>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5, margin: 0 }}>
                  Plots your standard score percentiles across multiple practice attempts to measure growth trends toward competitive target scores (110+).
                </p>
              </div>
            </div>
          </section>

          {/* Section 9: Dashboard & Analytics */}
          <section id="dashboard-analytics" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <BarChart3 size={24} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                9. Dashboard & Cognitive Profile Analytics
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 20 }}>
              Progress is tracked securely to help you analyze your preparation curves:
            </p>

            <ul style={{ paddingLeft: 20, color: "var(--text-secondary)", fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>
              <li><b>Interactive Dashboard</b>: Displays your level and XP ranking (ranging from <em>Novice</em> up to <em>Grandmaster</em>), daily streak status, weekly snapstats, and personal best records.</li>
              <li><b>Cognitive Profile Analytics</b>: Maps performance across six key dimensions: <b>Figure Reasoning, Math Logic, Verbal Logic, Speed, Accuracy, and Consistency</b>. This allows you to easily identify which subtest requires more focus.</li>
            </ul>

            <ScreenshotWindow
              item={GALLERY_IMAGES[11]}
              onZoom={() => setLightboxImage(GALLERY_IMAGES[11])}
            />
          </section>

          {/* Section 9B: Interactive TestAS Standard Score Bell Curve & Cognitive Radar */}
          <section id="analytics-graphs" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <BarChart3 size={24} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                9B. Interactive TestAS Score Bell Curve & Cognitive Radar Graphs
              </h2>
            </div>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 24 }}>
              Standardized performance distribution bell curve (0–200 digital scale), 6-axis cognitive profile radar, and subtest speed vs. accuracy analytics with live hover interaction:
            </p>
            <TestASGraphsSection />
          </section>

          {/* Section 10: Time-Bound Exam Simulator */}
          <section id="exam-simulator" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Timer size={24} style={{ color: "var(--amber-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                10. The Time-Bound Exam Simulator
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 20 }}>
              Practicing questions individually is only half the battle; managing your time is the other. The <b>Exam Simulator</b> is a full-fidelity replica of the actual TestAS testing environment:
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
              <div className="modern-card" style={{ padding: 22, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 800, fontSize: 16, color: "var(--text-primary)", marginBottom: 6 }}>
                  Standard Exam Pacing
                </div>
                <div style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  Limits you to exactly 25 minutes per subtest section for the Core Module, and a full 90 minutes for Subject-Specific Modules.
                </div>
              </div>

              <div className="modern-card" style={{ padding: 22, borderRadius: 16, background: "var(--rose-light)", border: "1px solid var(--rose-primary)" }}>
                <div style={{ fontWeight: 800, fontSize: 16, color: "var(--rose-primary)", marginBottom: 6 }}>
                  Low-Time Warning System
                </div>
                <div style={{ fontSize: 14, color: "var(--text-primary)", lineHeight: 1.6 }}>
                  When your countdown timer drops under 2 minutes, the UI transitions to a flashing red active warning state to train pressure control.
                </div>
              </div>

              <div className="modern-card" style={{ padding: 22, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 800, fontSize: 16, color: "var(--text-primary)", marginBottom: 6 }}>
                  Performance Diagnostics
                </div>
                <div style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  Full review showing correct/incorrect choices, speed-per-question metrics, skipped question log, and score percentiles.
                </div>
              </div>
            </div>

            <div style={{ marginTop: 24 }}>
              <ScreenshotWindow
                item={GALLERY_IMAGES[10]}
                onZoom={() => setLightboxImage(GALLERY_IMAGES[10])}
              />
            </div>
          </section>

          {/* Section 11: AI Tutor */}
          <section id="ai-tutor" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Bot size={24} style={{ color: "var(--rose-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                11. Premium AI Tutor & Study Buddy
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 20 }}>
              To ensure you never get stuck, conversational AI assistance is deeply integrated into the platform:
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16, marginBottom: 24 }}>
              <div className="modern-card" style={{ padding: 22, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 16, color: "var(--accent-primary)", marginBottom: 8 }}>
                  <Sparkle size={16} /> On-Demand Explanations
                </div>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
                  Staring at a wrong answer? Click the &quot;AI Tutor&quot; button to receive a step-by-step breakdown of the logical path to the correct option.
                </p>
              </div>

              <div className="modern-card" style={{ padding: 22, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 16, color: "var(--emerald-primary)", marginBottom: 8 }}>
                  <Bot size={16} /> Global Study Buddy
                </div>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
                  A collapsible chat assistant available on every page. You can ask it for strategy advice, formulas, or translation assistance.
                </p>
              </div>

              <div className="modern-card" style={{ padding: 22, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 16, color: "var(--amber-primary)", marginBottom: 8 }}>
                  <Zap size={16} /> Paid Enterprise Infrastructure
                </div>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>
                  All AI features are routed through high-priority, paid production model pipelines. This ensures low response latency, high uptime, and deep reasoning capabilities.
                </p>
              </div>
            </div>

            <ScreenshotWindow
              item={GALLERY_IMAGES[1]}
              onZoom={() => setLightboxImage(GALLERY_IMAGES[1])}
            />
          </section>

          {/* Section 12: Secure Study Library */}
          <section id="study-library" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Library size={24} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                12. Secure DRM Study Library
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 20 }}>
              A clean, built-in document reader for structured study booklets:
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
              <div className="modern-card" style={{ padding: 18, borderRadius: 14, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: "var(--text-primary)", marginBottom: 4 }}>Encrypted Streaming</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>DRM-style encryption prevents raw document downloads.</div>
              </div>
              <div className="modern-card" style={{ padding: 18, borderRadius: 14, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: "var(--text-primary)", marginBottom: 4 }}>Mobile Panning & Zoom</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>Zoom-locked dragging makes it easy to read dense diagrams.</div>
              </div>
              <div className="modern-card" style={{ padding: 18, borderRadius: 14, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: "var(--text-primary)", marginBottom: 4 }}>In-Document Search</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>Debounced search engine highlights keywords instantly across pages.</div>
              </div>
            </div>
          </section>

          {/* Section 12B: German Application Hub & Grade Converter Tools [NEW] */}
          <section id="application-grade-tools" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Wrench size={24} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                12B. German Application Hub & Grade Converter Tools
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 20 }}>
              TestAS Mastery equips candidates with essential German university application utilities integrated directly into the portal:
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 18 }}>
              <div className="modern-card" style={{ padding: 22, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 800, fontSize: 16, color: "var(--accent-primary)", marginBottom: 6 }}>📐 Bavarian Formula Grade Converter</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  Converts international high school or bachelor GPAs into official German university grades (scale 1.0 to 4.0) using the exact Bavarian Formula: <br />
                  <code style={{ fontSize: 11, background: "var(--bg-subtle)", padding: "2px 6px", borderRadius: 4, display: "inline-block", marginTop: 4 }}>
                    German Grade = 1 + 3 * (Nmax - Nd) / (Nmax - Nmin)
                  </code>
                </div>
              </div>

              <div className="modern-card" style={{ padding: 22, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 800, fontSize: 16, color: "var(--emerald-primary)", marginBottom: 6 }}>🏛️ German University Application Hub</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  Interactive checklist, deadline tracking, uni-assist documentation guide, language requirement filters (English vs German degree tracks), and university finder.
                </div>
              </div>

              <div className="modern-card" style={{ padding: 22, borderRadius: 16, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 800, fontSize: 16, color: "#8b5cf6", marginBottom: 6 }}>📊 TestDaF Score Calculator & TDN Guide</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>
                  Calculates target TDN scores (TDN 3, 4, 5) across Reading, Listening, Writing, and Speaking to verify eligibility for German university admission streams.
                </div>
              </div>
            </div>
          </section>

          {/* Section 13: Global Settings */}
          <section id="global-settings" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Globe size={24} style={{ color: "var(--emerald-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                13. Global Accessibility & Settings
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 20 }}>
              TestAS candidates come from every corner of the globe. The platform&apos;s settings provide an identical, high-quality experience everywhere:
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
              <div className="modern-card" style={{ padding: 18, borderRadius: 14, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: "var(--emerald-primary)", marginBottom: 4 }}>100+ Languages</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>Flag-coded language selector localizes layout into native tongues.</div>
              </div>
              <div className="modern-card" style={{ padding: 18, borderRadius: 14, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: "var(--accent-primary)", marginBottom: 4 }}>Sleek Dual Themes</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>Toggle instantly between Dark Mode and Light Mode.</div>
              </div>
              <div className="modern-card" style={{ padding: 18, borderRadius: 14, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: "var(--amber-primary)", marginBottom: 4 }}>Interactive Audio</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>Subtle sound feedback for correct choices and victories.</div>
              </div>
              <div className="modern-card" style={{ padding: 18, borderRadius: 14, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontWeight: 800, fontSize: 14, color: "var(--rose-primary)", marginBottom: 4 }}>Cloud Synchronization</div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5 }}>Streak, XP, and history sync seamlessly across all devices.</div>
              </div>
            </div>
          </section>

          {/* Section 14: Benefits of TestAS Mastery [NEW] */}
          <section id="platform-benefits" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Award size={24} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                14. Key Benefits: Why Choose TestAS Mastery
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 24 }}>
              Comparing TestAS Mastery with traditional paper preparation books or static PDF question banks highlights clear advantages for international candidates:
            </p>

            <div style={{ overflowX: "auto" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", borderRadius: 16, overflow: "hidden", border: "1px solid var(--border-subtle)", background: "var(--bg-surface)", fontSize: 14 }}>
                <thead>
                  <tr style={{ background: "var(--bg-subtle)", borderBottom: "1px solid var(--border-subtle)", textAlign: "left" }}>
                    <th style={{ padding: "16px 20px", color: "var(--text-primary)" }}>Feature / Advantage</th>
                    <th style={{ padding: "16px 20px", color: "var(--rose-primary)" }}>Traditional Books / Static PDFs</th>
                    <th style={{ padding: "16px 20px", color: "var(--emerald-primary)" }}>TestAS Mastery Platform</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "16px 20px", fontWeight: 700, color: "var(--text-primary)" }}>Question Freshness</td>
                    <td style={{ padding: "16px 20px", color: "var(--text-tertiary)" }}>Fixed static questions; leads to memory recall rather than logic skill</td>
                    <td style={{ padding: "16px 20px", color: "var(--emerald-primary)", fontWeight: 800 }}>Infinite procedural problem generation with backtracking verification</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "16px 20px", fontWeight: 700, color: "var(--text-primary)" }}>Language Support</td>
                    <td style={{ padding: "16px 20px", color: "var(--text-tertiary)" }}>English or German only</td>
                    <td style={{ padding: "16px 20px", color: "var(--emerald-primary)", fontWeight: 800 }}>100+ Flag-coded Instant Language Translations</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "16px 20px", fontWeight: 700, color: "var(--text-primary)" }}>Instant Explanation</td>
                    <td style={{ padding: "16px 20px", color: "var(--text-tertiary)" }}>Short, static answer key without step-by-step logic breakdowns</td>
                    <td style={{ padding: "16px 20px", color: "var(--emerald-primary)", fontWeight: 800 }}>Instant AI Step-by-Step Logic Tutor & Floating Study Buddy</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "16px 20px", fontWeight: 700, color: "var(--text-primary)" }}>Exam Simulation</td>
                    <td style={{ padding: "16px 20px", color: "var(--text-tertiary)" }}>Manual timer required; no pressure state warnings</td>
                    <td style={{ padding: "16px 20px", color: "var(--emerald-primary)", fontWeight: 800 }}>Time-Bound Exam Simulator with active low-time red warning state</td>
                  </tr>
                  <tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "16px 20px", fontWeight: 700, color: "var(--text-primary)" }}>Progress Tracking</td>
                    <td style={{ padding: "16px 20px", color: "var(--text-tertiary)" }}>Manual paper grading</td>
                    <td style={{ padding: "16px 20px", color: "var(--emerald-primary)", fontWeight: 800 }}>User History DB, 6-Axis Cognitive Radar & XP Level Rankings</td>
                  </tr>
                  <tr>
                    <td style={{ padding: "16px 20px", fontWeight: 700, color: "var(--text-primary)" }}>Cost Efficiency</td>
                    <td style={{ padding: "16px 20px", color: "var(--text-tertiary)" }}>High recurring costs ($100 - $300 for books)</td>
                    <td style={{ padding: "16px 20px", color: "var(--emerald-primary)", fontWeight: 800 }}>3-Day Free Trial + Nominal one-time pass starting at ₹499</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Section 15: Accounts & Pricing Tiers */}
          <section id="accounts-pricing" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Shield size={24} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                15. Accounts & Pricing Tiers
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 24 }}>
              TestAS Mastery is designed to be universally accessible. It offers flexible tier options, ensuring high-quality preparation is available at a fraction of traditional course costs:
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
              <div className="modern-card" style={{ padding: 26, borderRadius: 18, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontSize: 12, fontWeight: 800, color: "var(--text-tertiary)", textTransform: "uppercase" }}>Free Tier</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: "var(--text-primary)", margin: "6px 0 12px 0" }}>Free Trial Access</div>
                <p style={{ fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 16 }}>
                  Instant access upon registration via Google Sign-In or OTP. Includes 3-day full access pass, followed by basic dashboard tracking and 5 questions/day limit per module.
                </p>
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--emerald-primary)", display: "flex", alignItems: "center", gap: 6 }}>
                  <CheckCircle2 size={16} /> No Credit Card Required
                </div>
              </div>

              <div className="modern-card" style={{ padding: 26, borderRadius: 18, background: "var(--accent-light)", border: "2px solid var(--accent-primary)", position: "relative" }}>
                <div style={{ position: "absolute", top: -12, right: 20, background: "linear-gradient(135deg, #6366f1 0%, #a855f7 100%)", color: "#fff", padding: "4px 12px", borderRadius: 999, fontSize: 10, fontWeight: 800, textTransform: "uppercase", boxShadow: "0 4px 12px rgba(99, 102, 241, 0.4)" }}>
                  BEST VALUE PASS
                </div>
                <div style={{ fontSize: 12, fontWeight: 800, color: "var(--accent-primary)", textTransform: "uppercase" }}>Recommended Tier</div>
                <div style={{ fontSize: 26, fontWeight: 800, color: "var(--text-primary)", margin: "6px 0 4px 0" }}>Premium Access</div>
                <div style={{ fontSize: 14, fontWeight: 800, color: "var(--accent-primary)", marginBottom: 12 }}>
                  Starting at ₹499/mo or ₹999 for 3 Months (One-Time Payment)
                </div>
                <p style={{ fontSize: 14, color: "var(--text-primary)", lineHeight: 1.6, marginBottom: 16 }}>
                  Unlocks unlimited practice across all Core & Subject Modules, TestDAF Guide & Books Hub, complete Time-Bound Exam Simulator, User History DB, full DRM Study Library access, and step-by-step AI Tutor.
                </p>
                <div style={{ fontSize: 13, fontWeight: 700, color: "var(--accent-primary)", display: "flex", alignItems: "center", gap: 6 }}>
                  <CheckCircle2 size={16} /> Non-Recurring Simple Payment
                </div>
              </div>
            </div>
          </section>

          {/* Section 16: Official Telegram Community Hub [NEW] */}
          <section id="telegram-hub" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Send size={24} style={{ color: "#38bdf8" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                16. Official Telegram Community Channel
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 20 }}>
              Join thousands of prospective German university students in our official Telegram community: <b><a href={CONFIG.telegramUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#0284c7" }}>https://t.me/testasprep</a></b>.
            </p>

            <div
              className="modern-card"
              style={{
                padding: 26,
                borderRadius: 18,
                background: "linear-gradient(135deg, rgba(2, 132, 199, 0.14) 0%, rgba(99, 102, 241, 0.14) 100%)",
                border: "1px solid rgba(56, 189, 248, 0.4)",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: "#0284c7",
                    color: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 4px 14px rgba(2, 132, 199, 0.4)",
                  }}
                >
                  <Send size={24} />
                </div>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 18, color: "var(--text-primary)" }}>@testasprep Telegram Channel</div>
                  <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>Direct access to daily challenges, study resources, and peer support</div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 14 }}>
                <div style={{ padding: 14, borderRadius: 10, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "#0284c7", marginBottom: 4 }}>💡 Daily Practice Drops</div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>Fresh Latin Square puzzles, Figure Sequences, and quantitative daily problems.</div>
                </div>

                <div style={{ padding: 14, borderRadius: 10, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "var(--emerald-primary)", marginBottom: 4 }}>📚 PDF & Resource Sharing</div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>Download curated formulas, vocabulary lists, and university application tips.</div>
                </div>

                <div style={{ padding: 14, borderRadius: 10, background: "var(--bg-surface)", border: "1px solid var(--border-subtle)" }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: "var(--amber-primary)", marginBottom: 4 }}>📢 Exam Dates & Alerts</div>
                  <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>Live announcements on upcoming TestAS registration windows and center updates.</div>
                </div>
              </div>

              <div>
                <a
                  href={CONFIG.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glow-telegram"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "12px 24px",
                    borderRadius: 10,
                    fontWeight: 800,
                    fontSize: 15,
                  }}
                >
                  <Send size={16} /> Join Telegram Community (t.me/testasprep) <ExternalLink size={15} />
                </a>
              </div>
            </div>
          </section>

          {/* Section 17: Visual Showcase Gallery */}
          <section id="gallery" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <Maximize2 size={24} style={{ color: "var(--emerald-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                17. Interactive Platform Visual Gallery
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 24 }}>
              Click on any screenshot below to inspect high-resolution UI details of TestAS Mastery:
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 20 }}>
              {GALLERY_IMAGES.map((img) => (
                <motion.div
                  key={img.id}
                  whileHover={{ y: -4 }}
                  onClick={() => setLightboxImage(img)}
                  style={{
                    borderRadius: 16,
                    overflow: "hidden",
                    border: "1px solid var(--border-subtle)",
                    background: "var(--bg-surface)",
                    cursor: "pointer",
                    boxShadow: "var(--shadow-md)",
                  }}
                >
                  <div style={{ position: "relative", height: 190, overflow: "hidden", background: "var(--bg-subtle)" }}>
                    <img
                      src={img.src}
                      alt={img.title}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                    <div
                      style={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        padding: "4px 10px",
                        borderRadius: 6,
                        background: "rgba(0, 0, 0, 0.75)",
                        color: "#fff",
                        fontSize: 10,
                        fontWeight: 800,
                        backdropFilter: "blur(4px)",
                      }}
                    >
                      {img.badge}
                    </div>
                  </div>
                  <div style={{ padding: 16 }}>
                    <div style={{ fontWeight: 800, fontSize: 15, color: "var(--text-primary)", marginBottom: 4 }}>
                      {img.title}
                    </div>
                    <div style={{ fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.4 }}>
                      {img.caption}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Section 18: Legal, Privacy Policy & Terms [NEW] */}
          <section id="legal-privacy" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <FileCheck size={24} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                18. Legal, Privacy Policy & Terms of Service
              </h2>
            </div>

            <p style={{ fontSize: 16, lineHeight: 1.8, color: "var(--text-secondary)", marginBottom: 20 }}>
              TestAS Mastery values user data privacy and security. Full documentation regarding privacy compliance, data collection rules, and terms of service can be viewed directly on our official site:
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
              <a
                href={CONFIG.privacyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="modern-card"
                style={{
                  padding: 22,
                  borderRadius: 16,
                  border: "1px solid var(--border-subtle)",
                  background: "var(--bg-surface)",
                  display: "block",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={{ fontWeight: 800, fontSize: 16, color: "var(--accent-primary)", display: "flex", alignItems: "center", gap: 8 }}>
                    <Shield size={18} /> Official Privacy Policy
                  </div>
                  <ExternalLink size={15} style={{ color: "var(--text-tertiary)" }} />
                </div>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5, margin: 0 }}>
                  Detailed breakdown of encryption standards, zero data selling policy, local storage usage, and profile data retention rights.
                </p>
                <div style={{ fontSize: 12, fontWeight: 800, color: "var(--accent-primary)", marginTop: 12 }}>
                  testasprep.netlify.app/privacy &rarr;
                </div>
              </a>

              <a
                href={CONFIG.termsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="modern-card"
                style={{
                  padding: 22,
                  borderRadius: 16,
                  border: "1px solid var(--border-subtle)",
                  background: "var(--bg-surface)",
                  display: "block",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 }}>
                  <div style={{ fontWeight: 800, fontSize: 16, color: "var(--emerald-primary)", display: "flex", alignItems: "center", gap: 8 }}>
                    <FileText size={18} /> Terms of Service
                  </div>
                  <ExternalLink size={15} style={{ color: "var(--text-tertiary)" }} />
                </div>
                <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.5, margin: 0 }}>
                  User agreement guidelines, acceptable platform use, payment and access pass rules, and intellectual property disclaimers.
                </p>
                <div style={{ fontSize: 12, fontWeight: 800, color: "var(--emerald-primary)", marginTop: 12 }}>
                  testasprep.netlify.app/terms &rarr;
                </div>
              </a>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18, marginTop: 18 }}>
              <ScreenshotWindow
                item={GALLERY_IMAGES[15]}
                onZoom={() => setLightboxImage(GALLERY_IMAGES[15])}
              />
              <ScreenshotWindow
                item={GALLERY_IMAGES[16]}
                onZoom={() => setLightboxImage(GALLERY_IMAGES[16])}
              />
            </div>
          </section>

          {/* Section 19: Resource Hub & External Links */}
          <section id="walkthrough-links" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <FileText size={24} style={{ color: "var(--amber-primary)" }} />
              <h2 style={{ fontSize: 28, fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                19. Video Walkthrough & Resource Hub
              </h2>
            </div>

            {/* Video Placeholder Card */}
            <div
              style={{
                padding: 24,
                borderRadius: 18,
                border: "1px dashed var(--accent-border)",
                background: "var(--accent-light)",
                marginBottom: 32,
                display: "flex",
                alignItems: "center",
                gap: 16,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: "var(--accent-primary)",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Timer size={24} />
              </div>
              <div>
                <div style={{ fontWeight: 800, fontSize: 16, color: "var(--text-primary)" }}>
                  📺 YouTube Video Walkthrough — Coming Soon
                </div>
                <div style={{ fontSize: 14, color: "var(--text-secondary)", marginTop: 4 }}>
                  Stay tuned! An in-depth video guide demonstrating how to navigate the Exam Simulator, Latin Square solver, User History DB, and AI Tutor will be linked here shortly.
                </div>
              </div>
            </div>

            {/* Link Cards Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 16 }}>
              <a
                href={CONFIG.liveAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="modern-card"
                style={{
                  padding: 20,
                  borderRadius: 14,
                  border: "1px solid var(--border-subtle)",
                  background: "var(--bg-surface)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 15, color: "var(--accent-primary)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  🌐 Live Application <ExternalLink size={14} style={{ marginLeft: "auto" }} />
                </div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>testasprep.netlify.app</div>
              </a>

              <a
                href={CONFIG.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="modern-card"
                style={{
                  padding: 20,
                  borderRadius: 14,
                  border: "1px solid var(--border-subtle)",
                  background: "var(--bg-surface)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 15, color: "#0284c7", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  ✈️ Telegram Channel <ExternalLink size={14} style={{ marginLeft: "auto" }} />
                </div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>t.me/testasprep</div>
              </a>

              <a
                href={CONFIG.privacyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="modern-card"
                style={{
                  padding: 20,
                  borderRadius: 14,
                  border: "1px solid var(--border-subtle)",
                  background: "var(--bg-surface)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 15, color: "var(--emerald-primary)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  🔒 Privacy Policy <ExternalLink size={14} style={{ marginLeft: "auto" }} />
                </div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>testasprep.netlify.app/privacy</div>
              </a>

              <a
                href={CONFIG.termsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="modern-card"
                style={{
                  padding: 20,
                  borderRadius: 14,
                  border: "1px solid var(--border-subtle)",
                  background: "var(--bg-surface)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 15, color: "var(--amber-primary)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  📜 Terms of Service <ExternalLink size={14} style={{ marginLeft: "auto" }} />
                </div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)" }}>testasprep.netlify.app/terms</div>
              </a>
            </div>
          </section>

          {/* Section 20: Official Digital TestAS 2025/2026 Blueprint & Scoring Matrix */}
          <section id="official-blueprint" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <Calculator size={24} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ fontSize: "clamp(1.4rem, 2.5vw, 1.75rem)", fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                20. Official Digital TestAS Blueprint & Scoring Matrix
              </h2>
            </div>

            <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 20 }}>
              The <strong>Digital TestAS</strong> (administered by g.a.s.t. / ITB Consulting at licensed global test centers in English or German) runs approximately <strong>3.5 hours</strong> and evaluates general cognitive aptitude alongside subject-specific academic readiness. TestAS Mastery mirrors these exact timings, item counts, and scoring transformations.
            </p>

            <div className="responsive-table-wrap" style={{ marginBottom: 24 }}>
              <table>
                <thead>
                  <tr style={{ background: "var(--bg-subtle)", textAlign: "left", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.05em", color: "var(--text-tertiary)" }}>
                    <th style={{ padding: "14px 16px" }}>Exam Phase</th>
                    <th style={{ padding: "14px 16px" }}>Subtests / Structure</th>
                    <th style={{ padding: "14px 16px" }}>Items</th>
                    <th style={{ padding: "14px 16px" }}>Official Time</th>
                    <th style={{ padding: "14px 16px" }}>Platform Route</th>
                  </tr>
                </thead>
                <tbody style={{ fontSize: 13.5, color: "var(--text-secondary)" }}>
                  <tr style={{ borderTop: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "14px 16px", fontWeight: 700, color: "var(--text-primary)" }}>Core: Figure Sequences</td>
                    <td style={{ padding: "14px 16px" }}>Visual pattern rules, rotation, scaling, shading, mirroring</td>
                    <td style={{ padding: "14px 16px" }}>20 items</td>
                    <td style={{ padding: "14px 16px" }}>25 min (1,500s)</td>
                    <td style={{ padding: "14px 16px", fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--accent-primary)" }}>/figure-sequence</td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "14px 16px", fontWeight: 700, color: "var(--text-primary)" }}>Core: Math Equations</td>
                    <td style={{ padding: "14px 16px" }}>Non-calculator multi-variable systems (unknowns 1–20)</td>
                    <td style={{ padding: "14px 16px" }}>20 items</td>
                    <td style={{ padding: "14px 16px" }}>25 min (1,500s)</td>
                    <td style={{ padding: "14px 16px", fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--accent-primary)" }}>/math</td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "14px 16px", fontWeight: 700, color: "var(--text-primary)" }}>Core: Latin Squares</td>
                    <td style={{ padding: "14px 16px" }}>5×5 A–E deductive grids (unique row/column constraints)</td>
                    <td style={{ padding: "14px 16px" }}>20 items</td>
                    <td style={{ padding: "14px 16px" }}>25 min (1,500s)</td>
                    <td style={{ padding: "14px 16px", fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--accent-primary)" }}>/latin-square</td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "14px 16px", fontWeight: 700, color: "var(--text-primary)" }}>Intermission</td>
                    <td style={{ padding: "14px 16px" }}>Mandatory scheduled rest between Core and Subject</td>
                    <td style={{ padding: "14px 16px" }}>—</td>
                    <td style={{ padding: "14px 16px" }}>30 min</td>
                    <td style={{ padding: "14px 16px", fontFamily: "var(--font-mono)", fontSize: 12 }}>/exam</td>
                  </tr>
                  <tr style={{ borderTop: "1px solid var(--border-subtle)" }}>
                    <td style={{ padding: "14px 16px", fontWeight: 700, color: "var(--text-primary)" }}>Subject Module (1 of 6)</td>
                    <td style={{ padding: "14px 16px" }}>10–15 thematic testlets (4–8 questions per testlet)</td>
                    <td style={{ padding: "14px 16px" }}>45 items (sim)</td>
                    <td style={{ padding: "14px 16px" }}>90 min (5,400s)</td>
                    <td style={{ padding: "14px 16px", fontFamily: "var(--font-mono)", fontSize: 12, color: "var(--emerald-primary)" }}>/exam</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16 }}>
              <div className="saas-callout">
                <div style={{ fontWeight: 800, marginBottom: 6 }}>Bidirectional Score Conversion (Digital 0–200 ↔ Paper 70–130)</div>
                TestAS Mastery implements the official conversion in <code>src/utils/testasScoring.ts</code>:
                <div className="saas-code-block" style={{ marginTop: 10 }}>
                  Digital_Score = (Paper_Standard_Score - 80) * 5{"\n"}
                  Overall_Score = Core_Digital (0–200) + Subject_Digital (0–200){"\n"}
                  Percentile    = Gaussian_CDF(z) via Abramowitz &amp; Stegun (1–99%)
                </div>
                <div style={{ marginTop: 8, fontSize: 13, color: "var(--text-secondary)" }}>
                  <strong>Benchmarks:</strong> 100 = statistical mean; &gt;150 = above average; 200 = top ~2% (equivalent to 120–130 on the legacy paper scale).
                </div>
              </div>

              <div className="saas-callout emerald">
                <div style={{ fontWeight: 800, marginBottom: 6 }}>Modified Bavarian Formula (/grade-converter)</div>
                Used by German universities &amp; Uni-Assist to convert international GPAs to the German 1.0 (best) – 4.0 (minimum pass) scale across 7 country presets (US 4.0, India % &amp; 10-pt CGPA, Pakistan %, China %, IB 45, UK %):
                <div className="saas-code-block" style={{ marginTop: 10 }}>
                  N = 1 + 3 * ((N_max - N_d) / (N_max - N_min))
                </div>
                <div style={{ marginTop: 8, fontSize: 13, color: "var(--text-secondary)" }}>
                  Includes TestAS Numerus Clausus (NC) bonus simulation and target score pace projections.
                </div>
              </div>
            </div>
          </section>

          {/* Section 21: All 6 Subject Modules, Life Sciences, MIN & 32-Book Encrypted Library */}
          <section id="life-sciences-min" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <Dna size={24} style={{ color: "var(--emerald-primary)" }} />
              <h2 style={{ fontSize: "clamp(1.4rem, 2.5vw, 1.75rem)", fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                21. All 6 Subject Modules & 32-Book AES-256 Encrypted Library
              </h2>
            </div>

            <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 20 }}>
              Beyond the Core Module, TestAS Mastery provides dedicated interactive laboratories and case-study testlets for all <strong>six official Digital TestAS Subject Modules</strong>, paired with an encrypted 32-volume PDF reference library.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", gap: 16, marginBottom: 24 }}>
              {[
                {
                  title: "Life Sciences (/life-sciences)",
                  badge: "Digital Only",
                  color: "var(--emerald-primary)",
                  topics: "Molecular Genetics & CRISPR, Biochemistry & Bioenergetics, Cell Biology & Signaling, Evolution & Population Ecology, Plant Physiology & Microbiology, Biotech & Bioinformatics.",
                },
                {
                  title: "MIN: Math, CS & Natural Sciences (/min)",
                  badge: "STEM Core",
                  color: "var(--accent-primary)",
                  topics: "Computer Science & Algorithms, Mathematics & Linear Algebra, Physics & Quantum Mechanics, Chemistry & Reaction Kinetics, Geosciences & Geophysics.",
                },
                {
                  title: "Engineering (/engineering)",
                  badge: "4 Case Studies + 21 Qs",
                  color: "#8b5cf6",
                  topics: "Mechanics & Statics, Thermodynamics & Heat Transfer, Electrical Circuits & Loops, Materials Science & Engineering Design.",
                },
                {
                  title: "Medicine (/medicine)",
                  badge: "Clinical & Bio",
                  color: "var(--rose-primary)",
                  topics: "Human Anatomy & Cardiovascular Mechanics, Physiology & Endocrine Systems, Cell Biology & Genetics, Biochemistry & Behavioral Science.",
                },
                {
                  title: "Economics (/economics)",
                  badge: "Business & Econ",
                  color: "var(--amber-primary)",
                  topics: "Microeconomics & Elasticity, Macroeconomics & Policy, Finance & Capital Markets, Global Trade & Business Strategy.",
                },
                {
                  title: "Humanities & Social Sciences (/humanities)",
                  badge: "Critical Analysis",
                  color: "#0ea5e9",
                  topics: "Philosophy & Ethics, Sociology & Culture, History & Governance, Linguistics & Media Comprehension.",
                },
              ].map((mod) => (
                <div
                  key={mod.title}
                  className="modern-card"
                  style={{
                    padding: 20,
                    borderRadius: 16,
                    border: "1px solid var(--border-subtle)",
                    background: "var(--bg-surface)",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginBottom: 8 }}>
                    <span style={{ fontWeight: 800, fontSize: 15, color: "var(--text-primary)" }}>{mod.title}</span>
                    <span style={{ fontSize: 10, fontWeight: 800, padding: "3px 8px", borderRadius: 999, background: "var(--bg-subtle)", color: mod.color }}>
                      {mod.badge}
                    </span>
                  </div>
                  <p style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>{mod.topics}</p>
                </div>
              ))}
            </div>

            <div className="saas-callout amber">
              <div style={{ fontWeight: 800, marginBottom: 6 }}>AES-256-CBC Encrypted 32-Book PDF Library (/library)</div>
              All 32 preparation books in <code>backend/secure-pdf-library/*.pdf.enc</code> (covering Digital TestAS DE/EN, Engineering 1–5, Medicine 1–3, MIN 1–3, Economics, Computer Science, and TestDaF/Goethe B2–C1) are decrypted on-the-fly via <code>GET /api/books/:id/read</code> using <strong>AES-256-CBC</strong> (SHA-256 key derivation + 16-byte prepended IV) and streamed with <code>Cache-Control: no-store</code> into an in-browser PDF.js viewer with background prefetching and PostgreSQL reading progress sync.
            </div>
          </section>

          {/* Section 22: SaaS Platform Architecture, Security & API Reference */}
          <section id="saas-architecture" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <Server size={24} style={{ color: "var(--accent-primary)" }} />
              <h2 style={{ fontSize: "clamp(1.4rem, 2.5vw, 1.75rem)", fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                22. SaaS Platform Architecture, Security & API Reference
              </h2>
            </div>

            <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 20 }}>
              TestAS Mastery is engineered as a full-stack, production-hardened SaaS application with lazy-loaded client routes, PostgreSQL transactional integrity, geo-verified payments, and multi-provider AI orchestration.
            </p>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 20 }}>
              <div className="modern-card" style={{ padding: 20, borderRadius: 16, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 15, color: "var(--accent-primary)", marginBottom: 10 }}>
                  <Code2 size={18} /> Frontend Stack
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: "var(--text-secondary)", lineHeight: 1.75 }}>
                  <li>React 19 + TypeScript 6 + Vite 8 + PWA</li>
                  <li>Tailwind CSS v4 + Framer Motion 12</li>
                  <li>Zustand 5 state + IndexedDB (<code>idb</code>) + <code>localStorage</code> Mistake Book &amp; Non-Repeating Engine</li>
                  <li>Konva / React-Konva &amp; D3 v7 for Figure Sequences &amp; Cognitive Radar</li>
                </ul>
              </div>

              <div className="modern-card" style={{ padding: 20, borderRadius: 16, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 15, color: "var(--emerald-primary)", marginBottom: 10 }}>
                  <Database size={18} /> Backend &amp; PostgreSQL (9 Tables)
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: "var(--text-secondary)", lineHeight: 1.75 }}>
                  <li>Node.js ESM + Express 4 + <code>pg.Pool</code> with DNS fallback</li>
                  <li>Tables: <code>users</code>, <code>used_payment_ids</code>, <code>password_reset_tokens</code>, <code>daily_challenges</code>, <code>exam_sessions</code>, <code>practice_sessions</code>, <code>subject_practice_sessions</code>, <code>user_achievements</code>, <code>otp_store</code></li>
                  <li>DB triggers auto-sync subscription expiry &amp; XP/level reconciliation</li>
                </ul>
              </div>

              <div className="modern-card" style={{ padding: 20, borderRadius: 16, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 800, fontSize: 15, color: "var(--amber-primary)", marginBottom: 10 }}>
                  <ShieldCheck size={18} /> Auth, Payments &amp; AI Security
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, color: "var(--text-secondary)", lineHeight: 1.75 }}>
                  <li>6-digit <code>crypto.randomInt</code> OTP via Brevo API + <code>httpOnly</code> JWT + Google OAuth</li>
                  <li>Geo-enforced Razorpay: INR (₹799 / ₹1,499 / ₹1,999) vs USD ($8.99 / $16.99 / $23.99) with HMAC-SHA256 webhook &amp; replay protection</li>
                  <li>NVIDIA NIM + OpenRouter multi-key fallback &amp; Vision models (2-month &amp; 3-month plans)</li>
                </ul>
              </div>
            </div>

            <div className="saas-code-block">
              <strong>Core API Surface:</strong>{" "}
              /api/auth/* (send-otp, verify-otp, login, google, me) | /api/subscription/usage (5/day trial gate) | /api/exam/session &amp; /history | /api/everyday/* (15-Q daily challenge) | /api/books/:id/read (AES-256 stream) | /api/payment/* (geo, create-order, verify, webhook) | /api/ai/* (chat, vision, status)
            </div>
          </section>

          {/* Section 23: Comprehensive Candidate & Technical FAQ */}
          <section id="faq-reference" style={{ scrollMarginTop: 100, marginBottom: 56 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <HelpCircle size={24} style={{ color: "var(--emerald-primary)" }} />
              <h2 style={{ fontSize: "clamp(1.4rem, 2.5vw, 1.75rem)", fontWeight: 800, margin: 0, color: "var(--text-primary)" }}>
                23. Comprehensive Candidate & Technical FAQ
              </h2>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {[
                {
                  q: "What is the difference between Digital TestAS and Paper-based TestAS?",
                  a: "The Digital TestAS is taken on a computer at licensed test centers over ~3.5 hours (90-min Core Module with 3×25-min subtests of 20 items each, 30-min break, and 90-min Subject Module with 10–15 testlets). It uses a 0–200 score per module (0–400 overall), whereas the legacy paper format uses a 70–130 standard score scale. TestAS Mastery supports bidirectional conversion via Digital = (Paper - 80) * 5.",
                },
                {
                  q: "What is included in the Free Trial vs. Paid Subscription Plans?",
                  a: "Free accounts receive 5 daily procedural practice puzzles in each Core subtest (Latin Squares, Figure Sequences, Math Reasoning), plus unrestricted access to the Bavarian Formula Grade Converter (/grade-converter), Germany Application Hub (/application-hub), Study Plan Wizard (/study-plan), and official TestAS Guide (/testas-guide). Paid Monthly, Bimonthly, and Quarterly plans unlock full-length timed Exam Simulations (/exam), up to 3 Subject Modules, the 32-book AES-256 encrypted PDF library (/library), and (on Bimonthly & Quarterly plans) the AI Neural Tutor (/ai-tutor).",
                },
                {
                  q: "How does the Bavarian Formula Grade Converter work for German admissions?",
                  a: "The Modified Bavarian Formula N = 1 + 3 * ((N_max - N_d) / (N_max - N_min)) maps your home country GPA/percentage onto the German 1.0–4.0 grading scale. TestAS Mastery includes 7 built-in country presets (US 4.0 GPA, India % & 10-pt CGPA, Pakistan %, China %, IB 45, UK %) and simulates how a high TestAS score improves your Numerus Clausus (NC) ranking.",
                },
                {
                  q: "How does the Non-Repeating Question Engine & Mistake Book prevent duplicate practice?",
                  a: "Every solved question ID is tracked per module and difficulty tier in localStorage (testas_exam_answered_) so you never see repeated items until the entire pool is exhausted, while wrong answers are automatically logged to the Mistake Book (testas_mistake_book) for targeted review.",
                },
                {
                  q: "How are payments and regional pricing secured?",
                  a: "Pricing is automatically geo-resolved server-side via /api/geo (INR ₹799/₹1,499/₹1,999 in India; USD $8.99/$16.99/$23.99 globally). All Razorpay orders are verified with HMAC-SHA256 signatures and atomic payment_id replay protection in PostgreSQL.",
                },
              ].map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    style={{
                      borderRadius: 14,
                      border: "1px solid var(--border-subtle)",
                      background: "var(--bg-surface)",
                      overflow: "hidden",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      style={{
                        width: "100%",
                        padding: "16px 20px",
                        background: "transparent",
                        border: "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 12,
                        textAlign: "left",
                        cursor: "pointer",
                        color: "var(--text-primary)",
                        fontWeight: 700,
                        fontSize: 15,
                      }}
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        size={18}
                        style={{
                          flexShrink: 0,
                          color: "var(--accent-primary)",
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.2s ease",
                        }}
                      />
                    </button>
                    {isOpen && (
                      <div style={{ padding: "0 20px 18px 20px", fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.7 }}>
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* Footer Disclaimer & Legal Links */}
          <footer
            style={{
              paddingTop: 32,
              borderTop: "1px solid var(--border-subtle)",
              fontSize: 13,
              color: "var(--text-tertiary)",
              lineHeight: 1.6,
            }}
          >
            <p style={{ margin: "0 0 16px 0" }}>
              <em>Disclaimer: TestAS Mastery is an independent preparation platform. It is not affiliated with, sponsored by, or endorsed by ITB Consulting GmbH or g.a.s.t. All official TestAS trademarks are the property of their respective owners.</em>
            </p>
            <div style={{ marginBottom: 20 }}>
              <ScreenshotWindow
                item={GALLERY_IMAGES[14]}
                onZoom={() => setLightboxImage(GALLERY_IMAGES[14])}
              />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 16 }}>
              <div>© 2026 TestAS Mastery. All rights reserved.</div>

              <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
                <a href={CONFIG.privacyUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)" }}>
                  Privacy Policy
                </a>
                <a href={CONFIG.termsUrl} target="_blank" rel="noopener noreferrer" style={{ color: "var(--text-secondary)" }}>
                  Terms of Service
                </a>
                <a href={CONFIG.telegramUrl} target="_blank" rel="noopener noreferrer" style={{ color: "#0284c7", fontWeight: 700 }}>
                  Telegram Channel
                </a>
                <a href={`mailto:${CONFIG.contactEmail}`} style={{ color: "var(--accent-primary)", fontWeight: 600 }}>
                  {CONFIG.contactEmail}
                </a>
              </div>
            </div>
          </footer>

        </main>
      </div>

      {/* Lightbox Image Modal */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 200,
              background: "rgba(0, 0, 0, 0.88)",
              backdropFilter: "blur(12px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
            }}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="browser-window"
              style={{
                maxWidth: 1060,
                width: "100%",
                maxHeight: "90vh",
                display: "flex",
                flexDirection: "column",
                background: "var(--bg-surface)",
              }}
            >
              <div className="browser-header">
                <div className="browser-dot red" />
                <div className="browser-dot yellow" />
                <div className="browser-dot green" />
                <div className="browser-url-bar">{lightboxImage.url}</div>
                <button
                  onClick={() => setLightboxImage(null)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--text-tertiary)",
                    cursor: "pointer",
                    padding: 4,
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <div style={{ padding: 20, overflowY: "auto", flex: 1, textAlign: "center" }}>
                <img
                  src={lightboxImage.src}
                  alt={lightboxImage.title}
                  style={{ maxWidth: "100%", maxHeight: "65vh", borderRadius: 10, objectFit: "contain" }}
                />
                <div style={{ marginTop: 16, textAlign: "left" }}>
                  <div style={{ fontWeight: 800, fontSize: 18, color: "var(--text-primary)", marginBottom: 4 }}>
                    {lightboxImage.title}
                  </div>
                  <p style={{ fontSize: 14, color: "var(--text-secondary)", margin: 0 }}>
                    {lightboxImage.caption}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
  // Subcomponent: Animated Brand Logo with Glowing Pulse Ring
  function AnimatedLogo({ size = 44, className = "" }: { size?: number; className?: string }) {
    return (
      <motion.div
        whileHover={{ scale: 1.08, rotate: 2 }}
        whileTap={{ scale: 0.95 }}
        className={`animated-logo-wrapper ${className}`}
        style={{ width: size, height: size }}
      >
        <img
          src="/logo.webp"
          alt="TestAS Mastery Official Brand Logo"
          className="animated-logo-img"
          style={{ width: "100%", height: "100%", padding: size > 60 ? 5 : 2 }}
        />
      </motion.div>
    );
  }

  // Subcomponent: Styled Browser Frame for Screenshots
  function ScreenshotWindow({
    item,
    onZoom,
  }: {
    item: ScreenshotItem;
    onZoom: () => void;
  }) {
    return (
      <div className="browser-window" style={{ marginTop: 18, marginBottom: 18 }}>
        <div className="browser-header">
          <div className="browser-dot red" />
          <div className="browser-dot yellow" />
          <div className="browser-dot green" />
          <div className="browser-url-bar">{item.url}</div>
          <button
            onClick={onZoom}
            title="Zoom image"
            style={{
              background: "none",
              border: "none",
              color: "var(--text-tertiary)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 4,
              fontSize: 11,
              fontWeight: 600,
            }}
          >
            <Maximize2 size={13} /> Expand
          </button>
        </div>

        <div
          onClick={onZoom}
          className="zoomable-img"
          style={{ position: "relative", overflow: "hidden", background: "var(--bg-subtle)" }}
        >
          <img
            src={item.src}
            alt={item.title}
            style={{ width: "100%", display: "block", height: "auto" }}
          />
          <div
            style={{
              position: "absolute",
              bottom: 12,
              right: 12,
              background: "rgba(15, 23, 42, 0.8)",
              backdropFilter: "blur(6px)",
              color: "#fff",
              padding: "6px 12px",
              borderRadius: 6,
              fontSize: 12,
              fontWeight: 700,
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <Maximize2 size={12} /> Click to View Fullscreen
          </div>
        </div>

        <div style={{ padding: "12px 16px", borderTop: "1px solid var(--border-subtle)", background: "var(--bg-subtle)", fontSize: 13, color: "var(--text-secondary)" }}>
          📷 <b>Screenshot Preview:</b> {item.caption}
        </div>
      </div>
    );
  }

  // ============================================================================
  // Subcomponent 1: Math & Visual Spatial Logic SVGs (MathLogicSVG)
  // ============================================================================
  function MathLogicSVG() {
    const [activeTab, setActiveTab] = useState<"math" | "latin" | "figure">("math");
    const [selectedCell, setSelectedCell] = useState<{ r: number; c: number } | null>({ r: 2, c: 2 }); // 0-indexed cell (2,2) -> 3rd row, 3rd col '?'

    return (
      <div className="modern-card" style={{ padding: 24, borderRadius: 18, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}>
        {/* Tab Controls */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20, flexWrap: "wrap" }}>
          <button
            onClick={() => setActiveTab("math")}
            style={{
              padding: "8px 16px",
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 700,
              border: activeTab === "math" ? "2px solid var(--accent-primary)" : "1px solid var(--border-subtle)",
              background: activeTab === "math" ? "var(--accent-light)" : "var(--bg-subtle)",
              color: activeTab === "math" ? "var(--accent-primary)" : "var(--text-secondary)",
              cursor: "pointer",
            }}
          >
            📐 Quantitative Function & Matrix System
          </button>

          <button
            onClick={() => setActiveTab("latin")}
            style={{
              padding: "8px 16px",
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 700,
              border: activeTab === "latin" ? "2px solid var(--emerald-primary)" : "1px solid var(--border-subtle)",
              background: activeTab === "latin" ? "var(--emerald-light)" : "var(--bg-subtle)",
              color: activeTab === "latin" ? "var(--emerald-primary)" : "var(--text-secondary)",
              cursor: "pointer",
            }}
          >
            🧩 5×5 Latin Square Cross-Hatching Logic
          </button>

          <button
            onClick={() => setActiveTab("figure")}
            style={{
              padding: "8px 16px",
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 700,
              border: activeTab === "figure" ? "2px solid var(--amber-primary)" : "1px solid var(--border-subtle)",
              background: activeTab === "figure" ? "var(--amber-light)" : "var(--bg-subtle)",
              color: activeTab === "figure" ? "var(--amber-primary)" : "var(--text-secondary)",
              cursor: "pointer",
            }}
          >
            🔄 Spatial Rotation & Rule Transformation
          </button>
        </div>

        {/* Tab 1: Math & Quantitative System */}
        {activeTab === "math" && (
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
              Non-Calculator Quantitative Reasoning: Function Curve & Algebraic Matrix Vector System
            </div>
            <div style={{ width: "100%", overflowX: "auto", background: "var(--bg-subtle)", padding: 16, borderRadius: 14, border: "1px solid var(--border-subtle)" }}>
              <svg viewBox="0 0 760 300" style={{ width: "100%", height: "auto", minWidth: 600, display: "block" }}>
                {/* Background Grid Lines */}
                <defs>
                  <pattern id="math-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="var(--border-subtle)" strokeWidth="0.5" opacity="0.6" />
                  </pattern>
                  <linearGradient id="math-area-grad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                <rect width="760" height="300" fill="url(#math-grid)" rx="8" />

                {/* Axes */}
                <line x1="50" y1="240" x2="720" y2="240" stroke="var(--text-tertiary)" strokeWidth="2" />
                <line x1="100" y1="30" x2="100" y2="270" stroke="var(--text-tertiary)" strokeWidth="2" />
                <text x="730" y="244" fill="var(--text-tertiary)" fontSize="12" fontWeight="700">x</text>
                <text x="100" y="20" fill="var(--text-tertiary)" fontSize="12" fontWeight="700" textAnchor="middle">y = f(x)</text>

                {/* Gaussian Curve */}
                <path
                  d="M 100 240 Q 220 240, 280 180 T 400 60 T 520 180 T 640 240 L 700 240"
                  fill="none"
                  stroke="#6366f1"
                  strokeWidth="3.5"
                />
                <path
                  d="M 100 240 Q 220 240, 280 180 T 400 60 T 520 180 T 640 240 L 640 240 L 100 240 Z"
                  fill="url(#math-area-grad)"
                />

                {/* Tangent Vector & Point */}
                <line x1="300" y1="180" x2="500" y2="20" stroke="#ec4899" strokeWidth="2" strokeDasharray="4 4" />
                <circle cx="400" cy="60" r="6" fill="#6366f1" stroke="#fff" strokeWidth="2" />
                <text x="415" y="55" fill="var(--text-primary)" fontSize="12" fontWeight="800">Peak Apex: (μ = 100, σ = 15)</text>

                {/* Matrix System Callout Box */}
                <g transform="translate(480, 110)">
                  <rect width="240" height="130" rx="10" fill="var(--bg-surface)" stroke="var(--border-strong)" strokeWidth="1.5" />
                  <text x="16" y="28" fill="var(--accent-primary)" fontSize="13" fontWeight="800">Algebraic Unknown System:</text>
                  <text x="16" y="54" fill="var(--text-primary)" fontSize="13" fontFamily="monospace" fontWeight="700">[ 2x - y = 7 ]</text>
                  <text x="16" y="74" fill="var(--text-primary)" fontSize="13" fontFamily="monospace" fontWeight="700">[ 3x + 4y = 16 ]</text>
                  <line x1="16" y1="84" x2="220" y2="84" stroke="var(--border-subtle)" strokeWidth="1" />
                  <text x="16" y="106" fill="var(--emerald-primary)" fontSize="12" fontWeight="800">⇒ Solved: x = 4, y = 1</text>
                </g>

                {/* Sequence Formula Badge */}
                <g transform="translate(120, 50)">
                  <rect width="210" height="60" rx="8" fill="rgba(16, 185, 129, 0.12)" stroke="var(--emerald-primary)" strokeWidth="1" />
                  <text x="12" y="24" fill="var(--emerald-primary)" fontSize="11" fontWeight="800">Sequence Formula Rule:</text>
                  <text x="12" y="44" fill="var(--text-primary)" fontSize="13" fontFamily="monospace" fontWeight="700">aₙ = a₁ + (n-1)d + Δc</text>
                </g>
              </svg>
            </div>
          </div>
        )}

        {/* Tab 2: Latin Square Cross-Hatching SVG */}
        {activeTab === "latin" && (
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
              Interactive 5×5 Latin Square Elimination Grid (Click &quot;?&quot; to inspect cross-hatching vectors)
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20, alignItems: "center" }}>
              <div style={{ background: "var(--bg-subtle)", padding: 16, borderRadius: 14, border: "1px solid var(--border-subtle)" }}>
                <svg viewBox="0 0 400 400" style={{ width: "100%", height: "auto", display: "block" }}>
                  {/* 5x5 Grid Cells */}
                  {[
                    ["A", "B", "C", "D", "E"],
                    ["B", "C", "D", "E", "A"],
                    ["D", "E", "?", "A", "B"],
                    ["E", "A", "B", "C", "D"],
                    ["C", "D", "E", "A", "B"],
                  ].map((row, r) =>
                    row.map((val, c) => {
                      const isTarget = r === 2 && c === 2;
                      const isSameRow = selectedCell && selectedCell.r === r;
                      const isSameCol = selectedCell && selectedCell.c === c;
                      const isSelected = selectedCell && selectedCell.r === r && selectedCell.c === c;

                      let bg = "var(--bg-surface)";
                      let stroke = "var(--border-subtle)";
                      let textColor = "var(--text-primary)";

                      if (isTarget) {
                        bg = "rgba(234, 179, 8, 0.25)";
                        stroke = "var(--amber-primary)";
                        textColor = "var(--amber-primary)";
                      } else if (isSameRow || isSameCol) {
                        bg = "rgba(99, 102, 241, 0.12)";
                        stroke = "rgba(99, 102, 241, 0.4)";
                      }

                      return (
                        <g
                          key={`${r}-${c}`}
                          onClick={() => setSelectedCell({ r, c })}
                          style={{ cursor: "pointer" }}
                        >
                          <rect
                            x={20 + c * 72}
                            y={20 + r * 72}
                            width={66}
                            height={66}
                            rx={10}
                            fill={bg}
                            stroke={stroke}
                            strokeWidth={isSelected ? 3 : 1.5}
                          />
                          <text
                            x={20 + c * 72 + 33}
                            y={20 + r * 72 + 42}
                            textAnchor="middle"
                            fill={textColor}
                            fontSize={isTarget ? "26" : "20"}
                            fontWeight={isTarget ? "900" : "700"}
                          >
                            {val}
                          </text>
                        </g>
                      );
                    })
                  )}

                  {/* Cross-hatching Highlight Lines */}
                  {selectedCell && (
                    <>
                      <line x1="20" y1={20 + selectedCell.r * 72 + 33} x2="380" y2={20 + selectedCell.r * 72 + 33} stroke="#ef4444" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.8" />
                      <line x1={20 + selectedCell.c * 72 + 33} y1="20" x2={20 + selectedCell.c * 72 + 33} y2="380" stroke="#10b981" strokeWidth="2.5" strokeDasharray="6 4" opacity="0.8" />
                    </>
                  )}
                </svg>
              </div>

              {/* Explanatory Panel */}
              <div style={{ padding: 18, borderRadius: 14, background: "var(--bg-subtle)", border: "1px solid var(--border-subtle)" }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: "var(--amber-primary)", marginBottom: 8 }}>
                  🎯 Target Cell Inspection (Row 3, Col 3)
                </div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 12 }}>
                  <p style={{ margin: "0 0 6px 0" }}><b>Row 3 Contains:</b> D, E, A, B</p>
                  <p style={{ margin: "0 0 6px 0" }}><b>Col 3 Contains:</b> C, D, E, B</p>
                </div>
                <div style={{ padding: 12, borderRadius: 10, background: "var(--emerald-light)", border: "1px solid var(--emerald-primary)", color: "var(--emerald-primary)", fontWeight: 800, fontSize: 13 }}>
                  ✓ Elimination Proof: Letter &quot;C&quot; is the ONLY symbol missing from Row 3. Thus, Cell (3,3) = &quot;C&quot;.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab 3: Spatial Rotation & Rule Transformation SVG */}
        {activeTab === "figure" && (
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>
              Figure Sequences: 4-Frame Spatial Transformation Pipeline (Rotation + Shading + Scale)
            </div>
            <div style={{ width: "100%", overflowX: "auto", background: "var(--bg-subtle)", padding: 20, borderRadius: 14, border: "1px solid var(--border-subtle)" }}>
              <svg viewBox="0 0 760 220" style={{ width: "100%", height: "auto", minWidth: 600, display: "block" }}>
                {/* Frame 1: 0 deg */}
                <g transform="translate(40, 30)">
                  <rect width="130" height="130" rx="12" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1.5" />
                  <text x="65" y="-8" textAnchor="middle" fill="var(--text-tertiary)" fontSize="11" fontWeight="700">Step 1 (0°)</text>
                  <polygon points="65,30 95,95 35,95" fill="#6366f1" opacity="0.9" />
                  <circle cx="65" cy="45" r="5" fill="#fff" />
                </g>

                <path d="M 185 95 L 215 95" stroke="var(--text-tertiary)" strokeWidth="2" />
                <text x="200" y="85" textAnchor="middle" fill="var(--accent-primary)" fontSize="10" fontWeight="800">+90° Clockwise</text>

                {/* Frame 2: 90 deg */}
                <g transform="translate(230, 30)">
                  <rect width="130" height="130" rx="12" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1.5" />
                  <text x="65" y="-8" textAnchor="middle" fill="var(--text-tertiary)" fontSize="11" fontWeight="700">Step 2 (90°)</text>
                  <polygon points="100,65 35,95 35,35" fill="#a855f7" opacity="0.9" />
                  <circle cx="85" cy="65" r="6" fill="#fff" />
                </g>

                <path d="M 375 95 L 405 95" stroke="var(--text-tertiary)" strokeWidth="2" />
                <text x="390" y="85" textAnchor="middle" fill="var(--emerald-primary)" fontSize="10" fontWeight="800">+90° Clockwise</text>

                {/* Frame 3: 180 deg */}
                <g transform="translate(420, 30)">
                  <rect width="130" height="130" rx="12" fill="var(--bg-surface)" stroke="var(--border-subtle)" strokeWidth="1.5" />
                  <text x="65" y="-8" textAnchor="middle" fill="var(--text-tertiary)" fontSize="11" fontWeight="700">Step 3 (180°)</text>
                  <polygon points="65,100 35,35 95,35" fill="#14b8a6" opacity="0.9" />
                  <circle cx="65" cy="85" r="7" fill="#fff" />
                </g>

                <path d="M 565 95 L 595 95" stroke="var(--text-tertiary)" strokeWidth="2" />
                <text x="580" y="85" textAnchor="middle" fill="var(--amber-primary)" fontSize="10" fontWeight="800">Target ?</text>

                {/* Frame 4: Target (270 deg) */}
                <g transform="translate(610, 30)">
                  <rect width="130" height="130" rx="12" fill="rgba(234, 179, 8, 0.15)" stroke="var(--amber-primary)" strokeWidth="2" strokeDasharray="4 4" />
                  <text x="65" y="-8" textAnchor="middle" fill="var(--amber-primary)" fontSize="11" fontWeight="800">Target Step 4 (270°)</text>
                  <polygon points="30,65 95,35 95,95" fill="#eab308" />
                  <circle cx="45" cy="65" r="8" fill="#fff" />
                  <text x="65" y="148" textAnchor="middle" fill="var(--amber-primary)" fontSize="11" fontWeight="800">✓ Correct Choice</text>
                </g>
              </svg>
            </div>
          </div>
        )}
      </div>
    );
  }

  // ============================================================================
  // Subcomponent 2: Dynamic Logic Solver & GIF Showcase (GifAnimationShowcase)
  // ============================================================================
  function GifAnimationShowcase() {
    const [isPlaying, setIsPlaying] = useState(true);
    const [stepIndex, setStepIndex] = useState(1);

    useEffect(() => {
      if (!isPlaying) return;
      const interval = setInterval(() => {
        setStepIndex((prev) => (prev % 5) + 1);
      }, 1800);
      return () => clearInterval(interval);
    }, [isPlaying]);

    return (
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 20 }}>
        {/* Card 1: Neural Matrix Solver Loop */}
        <div className="modern-card" style={{ padding: 22, borderRadius: 18, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: "var(--accent-primary)", display: "flex", alignItems: "center", gap: 6 }}>
              <Sparkles size={16} /> Neural Solver Animation Loop
            </div>
            <span style={{ fontSize: 10, fontWeight: 800, padding: "3px 8px", borderRadius: 999, background: "var(--accent-light)", color: "var(--accent-primary)" }}>
              LIVE SOLVER
            </span>
          </div>

          {/* Animated Keyframe Graphic Container */}
          <div style={{ height: 180, borderRadius: 12, background: "var(--bg-subtle)", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--border-subtle)" }}>
            <motion.div
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ repeat: Infinity, duration: 12, ease: "linear" }}
              style={{ width: 120, height: 120, borderRadius: "50%", position: "absolute" }}
            >
              <svg viewBox="0 0 120 120" style={{ width: "100%", height: "100%" }}>
                <circle cx="60" cy="60" r="54" fill="none" stroke="#6366f1" strokeWidth="2" strokeDasharray="12 6" />
                <circle cx="60" cy="60" r="40" fill="none" stroke="#a855f7" strokeWidth="1.5" strokeDasharray="8 4" />
              </svg>
            </motion.div>

            <div style={{ zIndex: 2, textAlign: "center" }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: "var(--accent-primary)" }}>STEP {stepIndex}/5</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: "var(--text-secondary)", marginTop: 4 }}>
                {stepIndex === 1 && "🔍 Scanning Row 1 Clues..."}
                {stepIndex === 2 && "⚡ Eliminating Letter 'A'..."}
                {stepIndex === 3 && "🎯 Filtering Intersecting Col 3..."}
                {stepIndex === 4 && "✨ Unique Candidate 'C' Identified!"}
                {stepIndex === 5 && "✅ Backtracking Grid Solved!"}
              </div>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14 }}>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              style={{
                padding: "6px 14px",
                borderRadius: 8,
                fontSize: 12,
                fontWeight: 700,
                border: "1px solid var(--border-strong)",
                background: "var(--bg-surface)",
                color: "var(--text-primary)",
                cursor: "pointer",
              }}
            >
              {isPlaying ? "⏸ Pause Loop" : "▶ Play Animation"}
            </button>
            <span style={{ fontSize: 11, color: "var(--text-tertiary)" }}>Backtracking verification speed: 1.8s/step</span>
          </div>
        </div>

        {/* Card 2: Spatial Rotator GIF Simulation */}
        <div className="modern-card" style={{ padding: 22, borderRadius: 18, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: "var(--emerald-primary)", display: "flex", alignItems: "center", gap: 6 }}>
              <Layers size={16} /> Spatial Rotator GIF Engine
            </div>
            <span style={{ fontSize: 10, fontWeight: 800, padding: "3px 8px", borderRadius: 999, background: "var(--emerald-light)", color: "var(--emerald-primary)" }}>
              SPATIAL 3D
            </span>
          </div>

          <div style={{ height: 180, borderRadius: 12, background: "var(--bg-subtle)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", border: "1px solid var(--border-subtle)" }}>
            <motion.div
              animate={{ rotate: [0, 90, 180, 270, 360], scale: [1, 1.15, 1, 0.9, 1] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              style={{ width: 80, height: 80, borderRadius: 16, background: "linear-gradient(135deg, #10b981 0%, #06b6d4 100%)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(16, 185, 129, 0.4)" }}
            >
              <span style={{ fontSize: 26, fontWeight: 900, color: "#fff" }}>❖</span>
            </motion.div>

            <div style={{ position: "absolute", bottom: 10, left: 12, right: 12, display: "flex", justifyContent: "space-between", fontSize: 11, fontWeight: 700, color: "var(--text-secondary)" }}>
              <span>Rotation: 90° Interval</span>
              <span>Duplicate Suppressed ✓</span>
            </div>
          </div>

          <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 14, marginBottom: 0, lineHeight: 1.5 }}>
            Simulates dynamic shape transformation vectors with real-time collision detection and duplicate pattern suppression filters.
          </p>
        </div>

        {/* Card 3: Time-Bound Stress Warning Pulse */}
        <div className="modern-card" style={{ padding: 22, borderRadius: 18, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <div style={{ fontWeight: 800, fontSize: 15, color: "var(--amber-primary)", display: "flex", alignItems: "center", gap: 6 }}>
              <Timer size={16} /> Pressure Timer Alert Pulse
            </div>
            <span style={{ fontSize: 10, fontWeight: 800, padding: "3px 8px", borderRadius: 999, background: "var(--amber-light)", color: "var(--amber-primary)" }}>
              EXAM SIMULATOR
            </span>
          </div>

          <div style={{ height: 180, borderRadius: 12, background: "var(--bg-subtle)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", border: "1px solid var(--border-subtle)" }}>
            <motion.div
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ repeat: Infinity, duration: 1.2 }}
              style={{ padding: "12px 24px", borderRadius: 14, background: "rgba(239, 68, 68, 0.15)", border: "2px solid #ef4444", color: "#ef4444", textAlign: "center" }}
            >
              <div style={{ fontSize: 10, fontWeight: 900, letterSpacing: "0.1em", textTransform: "uppercase" }}>⚠️ LOW TIME WARNING</div>
              <div style={{ fontSize: 32, fontWeight: 900, fontFamily: "monospace" }}>01:42</div>
            </motion.div>
            <div style={{ fontSize: 11, fontWeight: 700, color: "var(--emerald-primary)", marginTop: 12 }}>
              ⚡ Streak Multiplier: +150 XP Active
            </div>
          </div>

          <p style={{ fontSize: 13, color: "var(--text-secondary)", marginTop: 14, marginBottom: 0, lineHeight: 1.5 }}>
            Prepares test-takers for high-pressure final minutes with red UI pulses and rapid-elimination heuristics.
          </p>
        </div>
      </div>
    );
  }

  // ============================================================================
  // Subcomponent 3: Interactive TestAS Score Bell Curve & Cognitive Radar Graphs (TestASGraphsSection)
  // ============================================================================
  function TestASGraphsSection() {
    const [selectedScore, setSelectedScore] = useState<number>(100);
    const [visibleRadarLayers, setVisibleRadarLayers] = useState({
      user: true,
      top2: true,
      avg: true,
    });

    const SCORE_NODES = [
      { score: 50, percentile: "5th", label: "Lower Threshold", desc: "Basic cognitive foundation; needs focused module preparation.", color: "#ef4444" },
      { score: 75, percentile: "16th", label: "Below Average", desc: "Approaching mean performance; practice row-column elimination.", color: "#f59e0b" },
      { score: 100, percentile: "50th", label: "Center Mean (100)", desc: "Official TestAS median score. Qualified for standard admissions.", color: "#3b82f6" },
      { score: 115, percentile: "84th", label: "Above Average", desc: "High competitive tier for German Technical Universities (TU9).", color: "#10b981" },
      { score: 130, percentile: "95th", label: "High Honors Standard", desc: "Top 5% candidate pool. Unconditional entry recommendation.", color: "#8b5cf6" },
      { score: 150, percentile: "98th", label: "Top 2% Target", desc: "Elite performance bracket. Eligible for top merit scholarships.", color: "#ec4899" },
      { score: 200, percentile: "99.9th", label: "Grandmaster Peak (200)", desc: "Maximum digital TestAS score ceiling achieved.", color: "#eab308" },
    ];

    const activeScoreData = SCORE_NODES.find((s) => s.score === selectedScore) || SCORE_NODES[2];

    // 6-Axis Radar Data
    const RADAR_AXES = [
      { name: "Math Logic", key: "math" },
      { name: "Spatial Reasoning", key: "spatial" },
      { name: "Latin Square Speed", key: "latin" },
      { name: "Time Management", key: "time" },
      { name: "TestDAF German", key: "testdaf" },
      { name: "Pattern Detection", key: "pattern" },
    ];

    const USER_SCORES = [90, 85, 94, 88, 82, 92];
    const TOP2_SCORES = [98, 96, 99, 95, 92, 98];
    const AVG_SCORES = [50, 50, 50, 50, 50, 50];

    const getRadarPolygonPath = (scores: number[]) => {
      const center = 140;
      const maxR = 100;
      return scores
        .map((val, i) => {
          const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
          const r = (val / 100) * maxR;
          const x = center + r * Math.cos(angle);
          const y = center + r * Math.sin(angle);
          return `${x},${y}`;
        })
        .join(" ");
    };

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
        {/* Graph 1: TestAS Standard Score Bell Curve (0-200 Scale) */}
        <div className="modern-card" style={{ padding: 26, borderRadius: 18, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 12, marginBottom: 16 }}>
            <div>
              <span style={{ fontSize: 11, fontWeight: 800, color: "var(--accent-primary)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Standardized Analytics</span>
              <h3 style={{ fontSize: 22, fontWeight: 800, margin: "4px 0 0 0", color: "var(--text-primary)" }}>
                1. Digital TestAS Standard Score Bell Curve Distribution (0–200 Scale)
              </h3>
            </div>
            <span style={{ padding: "4px 12px", borderRadius: 999, background: "var(--accent-light)", color: "var(--accent-primary)", fontSize: 12, fontWeight: 700 }}>
              Mean μ = 100 | σ = 15
            </span>
          </div>

          <p style={{ fontSize: 15, color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 20 }}>
            Click on any score benchmark dot below to inspect percentile rank data, candidate density percentage, and admission suitability:
          </p>

          {/* SVG Bell Curve Container */}
          <div style={{ width: "100%", overflowX: "auto", background: "var(--bg-subtle)", padding: 20, borderRadius: 14, border: "1px solid var(--border-subtle)" }}>
            <svg viewBox="0 0 800 320" style={{ width: "100%", height: "auto", minWidth: 640, display: "block" }}>
              <defs>
                <linearGradient id="bellGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              {/* Axes & Baseline */}
              <line x1="60" y1="260" x2="740" y2="260" stroke="var(--text-tertiary)" strokeWidth="2" />

              {/* Score Grid Ticks */}
              {[0, 50, 75, 100, 115, 130, 150, 200].map((score) => {
                const x = 60 + (score / 200) * 680;
                return (
                  <g key={score}>
                    <line x1={x} y1="260" x2={x} y2="266" stroke="var(--text-tertiary)" strokeWidth="1.5" />
                    <text x={x} y="284" textAnchor="middle" fill="var(--text-tertiary)" fontSize="11" fontWeight="700">
                      {score}
                    </text>
                  </g>
                );
              })}
              <text x="400" y="310" textAnchor="middle" fill="var(--text-secondary)" fontSize="12" fontWeight="800">
                Digital TestAS Standard Score Scale (0 to 200)
              </text>

              {/* Bell Curve Area Fill */}
              <path
                d="M 60 260 Q 240 260, 300 200 T 400 40 T 500 200 T 740 260 L 740 260 L 60 260 Z"
                fill="url(#bellGrad)"
              />

              {/* Bell Curve Outline */}
              <path
                d="M 60 260 Q 240 260, 300 200 T 400 40 T 500 200 T 740 260"
                fill="none"
                stroke="#6366f1"
                strokeWidth="3.5"
              />

              {/* Center Mean Line (100) */}
              <line x1="400" y1="40" x2="400" y2="260" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 4" />
              <text x="400" y="30" textAnchor="middle" fill="#3b82f6" fontSize="12" fontWeight="800">Mean = 100</text>

              {/* Top 2% Threshold Line (150) */}
              <line x1="570" y1="140" x2="570" y2="260" stroke="#ec4899" strokeWidth="2" strokeDasharray="4 4" />
              <text x="570" y="130" textAnchor="middle" fill="#ec4899" fontSize="11" fontWeight="800">Top 2% Threshold (&gt;150)</text>

              {/* Clickable Score Node Circles */}
              {SCORE_NODES.map((node) => {
                const x = 60 + (node.score / 200) * 680;
                let y = 260 - Math.exp(-Math.pow((node.score - 100) / 45, 2)) * 220;
                const isSelected = selectedScore === node.score;

                return (
                  <g key={node.score} onClick={() => setSelectedScore(node.score)} style={{ cursor: "pointer" }}>
                    {isSelected && (
                      <circle cx={x} cy={y} r="12" fill="none" stroke={node.color} strokeWidth="2.5" opacity="0.6" />
                    )}
                    <circle
                      cx={x}
                      cy={y}
                      r={isSelected ? 7 : 5.5}
                      fill={node.color}
                      stroke="#fff"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Selected Score Interactive Inspection Card */}
          <div style={{ marginTop: 20, padding: 20, borderRadius: 14, background: "var(--bg-subtle)", border: `2px solid ${activeScoreData.color}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10, marginBottom: 8 }}>
              <div style={{ fontWeight: 800, fontSize: 18, color: "var(--text-primary)" }}>
                TestAS Score: <span style={{ color: activeScoreData.color }}>{activeScoreData.score}</span> ({activeScoreData.label})
              </div>
              <span style={{ padding: "4px 14px", borderRadius: 999, background: "var(--bg-surface)", color: activeScoreData.color, fontSize: 13, fontWeight: 800, border: "1px solid var(--border-subtle)" }}>
                Percentile Rank: {activeScoreData.percentile}
              </span>
            </div>
            <p style={{ fontSize: 14, color: "var(--text-secondary)", margin: 0, lineHeight: 1.6 }}>
              {activeScoreData.desc}
            </p>
          </div>
        </div>

        {/* Graph 2: 6-Axis Cognitive Profile Radar & Speed Analytics */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
          {/* Radar Chart */}
          <div className="modern-card" style={{ padding: 24, borderRadius: 18, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}>
            <div style={{ fontWeight: 800, fontSize: 18, color: "var(--text-primary)", marginBottom: 4 }}>
              2. 6-Axis Cognitive Profile Radar
            </div>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 16 }}>
              Multi-dimensional evaluation comparing your mastery profile against top applicants:
            </p>

            <div style={{ textAlign: "center", background: "var(--bg-subtle)", padding: 16, borderRadius: 14, border: "1px solid var(--border-subtle)" }}>
              <svg viewBox="0 0 280 280" style={{ width: "100%", maxHeight: 280, display: "inline-block" }}>
                {/* Radar Grid Circles */}
                {[25, 50, 75, 100].map((rVal) => (
                  <circle
                    key={rVal}
                    cx="140"
                    cy="140"
                    r={(rVal / 100) * 100}
                    fill="none"
                    stroke="var(--border-subtle)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                ))}

                {/* 6 Radar Axes Lines & Labels */}
                {RADAR_AXES.map((axis, i) => {
                  const angle = (Math.PI * 2 * i) / 6 - Math.PI / 2;
                  const x2 = 140 + 100 * Math.cos(angle);
                  const y2 = 140 + 100 * Math.sin(angle);
                  const lx = 140 + 118 * Math.cos(angle);
                  const ly = 140 + 118 * Math.sin(angle);

                  return (
                    <g key={axis.key}>
                      <line x1="140" y1="140" x2={x2} y2={y2} stroke="var(--border-subtle)" strokeWidth="1" />
                      <text
                        x={lx}
                        y={ly + 4}
                        textAnchor="middle"
                        fill="var(--text-secondary)"
                        fontSize="9"
                        fontWeight="700"
                      >
                        {axis.name}
                      </text>
                    </g>
                  );
                })}

                {/* Top 2% Polygon */}
                {visibleRadarLayers.top2 && (
                  <polygon
                    points={getRadarPolygonPath(TOP2_SCORES)}
                    fill="rgba(168, 85, 247, 0.25)"
                    stroke="#a855f7"
                    strokeWidth="2"
                  />
                )}

                {/* User Polygon */}
                {visibleRadarLayers.user && (
                  <polygon
                    points={getRadarPolygonPath(USER_SCORES)}
                    fill="rgba(99, 102, 241, 0.35)"
                    stroke="#6366f1"
                    strokeWidth="2.5"
                  />
                )}

                {/* Average Polygon */}
                {visibleRadarLayers.avg && (
                  <polygon
                    points={getRadarPolygonPath(AVG_SCORES)}
                    fill="none"
                    stroke="var(--text-tertiary)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                )}
              </svg>
            </div>

            {/* Layer Toggles */}
            <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 14, flexWrap: "wrap" }}>
              <button
                onClick={() => setVisibleRadarLayers((p) => ({ ...p, user: !p.user }))}
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  padding: "4px 10px",
                  borderRadius: 6,
                  border: "1px solid #6366f1",
                  background: visibleRadarLayers.user ? "rgba(99, 102, 241, 0.2)" : "transparent",
                  color: "#6366f1",
                  cursor: "pointer",
                }}
              >
                ■ Your Profile (92 Avg)
              </button>

              <button
                onClick={() => setVisibleRadarLayers((p) => ({ ...p, top2: !p.top2 }))}
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  padding: "4px 10px",
                  borderRadius: 6,
                  border: "1px solid #a855f7",
                  background: visibleRadarLayers.top2 ? "rgba(168, 85, 247, 0.2)" : "transparent",
                  color: "#a855f7",
                  cursor: "pointer",
                }}
              >
                ■ Top 2% Target
              </button>

              <button
                onClick={() => setVisibleRadarLayers((p) => ({ ...p, avg: !p.avg }))}
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  padding: "4px 10px",
                  borderRadius: 6,
                  border: "1px solid var(--text-tertiary)",
                  background: visibleRadarLayers.avg ? "var(--bg-subtle)" : "transparent",
                  color: "var(--text-tertiary)",
                  cursor: "pointer",
                }}
              >
                -- National Average (50)
              </button>
            </div>
          </div>

          {/* Speed vs Accuracy Subtest Bar Chart */}
          <div className="modern-card" style={{ padding: 24, borderRadius: 18, border: "1px solid var(--border-subtle)", background: "var(--bg-surface)" }}>
            <div style={{ fontWeight: 800, fontSize: 18, color: "var(--text-primary)", marginBottom: 4 }}>
              3. Speed vs. Accuracy Analytics
            </div>
            <p style={{ fontSize: 13, color: "var(--text-secondary)", marginBottom: 16 }}>
              Average solving time (sec/question) mapped against accuracy % across subtests:
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                { subtest: "Latin Squares", sec: "45s", accuracy: 94, color: "var(--accent-primary)" },
                { subtest: "Figure Sequences", sec: "52s", accuracy: 91, color: "var(--emerald-primary)" },
                { subtest: "Quantitative Math", sec: "68s", accuracy: 88, color: "var(--amber-primary)" },
                { subtest: "Engineering Lab", sec: "74s", accuracy: 86, color: "#8b5cf6" },
                { subtest: "Medicine Lab", sec: "62s", accuracy: 89, color: "var(--rose-primary)" },
              ].map((item) => (
                <div key={item.subtest}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                    <span style={{ color: "var(--text-primary)" }}>{item.subtest}</span>
                    <span style={{ color: item.color }}>{item.accuracy}% Accuracy ({item.sec}/q)</span>
                  </div>
                  <div style={{ height: 10, borderRadius: 999, background: "var(--bg-subtle)", overflow: "hidden", position: "relative" }}>
                    <div
                      style={{
                        height: "100%",
                        width: `${item.accuracy}%`,
                        borderRadius: 999,
                        background: item.color,
                        transition: "width 0.5s ease",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 20, padding: 12, borderRadius: 10, background: "var(--bg-subtle)", border: "1px solid var(--border-subtle)", fontSize: 12, color: "var(--text-secondary)", lineHeight: 1.5 }}>
              💡 <b>Efficiency Insight:</b> Latin Square solving speed improved by 28% after applying the 5×5 cross-hatching exclusion rule strategy.
            </div>
          </div>
        </div>
      </div>
    );
  }
}
