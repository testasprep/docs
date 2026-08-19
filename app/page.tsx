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
  Gift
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
    url: "https://testasprep.netlify.app/core/latin-square",
  },
  {
    id: "figuresequences",
    title: "Figure Sequences Subtest Generator",
    src: "/images/figuresequences.png",
    caption: "Spatial reasoning laboratory with dynamic shape rotation, scaling, shading, mirroring, and duplicate-suppression filters.",
    badge: "Core Module",
    url: "https://testasprep.netlify.app/core/figure-sequences",
  },
  {
    id: "math",
    title: "Mathematical & Quantitative Reasoning Lab",
    src: "/images/math.png",
    caption: "Non-calculator math lab covering linear systems, quantitative relationships, and higher-order numeric sequence patterns.",
    badge: "Core Module",
    url: "https://testasprep.netlify.app/core/quantitative",
  },
  {
    id: "everydaytask",
    title: "30-Task Everyday Practice & Streak Engine",
    src: "/images/everydaytask.png",
    caption: "Balanced daily check delivering exactly 30 questions across math, figure sequences, and Latin squares with XP bonus rewards.",
    badge: "Daily Routine",
    url: "https://testasprep.netlify.app/daily-task",
  },
  {
    id: "dashboard",
    title: "Analytics Dashboard & Cognitive Radar",
    src: "/images/dashboard.png",
    caption: "Real-time user stats, XP level ranking (Novice to Grandmaster), daily streak tracking, and 6-axis cognitive profile radar.",
    badge: "Analytics Hub",
    url: "https://testasprep.netlify.app/dashboard",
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
  const [subjectTab, setSubjectTab] = useState<"engineering" | "medicine">("engineering");
  const [copiedLink, setCopiedLink] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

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
        "subject-modules",
        "testdaf-module",
        "everyday-task",
        "user-history",
        "dashboard-analytics",
        "exam-simulator",
        "ai-tutor",
        "study-library",
        "global-settings",
        "platform-benefits",
        "accounts-pricing",
        "telegram-hub",
        "gallery",
        "legal-privacy",
        "walkthrough-links",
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
        id: "subject-modules",
        title: "Subject-Specific Modules: Interactive Labs",
        shortTitle: "Subject Labs",
        icon: Cpu,
        badge: "Engineering & Med",
        summary: "Dedicated lab environments for Engineering and Medicine streams with dynamic case studies.",
      },
      {
        id: "testdaf-module",
        title: "TestDAF German Language Guide & Recommended Books Hub",
        shortTitle: "TestDAF Guide",
        icon: Languages,
        badge: "Guide & Books",
        summary: "Comprehensive TestDAF exam format guide, TDN target strategies, recommended textbooks, and curated official resources.",
      },
      {
        id: "everyday-task",
        title: "Everyday Task Module & Streak Engine",
        shortTitle: "Everyday Task",
        icon: Flame,
        badge: "Habit Engine",
        summary: "Exactly 30 daily cognitive tasks across math, figures, and Latin squares with XP bonus incentives.",
        image: GALLERY_IMAGES[5],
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
        image: GALLERY_IMAGES[6],
      },
      {
        id: "exam-simulator",
        title: "Time-Bound Exam Simulator",
        shortTitle: "Exam Simulator",
        icon: Timer,
        badge: "Exam Replica",
        summary: "High-pressure timed testing environment with low-time warning system and post-exam diagnostics.",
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
      <header
        className="glass-panel"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          borderBottom: "1px solid var(--border-subtle)",
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              width: 42,
              height: 42,
              borderRadius: 12,
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #14b8a6 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              boxShadow: "0 4px 16px rgba(99, 102, 241, 0.4)",
            }}
          >
            <GraduationCap size={24} />
          </div>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18, letterSpacing: "-0.01em", color: "var(--text-primary)", display: "flex", alignItems: "center", gap: 8 }}>
              TestAS Mastery
              <span className="glow-pulse-badge" style={{ fontSize: 10, fontWeight: 800, padding: "3px 8px", borderRadius: 999, background: "linear-gradient(135deg, rgba(99, 102, 241, 0.25) 0%, rgba(168, 85, 247, 0.25) 100%)", color: "var(--accent-primary)", border: "1px solid var(--accent-border)" }}>
                DOCS 2026
              </span>
            </div>
            <div style={{ fontSize: 11, color: "var(--text-tertiary)" }}>Official Preparation Guide & Feature Reference</div>
          </div>
        </div>

        {/* Global Search Bar */}
        <div style={{ flex: "1 1 320px", maxWidth: 440, position: "relative", display: "flex", alignItems: "center" }}>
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
        <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
          {/* Telegram Channel Pill */}
          <a
            href={CONFIG.telegramUrl}
            target="_blank"
            rel="noopener noreferrer"
            title="Join Official Telegram Channel"
            className="btn-glow-telegram"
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

      {/* Main Layout Container: Sidebar + Content */}
      <div style={{ maxWidth: 1380, margin: "0 auto", padding: "32px 24px", display: "grid", gridTemplateColumns: "280px 1fr", gap: 40 }}>
        
        {/* Sticky Table of Contents Sidebar */}
        <aside style={{ position: "sticky", top: 84, height: "calc(100vh - 108px)", overflowY: "auto", paddingRight: 8 }}>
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
                marginBottom: 20,
              }}
            >
              <Sparkles size={14} /> Publication Grade Complete Guide (2026 Edition)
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

            {/* Interactive Tab Switcher for Engineering & Medicine */}
            <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
              <button
                onClick={() => setSubjectTab("engineering")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 18px",
                  borderRadius: 10,
                  border: subjectTab === "engineering" ? "2px solid var(--accent-primary)" : "1px solid var(--border-subtle)",
                  background: subjectTab === "engineering" ? "var(--accent-light)" : "var(--bg-surface)",
                  color: subjectTab === "engineering" ? "var(--accent-primary)" : "var(--text-secondary)",
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: "pointer",
                }}
              >
                <Wrench size={16} /> 🛠️ The Engineering Lab
              </button>

              <button
                onClick={() => setSubjectTab("medicine")}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "10px 18px",
                  borderRadius: 10,
                  border: subjectTab === "medicine" ? "2px solid var(--emerald-primary)" : "1px solid var(--border-subtle)",
                  background: subjectTab === "medicine" ? "var(--emerald-light)" : "var(--bg-surface)",
                  color: subjectTab === "medicine" ? "var(--emerald-primary)" : "var(--text-secondary)",
                  fontWeight: 700,
                  fontSize: 14,
                  cursor: "pointer",
                }}
              >
                <Stethoscope size={16} /> 🧪 The Medicine Lab
              </button>
            </div>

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
              item={GALLERY_IMAGES[6]}
              onZoom={() => setLightboxImage(GALLERY_IMAGES[6])}
            />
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
