import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Instagram, 
  Menu, 
  X, 
  Sparkles, 
  ChevronRight, 
  MessageSquare, 
  Lock, 
  ArrowUpRight,
  TrendingUp,
  Award
} from "lucide-react";

// Components
import InteractiveHeroCanvas from "./components/InteractiveHeroCanvas";
import TrustBar from "./components/TrustBar";
import Services from "./components/Services";
import Founder from "./components/Founder";
import RecentWork from "./components/RecentWork";
import Testimonials from "./components/Testimonials";
import LeadForm from "./components/LeadForm";
import OwnerDashboard from "./components/OwnerDashboard";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showAdminPortal, setShowAdminPortal] = useState(false);

  // Scroll effect on Header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div id="arx-root-container" className="min-h-screen bg-slate-950 text-slate-100 selection:bg-pink-500/30 selection:text-white font-sans overflow-x-hidden antialiased">
      
      {/* HEADER / NAVIGATION BAR */}
      <header
        id="main-navigation"
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled 
            ? "bg-slate-950/80 backdrop-blur-md border-b border-slate-900 py-4" 
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            
            {/* Branding Logo */}
            <a href="#" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-violet-600 via-pink-600 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-violet-500/20 group-hover:scale-105 transition-transform duration-300">
                <TrendingUp className="w-5 h-5 text-white stroke-[2.5]" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white font-sans group-hover:text-violet-300 transition-colors">
                ARX <span className="font-mono text-xs text-pink-400 align-super">MEDIA</span>
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-300">
              <a href="#services" className="hover:text-white transition-colors">Services</a>
              <a href="#about" className="hover:text-white transition-colors">Meet Aryan</a>
              <a href="#portfolio" className="hover:text-white transition-colors">See Our Work</a>
              <a href="#testimonials" className="hover:text-white transition-colors">Reviews</a>
              <a href="#contact" className="hover:text-white transition-colors">Get Started</a>
            </nav>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center gap-4">
              <a
                href="https://www.instagram.com/arx.media_?igsh=c3dhZDFuN29wZmFr"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl text-slate-400 hover:text-white transition-all flex items-center gap-1.5 text-xs font-semibold"
              >
                <Instagram className="w-4 h-4 text-pink-500" />
                @arx.media_
              </a>
            </div>

            {/* Mobile Navigation Trigger */}
            <div className="md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* MOBILE DRAWER PORTAL */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="fixed top-20 inset-x-0 bg-slate-950/95 backdrop-blur-lg border-b border-slate-900 z-30 overflow-hidden md:hidden"
          >
            <div className="px-6 py-8 space-y-6 flex flex-col">
              <a 
                href="#services" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-bold text-slate-300 hover:text-white"
              >
                Services
              </a>
              <a 
                href="#about" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-bold text-slate-300 hover:text-white"
              >
                Meet Aryan
              </a>
              <a 
                href="#portfolio" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-bold text-slate-300 hover:text-white"
              >
                See Our Work
              </a>
              <a 
                href="#testimonials" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-bold text-slate-300 hover:text-white"
              >
                Reviews
              </a>
              <a 
                href="#contact" 
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-bold text-slate-300 hover:text-white"
              >
                Get Started
              </a>
              
              <div className="h-px bg-slate-900 w-full" />

              <div className="flex flex-col gap-3">
                <a
                  href="https://www.instagram.com/arx.media_?igsh=c3dhZDFuN29wZmFr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 bg-slate-900 border border-slate-800 text-slate-300 py-3 rounded-xl font-semibold text-sm"
                >
                  <Instagram className="w-4 h-4 text-pink-500" />
                  Follow @arx.media_
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3D INTERACTIVE HERO SECTION */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        
        {/* Particle / Mesh 3D Canvas Background */}
        <InteractiveHeroCanvas />

        {/* Foreground glass layer */}
        <div className="absolute inset-0 bg-slate-950/40 pointer-events-none z-0" />

        {/* Hero Content Overlay */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center py-20">
          <div className="max-w-4xl mx-auto space-y-8">
            
            {/* Dynamic Status / Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 backdrop-blur-md border border-slate-800 text-xs font-semibold text-slate-300 tracking-wider font-sans shadow-lg uppercase"
            >
              <Award className="w-3.5 h-3.5 text-yellow-500 animate-pulse" />
              Instagram Personal Branding Agency
            </motion.div>

            {/* Bold Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl sm:text-6xl md:text-7xl font-sans font-bold text-white tracking-tight leading-[1.08]"
            >
              Personal Branding That <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-pink-400 to-orange-400">
                Converts Followers Into Clients
              </span>
            </motion.h1>

            {/* Subheading */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg sm:text-xl text-slate-300 font-sans max-w-2xl mx-auto leading-relaxed"
            >
              We help premium <span className="text-white font-semibold">yoga & fitness coaches</span> script viral reels, layout authority carousels, and design daily story sequences that capture qualified leads on autopilot.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
            >
              <a
                href="#contact"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-violet-600 via-pink-600 to-orange-500 hover:opacity-95 text-white font-bold rounded-xl transition-all duration-300 shadow-xl shadow-violet-500/10 flex items-center justify-center gap-2 cursor-pointer font-sans text-sm"
              >
                Get Started Now
                <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="#portfolio"
                className="w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white font-bold rounded-xl transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer font-sans text-sm"
              >
                See Our Work
              </a>
            </motion.div>

            {/* Trust Line */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xs text-slate-500 font-mono tracking-wider font-semibold uppercase"
            >
              🇮🇳 Trusted by 15+ Indian & 🌍 8+ International Fitness Coaches
            </motion.p>

          </div>
        </div>

        {/* Ambient bottom gradient cut */}
        <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-slate-950 to-transparent pointer-events-none" />
      </section>

      {/* CLIENT TRUST BADGES BAR */}
      <TrustBar />

      {/* SERVICES SECTION */}
      <Services />

      {/* MEET THE FOUNDER SECTION */}
      <Founder />

      {/* RECENT CLIENT WORK (REELS GALLERY) */}
      <RecentWork />

      {/* REVIEWS & TESTIMONIALS + SUBMISSION FORM */}
      <Testimonials />

      {/* LEAD ACQUISITION FORM */}
      <LeadForm />

      {/* OWNER ADMIN PORTAL COLLAPSIBLE VIEW */}
      <section id="admin-dashboard-collapsible" className="border-t border-slate-900 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col items-center justify-center">
          <button
            onClick={() => {
              setShowAdminPortal(!showAdminPortal);
              if (!showAdminPortal) {
                // Scroll down to dashboard
                setTimeout(() => {
                  document.getElementById("arx-admin-portal")?.scrollIntoView({ behavior: "smooth" });
                }, 100);
              }
            }}
            className="flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-500 hover:text-violet-400 text-xs font-bold font-mono uppercase tracking-wider rounded-xl transition-all cursor-pointer"
          >
            <Lock className="w-3.5 h-3.5 text-rose-500" />
            {showAdminPortal ? "Collapse Owner Portal ▲" : "Access Owner Moderation Portal ▼"}
          </button>
        </div>

        <AnimatePresence>
          {showAdminPortal && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <OwnerDashboard />
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* FOOTER METADATA */}
      <footer className="bg-slate-950 py-12 border-t border-slate-900 text-center text-slate-600 text-xs font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="font-bold text-slate-500 font-mono tracking-wider">
            ARX MEDIA © 2026. ALL RIGHTS RESERVED.
          </p>
          <p className="max-w-md mx-auto text-[11px] leading-relaxed">
            Leading Instagram brand development agency for vinyasa yoga, power yoga, core-strength trainers, and athletic coaches globally.
          </p>
          <div className="flex justify-center gap-6 text-slate-500">
            <a href="#services" className="hover:text-white transition-colors">Services</a>
            <span>•</span>
            <a href="#about" className="hover:text-white transition-colors">Meet Aryan</a>
            <span>•</span>
            <a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a>
            <span>•</span>
            <a href="#testimonials" className="hover:text-white transition-colors">Testimonials</a>
            <span>•</span>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
