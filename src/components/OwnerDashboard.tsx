import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Lock, 
  Unlock, 
  Trash2, 
  Check, 
  X, 
  MessageSquare, 
  Users, 
  Star, 
  Instagram, 
  ExternalLink, 
  RefreshCw,
  LogOut,
  Calendar,
  AlertCircle
} from "lucide-react";
import { Review, Lead } from "../types";

export default function OwnerDashboard() {
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminKey, setAdminKey] = useState("");
  const [loginError, setLoginError] = useState("");
  
  // Data states
  const [reviews, setReviews] = useState<Review[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'reviews' | 'leads'>('reviews');

  // Check existing session token
  useEffect(() => {
    const savedKey = localStorage.getItem("arx_admin_token");
    if (savedKey) {
      verifyToken(savedKey);
    }
  }, []);

  const verifyToken = async (key: string) => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAdmin(true);
        localStorage.setItem("arx_admin_token", key);
        // Fetch dashboard data
        fetchDashboardData(key);
      } else {
        localStorage.removeItem("arx_admin_token");
        setIsAdmin(false);
      }
    } catch (err) {
      console.error("Login verification failed:", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDashboardData = async (token: string) => {
    setLoading(true);
    const headers = { "Authorization": `Bearer ${token}` };
    try {
      const [revRes, leadRes] = await Promise.all([
        fetch("/api/admin/reviews", { headers }),
        fetch("/api/admin/leads", { headers })
      ]);

      if (revRes.ok && leadRes.ok) {
        const revData = await revRes.json();
        const leadData = await leadRes.json();
        setReviews(revData);
        setLeads(leadData);
      }
    } catch (err) {
      console.error("Error fetching dashboard data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminKey) return;
    
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key: adminKey })
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setIsAdmin(true);
        localStorage.setItem("arx_admin_token", adminKey);
        setLoginError("");
        fetchDashboardData(adminKey);
      } else {
        setLoginError(data.error || "Access denied. Invalid code.");
      }
    } catch (err) {
      setLoginError("Failed to connect to the server.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("arx_admin_token");
    setIsAdmin(false);
    setAdminKey("");
  };

  // Moderation Handlers
  const handleReviewStatus = async (id: string, status: 'approved' | 'rejected') => {
    const token = localStorage.getItem("arx_admin_token") || "";
    try {
      const res = await fetch(`/api/admin/reviews/${id}/status`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        // Refresh local data state
        setReviews(reviews.map(r => r.id === id ? { ...r, status } : r));
      }
    } catch (err) {
      console.error("Error updating review:", err);
    }
  };

  const handleDeleteReview = async (id: string) => {
    if (!confirm("Are you sure you want to permanently delete this review?")) return;
    const token = localStorage.getItem("arx_admin_token") || "";
    try {
      const res = await fetch(`/api/admin/reviews/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        setReviews(reviews.filter(r => r.id !== id));
      }
    } catch (err) {
      console.error("Error deleting review:", err);
    }
  };

  // Leads Handlers
  const handleLeadStatus = async (id: string, status: 'new' | 'contacted') => {
    const token = localStorage.getItem("arx_admin_token") || "";
    try {
      const res = await fetch(`/api/admin/leads/${id}/status`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        setLeads(leads.map(l => l.id === id ? { ...l, status } : l));
      }
    } catch (err) {
      console.error("Error updating lead:", err);
    }
  };

  const handleDeleteLead = async (id: string) => {
    if (!confirm("Are you sure you want to delete this lead inquiry?")) return;
    const token = localStorage.getItem("arx_admin_token") || "";
    try {
      const res = await fetch(`/api/admin/leads/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (res.ok) {
        setLeads(leads.filter(l => l.id !== id));
      }
    } catch (err) {
      console.error("Error deleting lead:", err);
    }
  };

  const handleRefresh = () => {
    const token = localStorage.getItem("arx_admin_token") || "";
    if (token) {
      fetchDashboardData(token);
    }
  };

  // Helper to format date
  const formatDate = (isoStr: string) => {
    const d = new Date(isoStr);
    return d.toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit"
    });
  };

  return (
    <div id="arx-admin-portal" className="bg-slate-950 min-h-screen text-slate-100 py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-800 relative">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 pb-6 border-b border-slate-800">
          <div>
            <h1 className="text-3xl font-bold text-white font-sans flex items-center gap-2.5">
              {isAdmin ? <Unlock className="w-7 h-7 text-emerald-400" /> : <Lock className="w-7 h-7 text-rose-500" />}
              ARX Media Owner Panel
            </h1>
            <p className="text-slate-400 text-sm mt-1 font-sans">
              {isAdmin 
                ? "Moderate user reviews, track incoming leads, and manage business metrics." 
                : "Authorize with your administrator credentials key to manage the moderation queue."}
            </p>
          </div>
          {isAdmin && (
            <div className="mt-4 md:mt-0 flex gap-3">
              <button
                onClick={handleRefresh}
                className="p-2.5 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white rounded-xl transition-all cursor-pointer"
                title="Refresh datasets"
              >
                <RefreshCw className={`w-5 h-5 ${loading ? "animate-spin" : ""}`} />
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 py-2.5 px-4 bg-rose-600/10 hover:bg-rose-600 border border-rose-600/30 text-rose-400 hover:text-white font-bold rounded-xl transition-all cursor-pointer font-sans text-xs"
              >
                <LogOut className="w-4 h-4" />
                Exit Portal
              </button>
            </div>
          )}
        </div>

        {/* LOGGED OUT STATE */}
        {!isAdmin && (
          <div className="max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <div className="w-16 h-16 rounded-2xl bg-violet-500/10 text-violet-400 flex items-center justify-center mx-auto mb-6">
              <Lock className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-bold text-center text-white font-sans mb-2">
              Administrator Login Required
            </h3>
            <p className="text-slate-400 text-center text-xs font-sans mb-6">
              Default password token key is <span className="font-mono text-violet-300 font-bold bg-violet-500/10 py-0.5 px-1.5 rounded">arx2026</span>
            </p>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono">
                  Enter Password Token Key
                </label>
                <input
                  type="password"
                  value={adminKey}
                  onChange={(e) => setAdminKey(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-1 focus:ring-violet-500 focus:border-violet-500 text-center font-sans"
                  required
                />
              </div>

              {loginError && (
                <div className="bg-rose-500/10 border border-rose-500/30 rounded-xl p-3 text-rose-400 text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                  <span>{loginError}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-6 bg-gradient-to-r from-violet-600 to-pink-600 hover:opacity-95 text-slate-950 font-bold rounded-xl text-white transition-all shadow-lg font-sans text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? "Verifying Token..." : "Authenticate Access"}
              </button>
            </form>
          </div>
        )}

        {/* LOGGED IN STATES */}
        {isAdmin && (
          <div className="space-y-8">
            
            {/* SUBTABS BAR */}
            <div className="flex bg-slate-900 border border-slate-800 p-1 rounded-2xl max-w-sm">
              <button
                onClick={() => setActiveSubTab('reviews')}
                className={`flex-1 text-xs font-bold font-sans py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                  activeSubTab === 'reviews'
                    ? "bg-slate-800 text-white border border-slate-700/80 shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Star className="w-4 h-4" />
                Moderation Queue ({reviews.filter(r => r.status === 'pending').length})
              </button>
              <button
                onClick={() => setActiveSubTab('leads')}
                className={`flex-1 text-xs font-bold font-sans py-3 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer ${
                  activeSubTab === 'leads'
                    ? "bg-slate-800 text-white border border-slate-700/80 shadow"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Users className="w-4 h-4" />
                Inbound Leads ({leads.filter(l => l.status === 'new').length})
              </button>
            </div>

            {/* TAB CONTENT: MODERATION QUEUE */}
            {activeSubTab === 'reviews' && (
              <div className="space-y-6">
                <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-white font-sans">
                      Submitted Testimonials ({reviews.length})
                    </h3>
                    <p className="text-xs text-slate-500 font-sans">
                      Approved reviews are immediately visible in the public carousel.
                    </p>
                  </div>

                  {reviews.length === 0 ? (
                    <div className="text-center py-12 text-slate-500 font-sans">
                      No reviews submitted yet.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-slate-950 text-slate-400 text-xs font-bold uppercase tracking-wider font-mono border-b border-slate-800">
                          <tr>
                            <th className="py-4 px-4">Client / Coach</th>
                            <th className="py-4 px-4">Rating</th>
                            <th className="py-4 px-4">Quote Text</th>
                            <th className="py-4 px-4">Submitted</th>
                            <th className="py-4 px-4">Status</th>
                            <th className="py-4 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          {reviews.map((rev) => (
                            <tr key={rev.id} className="hover:bg-slate-900/30 transition-colors">
                              <td className="py-4 px-4">
                                <div className="flex items-center gap-3">
                                  <img
                                    src={rev.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80"}
                                    alt={rev.name}
                                    className="w-9 h-9 rounded-full object-cover border border-slate-700"
                                    referrerPolicy="no-referrer"
                                  />
                                  <div>
                                    <div className="font-bold text-white font-sans">{rev.name}</div>
                                    <a
                                      href={`https://instagram.com/${rev.handle}`}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="text-xs text-slate-400 font-mono hover:text-pink-400 flex items-center gap-0.5"
                                    >
                                      @{rev.handle}
                                      <ExternalLink className="w-3 h-3 text-slate-600" />
                                    </a>
                                  </div>
                                </div>
                              </td>
                              <td className="py-4 px-4">
                                <div className="flex items-center text-amber-400 gap-0.5">
                                  {[...Array(5)].map((_, i) => (
                                    <Star
                                      key={i}
                                      className={`w-3.5 h-3.5 ${
                                        i < rev.rating ? "fill-amber-400 text-amber-400" : "text-slate-700"
                                      }`}
                                    />
                                  ))}
                                </div>
                              </td>
                              <td className="py-4 px-4 max-w-xs">
                                <p className="text-slate-300 text-xs truncate" title={rev.text}>
                                  {rev.text}
                                </p>
                              </td>
                              <td className="py-4 px-4 text-xs font-mono text-slate-500">
                                {formatDate(rev.createdAt)}
                              </td>
                              <td className="py-4 px-4">
                                <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-full border ${
                                  rev.status === "approved"
                                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                                    : rev.status === "rejected"
                                    ? "bg-rose-500/10 border-rose-500/30 text-rose-400"
                                    : "bg-amber-500/10 border-amber-500/30 text-amber-400"
                                }`}>
                                  {rev.status}
                                </span>
                              </td>
                              <td className="py-4 px-4 text-right">
                                <div className="flex justify-end gap-1.5">
                                  {rev.status !== "approved" && (
                                    <button
                                      onClick={() => handleReviewStatus(rev.id, 'approved')}
                                      className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 border border-emerald-500/20 rounded-lg transition-all cursor-pointer"
                                      title="Approve & Publish"
                                    >
                                      <Check className="w-4 h-4" />
                                    </button>
                                  )}
                                  {rev.status !== "rejected" && (
                                    <button
                                      onClick={() => handleReviewStatus(rev.id, 'rejected')}
                                      className="p-1.5 bg-rose-500/10 hover:bg-rose-500 text-rose-400 hover:text-white border border-rose-500/20 rounded-lg transition-all cursor-pointer"
                                      title="Reject / Unpublish"
                                    >
                                      <X className="w-4 h-4" />
                                    </button>
                                  )}
                                  <button
                                    onClick={() => handleDeleteReview(rev.id)}
                                    className="p-1.5 bg-slate-800 hover:bg-rose-600 text-slate-400 hover:text-white border border-slate-700 hover:border-transparent rounded-lg transition-all cursor-pointer"
                                    title="Delete review"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* TAB CONTENT: INBOUND LEADS */}
            {activeSubTab === 'leads' && (
              <div className="space-y-6">
                <div className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6">
                  <div className="flex justify-between items-center mb-6">
                    <h3 className="text-lg font-bold text-white font-sans">
                      Inbound Lead Inquiries ({leads.length})
                    </h3>
                    <p className="text-xs text-slate-500 font-sans">
                      Track coaches requesting Instagram audits and brand consultations.
                    </p>
                  </div>

                  {leads.length === 0 ? (
                    <div className="text-center py-12 text-slate-500 font-sans">
                      No inquiries received yet.
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-sm">
                        <thead className="bg-slate-950 text-slate-400 text-xs font-bold uppercase tracking-wider font-mono border-b border-slate-800">
                          <tr>
                            <th className="py-4 px-4">Coach Profile</th>
                            <th className="py-4 px-4">WhatsApp Contact</th>
                            <th className="py-4 px-4">Requested Services</th>
                            <th className="py-4 px-4">Received Date</th>
                            <th className="py-4 px-4">Status</th>
                            <th className="py-4 px-4 text-right">Actions</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-800/60">
                          {leads.map((lead) => (
                            <tr key={lead.id} className="hover:bg-slate-900/30 transition-colors">
                              <td className="py-4 px-4">
                                <div className="font-bold text-white font-sans">{lead.name}</div>
                                <a
                                  href={`https://instagram.com/${lead.handle}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs text-slate-400 font-mono hover:text-pink-400 flex items-center gap-0.5 mt-0.5"
                                >
                                  @{lead.handle}
                                  <ExternalLink className="w-3.5 h-3.5 text-slate-600" />
                                </a>
                              </td>
                              <td className="py-4 px-4">
                                <span className="font-mono text-slate-300 font-semibold">{lead.whatsapp}</span>
                              </td>
                              <td className="py-4 px-4 max-w-[200px]">
                                <p className="text-slate-400 text-xs leading-relaxed">
                                  {lead.needs}
                                </p>
                              </td>
                              <td className="py-4 px-4 text-xs font-mono text-slate-500">
                                {formatDate(lead.createdAt)}
                              </td>
                              <td className="py-4 px-4">
                                <span className={`text-[10px] font-mono uppercase font-bold px-2 py-0.5 rounded-full border ${
                                  lead.status === "contacted"
                                    ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                                    : "bg-rose-500/10 border-rose-500/30 text-rose-400 animate-pulse"
                                }`}>
                                  {lead.status}
                                </span>
                              </td>
                              <td className="py-4 px-4 text-right">
                                <div className="flex justify-end gap-1.5">
                                  {/* Direct click-to-WhatsApp link */}
                                  <a
                                    href={`https://wa.me/${lead.whatsapp.replace(/[^0-9]/g, "")}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={() => handleLeadStatus(lead.id, 'contacted')}
                                    className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500 text-emerald-400 hover:text-slate-950 border border-emerald-500/20 rounded-lg transition-all flex items-center gap-1.5 text-xs font-sans font-bold cursor-pointer"
                                    title="Open WhatsApp chat window"
                                  >
                                    <MessageSquare className="w-4 h-4" />
                                    WhatsApp
                                  </a>
                                  
                                  {lead.status === "new" ? (
                                    <button
                                      onClick={() => handleLeadStatus(lead.id, 'contacted')}
                                      className="p-1.5 bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-300 border border-slate-700 hover:border-transparent rounded-lg transition-all cursor-pointer"
                                      title="Mark as contacted"
                                    >
                                      <Check className="w-4 h-4" />
                                    </button>
                                  ) : (
                                    <button
                                      onClick={() => handleLeadStatus(lead.id, 'new')}
                                      className="p-1.5 bg-slate-800 hover:bg-rose-500 hover:text-white text-slate-400 border border-slate-700 hover:border-transparent rounded-lg transition-all cursor-pointer"
                                      title="Revert to new"
                                    >
                                      <X className="w-4 h-4" />
                                    </button>
                                  )}

                                  <button
                                    onClick={() => handleDeleteLead(lead.id)}
                                    className="p-1.5 bg-slate-800 hover:bg-rose-600 text-slate-400 hover:text-white border border-slate-700 hover:border-transparent rounded-lg transition-all cursor-pointer"
                                    title="Delete lead"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
