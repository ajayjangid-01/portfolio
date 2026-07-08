import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, 
  MessageSquare, 
  Check, 
  ArrowRight, 
  Instagram, 
  Zap, 
  Sparkles, 
  PhoneCall 
} from "lucide-react";

export default function LeadForm() {
  // Form values
  const [name, setName] = useState("");
  const [handle, setHandle] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([]);
  const [customNeed, setCustomNeed] = useState("");

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState("");

  const needsOptions = [
    "Reels Creation & Video Editing",
    "Story Sales Strategy & Templates",
    "Educational Knowledge Carousels",
    "Full Profile Management & Posting",
    "Personal Branding & Positioning"
  ];

  const handleCheckboxChange = (option: string) => {
    if (selectedNeeds.includes(option)) {
      setSelectedNeeds(selectedNeeds.filter((item) => item !== option));
    } else {
      setSelectedNeeds([...selectedNeeds, option]);
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !handle || !whatsapp) {
      setStatus('error');
      setMessage("Please fill in Name, Instagram Handle, and WhatsApp number.");
      return;
    }

    setStatus('submitting');
    
    // Compile final needs list
    const finalNeeds = [...selectedNeeds];
    if (customNeed.trim()) {
      finalNeeds.push(customNeed.trim());
    }

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          handle,
          whatsapp,
          needs: finalNeeds
        })
      });

      const data = await res.json();
      if (res.ok) {
        setStatus('success');
        setMessage(data.message || "Your inquiry has been sent! Our team will reach out on WhatsApp in 12 hours.");
        // Clear form
        setName("");
        setHandle("");
        setWhatsapp("");
        setSelectedNeeds([]);
        setCustomNeed("");
      } else {
        setStatus('error');
        setMessage(data.error || "Submission failed. Please try again.");
      }
    } catch (err) {
      setStatus('error');
      setMessage("Failed to submit inquiry. Check your server connection and retry.");
    }
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: Channels and CTAs */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-violet-500/10 to-rose-500/10 border border-violet-500/20 text-xs font-semibold text-violet-300 tracking-wider uppercase mb-4">
                <Zap className="w-3.5 h-3.5 text-rose-400" />
                Let's Partner
              </div>
              <h2 className="text-4xl md:text-5xl font-sans font-bold text-white tracking-tight leading-tight">
                Scale Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-rose-400 to-orange-400">
                  Coaching Brand
                </span>
              </h2>
              <p className="mt-4 text-slate-400 text-base leading-relaxed font-sans">
                Stop wasting hours scripting videos and guessing hashtags. Let the experts at ARX Media handle your entire Instagram content and client acquisition system.
              </p>
            </div>

            {/* DIRECT CONNECT OPTIONS */}
            <div className="space-y-4">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-slate-500 mb-2">
                Or reach out directly
              </div>

              {/* INSTAGRAM DM BLOCK */}
              <a
                href="https://www.instagram.com/arx.media_?igsh=c3dhZDFuN29wZmFr"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between p-5 bg-violet-950/20 hover:bg-violet-950/40 border border-violet-900/50 hover:border-violet-500/40 rounded-2xl transition-all duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400">
                    <Instagram className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <h4 className="text-sm font-bold text-white font-sans">DM us "GROW"</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Trigger our instant audit flow on Instagram</p>
                  </div>
                </div>
                <div className="w-9 h-9 rounded-lg bg-violet-500/10 text-violet-400 flex items-center justify-center group-hover:bg-violet-500 group-hover:text-white transition-all">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: LEAD FORM */}
          <div className="lg:col-span-7">
            <div id="lead-form-box" className="bg-slate-900/80 backdrop-blur-md rounded-3xl p-8 border border-slate-800 shadow-2xl relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 rounded-full blur-2xl pointer-events-none" />

              <div className="mb-6">
                <h3 className="text-xl font-bold text-white font-sans flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-rose-400" />
                  Apply for a Custom Brand Growth Plan
                </h3>
                <p className="text-xs text-slate-400 mt-1 font-sans">
                  Provide your coaching profile and our branding experts will audit your Instagram presence.
                </p>
              </div>

              <form onSubmit={handleFormSubmit} className="space-y-6">
                
                {/* Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 font-sans"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono">
                      Instagram Handle
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3 text-slate-500 text-sm font-mono">@</span>
                      <input
                        type="text"
                        value={handle}
                        onChange={(e) => setHandle(e.target.value)}
                        placeholder="rahulyoga_fit"
                        className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-3 pl-8 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 font-sans"
                        required
                    />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono">
                    WhatsApp Number (with Country Code)
                  </label>
                  <input
                    type="tel"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="e.g. +91 98765 43210"
                    className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 font-sans"
                    required
                  />
                </div>

                {/* Multiselect Checkboxes */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 font-mono">
                    What do you need help with?
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {needsOptions.map((option) => (
                      <label 
                        key={option}
                        className={`flex items-center gap-3 p-3 rounded-xl border text-xs cursor-pointer transition-all duration-200 select-none ${
                          selectedNeeds.includes(option)
                            ? "bg-violet-500/10 border-violet-500 text-white font-semibold"
                            : "bg-slate-950 border-slate-800/80 text-slate-400 hover:border-slate-700"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selectedNeeds.includes(option)}
                          onChange={() => handleCheckboxChange(option)}
                          className="sr-only"
                        />
                        <div className={`w-4 h-4 rounded flex items-center justify-center border transition-all ${
                          selectedNeeds.includes(option)
                            ? "bg-violet-500 border-violet-500 text-slate-950"
                            : "border-slate-700"
                        }`}>
                          {selectedNeeds.includes(option) && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Custom Box */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono">
                    Any specific targets or challenges? (Optional)
                  </label>
                  <textarea
                    value={customNeed}
                    onChange={(e) => setCustomNeed(e.target.value)}
                    placeholder="e.g. Currently stuck at 10k followers. Want to launch a high-ticket $500 yoga vinyasa training program."
                    rows={3}
                    className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 font-sans resize-none"
                  />
                </div>

                {/* Action button */}
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-95 text-white font-bold transition-all duration-300 shadow-lg font-sans text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {status === 'submitting' ? "Sending Inbound Request..." : "Request Call & Instagram Audit"}
                  <Send className="w-4 h-4" />
                </button>

                {/* Submit Feedback */}
                <AnimatePresence mode="wait">
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 text-emerald-400 text-xs font-semibold flex items-start gap-2.5"
                    >
                      <Check className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{message}</span>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-4 text-rose-400 text-xs font-semibold flex items-start gap-2.5"
                    >
                      <span className="shrink-0 mt-0.5">⚠️</span>
                      <span>{message}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
