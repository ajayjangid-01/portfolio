import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Play, Pause, Heart, Eye, ArrowUpRight, Film, Sparkles, X } from "lucide-react";
import { ClientWork } from "../types";

// Repeatable ReelCard Component
function ReelCard({ 
  work, 
  index, 
  onPlayClick 
}: { 
  work: ClientWork; 
  index: number; 
  onPlayClick: (work: ClientWork) => void;
  key?: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log("Video autoplay blocked or interrupted:", err));
    }
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onPlayClick(work);
  };

  // Sync state if video pauses from native controls (though we hide them in card)
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);

    video.addEventListener("play", onPlay);
    video.addEventListener("pause", onPause);

    return () => {
      video.removeEventListener("play", onPlay);
      video.removeEventListener("pause", onPause);
    };
  }, []);

  return (
    <motion.div
      id={`reel-card-${index}`}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className="group relative bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 hover:border-pink-500/40 transition-all duration-500 flex flex-col h-[520px] shadow-xl cursor-pointer"
    >
      {/* Video / Thumbnail Container */}
      <div className="relative flex-1 bg-black overflow-hidden">
        {/* Aspect Ratio Guide: 9:16 vertical video */}
        <video
          ref={videoRef}
          src={work.videoUrl}
          loop
          muted
          playsInline
          preload="auto"
          className="w-full h-full object-cover brightness-[0.95] group-hover:brightness-100 transition-all duration-500"
          poster={work.thumbnailUrl}
        />

        {/* Dynamic Dark Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/10 to-transparent opacity-80 pointer-events-none" />

        {/* Hover Autoplay Indicator Badges */}
        <div className="absolute top-4 left-4 right-4 flex justify-end items-center pointer-events-none z-10">
          <span className="flex items-center gap-1 bg-gradient-to-r from-violet-600/90 to-pink-600/90 border border-white/20 text-white font-semibold text-xs py-1 px-2.5 rounded-full shadow-lg">
            <Sparkles className="w-3.5 h-3.5 text-orange-300 animate-pulse" />
            {work.metrics}
          </span>
        </div>

        {/* Hover / Play Pause Overlay Icon */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-all duration-300">
          <motion.div
            animate={{ scale: isHovered || isPlaying ? 0.95 : 1, opacity: isPlaying ? 0.4 : 0.85 }}
            transition={{ duration: 0.2 }}
            className="w-14 h-14 rounded-full bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-xl group-hover:bg-pink-500 group-hover:border-transparent group-hover:scale-110 transition-all duration-300"
          >
            <Play className="w-6 h-6 fill-white text-white translate-x-0.5" />
          </motion.div>
        </div>

        {/* Tap to Play hint */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-sm border border-white/10 text-[11px] text-slate-300 px-3 py-1 rounded-full uppercase tracking-wider font-semibold pointer-events-none">
          Click to Watch with Sound
        </div>
      </div>

      {/* Caption & Info Panel (Instagram Frame Style) */}
      <div className="p-5 bg-slate-900 border-t border-slate-800 flex flex-col justify-between">
        <div>
          <a
            href={getInstagramProfileLink(work.handle)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex items-center gap-2 mb-2 hover:opacity-80 transition-all duration-300"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 p-[1.5px] shadow-md">
              <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
                <img
                  src={work.thumbnailUrl}
                  alt={work.clientName}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div>
              <h4 className="text-sm font-bold text-white font-sans leading-none flex items-center gap-1.5">
                {work.clientName}
                <span className="inline-block w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center text-[8px] font-bold text-white">✓</span>
              </h4>
              <p className="text-[11px] text-slate-400 font-mono">@{work.handle}</p>
            </div>
          </a>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
          <div className="flex items-center gap-1 text-slate-500 text-xs">
            <Heart className="w-4 h-4 text-pink-500 fill-pink-500/20" />
            <span className="font-mono text-slate-400 font-medium">Viral Blueprint</span>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPlayClick(work);
            }}
            className="flex items-center gap-1 text-xs font-bold text-violet-400 hover:text-pink-400 transition-colors duration-300 cursor-pointer"
          >
            Watch Video
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// Global helper to get authentic Instagram profile links
const getInstagramProfileLink = (handle: string) => {
  if (handle === "emily_kingbodies") {
    return "https://www.instagram.com/emily_kingbodies?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
  }
  if (handle === "kellykpoole") {
    return "https://www.instagram.com/kellykpoole?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
  }
  if (handle === "anjalipandey_yoga") {
    return "https://www.instagram.com/anjalipandey_yoga?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
  }
  if (handle === "trainwithbhuvi") {
    return "https://www.instagram.com/trainwithbhuvi?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
  }
  if (handle === "lynettemarieh") {
    return "https://www.instagram.com/lynettemarieh?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
  }
  return `https://www.instagram.com/${handle}`;
};

export default function RecentWork() {
  const [selectedWork, setSelectedWork] = useState<ClientWork | null>(null);

  // Seeding high-quality, high-speed vertical Vimeo direct loops that support hotlinking perfectly
  const portfolioData: ClientWork[] = [
    {
      id: "work-0",
      clientName: "Emily Kingbodies",
      handle: "emily_kingbodies",
      niche: "Glutes & Bodybuilding Coach — International",
      videoUrl: "https://player.vimeo.com/external/435674703.sd.mp4?s=7243c2d44933a39e3d368e7ec27a0525ee825220&profile_id=165&oauth2_token_id=57447761",
      thumbnailUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=600&fit=crop&q=80",
      views: "1.4M+ Views",
      metrics: "Signed 8 clients from this Reel!",
      instagramReelUrl: "https://www.instagram.com/reel/DaePWE1hFiR/"
    },
    {
      id: "work-1",
      clientName: "Kelly K Poole",
      handle: "kellykpoole",
      niche: "Fitness & Strength Coach — USA",
      videoUrl: "https://player.vimeo.com/external/385413165.sd.mp4?s=2bc27c653066373b9340e4fbc875b1c5a932d43e&profile_id=165&oauth2_token_id=57447761",
      thumbnailUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=600&fit=crop&q=80",
      views: "1.2M+ Views",
      metrics: "Signed 12+ premium clients!",
      instagramReelUrl: "https://www.instagram.com/p/DQsjDt-AL0X/"
    },
    {
      id: "work-2",
      clientName: "Anjali Pandey Yoga",
      handle: "anjalipandey_yoga",
      niche: "Yoga & Wellness Coach — India",
      videoUrl: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0227181067db17c8055600bc71a39f6&profile_id=165&oauth2_token_id=57447761",
      thumbnailUrl: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=600&fit=crop&q=80",
      views: "520K+ Views",
      metrics: "Signed 7 clients from this Reel!",
      instagramReelUrl: "https://www.instagram.com/reel/C-7k886BbeI/"
    },
    {
      id: "work-3",
      clientName: "Train With Bhuvi",
      handle: "trainwithbhuvi",
      niche: "Strength & Transformation Coach — India",
      videoUrl: "https://player.vimeo.com/external/430852994.sd.mp4?s=346580f4886e9036f0fb3fa9b47e096417fae4cb&profile_id=165&oauth2_token_id=57447761",
      thumbnailUrl: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=400&h=600&fit=crop&q=80",
      views: "890K+ Views",
      metrics: "Signed 5 clients from this Reel!",
      instagramReelUrl: "https://www.instagram.com/reel/DaAYjz0T_Nh/"
    },
    {
      id: "work-4",
      clientName: "Lynette Marie",
      handle: "lynettemarieh",
      niche: "Holistic Health Coach — International",
      videoUrl: "https://player.vimeo.com/external/517400325.sd.mp4?s=d00ca41fc8df42e1281cb9f3ef44fe6df2c2c62c&profile_id=165&oauth2_token_id=57447761",
      thumbnailUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&h=600&fit=crop&q=80",
      views: "640K+ Views",
      metrics: "Signed 4 clients from this post!",
      instagramReelUrl: "https://www.instagram.com/p/DZ3mMYOEU-r/"
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-slate-950 relative overflow-hidden border-t border-slate-900">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-r from-violet-600/5 to-rose-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-pink-500/10 to-rose-500/10 border border-pink-500/20 text-xs font-semibold text-pink-300 tracking-wider uppercase mb-4">
              <Film className="w-3.5 h-3.5 text-pink-400" />
              Recent Client Work
            </div>
            
            <h2 className="text-4xl md:text-5xl font-sans font-bold text-white tracking-tight">
              Watch The <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-pink-400 to-violet-400">Content Engine</span> In Action
            </h2>
            
            <p className="mt-3 text-lg text-slate-400 font-sans">
              Click any card to play the video with sound and view complete metrics.
            </p>
          </div>
          
          <div className="mt-6 md:mt-0 flex gap-4 text-xs font-mono text-slate-500">
            <div className="flex items-center gap-2 border border-slate-800 bg-slate-900/60 rounded-xl py-2.5 px-4">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              Algorithm Synced
            </div>
          </div>
        </div>

        {/* Gallery Grid - Responsive layout for 5 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {portfolioData.map((work, index) => (
            <ReelCard 
              key={work.id} 
              work={work} 
              index={index} 
              onPlayClick={(item) => setSelectedWork(item)} 
            />
          ))}
        </div>
      </div>

      {/* Video Modal Player Overlay */}
      <AnimatePresence>
        {selectedWork && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedWork(null)}
              className="absolute inset-0 cursor-zoom-out"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 350 }}
              className="relative w-full max-w-sm bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[85vh] aspect-[9/16]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header inside modal */}
              <div className="absolute top-0 left-0 right-0 z-20 flex justify-between items-center bg-gradient-to-b from-black/80 via-black/40 to-transparent p-4">
                <a
                  href={getInstagramProfileLink(selectedWork.handle)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 hover:opacity-90 transition-opacity"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 p-[1.5px]">
                    <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden">
                      <img
                        src={selectedWork.thumbnailUrl}
                        alt={selectedWork.clientName}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white leading-none flex items-center gap-1">
                      {selectedWork.clientName}
                      <span className="inline-block w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center text-[7px] text-white font-bold">✓</span>
                    </h4>
                    <p className="text-[10px] text-slate-300 font-mono">@{selectedWork.handle}</p>
                  </div>
                </a>
                
                <button
                  onClick={() => setSelectedWork(null)}
                  className="p-1.5 rounded-full bg-black/50 hover:bg-black/80 text-slate-200 hover:text-white transition-all cursor-pointer border border-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Video Body with full Native Controls for a perfect direct playback experience */}
              <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden pt-12">
                <video
                  src={selectedWork.videoUrl}
                  autoPlay
                  controls
                  playsInline
                  loop
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Bottom Overlay containing results */}
              <div className="absolute bottom-0 left-0 right-0 z-20 p-5 bg-gradient-to-t from-black/95 via-black/50 to-transparent">
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-bold tracking-wider uppercase bg-gradient-to-r from-violet-600 to-pink-600 border border-white/20 text-white rounded-md shadow-md animate-pulse">
                      <Sparkles className="w-3 h-3 text-orange-200" />
                      {selectedWork.metrics}
                    </span>
                    
                    <a
                      href={selectedWork.instagramReelUrl || getInstagramProfileLink(selectedWork.handle)}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-pink-600 hover:bg-pink-500 border border-pink-400/20 text-white font-bold text-xs transition-all shadow-lg active:scale-95 cursor-pointer shrink-0"
                    >
                      <span>View Post</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {selectedWork.niche}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
