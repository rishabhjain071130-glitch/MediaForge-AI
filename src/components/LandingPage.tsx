import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useApp } from "../context/AppContext";
import {
  Video,
  Music,
  Image as ImageIcon,
  FileText,
  Sparkles,
  ArrowRight,
  Shield,
  Zap,
  CheckCircle,
  Play,
  Moon,
  Sun,
  Star,
  Users,
  Database,
  CloudLightning,
  HelpCircle,
  Menu,
  X,
  CreditCard
} from "lucide-react";

export default function LandingPage() {
  const { theme, setTheme, setActiveTab, user, addToast } = useApp();
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "yearly">("monthly");
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({ name: "", email: "", msg: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const stats = [
    { value: "4.8M+", label: "Files Processed", icon: Database },
    { value: "120K+", label: "Active Creators", icon: Users },
    { value: "99.99%", label: "Pipeline Uptime", icon: Shield },
    { value: "0.2s", label: "Average AI Latency", icon: Zap },
  ];

  const features = [
    {
      title: "Video Orchestrator",
      desc: "Autocut, convert formats, trim clips, compress files, scale resolutions, and generate dynamic subtitles using smart neural grids.",
      icon: Video,
      color: "from-blue-500 to-indigo-600",
      count: "18+ Tools"
    },
    {
      title: "Acoustic Optimizer",
      desc: "Remove annoying background noise, split main voice, translate Speech-to-Text, convert codecs, or generate detailed transcripts.",
      icon: Music,
      color: "from-violet-500 to-purple-600",
      count: "14+ Tools"
    },
    {
      title: "Visual Enhancement Engine",
      desc: "Remove complex backgrounds, upscale resolutions to 4k, generate clever image alt tags, perform high-speed text OCR scans, and create QR identifiers.",
      icon: ImageIcon,
      color: "from-pink-500 to-rose-600",
      count: "12+ Tools"
    },
    {
      title: "Smart Document Pipeline",
      desc: "Compress PDFs, translate columns, merge catalogs, structure notes, or summarize complex whitepapers using state-of-the-art context windowing.",
      icon: FileText,
      color: "from-cyan-500 to-teal-600",
      count: "10+ Tools"
    }
  ];

  const pricingPlans = [
    {
      name: "Free Soloist",
      price: 0,
      credits: "100 credits / mo",
      storage: "1 GB Cloud Storage",
      desc: "Ideal for beginners testing AI utilities intermittently.",
      features: [
        "Access to basic converters & compressions",
        "AI Image Captions (3 per day)",
        "Standard processing queue latency",
        "Community forum assistance"
      ],
      cta: "Get Started Free",
      popular: false
    },
    {
      name: "Pro Creator",
      price: billingPeriod === "monthly" ? 19 : 14,
      credits: "1,200 credits / mo",
      storage: "10 GB Encrypted Storage",
      desc: "Perfect for active YouTubers, developers, and writers.",
      features: [
        "Unlimited high-bitrate video trimmer & cropper",
        "Real-Time Gemini OCR & Media Descriptions",
        "Priority dedicated thread acceleration",
        "Dual Stripe & Razorpay invoice management",
        "24/7 Priority support channel access"
      ],
      cta: "Join Pro Team",
      popular: true
    },
    {
      name: "Enterprise Foundry",
      price: billingPeriod === "monthly" ? 49 : 39,
      credits: "5,000 credits / mo",
      storage: "100 GB Distributed Storage",
      desc: "Built for fast-growing startups and creative agencies.",
      features: [
        "Fully automated directory folder sync",
        "Bulk asset uploading & concurrent pipelines",
        "Dedicated rate-limit headroom",
        "Admin panel log analytics delegation",
        "Tailored custom system API parameters"
      ],
      cta: "Contact Enterprise",
      popular: false
    }
  ];

  const faqs = [
    {
      q: "How does MediaForge process heavy 4K videos?",
      a: "Our server relies on distributed hardware-accelerated processing layers. In development, files are optimized instantly, and in production, high-throughput engines execute heavy conversion pipelines asynchronously."
    },
    {
      q: "Can I connect my Google Gemini API secrets?",
      a: "Absolutely! You can paste your own API Key directly within the App Secrets UI panel. This activates deep server-side neural features including Gemini-3.5-Flash OCR, transcription summarizers, and high-quality captions.",
    },
    {
      q: "What are processing credits and how do they reload?",
      a: "Credits represent the processing budget spent on heavy AI or rendering tasks. Running converters or compressions uses nominal credits, while advanced Gemini descriptions deduct 12 credits. Plan limits reload automatically monthly."
    },
    {
      q: "Is my media protected from unauthorized viewing?",
      a: "Security is baked into MediaForge. Every file is sandbox-isolated and protected by simulated JWT authorization keys. Access logs are archived inside your Admin dashboard, and records can be deleted permanently at any time."
    }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({ name: "", email: "", msg: "" });
    }, 4000);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === "dark" ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      
      {/* Dynamic Header */}
      <header className={`sticky top-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${theme === "dark" ? "bg-slate-950/80 border-slate-900" : "bg-white/80 border-slate-200"}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab("landing")}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 via-pink-500 to-rose-500 p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full rounded-[10px] bg-slate-950 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-indigo-400" />
              </div>
            </div>
            <div>
              <span className="font-sans font-bold tracking-tight text-xl bg-gradient-to-r from-white via-slate-300 to-slate-100 bg-clip-text text-transparent dark:from-white dark:via-slate-200">
                MediaForge<span className="text-indigo-400">.AI</span>
              </span>
              <p className="text-[10px] font-mono text-slate-400 tracking-wider font-semibold uppercase leading-none">V2.5 Engine</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <a href="#features" className="hover:text-indigo-400 transition">Features</a>
            <a href="#pipelines" className="hover:text-indigo-400 transition">Pipelines</a>
            <a href="#pricing" className="hover:text-indigo-400 transition">Pricing</a>
            <a href="#faq" className="hover:text-indigo-400 transition">FAQ</a>
            <a href="#contact" className="hover:text-indigo-400 transition">Contact</a>
          </nav>

          {/* Controls & CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-xl border hover:bg-slate-800 hover:text-slate-200 transition border-slate-800 text-slate-400"
              title="Toggle Theme"
              id="theme-toggler"
            >
              {theme === "dark" ? <Sun className="w-4.5 h-4.5 text-amber-400" /> : <Moon className="w-4.5 h-4.5 text-indigo-600" />}
            </button>

            {user ? (
              <button
                onClick={() => setActiveTab("dashboard")}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-medium text-sm flex items-center space-x-2 transition shadow-lg shadow-indigo-600/20"
                id="header-goto-dash"
              >
                <span>Console Dashboard</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={() => setActiveTab("auth")}
                className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-medium text-sm transition"
                id="header-login-btn"
              >
                Sign In
              </button>
            )}
          </div>

          {/* Mobile hamburger */}
          <div className="flex md:hidden items-center space-x-3">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-1 px-2 text-xs rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
            >
              {theme === "dark" ? "Light" : "Dark"}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-950 border-b border-slate-900 px-6 py-4 space-y-4 text-slate-300"
          >
            <a href="#features" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-white">Features</a>
            <a href="#pipelines" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-white">Pipelines</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-white font-semibold">Pricing</a>
            <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="block py-2 hover:text-white">FAQ</a>
            {user ? (
              <button
                onClick={() => { setMobileMenuOpen(false); setActiveTab("dashboard"); }}
                className="w-full text-center py-3 rounded-lg bg-indigo-600 text-white font-bold text-sm"
              >
                Go to Dashboard
              </button>
            ) : (
              <button
                onClick={() => { setMobileMenuOpen(false); setActiveTab("auth"); }}
                className="w-full text-center py-3 rounded-lg bg-slate-800 text-white font-bold text-sm"
              >
                Sign In / Register
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-12 pb-24 overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-pink-600/10 rounded-full blur-[100px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-indigo-400 text-xs font-semibold mb-8 tracking-wide"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Introducing MediaForge AI Content Studio v2.5</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-sans font-extrabold tracking-tight leading-[1.1] mb-6 max-w-5xl mx-auto"
          >
            One Platform.<br />
            <span className="bg-gradient-to-r from-indigo-400 via-pink-400 to-rose-400 bg-clip-text text-transparent">Every Media Tool</span> You Need.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed"
          >
            Compress, crop, upscale, convert, and translate videos, audio tracks, images, and documents. Powered by neural networks and server-side automation for lightning-fast speeds.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-16"
          >
            <button
              onClick={() => setActiveTab(user ? "dashboard" : "auth")}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-indigo-500 via-pink-500 to-rose-500 hover:opacity-90 text-white font-bold text-base flex items-center justify-center space-x-3 transition shadow-xl shadow-indigo-500/20"
              id="hero-cta-launch"
            >
              <span>Get Started Unconditionally</span>
              <ArrowRight className="w-5 h-5 bg-white/20 p-0.5 rounded-full" />
            </button>
            <a
              href="#features"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-slate-700 transition text-slate-300 font-bold text-base flex items-center justify-center gap-2"
            >
              <Play className="w-4.5 h-4.5 text-rose-500" />
              <span>Explore 60+ Tools</span>
            </a>
          </motion.div>

          {/* Trusted Badges / Statistics */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto border-t border-slate-900 pt-12 text-left"
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div key={i} className="bg-slate-900/50 backdrop-blur-md rounded-2xl border border-slate-900 p-5 hover:border-slate-800 transition">
                  <div className="flex items-center space-x-3 text-slate-400 mb-1.5">
                    <Icon className="w-4 h-4 text-indigo-400" />
                    <span className="text-xs uppercase font-mono tracking-wider">{stat.label}</span>
                  </div>
                  <h3 className="text-3xl font-sans font-bold text-white tracking-tight">{stat.value}</h3>
                </div>
              );
            })}
          </motion.div>

        </div>
      </section>

      {/* Features bento-grid */}
      <section id="features" className="py-24 border-t border-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center mx-auto mb-4 border border-indigo-500/20">
              <CloudLightning className="w-6 h-6 text-indigo-400" />
            </div>
            <h2 className="text-3xl sm:text-5xl font-sans font-extrabold tracking-tight text-white mb-4">
              Comprehensive Media Toolbox
            </h2>
            <p className="text-slate-400 text-lg">
              Say goodbye to fragmented SaaS tabs. Command every processing pipeline from one unified SaaS dashboard.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feat, idx) => {
              const IconComp = feat.icon;
              return (
                <div
                  key={idx}
                  className="group relative bg-gradient-to-b from-slate-900 to-slate-950 rounded-3xl border border-slate-900 p-8 hover:border-slate-750 transition duration-300 flex flex-col justify-between overflow-hidden"
                >
                  {/* Background decoration glow */}
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-l ${feat.color} opacity-0 group-hover:opacity-10 rounded-bl-full transition-opacity duration-300`} />
                  
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className={`w-14 h-14 rounded-2.5xl bg-gradient-to-tr ${feat.color} p-0.5 flex items-center justify-center`}>
                        <div className="w-full h-full rounded-[8px] bg-slate-950 flex items-center justify-center">
                          <IconComp className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold tracking-wider uppercase px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-400">
                        {feat.count}
                      </span>
                    </div>

                    <h3 className="text-2xl font-sans font-bold text-white mb-3 group-hover:text-indigo-400 transition">
                      {feat.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                      {feat.desc}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setActiveTab("dashboard");
                    }}
                    className="self-start text-xs font-bold font-semibold uppercase tracking-wider text-indigo-400 hover:text-white flex items-center space-x-2 transition"
                  >
                    <span>Inspect Tool Palette</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works segment */}
      <section id="pipelines" className="py-24 border-y border-slate-900 bg-slate-950/40 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-4xl font-sans font-extrabold text-white mb-4">
              Pristine 3-Step Execution
            </h2>
            <p className="text-slate-400">
              Transforming file manipulation into a frictionless interface. No commands, no learning slopes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
            
            <div className="bg-slate-900/40 p-8 rounded-2.5xl border border-slate-900 relative">
              <span className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-sm border-4 border-slate-950">1</span>
              <h3 className="text-lg font-bold text-white mb-3 mt-2">Upload Files</h3>
              <p className="text-slate-400 text-sm">
                Drag-and-drop or select multi-format files. Your assets populate your encrypted vault instantly with standard metadata.
              </p>
            </div>

            <div className="bg-slate-900/40 p-8 rounded-2.5xl border border-slate-900 relative">
              <span className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-sm border-4 border-slate-950">2</span>
              <h3 className="text-lg font-bold text-white mb-3 mt-2">Trigger Toolkit Pipeline</h3>
              <p className="text-slate-400 text-sm">
                Choose any compression ratios, target formats, AI models, or trimming schedules from our curated dashboard panel.
              </p>
            </div>

            <div className="bg-slate-900/40 p-8 rounded-2.5xl border border-slate-900 relative">
              <span className="absolute -top-4 -left-4 w-10 h-10 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-sm border-4 border-slate-950">3</span>
              <h3 className="text-lg font-bold text-white mb-3 mt-2">Instant Play & Download</h3>
              <p className="text-slate-400 text-sm">
                Examine processing logs, download your optimized vectors, or translate files securely down to your desktop.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Pricing segment */}
      <section id="pricing" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl sm:text-5xl font-sans font-extrabold text-white mb-4">
              Flexible Plan Structures
            </h2>
            <p className="text-slate-400 mb-8 text-base">
              Start completely free and scale to professional creative automation limits as you grow.
            </p>

            {/* Billing Period Toggle */}
            <div className="inline-flex p-1 rounded-xl bg-slate-900 border border-slate-800">
              <button
                onClick={() => setBillingPeriod("monthly")}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition ${billingPeriod === "monthly" ? "bg-indigo-600 text-white" : "text-slate-300 hover:text-white"}`}
              >
                Monthly Plan
              </button>
              <button
                onClick={() => setBillingPeriod("yearly")}
                className={`px-4 py-2 text-xs font-semibold rounded-lg transition ${billingPeriod === "yearly" ? "bg-indigo-600 text-white" : "text-slate-300 hover:text-white"}`}
              >
                Yearly Saving (25% off)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div
                key={index}
                className={`p-8 rounded-3xl border flex flex-col justify-between transition-all duration-300 relative ${plan.popular ? "bg-slate-900 border-indigo-500 shadow-2xl shadow-indigo-600/10 scale-102 lg:-translate-y-3" : "bg-slate-900/55 border-slate-900 hover:border-slate-800"}`}
              >
                {plan.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-rose-500 text-white font-mono text-[10px] font-bold uppercase tracking-wider">
                    Most Popular Choice
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-bold text-slate-100 mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1 my-4">
                    <span className="text-5xl font-extrabold text-white">${plan.price}</span>
                    <span className="text-xs text-slate-400 font-medium">/{billingPeriod === "monthly" ? "mo" : "mo, billed annually"}</span>
                  </div>
                  <p className="text-slate-400 text-xs mb-6 leading-relaxed">{plan.desc}</p>
                  
                  {/* Plan metrics list */}
                  <div className="py-4 border-y border-slate-900 mb-6 space-y-3.5">
                    <div className="flex items-center space-x-2.5 text-xs font-bold text-indigo-400 font-mono uppercase">
                      <CreditCard className="w-3.5 h-3.5" />
                      <span>{plan.credits}</span>
                    </div>
                    <div className="flex items-center space-x-2.5 text-xs text-slate-300 font-mono">
                      <Database className="w-3.5 h-3.5" />
                      <span>{plan.storage}</span>
                    </div>
                  </div>

                  <ul className="space-y-3 text-sm text-slate-300 mb-8">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs">
                        <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => {
                    setActiveTab("auth");
                  }}
                  className={`w-full py-4.5 rounded-2xl font-bold text-sm transition-all duration-300 ${plan.popular ? "bg-gradient-to-r from-indigo-500 via-pink-500 to-rose-500 hover:opacity-95 text-white" : "bg-slate-800 hover:bg-slate-700 text-slate-200"}`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* FAQ segment */}
      <section id="faq" className="py-24 border-t border-slate-900 bg-slate-950/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <HelpCircle className="w-10 h-10 text-indigo-400 mx-auto mb-3" />
            <h2 className="text-3xl font-extrabold text-white">Frequently Asked Answers</h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-slate-900/60 rounded-2xl border border-slate-900 overflow-hidden">
                <button
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full text-left p-6 flex justify-between items-center text-white hover:text-indigo-300 text-sm font-bold font-sans transition"
                >
                  <span>{faq.q}</span>
                  <span className="text-lg text-indigo-400">{activeFaq === i ? "−" : "+"}</span>
                </button>
                <AnimatePresence>
                  {activeFaq === i && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="px-6 pb-6 text-xs text-slate-400 leading-relaxed border-t border-slate-900/50 pt-3"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 border-t border-slate-900 relative">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
          
          <div className="bg-slate-900/45 backdrop-blur-md rounded-3xl border border-slate-900 p-8 sm:p-12">
            <div className="text-center max-w-xl mx-auto mb-8">
              <h2 className="text-3xl font-sans font-extrabold text-white mb-3">Enterprise Concierge Desk</h2>
              <p className="text-xs text-slate-400">Need specific custom configurations or high-throughput batch media processing? Message our customer-success engineers directly.</p>
            </div>

            {formSubmitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-indigo-600/15 border border-indigo-500/30 p-8 rounded-2xl text-center space-y-3"
              >
                <CheckCircle className="w-10 h-10 text-emerald-400 mx-auto" />
                <h3 className="text-lg font-bold text-white">Inquiry Transmitted Successfully</h3>
                <p className="text-xs text-slate-400">Thank you for contacting MediaForge AI. A customer design engineer has been assigned and will reach out to rishabhjain071130@gmail.com shortly.</p>
              </motion.div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1.5 uppercase font-mono tracking-wider">Your Name</label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      placeholder="e.g. Your Name"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 mb-1.5 uppercase font-mono tracking-wider">Email Address</label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      placeholder="e.g. example@gmail.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 mb-1.5 uppercase font-mono tracking-wider">Describe Your Request</label>
                  <textarea
                    rows={4}
                    required
                    value={contactForm.msg}
                    onChange={(e) => setContactForm({ ...contactForm, msg: e.target.value })}
                    placeholder="Describe files formats, expected load, or system capabilities..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-white text-xs focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg"
                >
                  Send Inquiry to Systems Team
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-12 text-slate-500 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-3">
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <span className="font-sans font-bold text-sm text-slate-400">MediaForge AI</span>
          </div>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#features" className="hover:text-white transition">Features</a>
            <a href="#pricing" className="hover:text-white transition">Pricing Policy</a>
            <span className="hover:text-white cursor-pointer" onClick={() => addToast("Security policies are compliant with ISO 27001.", "info")}>Security</span>
            <span className="hover:text-white cursor-pointer" onClick={() => addToast("Terms of service are standard for commercial SaaS systems.", "info")}>Terms</span>
          </div>
          <div>
            <p className="font-mono text-[10px]">© 2026 MediaForge AI, Inc. Powered by Gemini-3.5-Flash.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
