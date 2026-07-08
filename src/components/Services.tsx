import React from "react";
import { 
  Film, 
  Sparkles, 
  BookOpen, 
  MessageSquare, 
  Target, 
  Zap,
  Flame,
  Activity,
  Award
} from "lucide-react";
import { motion } from "motion/react";

interface ServiceDeliverable {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}

export default function Services() {
  const yogaDeliverables: ServiceDeliverable[] = [
    {
      title: "Zen Aesthetic Reels Suite",
      description: "Calm, beautiful, high-retention video templates. We curate soothing background scores, write deep-mindfulness hooks, and edit visual flow states to showcase your professional expertise.",
      icon: Film
    },
    {
      title: "Asana & Flow Knowledge Carousels",
      description: "Beautifully organized swipeable anatomy guides, alignment blueprints, and Sanskrit/philosophical breakdown slides designed to make your page a learning sanctuary.",
      icon: BookOpen
    },
    {
      title: "Mindfulness Story & Retreat Funnels",
      description: "Daily interactive sequences and meditation prompts that nurture deep-level trust with followers and convert them into retreat & 1-on-1 private class inquiries.",
      icon: MessageSquare
    },
    {
      title: "Premium Yoga Niche Positioning",
      description: "Transition you from a 'class instructor' to a premium 'wellness guide'. Custom aura palettes, clear spiritual pillars, and high-ticket program pricing design.",
      icon: Target
    }
  ];

  const fitnessDeliverables: ServiceDeliverable[] = [
    {
      title: "Viral Gym & Transformation Edits",
      description: "High-impact, high-intensity Reels. Professional client transformation layout, dramatic narrative scriptwriting, bold typography, and retention-optimized pacing.",
      icon: Flame
    },
    {
      title: "Science-Backed Nutrition Carousels",
      description: "Data-driven charts detailing macro calculations, hypertrophy mechanisms, meal prep blueprints, and training splits that command authority in your niche.",
      icon: BookOpen
    },
    {
      title: "High-Intensity Client Intake Funnels",
      description: "Persuasion-driven daily interactive stories and direct-response lead generators created to fill up your online group coaching and 1-on-1 slots.",
      icon: MessageSquare
    },
    {
      title: "High-Ticket Program Architect",
      description: "Identify your target client archetype, optimize your profile biography, build a friction-free lead capture process, and design a scalable online coaching structure.",
      icon: Target
    }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden bg-slate-900 border-t border-slate-800">
      {/* Ambient background decoration */}
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-violet-500/10 to-rose-500/10 border border-violet-500/20 text-xs font-semibold text-violet-300 tracking-wider uppercase mb-4">
            <Zap className="w-3.5 h-3.5 text-rose-400" />
            Tailored Agency Solutions
          </div>
          
          <h2 id="services-heading" className="text-4xl md:text-5xl font-sans font-bold text-white tracking-tight mb-4">
            Custom Content Systems For <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-rose-400 to-orange-400">Yoga & Fitness Experts</span>
          </h2>
          
          <p id="services-subheadline" className="text-lg text-slate-400 font-sans">
            We don't believe in generic templates. Choose your discipline to view our dedicated branding suites.
          </p>
        </div>

        {/* TWO SERVICE SECTIONS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          
          {/* SECTION 1: YOGA COACH SUITE */}
          <motion.div
            id="service-section-yoga"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="group relative bg-gradient-to-b from-slate-950 to-slate-900/60 rounded-3xl p-8 sm:p-10 border border-slate-800 hover:border-violet-500/40 transition-all duration-300 flex flex-col justify-between"
          >
            {/* Soft background glow */}
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-violet-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-[1px]" />
            
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white font-sans">Yoga Coach</h3>
                    <p className="text-xs text-violet-400 font-mono tracking-wider uppercase">Aesthetic & Trust Suite</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono tracking-wider font-semibold uppercase bg-violet-900/20 border border-violet-500/30 text-violet-300 px-3 py-1 rounded-full">
                  Mindfulness Focus
                </span>
              </div>

              <p className="text-slate-300 text-sm mb-8 leading-relaxed font-sans">
                For Vinyasa, Yin, Power, Ashtanga teachers, and holistic studio owners. We design tranquil, visual-first brands that convey safety, authenticity, and profound expertise.
              </p>

              <div className="space-y-6">
                {yogaDeliverables.map((item, idx) => {
                  const DeliverableIcon = item.icon;
                  return (
                    <div key={idx} id={`yoga-deliverable-${idx}`} className="flex gap-4 items-start">
                      <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-violet-400 mt-1 shrink-0">
                        <DeliverableIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-sm mb-1">{item.title}</h4>
                        <p className="text-slate-400 text-xs leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
              <span className="font-mono text-slate-500">SUITE MODULE // YOGA-ARX</span>
              <span className="font-sans font-bold text-violet-400">Aesthetic Mastery</span>
            </div>
          </motion.div>

          {/* SECTION 2: FITNESS COACH SUITE */}
          <motion.div
            id="service-section-fitness"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="group relative bg-gradient-to-b from-slate-950 to-slate-900/60 rounded-3xl p-8 sm:p-10 border border-slate-800 hover:border-rose-500/40 transition-all duration-300 flex flex-col justify-between"
          >
            {/* Soft background glow */}
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-b from-rose-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-[1px]" />
            
            <div>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                    <Activity className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white font-sans">Fitness Coach</h3>
                    <p className="text-xs text-rose-400 font-mono tracking-wider uppercase">Authority & Scaling Suite</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono tracking-wider font-semibold uppercase bg-rose-900/20 border border-rose-500/30 text-rose-300 px-3 py-1 rounded-full">
                  Conversion Focus
                </span>
              </div>

              <p className="text-slate-300 text-sm mb-8 leading-relaxed font-sans">
                For PTs, Strength & Conditioning coaches, Online fat loss experts, and athletic trainers. We create high-energy, authority-first content systems designed for massive lead acquisition.
              </p>

              <div className="space-y-6">
                {fitnessDeliverables.map((item, idx) => {
                  const DeliverableIcon = item.icon;
                  return (
                    <div key={idx} id={`fitness-deliverable-${idx}`} className="flex gap-4 items-start">
                      <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-rose-400 mt-1 shrink-0">
                        <DeliverableIcon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold text-sm mb-1">{item.title}</h4>
                        <p className="text-slate-400 text-xs leading-relaxed">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-slate-800 flex items-center justify-between text-xs text-slate-500">
              <span className="font-mono text-slate-500">SUITE MODULE // FIT-ARX</span>
              <span className="font-sans font-bold text-rose-400">Authority Scaling</span>
            </div>
          </motion.div>

        </div>

        <div className="mt-16 text-center">
          <p className="text-slate-500 text-sm font-sans">
            Ready to scale your training business?{" "}
            <a href="#contact" className="text-rose-400 font-bold hover:underline">
              Check calendar availability &rarr;
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
