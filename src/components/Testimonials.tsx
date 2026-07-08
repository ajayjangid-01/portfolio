import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Star, 
  MessageCircle, 
  Heart, 
  Send, 
  Bookmark, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle, 
  Sparkles, 
  Users, 
  Globe, 
  Video, 
  Check, 
  Plus,
  ArrowRight,
  Play,
  X,
  ArrowUpRight
} from "lucide-react";
import { Review } from "../types";

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'all' | 'Indian' | 'International'>('all');
  const [selectedVideo, setSelectedVideo] = useState<Review | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Form submission states
  const [formName, setFormName] = useState("");
  const [formHandle, setFormHandle] = useState("");
  const [formRating, setFormRating] = useState(5);
  const [formText, setFormText] = useState("");
  const [formCategory, setFormCategory] = useState<'Indian' | 'International'>('Indian');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitMessage, setSubmitMessage] = useState("");

  // Fetch reviews from our custom full-stack backend
  const fetchReviews = async () => {
    try {
      const res = await fetch("/api/reviews");
      if (res.ok) {
        const data = await res.json();
        setReviews(data);
      }
    } catch (err) {
      console.error("Failed to fetch reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const filteredReviews = reviews.filter(
    (r) => activeTab === 'all' || r.category === activeTab
  );

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const { scrollLeft, clientWidth } = scrollContainerRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth * 0.75 
        : scrollLeft + clientWidth * 0.75;
      
      scrollContainerRef.current.scrollTo({
        left: scrollTo,
        behavior: "smooth"
      });
    }
  };

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formHandle || !formText) {
      setSubmitStatus('error');
      setSubmitMessage("Please fill in all fields.");
      return;
    }

    setSubmitStatus('submitting');
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formName,
          handle: formHandle,
          rating: formRating,
          text: formText,
          category: formCategory
        })
      });

      const data = await res.json();
      if (res.ok) {
        setSubmitStatus('success');
        setSubmitMessage(data.message || "Thank you! Your review has been submitted for moderation.");
        // Reset form
        setFormName("");
        setFormHandle("");
        setFormRating(5);
        setFormText("");
      } else {
        setSubmitStatus('error');
        setSubmitMessage(data.error || "Something went wrong. Please try again.");
      }
    } catch (err) {
      setSubmitStatus('error');
      setSubmitMessage("Failed to connect to the server. Please try again.");
    }
  };

  return (
    <section id="testimonials" className="py-24 bg-slate-900 relative overflow-hidden border-t border-slate-800">
      {/* Background glowing effects */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* STATS BAR */}
        <div id="stats-bar" className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
          <div className="bg-slate-800/40 backdrop-blur-md rounded-2xl p-6 border border-slate-800 flex items-center gap-4 hover:border-violet-500/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-400">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-bold text-white font-mono leading-none">15+</p>
              <p className="text-sm text-slate-400 font-sans mt-1">🇮🇳 Indian Fitness Coaches</p>
            </div>
          </div>
          
          <div className="bg-slate-800/40 backdrop-blur-md rounded-2xl p-6 border border-slate-800 flex items-center gap-4 hover:border-rose-500/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-400">
              <Globe className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-bold text-white font-mono leading-none">8+</p>
              <p className="text-sm text-slate-400 font-sans mt-1">🌍 International Clients</p>
            </div>
          </div>

          <div className="bg-slate-800/40 backdrop-blur-md rounded-2xl p-6 border border-slate-800 flex items-center gap-4 hover:border-orange-500/30 transition-all duration-300">
            <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-400">
              <Video className="w-6 h-6" />
            </div>
            <div>
              <p className="text-3xl font-bold text-white font-mono leading-none">3,200+</p>
              <p className="text-sm text-slate-400 font-sans mt-1">Reels Scripted & Delivered</p>
            </div>
          </div>
        </div>

        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-violet-500/10 to-pink-500/10 border border-violet-500/20 text-xs font-semibold text-violet-300 tracking-wider uppercase mb-4">
            <Sparkles className="w-3.5 h-3.5 text-rose-400" />
            Client Reviews
          </div>
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-white tracking-tight mb-4">
            Hear It Straight From <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-rose-400 to-orange-400">Our Clients</span>
          </h2>
          <p className="text-lg text-slate-400 font-sans">
            Unmoderated client results and organic DM chats. Swipe through the real feedback.
          </p>
        </div>

        {/* TAB FILTER & CONTROLS */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-8 pb-4 border-b border-slate-800/60">
          <div className="flex bg-slate-950 p-1.5 rounded-xl border border-slate-800/80 w-full sm:w-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`flex-1 sm:flex-none text-xs font-bold font-sans py-2.5 px-5 rounded-lg transition-all duration-200 ${
                activeTab === 'all'
                  ? "bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              All Clients
            </button>
            <button
              onClick={() => setActiveTab('Indian')}
              className={`flex-1 sm:flex-none text-xs font-bold font-sans py-2.5 px-5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
                activeTab === 'Indian'
                  ? "bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              🇮🇳 Indian (15+)
            </button>
            <button
              onClick={() => setActiveTab('International')}
              className={`flex-1 sm:flex-none text-xs font-bold font-sans py-2.5 px-5 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 ${
                activeTab === 'International'
                  ? "bg-gradient-to-r from-violet-600 to-pink-600 text-white shadow"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              🌍 International (8+)
            </button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full border border-slate-800 hover:border-slate-700 bg-slate-950/60 flex items-center justify-center text-slate-400 hover:text-white transition-all cursor-pointer"
              aria-label="Previous reviews"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full border border-slate-800 hover:border-slate-700 bg-slate-950/60 flex items-center justify-center text-slate-400 hover:text-white transition-all cursor-pointer"
              aria-label="Next reviews"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* CAROUSEL WRAPPER */}
        <div className="relative mb-24">
          <div
            ref={scrollContainerRef}
            className="flex gap-6 overflow-x-auto pb-6 scrollbar-thin scrollbar-track-slate-950 scrollbar-thumb-slate-800 snap-x snap-mandatory scroll-smooth"
            style={{ scrollbarWidth: "thin" }}
          >
            {loading ? (
              <div className="w-full text-center py-12 text-slate-400 font-sans">
                Loading reviews...
              </div>
            ) : filteredReviews.length === 0 ? (
              <div className="w-full text-center py-12 text-slate-400 font-sans">
                No approved reviews for this region yet. Be the first to add one!
              </div>
            ) : (
              filteredReviews.map((review, idx) => (
                <div
                  key={review.id}
                  id={`review-slide-${review.id}`}
                  className="flex-shrink-0 w-full sm:w-[380px] md:w-[420px] snap-start bg-slate-950 rounded-2xl border border-slate-800 p-6 flex flex-col justify-between hover:border-violet-500/30 transition-all duration-300"
                >
                  <div>
                    {/* Testimonial Header (Instagram DM Profile Screen style) */}
                    <div className="flex items-center justify-between border-b border-slate-900 pb-4 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-11 h-11 rounded-full p-[1.5px] bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600">
                          <img
                            src={review.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"}
                            alt={review.name}
                            className="w-full h-full rounded-full object-cover border-2 border-slate-950"
                            referrerPolicy="no-referrer"
                          />
                          <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-950" />
                        </div>
                        <div>
                          <div className="flex items-center gap-1">
                            <span className="text-sm font-bold text-white font-sans leading-none">{review.name}</span>
                            <CheckCircle className="w-3.5 h-3.5 text-sky-500 fill-sky-500/10" />
                          </div>
                          <span className="text-xs text-slate-400 font-mono">@{review.handle}</span>
                        </div>
                      </div>
                      
                      {/* Flag / Region Tag */}
                      <span className="text-xs font-sans bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-full text-slate-300 font-semibold flex items-center gap-1.5">
                        {review.category === "Indian" ? "🇮🇳 IND" : "🌍 INT"}
                      </span>
                    </div>

                    {/* Chat DM Balloon Frame */}
                    <div className="flex flex-col gap-2.5 mb-6">
                      <div className="bg-slate-900 text-slate-400 text-xs px-3 py-1.5 rounded-full self-center font-semibold tracking-wide font-mono uppercase border border-slate-800/40">
                        DIRECT MESSAGE INBOX
                      </div>
                      
                      {/* DM Balloon 1 (Rating stars) */}
                      <div className="bg-slate-900 rounded-2xl rounded-tl-sm p-3 self-start max-w-[85%] border border-slate-800/80">
                        <div className="flex items-center gap-1 text-amber-400">
                          {[...Array(5)].map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating ? "fill-amber-400 text-amber-400" : "text-slate-700"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      {/* DM Balloon 2 (Actual Written Quote) */}
                      <div className="bg-gradient-to-r from-violet-600/95 to-pink-600/95 text-white font-sans text-sm p-4 rounded-2xl rounded-tl-sm self-start max-w-[90%] shadow-md leading-relaxed">
                        "{review.text}"
                      </div>

                      {/* DM Balloon 3 (Simulated active response) */}
                      <div className="bg-slate-900 text-xs text-violet-400 font-bold p-3 rounded-2xl rounded-tr-sm self-end max-w-[80%] border border-slate-800">
                        "{review.reply || "Awesome working with you! Let's hit new heights! 🚀"}"
                      </div>

                      {review.videoUrl && (
                        <div 
                          onClick={() => setSelectedVideo(review)}
                          className="mt-4 relative group/video rounded-2xl overflow-hidden border border-violet-500/20 bg-slate-900/40 p-4 flex items-center justify-between cursor-pointer hover:border-violet-500/50 hover:bg-slate-900/60 transition-all duration-300 shadow-md"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-violet-600 to-pink-600 flex items-center justify-center text-white shadow-md transform group-hover/video:scale-110 transition-all duration-300 shrink-0">
                              <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                            </div>
                            <div className="text-left">
                              <p className="text-xs font-bold text-white leading-tight group-hover/video:text-violet-300 transition-colors">Watch Video Testimonial</p>
                              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Real client session & growth case study</p>
                            </div>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover/video:text-violet-400 transition-colors" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Testimonial Action Controls (Instagram style rail) */}
                  <div className="pt-4 border-t border-slate-900 flex items-center justify-between text-slate-500 text-xs">
                    <div className="flex items-center gap-4">
                      <button className="flex items-center gap-1 hover:text-pink-500 transition-colors">
                        <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                        <span className="font-mono text-slate-400 font-semibold">Verified</span>
                      </button>
                      <button className="flex items-center gap-1 hover:text-white transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        <span className="font-mono text-slate-400">Chat</span>
                      </button>
                    </div>
                    <button className="text-slate-500 hover:text-white transition-colors">
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* REVIEW SUBMISSION FORM (End of Testimonial Area) */}
        <div id="review-submission-box" className="mt-16 bg-slate-950 border border-slate-800 rounded-3xl p-8 max-w-2xl mx-auto shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl pointer-events-none" />
          
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white font-sans">
              Worked with us before? Leave a review!
            </h3>
            <p className="text-sm text-slate-400 mt-2 font-sans">
              Your feedback is crucial for our growth. All reviews pass through a moderation queue.
            </p>
          </div>

          <form onSubmit={handleReviewSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Coach Rahul Verma"
                  className="w-full bg-slate-900 border border-slate-800 text-white rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 font-sans"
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
                    value={formHandle}
                    onChange={(e) => setFormHandle(e.target.value)}
                    placeholder="fit_rahul"
                    className="w-full bg-slate-900 border border-slate-800 text-white rounded-xl py-3 pl-8 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 font-sans"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono">
                  Your Coaching Region
                </label>
                <select
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value as 'Indian' | 'International')}
                  className="w-full bg-slate-900 border border-slate-800 text-white rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 font-sans cursor-pointer"
                >
                  <option value="Indian">🇮🇳 Indian Coach</option>
                  <option value="International">🌍 International Coach</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono">
                  Star Rating (1-5)
                </label>
                <div className="flex items-center h-11 bg-slate-900 border border-slate-800 rounded-xl px-4 gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormRating(star)}
                      className="text-slate-600 hover:scale-110 transition-transform"
                    >
                      <Star
                        className={`w-5 h-5 ${
                          star <= formRating ? "fill-amber-400 text-amber-400" : "text-slate-700"
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-xs text-slate-400 font-mono ml-auto font-bold">{formRating}/5 Stars</span>
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono">
                Your Written Review
              </label>
              <textarea
                value={formText}
                onChange={(e) => setFormText(e.target.value)}
                placeholder="Share your experience working with ARX Media. How did your personal brand grow? Did you generate more clients?"
                rows={4}
                className="w-full bg-slate-900 border border-slate-800 text-white rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 font-sans resize-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitStatus === 'submitting'}
              className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-violet-600 via-pink-600 to-orange-500 hover:opacity-90 text-white font-bold transition-all duration-300 shadow-lg font-sans text-sm flex items-center justify-center gap-2 cursor-pointer disabled:opacity-55"
            >
              {submitStatus === 'submitting' ? "Sending to Moderation Queue..." : "Submit Review for Verification"}
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Form alerts */}
            <AnimatePresence mode="wait">
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl p-4 text-emerald-400 text-xs font-semibold flex items-start gap-2.5"
                >
                  <Check className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{submitMessage}</span>
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-4 text-rose-400 text-xs font-semibold flex items-start gap-2.5"
                >
                  <span className="shrink-0 mt-0.5">⚠️</span>
                  <span>{submitMessage}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>

        {/* VIDEO TESTIMONIAL MODAL LAYER */}
        <AnimatePresence>
          {selectedVideo && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md"
              onClick={() => setSelectedVideo(null)}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.95, opacity: 0, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 350 }}
                className="relative w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[85vh]"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Header info bar */}
                <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-800">
                      <img 
                        src={selectedVideo.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"} 
                        alt={selectedVideo.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white leading-tight">{selectedVideo.name}</p>
                      <p className="text-[10px] font-mono text-violet-400">@{selectedVideo.handle}</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setSelectedVideo(null)}
                    className="p-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Video container */}
                <div className="relative flex-1 bg-black flex items-center justify-center aspect-[9/16] max-h-[60vh] overflow-hidden">
                  <video
                    src={selectedVideo.videoUrl}
                    controls
                    autoPlay
                    loop
                    playsInline
                    className="w-full h-full object-contain"
                  />
                </div>

                {/* Footer review description */}
                <div className="p-5 border-t border-slate-800 bg-slate-950/60 text-center">
                  <p className="text-xs font-sans text-slate-300 leading-relaxed italic">
                    "{selectedVideo.text}"
                  </p>
                  <div className="mt-3 flex items-center justify-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                    ))}
                    <span className="text-[10px] font-mono font-bold text-slate-400 ml-1.5 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-full">
                      Verified Review
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
