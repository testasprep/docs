<div align="center">

<img src="public/logo.webp" alt="TestAS Mastery Official Logo" width="130" style="border-radius: 16px; margin-bottom: 12px;" />

# 🎓 TestAS Mastery — Official Documentation Portal

**The premier, dynamic exam preparation ecosystem for the TestAS (Test for Academic Studies) exam, engineered for international students targeting top German universities.**

<br />

[![Live Application](https://img.shields.io/badge/🚀_Live_App-testasprep.app-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://testasprep.netlify.app)
[![Documentation Hub](https://img.shields.io/badge/📚_Documentation-testasprepdocs-0070F3?style=for-the-badge&logo=vercel&logoColor=white)](https://testasprepdocs.vercel.app)
[![Official Blog](https://img.shields.io/badge/📝_Official_Blog-testasprep.blogspot.com-FF5722?style=for-the-badge&logo=blogger&logoColor=white)](https://testasprep.blogspot.com/)
[![Telegram Channel](https://img.shields.io/badge/✈️_Telegram_Channel-t.me%2Ftestasprep-0284C7?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/testasprep)

<br />

### 🔗 **Quick Portals & Links**

| Button / Resource | Platform Link | Description |
| :--- | :--- | :--- |
| 🚀 **Live Web Application** | **[testasprep.app](https://testasprep.netlify.app)** | Access the full interactive TestAS prep suite, dynamic practice engines, and AI tutor. |
| 📚 **Documentation Portal** | **[testasprepdocs](https://testasprepdocs.vercel.app)** | Deep-dive into technical features, user manuals, module guidelines, and architecture. |
| 📝 **Official TestAS Blog** | **[testasprep.blogspot.com](https://testasprep.blogspot.com/)** | Read exam strategies, scoring guides, university application tips, and platform updates. |
| ✈️ **Official Telegram Community** | **[t.me/testasprep](https://t.me/testasprep)** | Daily practice questions, German university admission news, and community support. |

</div>

---

## 📌 Executive Summary

**TestAS Mastery** is a next-generation study platform crafted specifically for students preparing for the official TestAS exam. Built on Next.js, React, and TypeScript, it bridges procedural puzzle generation, enterprise AI tutoring, time-bound full-length exam simulation, diagnostic analytics, and German university application tools into a unified, ultra-responsive interface.

---

## 🚀 Complete Platform Features & Modules

### 🧩 1. Core Logic Engine (Procedural & Dynamic)
Unlike static PDFs or cyclic question banks, TestAS Mastery uses **dynamic question engines** that generate fresh, backtrack-verified practice puzzles on every load. This builds authentic cognitive problem-solving skills rather than rote memory.
*   **Latin Square Puzzles**: Solved via true randomized generation with backtracking-verified unique solutions. Features two core modes:
    *   *Practice Mode*: Select custom board sizes (4×4 up to 7×7) and difficulty levels to learn at your own pace.
    *   *Quiz Mode*: The authentic exam-style format where you isolate and find a single missing cell.
    *   *Difficulty Configuration*: **Easy, Medium, Hard, Expert**. The selector dynamically scales grid size and clue density constraints.
*   **Figure Sequences**: Visual pattern-recognition puzzles governed by dynamic translation, scaling, shading, mirroring, and rotation rules.
    *   *Difficulty Configuration*: **Easy, Medium, Hard, Expert, Master**. Controls the complexity and number of interleaved rule transformations.
    *   *Duplicate Suppression*: Built-in logic filters out previously shown patterns in a practice session to maintain challenge variety.
*   **Mathematical & Quantitative Reasoning**: A comprehensive system covering equation systems, quantitative logic relationships, and numerical sequence patterns.
    *   *Difficulty Configuration*: **Easy, Medium, Advanced, Expert, Master** (plus an 'All' difficulty view). Features live per-session accuracy counters.

### 🔬 2. Subject-Specific Modules (Interactive Academic Labs)
Tailored preparation modules matching the official TestAS subject streams. These modules feature structured syllabus topic breakdowns and interactive case studies:
*   **Engineering Stream**: Vector Mechanics (statics, loading calculations), Thermodynamics (temperature scales, gas laws), Electrical Circuits (AC/DC networks, voltage loops), and Material Science (stress, strain, shear modulus).
*   **Medicine & Life Sciences Stream**: Anatomy, Physiology, Cell Biology, Biochemistry, Medical Physics, and interactive case study simulators (Oxygen Dissociation Curve, SA Node Cardiac Rhythm Simulator, Pregnancy Phenotype Grid).
*   **Economics & Business Stream**: Microeconomics (elasticity, market equilibrium), Macroeconomics (GDP, inflation), Flowcharts, Process Analysis, and Financial Decision Trees.
*   **Humanities, Cultural & Social Sciences Stream**: Epistemology, Sociology, Historiography, Linguistics, Political Science, Ethics, and 200 Case Study Passages with 1,100+ MCQs.
*   **German Language Mastery & TestAS German Prep**: Specialized German academic vocabulary, reading comprehension, grammar drills, and audio pronunciation cues.

### ⏱️ 3. Time-Bound Exam Simulator
*   Simulates authentic timing constraints of the real TestAS exam: **25 minutes per subtest** for the Core Module, and a full **90-minute run** for Subject-Specific modules.
*   Visual countdown timer with an active flashing red **low-time warning** under 2 minutes to train pacing and stress management.
*   Detailed review dashboard logging session history, correct/wrong answers, skipped questions, and comprehensive **speed-per-question metrics**.

### 📅 4. Everyday Task Module & Streak Engine
*   A habit-forming module that refreshes daily, serving exactly **30 cognitive tasks** distributed as follows:
    *   *10 Math Questions*: 1 easy, 2 medium, 3 advanced, 2 expert, 2 master.
    *   *10 Figure Sequences*: 1 easy, 2 medium, 3 advanced, 2 expert, 2 master.
    *   *10 Latin Squares*: 1 easy (4×4), 2 medium (5×5), 4 hard (5×5), 3 expert (6×6 or 7×7).
*   Persistent daily streak tracking with completion bonus XP rewards to maintain consistent exam readiness.

### 📊 5. Dashboard, Diagnostics & Cognitive Analytics
*   **Interactive Dashboard**: Real-time progress tracking XP levels (Novice through Grandmaster), daily streak counters, weekly snapshot comparisons, and personal best records.
*   **Cognitive Profile Radar**: Visualizes performance vectors across six key dimensions: **Figure Reasoning, Math Logic, Verbal Logic, Speed, Accuracy, and Consistency**.
*   **User History Diagnostics**: Archives past attempt logs, per-question response latency, skipped question reviews, and 0-200 digital TestAS score percentile curves.

### 🧠 6. AI Tutor & Study Buddy
*   **Per-Question Explanations**: A step-by-step breakdown explaining the logical pathways behind every correct answer.
*   **AI Study Buddy Panel**: A global conversational helper available on every page to answer strategy questions, explain formulas, or teach pattern-recognition techniques.
*   **Premium Infrastructure**: Powered by paid production-grade AI model pipelines for low response latency and high uptime.

### 📚 7. Secure DRM Study Library
*   **Encrypted Streaming**: Study materials are streamed dynamically with DRM-style encryption, preventing raw file downloads.
*   **Optimized Mobile UX**: Panning and zoom-locked dragging for dense diagrams on mobile screens.
*   **In-Document Search**: Debounced search engine highlights keywords instantly across documents.

### 🛠️ 8. German Application Hub & Utility Calculators
*   **Bavarian Formula Grade Converter**: Transforms international GPAs/grades into the official German university grading scale (1.0 to 4.0) via `1 + 3 * (Nmax - Nd) / (Nmax - Nmin)`.
*   **German University Application Hub**: University finder, requirement checker, deadline tracker, and uni-assist documentation guide.
*   **TestDaF Score Calculator**: Subtest breakdown and target score conversion for Reading, Listening, Writing, and Speaking (TDN 3/4/5).

### 🌍 9. Global Accessibility & Settings
*   **100+ Languages**: Localized with flag-coded options to support international candidates.
*   **Dual-Theme Interface**: Toggle between Dark Mode and Light Mode seamlessly.
*   **Interactive Audio**: Sound feedback and victory audio states.

---

## 🖼️ High-Resolution Screenshot Gallery

| Screenshot | Subtest / Feature | Description |
| :--- | :--- | :--- |
| ![TestAS Mastery Logo](public/logo.webp) | **Brand Logo** | Official TestAS Mastery animated brand logo and identity badge. |
| ![Hero Banner](public/images/testas_hero_banner.jpg) | **Academic Logic Portal** | 3D portal overview of Latin squares, figure sequences, and math reasoning. |
| ![AI Tutor Showcase](public/images/ai_tutor_showcase.jpg) | **AI Tutor & Radar** | Enterprise AI tutor interface and 6-axis cognitive profile radar. |
| ![Latin Square](public/images/latinsquare.png) | **Latin Square Solver** | Procedural symbol matrix generator with backtracking verification (4x4 to 7x7). |
| ![Figure Sequences](public/images/figuresequences.png) | **Figure Sequences** | Visual pattern laboratory with shape rotation, scaling, and duplicate suppression. |
| ![Math Reasoning](public/images/math.png) | **Math Reasoning** | Non-calculator math lab covering linear systems, quantitative logic, and series. |
| ![Engineering Module](public/images/engineering.png) | **Engineering Stream** | Vector mechanics, thermodynamics, electrical circuits, and interactive schematics. |
| ![Medicine Module](public/images/medicine.png) | **Medicine Stream** | Human anatomy, biochemistry, SA node rhythm simulator, and oxygen dissociation curves. |
| ![Economics Module](public/images/economics.png) | **Economics Stream** | Supply-demand curves, market equilibrium, flowcharts, and financial decision trees. |
| ![Humanities Module](public/images/humanities.png) | **Humanities Stream** | Philosophy, sociology, epistemology, and 200 case study text passages with 1,100+ MCQs. |
| ![German Prep](public/images/german.png) | **German Mastery** | German academic vocabulary, grammar drills, and TestAS German prep. |
| ![Exam Simulator](public/images/exam.png) | **Exam Simulator** | Authentic timed exam conditions, low-time warning, and speed metrics. |
| ![Dashboard Analytics](public/images/dashboard.png) | **Dashboard Analytics** | Level XP ranking, streak tracking, and 6-axis cognitive profile radar. |
| ![About Us Banner](public/images/about-us-banner.png) | **Platform Mission** | Official platform mission overview, academic standards, and candidate guide. |
| ![Contact Us Banner](public/images/contact-us-banner.png) | **Support & Community** | Global candidate support channels, consultation portal, and Telegram hub. |
| ![Disclaimer Banner](public/images/disclaimer-banner.png) | **Legal Disclaimer** | Official platform legal notice confirming independent preparation status. |
| ![Privacy Policy Banner](public/images/privacy-policy-banner.png) | **Privacy & Security** | Comprehensive breakdown of 256-bit encryption standards and data security. |
| ![Terms of Use Banner](public/images/terms-of-use-banner.png) | **Terms of Service** | Platform service agreement, candidate usage guidelines, and access terms. |

---

## 🛠️ Technology Stack

| Category | Technologies & Tools |
| :--- | :--- |
| **Framework & Frontend** | Next.js 14, React 18, TypeScript |
| **Styling & Motion** | Modern CSS, Framer Motion, Lucide React Icons |
| **Hosting & Deployment** | Netlify (Live Web App), Vercel (Documentation Portal) |
| **Community & Blogging** | Official Telegram Channel (`t.me/testasprep`), Blogger Blog |

---

## ⚖️ Legal Disclaimer

> [!NOTE]
> **TestAS Mastery** is an independent preparation platform. It is not affiliated with, endorsed by, or associated with ITB Consulting GmbH or g.a.s.t. All official TestAS trademarks are the property of their respective owners.
