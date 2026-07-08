import express from "express";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Ensure data directory exists
const DATA_DIR = path.join(__dirname, "data");
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const REVIEWS_FILE = path.join(DATA_DIR, "reviews.json");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

// Default seed reviews
const DEFAULT_REVIEWS = [
  {
    id: "rev-1",
    name: "Lynette Marie",
    handle: "lynettemarieh",
    rating: 5,
    text: "honestly loved working with the team. They actually understood my holistic approach and didn't try to make me post generic workout clips. The reels edits are clean and aesthetic. My client roster is full for the summer!",
    createdAt: new Date().toISOString(),
    status: "approved",
    category: "International",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    reply: "Thanks Lynette! Love representing your holistic vision. Let's start planning the autumn campaign soon!",
    videoUrl: "https://player.vimeo.com/external/435674703.sd.mp4?s=7243c2d44933a39e3d368e7ec27a0525ee825220&profile_id=165&oauth2_token_id=57447761"
  },
  {
    id: "rev-2",
    name: "Bhuvi",
    handle: "trainwithbhuvi",
    rating: 5,
    text: "bhai editing is next level. Earlier I used to waste hours on Premiere Pro. Now I just send raw videos and they script and structure them beautifully. Got over 15 high-quality leads just last week.",
    createdAt: new Date().toISOString(),
    status: "approved",
    category: "Indian",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80",
    reply: "Super proud of your growth Bhuvi! Your presentation makes the edits shine even more.",
    videoUrl: "https://player.vimeo.com/external/385413165.sd.mp4?s=2bc27c653066373b9340e4fbc875b1c5a932d43e&profile_id=165&oauth2_token_id=57447761"
  },
  {
    id: "rev-3",
    name: "Shanaya",
    handle: "coachshanaya",
    rating: 5,
    text: "The hook ideas you guys gave me for my weight loss reels actually went viral. 1.2M views on the PCOS reel and still counting! DMs are completely flooded, had to turn off notifications for a bit haha.",
    createdAt: new Date().toISOString(),
    status: "approved",
    category: "Indian",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    reply: "Haha brilliant! That hook worked perfectly. Let's double down on the hormonal health series next.",
    videoUrl: "https://player.vimeo.com/external/371433846.sd.mp4?s=236da2f3c0227181067db17c8055600bc71a39f6&profile_id=165&oauth2_token_id=57447761"
  },
  {
    id: "rev-4",
    name: "Anjali Pandey",
    handle: "anjalipandey_yoga",
    rating: 5,
    text: "Very structured workflow. They don't just edit, they help with story styling and daily lead triggers which converted my random viewers into actual 1-on-1 yoga clients. Highly recommend ARX!",
    createdAt: new Date().toISOString(),
    status: "approved",
    category: "Indian",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    reply: "Thank you Anjali! Getting conversions from stories is key. Excited for our next batch of templates.",
    videoUrl: "https://player.vimeo.com/external/430852994.sd.mp4?s=346580f4886e9036f0fb3fa9b47e096417fae4cb&profile_id=165&oauth2_token_id=57447761"
  },
  {
    id: "rev-5",
    name: "Kickass Yoga",
    handle: "kickassyoga",
    rating: 5,
    text: "ARX totally nailed the vibes for my Vinyasa flows. They keep the transitions smooth and add exactly the right ambient backing tracks. Plus, the engagement rate is up by 40%.",
    createdAt: new Date().toISOString(),
    status: "approved",
    category: "International",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    reply: "Love working on your flow sequences! Your energy is absolutely contagious."
  },
  {
    id: "rev-6",
    name: "Kelly Poole",
    handle: "kellykpoole",
    rating: 5,
    text: "The athletic coaching content is so much easier to run now. Raw training footage turned into clean, educational content in under 24 hours. Saving me at least 15 hours a week.",
    createdAt: new Date().toISOString(),
    status: "approved",
    category: "International",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    reply: "Thanks Kelly! Glad we could free up your time so you can focus on training."
  },
  {
    id: "rev-7",
    name: "Emily",
    handle: "emily_kingbodies",
    rating: 5,
    text: "absolutely crushing it! From just one viral glute training video, I signed 8 high-ticket clients directly. The video structure and hook ideas you guys scripted feel so personal and authentic. Pure branding!",
    createdAt: new Date().toISOString(),
    status: "approved",
    category: "International",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80",
    reply: "Authenticity is key, Emily! 8 premium clients from a single video is massive. Let's keep dominating! 🚀"
  },
  {
    id: "rev-8",
    name: "Kush",
    handle: "fitnessbykush",
    rating: 5,
    text: "Scripting and video pacing is top class. They aligned my hypertrophy guides perfectly with trending audio without losing the educational value. My main source of coaching leads now.",
    createdAt: new Date().toISOString(),
    status: "approved",
    category: "Indian",
    avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80",
    reply: "Amazing feedback Kush! Keeping that hypertrophy value high is what builds authority."
  },
  {
    id: "rev-9",
    name: "The Fit Life",
    handle: "thefitlife7",
    rating: 5,
    text: "Highly professional service. From initial call to daily deliveries, everything is on autopilot. Reels design matches my brand colors perfectly. My follower growth has been organic and steady.",
    createdAt: new Date().toISOString(),
    status: "approved",
    category: "Indian",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80",
    reply: "Love keeping things seamless and on brand for you! More growth is on the way."
  },
  {
    id: "rev-10",
    name: "Shruti",
    handle: "shruti_fit",
    rating: 5,
    text: "I was struggling with low views despite posting daily. The ARX team audited my page and changed my reel structure. Now my reach is consistent and I'm signing clients even on weekends.",
    createdAt: new Date().toISOString(),
    status: "approved",
    category: "Indian",
    avatar: "https://images.unsplash.com/photo-1567532939604-b6b5b0db2604?w=150&auto=format&fit=crop&q=80",
    reply: "Awesome to hear, Shruti! Consistency with correct structure always wins."
  },
  {
    id: "rev-11",
    name: "Dr. Shannon Russell",
    handle: "dr.shannonrussell",
    rating: 5,
    text: "Combining physical therapy with online coaching is tricky, but they translated my complex clinical advice into simple, engaging reels. Incredible positioning work!",
    createdAt: new Date().toISOString(),
    status: "approved",
    category: "International",
    avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&auto=format&fit=crop&q=80",
    reply: "It's an honor, Dr. Shannon! Making clinical knowledge accessible is a game-changer for your brand."
  },
  {
    id: "rev-12",
    name: "Yoga with Nutrition",
    handle: "yogawithnutrition",
    rating: 5,
    text: "Honestly, the best investment for my yoga and diet consultation startup. They handle the creative side so I can concentrate on my client calls and customized plans. 10/10!",
    createdAt: new Date().toISOString(),
    status: "approved",
    category: "Indian",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80",
    reply: "Thrilled to support your startup! Looking forward to helping you launch the next workshop."
  },
  {
    id: "rev-13",
    name: "Tammy",
    handle: "tammyrara",
    rating: 5,
    text: "The mindfulness and meditation aesthetics are gorgeous. They bring such a serene, polished look to my feed. Already gained 5k new target followers this month alone.",
    createdAt: new Date().toISOString(),
    status: "approved",
    category: "International",
    avatar: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=150&auto=format&fit=crop&q=80",
    reply: "Serenity is the goal, Tammy! So happy to see the targeted community growing."
  },
  {
    id: "rev-14",
    name: "The Chirpy Yogini",
    handle: "thechirpyyogini",
    rating: 5,
    text: "My Vinyasa flow tips are finally reaching the right yoga practitioners. The editing speed and coordination is super fast. ARX team feels like my own in-house media team!",
    createdAt: new Date().toISOString(),
    status: "approved",
    category: "Indian",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    reply: "We are your in-house team, Chirpy! Can't wait to edit your upcoming series."
  }
];

// Seed reviews helper
function loadReviews() {
  if (!fs.existsSync(REVIEWS_FILE)) {
    fs.writeFileSync(REVIEWS_FILE, JSON.stringify(DEFAULT_REVIEWS, null, 2));
    return DEFAULT_REVIEWS;
  }
  try {
    const data = fs.readFileSync(REVIEWS_FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading reviews file:", err);
    return DEFAULT_REVIEWS;
  }
}

function saveReviews(reviews: any[]) {
  try {
    fs.writeFileSync(REVIEWS_FILE, JSON.stringify(reviews, null, 2));
  } catch (err) {
    console.error("Error writing reviews file:", err);
  }
}

// Seed leads helper
function loadLeads() {
  if (!fs.existsSync(LEADS_FILE)) {
    fs.writeFileSync(LEADS_FILE, JSON.stringify([], null, 2));
    return [];
  }
  try {
    const data = fs.readFileSync(LEADS_FILE, "utf-8");
    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading leads file:", err);
    return [];
  }
}

function saveLeads(leads: any[]) {
  try {
    fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));
  } catch (err) {
    console.error("Error writing leads file:", err);
  }
}

// Administrative Key
const ADMIN_KEY = process.env.ADMIN_KEY || "arx2026";

// Auth middleware for admin endpoints
const adminAuth = (req: express.Request, res: express.Response, next: express.NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized access" });
    return;
  }
  const token = authHeader.split(" ")[1];
  if (token !== ADMIN_KEY) {
    res.status(403).json({ error: "Invalid admin credential" });
    return;
  }
  next();
};

// ================= API ENDPOINTS =================

// Public: Get Approved Reviews
app.get("/api/reviews", (req, res) => {
  const reviews = loadReviews();
  const approvedReviews = reviews.filter((r: any) => r.status === "approved");
  res.json(approvedReviews);
});

// Public: Submit a Review (Starts as pending)
app.post("/api/reviews", (req, res) => {
  const { name, handle, rating, text, category } = req.body;
  if (!name || !handle || !rating || !text || !category) {
    res.status(400).json({ error: "Please fill in all fields" });
    return;
  }

  const reviews = loadReviews();
  const cleanHandle = handle.replace(/^@/, "").trim();
  
  // Choose placeholder avatar based on category/name
  const seedNum = Math.floor(Math.random() * 100);
  const placeholderAvatar = `https://images.unsplash.com/photo-${1500000000000 + seedNum}?w=150&auto=format&fit=crop&q=80`;

  const newReview = {
    id: `rev-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    name: name.trim(),
    handle: cleanHandle,
    rating: Number(rating),
    text: text.trim(),
    category: category === "International" ? "International" : "Indian",
    createdAt: new Date().toISOString(),
    status: "pending", // ALWAYS starts as pending
    avatar: placeholderAvatar
  };

  reviews.unshift(newReview);
  saveReviews(reviews);

  res.status(201).json({ 
    message: "Thank you! Your review has been submitted for moderation.",
    review: newReview 
  });
});

// Public: Submit Lead Inquiry
app.post("/api/leads", (req, res) => {
  const { name, handle, whatsapp, needs } = req.body;
  if (!name || !handle || !whatsapp || !needs) {
    res.status(400).json({ error: "Please fill in all fields" });
    return;
  }

  const leads = loadLeads();
  const cleanHandle = handle.replace(/^@/, "").trim();
  const cleanWhatsapp = whatsapp.trim();

  const newLead = {
    id: `lead-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    name: name.trim(),
    handle: cleanHandle,
    whatsapp: cleanWhatsapp,
    needs: Array.isArray(needs) ? needs.join(", ") : needs,
    createdAt: new Date().toISOString(),
    status: "new"
  };

  leads.unshift(newLead);
  saveLeads(leads);

  res.status(201).json({
    message: "Your inquiry has been sent successfully! Our strategy team will reach out to you on WhatsApp within 12 hours.",
    lead: newLead
  });
});

// --- Admin Portal Routes ---

// Admin Login/Verify Check
app.post("/api/admin/login", (req, res) => {
  const { key } = req.body;
  if (key === ADMIN_KEY) {
    res.json({ success: true, message: "Logged in successfully" });
  } else {
    res.status(401).json({ success: false, error: "Invalid admin credential key" });
  }
});

// Admin: Get all reviews
app.get("/api/admin/reviews", adminAuth, (req, res) => {
  const reviews = loadReviews();
  res.json(reviews);
});

// Admin: Update review status
app.post("/api/admin/reviews/:id/status", adminAuth, (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // 'approved' | 'rejected' | 'pending'
  if (!["approved", "rejected", "pending"].includes(status)) {
    res.status(400).json({ error: "Invalid status value" });
    return;
  }

  const reviews = loadReviews();
  const rIndex = reviews.findIndex((r: any) => r.id === id);
  if (rIndex === -1) {
    res.status(404).json({ error: "Review not found" });
    return;
  }

  reviews[rIndex].status = status;
  saveReviews(reviews);

  res.json({ message: `Review status updated to ${status}`, review: reviews[rIndex] });
});

// Admin: Delete review
app.delete("/api/admin/reviews/:id", adminAuth, (req, res) => {
  const { id } = req.params;
  const reviews = loadReviews();
  const filtered = reviews.filter((r: any) => r.id !== id);
  
  if (filtered.length === reviews.length) {
    res.status(404).json({ error: "Review not found" });
    return;
  }

  saveReviews(filtered);
  res.json({ message: "Review deleted successfully" });
});

// Admin: Get all leads
app.get("/api/admin/leads", adminAuth, (req, res) => {
  const leads = loadLeads();
  res.json(leads);
});

// Admin: Update lead status
app.post("/api/admin/leads/:id/status", adminAuth, (req, res) => {
  const { id } = req.params;
  const { status } = req.body; // 'new' | 'contacted'
  if (!["new", "contacted"].includes(status)) {
    res.status(400).json({ error: "Invalid status value" });
    return;
  }

  const leads = loadLeads();
  const lIndex = leads.findIndex((l: any) => l.id === id);
  if (lIndex === -1) {
    res.status(404).json({ error: "Lead not found" });
    return;
  }

  leads[lIndex].status = status;
  saveLeads(leads);

  res.json({ message: `Lead status updated to ${status}`, lead: leads[lIndex] });
});

// Admin: Delete lead
app.delete("/api/admin/leads/:id", adminAuth, (req, res) => {
  const { id } = req.params;
  const leads = loadLeads();
  const filtered = leads.filter((l: any) => l.id !== id);

  if (filtered.length === leads.length) {
    res.status(404).json({ error: "Lead not found" });
    return;
  }

  saveLeads(filtered);
  res.json({ message: "Lead deleted successfully" });
});

// =================================================

// Vite setup for developer server vs static host
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development Mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production Mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

startServer();
