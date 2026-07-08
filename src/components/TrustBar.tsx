import { motion } from "motion/react";
import { Instagram, Sparkles, ExternalLink } from "lucide-react";

interface TrustClient {
  handle: string;
  niche: string;
  url: string;
}

export default function TrustBar() {
  const clients: TrustClient[] = [
    { 
      handle: "lynettemarieh", 
      niche: "Holistic Health Coach", 
      url: "https://www.instagram.com/lynettemarieh?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
    },
    { 
      handle: "trainwithbhuvi", 
      niche: "Fitness & Strength", 
      url: "https://www.instagram.com/trainwithbhuvi?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
    },
    { 
      handle: "coachshanaya", 
      niche: "Transformation Coach", 
      url: "https://www.instagram.com/coachshanaya?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
    },
    { 
      handle: "anjalipandey_yoga", 
      niche: "Asana & Wellness", 
      url: "https://www.instagram.com/anjalipandey_yoga?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
    },
    { 
      handle: "kickassyoga", 
      niche: "Vinyasa & Flow", 
      url: "https://www.instagram.com/kickassyoga?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
    },
    { 
      handle: "kellykpoole", 
      niche: "Athletic Trainer", 
      url: "https://www.instagram.com/kellykpoole?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
    },
    { 
      handle: "emily_kingbodies", 
      niche: "Lifestyle Transformation", 
      url: "https://www.instagram.com/emily_kingbodies?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
    },
    { 
      handle: "fitnessbykush", 
      niche: "Hypertrophy Expert", 
      url: "https://www.instagram.com/fitnessbykush?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
    },
    { 
      handle: "thefitlife7", 
      niche: "Fitness & Nutrition", 
      url: "https://www.instagram.com/thefitlife7?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
    },
    { 
      handle: "shruti_fit", 
      niche: "Strength & Fat Loss", 
      url: "https://www.instagram.com/shruti_fit?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
    },
    { 
      handle: "dr.shannonrussell", 
      niche: "Physical Therapist & Coach", 
      url: "https://www.instagram.com/dr.shannonrussell?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
    },
    { 
      handle: "yogawithnutrition", 
      niche: "Yoga Flow & Dietitian", 
      url: "https://www.instagram.com/yogawithnutrition?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
    },
    { 
      handle: "tammyrara", 
      niche: "Mindfulness & Yoga", 
      url: "https://www.instagram.com/tammyrara?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
    },
    { 
      handle: "thechirpyyogini", 
      niche: "Yoga Flow & Vinyasa", 
      url: "https://www.instagram.com/thechirpyyogini?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" 
    }
  ];

  return (
    <div id="trust-bar" className="bg-slate-950 py-12 border-t border-b border-slate-900 overflow-hidden relative">
      {/* Absolute ambient lights */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <p className="text-xs font-mono font-bold uppercase tracking-widest text-slate-500 flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-pink-500" />
            Social Proof — Click to inspect real-world portfolios
          </p>
        </div>

        {/* Scrolling flex container */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-4 justify-items-center">
          {clients.map((client, index) => (
            <motion.a
              key={client.handle}
              id={`trust-badge-${client.handle}`}
              href={client.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              whileHover={{ y: -3, scale: 1.03 }}
              className="group w-full flex items-center gap-2.5 px-3 py-2 bg-slate-900/50 hover:bg-slate-900 border border-slate-800/80 hover:border-violet-500/30 rounded-xl transition-all duration-300"
            >
              {/* Mini gradient ring */}
              <div className="w-5.5 h-5.5 rounded-full bg-gradient-to-tr from-yellow-500 via-pink-500 to-purple-600 p-[1.5px] flex items-center justify-center shrink-0">
                <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center">
                  <Instagram className="w-2.5 h-2.5 text-white" />
                </div>
              </div>

              <div className="text-left min-w-0 overflow-hidden">
                <p className="text-xs font-bold text-slate-200 group-hover:text-pink-400 transition-colors flex items-center gap-0.5 font-mono truncate">
                  @{client.handle}
                  <ExternalLink className="w-2.5 h-2.5 text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                </p>
                <p className="text-[9px] text-slate-500 font-sans truncate">{client.niche}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
}
