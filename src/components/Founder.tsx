import React from "react";
import { motion } from "motion/react";
import { Sparkles, Brain, Target, Calendar, User, Rocket, Award } from "lucide-react";

export default function Founder() {
  return (
    <section id="about" className="relative py-24 bg-slate-950 overflow-hidden">
      {/* Background glowing effects */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-pink-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-xs font-mono font-semibold tracking-wider uppercase mb-4"
          >
            <User className="w-3.5 h-3.5" />
            Meet the Founder
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-sans font-bold text-white tracking-tight leading-tight"
          >
            The Mind Behind <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-rose-400 to-orange-400">
              ARX Media
            </span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left profile card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="relative group">
              {/* Card Outer Glow wrapper */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-violet-600 via-pink-600 to-orange-500 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
              
              {/* Main Card Content */}
              <div className="relative bg-slate-900/90 border border-slate-800/80 rounded-3xl p-8 backdrop-blur-xl">
                {/* Styled Avatar Placeholder */}
                <div className="relative w-28 h-28 mx-auto mb-6 rounded-2xl overflow-hidden bg-gradient-to-br from-violet-500 via-pink-500 to-orange-400 p-[2px]">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center relative overflow-hidden">
                    <img 
                      src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&h=400&fit=crop&q=80" 
                      alt="Aryan" 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-95 hover:opacity-100 transition-all duration-500"
                    />
                    {/* Floating mini badge */}
                    <div className="absolute bottom-1 right-1 bg-violet-600 text-white p-1 rounded-md shadow-lg">
                      <Sparkles className="w-3 h-3 animate-pulse" />
                    </div>
                  </div>
                </div>

                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white tracking-tight">Aryan</h3>
                  <p className="text-xs font-mono text-violet-400 mt-1">Founder & Lead Growth Strategist</p>
                  
                  {/* Age & Experience badging */}
                  <div className="flex items-center justify-center gap-3 mt-4">
                    <span className="px-3 py-1 bg-slate-800 border border-slate-700/50 rounded-lg text-slate-300 text-xs font-medium">
                      19 Years Old
                    </span>
                    <span className="px-3 py-1 bg-slate-800 border border-slate-700/50 rounded-lg text-slate-300 text-xs font-medium">
                      1+ Year Experience
                    </span>
                  </div>
                </div>

                {/* Core metrics / bullet facts */}
                <div className="space-y-4 border-t border-slate-800/80 pt-6">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-violet-500/10 text-violet-400 mt-0.5">
                      <Target className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Mission</h4>
                      <p className="text-slate-400 text-sm mt-0.5">Scale coaches via organic content ecosystems.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-pink-500/10 text-pink-400 mt-0.5">
                      <Brain className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Advantage</h4>
                      <p className="text-slate-400 text-sm mt-0.5">Latest AI models for organic algorithmic preference.</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-orange-500/10 text-orange-400 mt-0.5">
                      <Rocket className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider">Focus</h4>
                      <p className="text-slate-400 text-sm mt-0.5">Converting viewer attention into high-ticket leads.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right personal message */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4">
              <h3 className="text-3xl font-sans font-bold text-white tracking-tight">
                "Stop chasing algorithms. Let's make your organic content work for you."
              </h3>
              <p className="text-slate-400 text-base leading-relaxed">
                Hey, I'm <strong>Aryan</strong>. I'm a 19-year-old creator and organic acquisition specialist. 
                For the past year, I have dedicated myself fully to the art and science of personal branding. 
                I've watched countless incredibly talented fitness and yoga coaches struggle to write scripts, 
                waste 4+ hours a day on editing tools, and end up with empty calendars or low-paying clients.
              </p>
              <p className="text-slate-400 text-base leading-relaxed">
                That is why I built <strong>ARX Media</strong>. We take the creative weight completely off your shoulders. 
                Using custom high-retention storytelling framework blended with the **latest advanced AI content intelligence models**, 
                we optimize your videos to trigger favorable organic push from the Instagram algorithm.
              </p>
              <p className="text-slate-400 text-base leading-relaxed font-semibold text-slate-200">
                We don't just edit videos — we build scalable client-acquisition pipelines that put high-ticket 1-on-1 calls on autopilot.
              </p>
            </div>

            {/* Quote badge card */}
            <div className="p-6 bg-slate-900/60 border border-slate-800 rounded-2xl flex items-start gap-4">
              <span className="text-4xl text-violet-500/30 font-serif leading-none select-none">“</span>
              <p className="text-slate-300 text-sm italic leading-relaxed">
                Your content shouldn't just look pretty. It must build elite status, invoke deep trust, and inspire premium clients to slide into your DMs ready to buy.
              </p>
            </div>

            <div className="pt-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-2.5 px-8 py-4 bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-95 text-white font-bold rounded-xl transition-all duration-300 shadow-xl shadow-violet-500/10 cursor-pointer text-sm"
              >
                <Rocket className="w-4 h-4" />
                Apply to Partner with Aryan
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
