"use client";

import * as React from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, 
  Phone, 
  Linkedin, 
  ExternalLink, 
  Download, 
  Instagram, 
  Globe,
  ChevronRight,
  Menu,
  X
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

const SOFTWARE_ICONS = [
  { src: "/Source/After_Effects.png", name: "After Effects" },
  { src: "/Source/Premiere.png", name: "Premiere Pro" },
  { src: "/Source/Photoshop.png", name: "Photoshop" },
  { src: "/Source/DaVinci_Resolve.png", name: "DaVinci Resolve" },
  { src: "/Source/Figma.png", name: "Figma" },
  { src: "/Source/Chat_GPT.png", name: "ChatGPT" },
  { src: "/Source/Gemini.png", name: "Gemini" },
  { src: "/Source/Kling.png", name: "Kling" },
  { src: "/Source/Seedance.png", name: "Seedance" },
];

const EXPERIENCE = [
  {
    company: "The QA (Quatred Arts)",
    role: "Motion Graphics Designer",
    period: "July 2025 – Present",
    highlights: [
      "Lead execution of motion graphics, branding assets, and social-first video content for digital brands",
      "Translate brand identities into consistent motion languages across formats and platforms",
      "Own projects end-to-end from concept and visual planning to animation, refinement, and delivery",
      "Collaborate closely with designers, strategists, and founders to align visuals with brand intent",
      "Use AI selectively during ideation and iteration to support speed and creative exploration"
    ]
  },
  {
    company: "Ernst & Young LLP (EY)",
    role: "Graphics & Motion Designer",
    period: "January 2023 – August 2024",
    highlights: [
      "Designed corporate explainer videos and internal communication films for large-scale initiatives",
      "Converted complex, process-heavy information into clear and structured visual narratives",
      "Applied strict global brand standards and quality benchmarks across all deliverables",
      "Worked with internal stakeholders to critique, refine, and align visual communication",
      "Managed multiple projects simultaneously while maintaining consistency and accuracy"
    ]
  },
  {
    company: "Arena Animation",
    role: "Motion Graphics Faculty",
    period: "June 2022 – December 2022",
    highlights: [
      "Taught motion graphics fundamentals, animation principles, and production workflows",
      "Trained students to analyze visual quality and articulate creative decisions clearly",
      "Guided learners through critique-based improvement and portfolio development"
    ]
  },
  {
    company: "Gokrazee Innovation Pvt. Ltd.",
    role: "Graphic & Motion Graphics Designer",
    period: "July 2017 – January 2022",
    highlights: [
      "Created motion graphics, digital creatives, and video content for advertising and social campaigns",
      "Adapted visual tone, pacing, style across diverse client requirements",
      "Collaborated with creative teams on ideation, evaluation, and execution"
    ]
  }
];

const CAPABILITIES = [
  "Motion Graphics & Animation (2D)",
  "Concept Development & Visual Planning",
  "Corporate Explainer & Internal Communication Films",
  "Brand-led Motion Systems",
  "Social Media & Short-form Video Content",
  "Visual Storytelling & Narrative Design",
  "Visual Critique & Feedback Translation",
  "Deadline-driven Execution in High-pressure Environments"
];

export default function PortfolioPage() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      {/* Background Gradients */}
      <div className="fixed inset-0 -z-10 opacity-40 dark:opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-light-gradient dark:bg-dark-gradient" />
      </div>

      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-8">
            {/* Empty div to balance the flex layout since logo is removed */}
            <div className="hidden md:block w-10" />

          {/* Desktop Nav */}
          <div className="hidden md:flex flex-1 items-center justify-center gap-4">
            {["About Me", "Services", "Portfolio", "Contact Me"].map((item) => (
              <motion.a
                key={item}
                whileHover={{ 
                  scale: 1.05, 
                  backgroundColor: "rgba(var(--accent-rgb), 0.1)",
                  borderColor: "rgba(var(--accent-rgb), 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                className="rounded-full border border-border/50 bg-background/50 px-5 py-2 text-sm font-bold text-muted hover:text-accent transition-all shadow-sm"
              >
                {item}
              </motion.a>
            ))}
            <div className="ml-4 flex items-center gap-4">
              <motion.a
                whileHover={{ scale: 1.05, boxShadow: "0 0 15px rgba(var(--primary-rgb), 0.3)" }}
                whileTap={{ scale: 0.95 }}
                href="/Source/Resume.pdf?v=2"
                download="Souvik_Gupta_Resume.pdf"
                className="flex items-center gap-2 rounded-full bg-primary px-6 py-2 text-sm font-bold text-background shadow-lg"
              >
                Download CV <Download className="h-4 w-4" />
              </motion.a>
              <ThemeToggle />
            </div>
          </div>

          {/* Mobile Nav Toggle */}
          <div className="flex items-center gap-4 md:hidden">
            <ThemeToggle />
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-16 z-40 border-b border-border bg-background p-4 md:hidden"
          >
          <div className="flex flex-col gap-4">
            {["About Me", "Services", "Portfolio", "Contact Me"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase().replace(" ", "-")}`}
                onClick={() => setIsMenuOpen(false)}
                className="rounded-xl bg-accent/5 px-4 py-3 text-lg font-medium hover:bg-accent/10 transition-colors"
              >
                {item}
              </a>
            ))}
            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="/Source/Resume.pdf?v=2"
              download="Souvik_Gupta_Resume.pdf"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-3 font-bold text-background shadow-lg"
              onClick={() => setIsMenuOpen(false)}
            >
              Download CV <Download className="h-4 w-4" />
            </motion.a>
          </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="container mx-auto px-4 md:px-8">
        {/* Hero Section */}
        <section className="relative flex min-h-[80vh] flex-col items-center justify-center py-20 text-center">
          {/* Social Links Sidebar (Desktop) */}
          <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 flex-col gap-6 md:flex">
            <motion.a 
              whileHover={{ scale: 1.2, color: "rgb(var(--accent-rgb))" }}
              href="https://www.behance.net/souveeq" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-sm font-bold text-muted transition-colors"
            >
              Bē
            </motion.a>
            <motion.a 
              whileHover={{ scale: 1.2, color: "rgb(var(--accent-rgb))" }}
              href="https://linkedin.com/in/souveeq" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-muted transition-colors"
            >
              <Linkedin className="h-5 w-5" />
            </motion.a>
          </div>

          {/* Profile Image with Decorative Element */}
          <div className="relative mb-12">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative z-10 h-56 w-44 overflow-hidden rounded-3xl border-4 border-background shadow-2xl md:h-[320px] md:w-[260px]"
            >
              <Image
                src="/Source/Profile_Image.png"
                alt="Souvik Gupta"
                fill
                className="object-cover scale-110"
                priority
              />
            </motion.div>
            
            {/* Decorative Background */}
            <div className="absolute left-1/2 top-1/2 -z-10 h-[110%] w-[110%] -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-accent/10 blur-3xl" />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center"
          >
            <h1 className="mb-4 text-6xl font-display font-bold tracking-tighter md:text-8xl">
              SOUVIK GUPTA
            </h1>
            <div className="inline-block rounded-full bg-accent/10 px-6 py-2 border border-accent/20 mb-8">
              <p className="text-sm font-medium text-muted uppercase tracking-widest md:text-base">
                Motion Graphics Designer <span className="text-accent mx-2">{"//"}</span> Visual Storytelling & Visual Analysis
              </p>
            </div>

            {/* Software Icons */}
            <div className="flex flex-wrap justify-center gap-3 md:gap-4">
              {SOFTWARE_ICONS.map((icon, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + idx * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="group relative h-10 w-10 overflow-hidden rounded-xl bg-background/50 p-2 shadow-sm border border-border/50 md:h-12 md:w-12"
                >
                  <Image
                    src={icon.src}
                    alt={icon.name}
                    fill
                    className="object-contain p-1 grayscale transition-all group-hover:grayscale-0"
                  />
                  <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-primary px-2 py-1 text-[10px] text-background opacity-0 transition-opacity group-hover:opacity-100">
                    {icon.name}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Behance Floating Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mt-12"
            >
              <motion.a
                href="https://www.behance.net/souveeq"
                target="_blank"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 20px rgba(var(--accent-rgb), 0.4)"
                }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 font-bold text-background shadow-lg transition-all"
              >
                View Behance Portfolio <ExternalLink className="h-5 w-5" />
              </motion.a>
            </motion.div>
          </motion.div>
        </section>

        {/* About Section */}
        <section id="about-me" className="py-24 border-t border-border/40" suppressHydrationWarning>
          <div className="grid gap-16 md:grid-cols-2" suppressHydrationWarning>
            <div>
              <h2 className="mb-8 text-3xl font-display font-bold tracking-tight md:text-4xl">Professional Summary</h2>
              <p className="text-xl leading-relaxed text-muted md:text-2xl">
                Motion Graphics Designer with over 7 years of hands-on experience across creative agencies, education, and Big-4 corporate environments. My work focuses on visual judgment—analyzing intent, composition, pacing, and narrative clarity to build motion and video content that communicates effectively.
              </p>
            </div>
            <div className="space-y-8">
              <h2 className="mb-8 text-3xl font-display font-bold tracking-tight md:text-4xl">How I Work</h2>
              <ul className="space-y-4">
                {[
                  "Start with intent by understanding the message, audience, and purpose before visuals",
                  "Break abstract ideas into clear visual structures, sequences, and motion flows",
                  "Design for clarity first, beauty second",
                  "Analyze visual quality, composition, pacing, and narrative flow",
                  "Use tools, including AI, selectively to support ideation and iteration"
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-lg">
                    <ChevronRight className="mt-1 h-5 w-5 shrink-0 text-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Capabilities Section */}
        <section id="services" className="py-24 border-t border-border/40" suppressHydrationWarning>
          <h2 className="mb-12 text-3xl font-display font-bold tracking-tight md:text-4xl">Core Capabilities</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" suppressHydrationWarning>
            {CAPABILITIES.map((cap, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -5, scale: 1.02 }}
                className="group rounded-2xl border border-border/50 bg-background/50 p-6 transition-all hover:border-accent hover:bg-accent/5 shadow-sm"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-accent text-background shadow-md">
                  {idx + 1}
                </div>
                <p className="font-bold leading-tight">{cap}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="portfolio" className="py-24 border-t border-border/40" suppressHydrationWarning>
          <h2 className="mb-12 text-3xl font-display font-bold tracking-tight md:text-4xl">Professional Experience</h2>
          <div className="space-y-16" suppressHydrationWarning>
            {EXPERIENCE.map((exp, idx) => (
              <div key={idx} className="grid gap-8 md:grid-cols-[1fr_2fr]">
                <div>
                  <h3 className="text-2xl font-display font-bold">{exp.company}</h3>
                  <p className="text-accent font-bold text-lg">{exp.role}</p>
                  <p className="text-sm text-muted font-medium">{exp.period}</p>
                </div>
                <ul className="space-y-4">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="text-muted leading-relaxed font-medium">• {h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* AI Workflow Section */}
        <section className="py-24 border-t border-border/40">
          <h2 className="mb-12 text-3xl font-display font-bold tracking-tight md:text-4xl">Modern AI Workflow</h2>
          <div className="grid gap-12 md:grid-cols-2">
            <div className="space-y-6">
              <p className="text-xl opacity-90 font-medium leading-relaxed">
                I use AI for early ideation to explore concepts, visual directions, and alternatives. AI outputs serve as a starting point for visual planning, not as final creative decisions.
              </p>
              <p className="text-xl opacity-90 font-medium leading-relaxed">
                I maintain human judgment over composition, pacing, narrative clarity, and quality, consciously deciding the balance of automation versus manual craft.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {["Google Veo 3", "Nano Banana Pro", "Seedance", "Minimax Hailuo", "Kling", "Wan", "ChatGPT"].map((tool) => (
                <div key={tool} className="flex items-center gap-3 text-base font-bold opacity-80">
                  <div className="h-2 w-2 rounded-full bg-accent shadow-[0_0_8px_rgba(var(--accent-rgb),0.6)]" />
                  {tool}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Footer / Contact */}
        <footer id="contact-me" className="py-24 border-t border-border/40" suppressHydrationWarning>
          <div className="grid gap-16 md:grid-cols-2" suppressHydrationWarning>
            <div>
              <h2 className="mb-8 text-5xl font-display font-bold tracking-tighter">Let&apos;s build something amazing together.</h2>
              <div className="space-y-4">
                <a href="mailto:souvik.gupta999@gmail.com" className="flex items-center gap-3 text-xl hover:text-accent transition-colors">
                  <Mail className="h-6 w-6" /> souvik.gupta999@gmail.com
                </a>
                <a href="tel:+919051126065" className="flex items-center gap-3 text-xl hover:text-accent transition-colors">
                  <Phone className="h-6 w-6" /> +91 9051126065
                </a>
                <a href="https://linkedin.com/in/souveeq" target="_blank" className="flex items-center gap-3 text-xl hover:text-accent transition-colors">
                  <Linkedin className="h-6 w-6" /> linkedin.com/in/souveeq
                </a>
              </div>
            </div>
            <div className="flex flex-col gap-12">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-muted">Name</label>
                    <input
                      type="text"
                      id="name"
                      placeholder="Your Name"
                      className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm focus:border-accent focus:outline-none transition-colors"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-muted">Email</label>
                    <input
                      type="email"
                      id="email"
                      placeholder="your@email.com"
                      className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm focus:border-accent focus:outline-none transition-colors"
                      required
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-muted">Message</label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="How can I help you?"
                    className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm focus:border-accent focus:outline-none transition-colors resize-none"
                    required
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full rounded-full bg-primary py-4 font-bold text-background transition-colors hover:bg-primary/90"
                >
                  Send Message
                </motion.button>
              </form>

              <div className="mt-16 text-sm text-muted">
                © 2026 Souvik Gupta. Kolkata, West Bengal.
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
