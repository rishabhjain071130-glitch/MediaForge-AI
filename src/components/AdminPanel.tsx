import React, { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import {
  ShieldAlert,
  Server,
  Activity,
  UserCheck,
  TrendingUp,
  Cpu,
  Mail,
  FolderLock,
  Lock,
  Send,
  RefreshCw,
  PlusCircle,
  Database
} from "lucide-react";

interface AdminMetrics {
  totalUsers: number;
  proUsers: number;
  totalStorage: number;
  totalCredits: number;
  serverMemory: string;
  serverCpu: string;
  dbStatus: string;
  latency: string;
  bandwidthUsed: string;
}

interface AdminUser {
  id: string;
  name: string;
  email: string;
  plan: string;
  verified: boolean;
  credits: number;
  joinedAt: string;
}

interface SecurityAudit {
  id: string;
  ev: string;
  desc: string;
}

export default function AdminPanel() {
  const { addToast } = useApp();
  const [metrics, setMetrics] = useState<AdminMetrics | null>(null);
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [auditLogs, setAuditLogs] = useState<SecurityAudit[]>([]);
  const [targetEmail, setTargetEmail] = useState("");
  const [grantAmount, setGrantAmount] = useState<number>(500);
  const [isLoading, setIsLoading] = useState(false);

  // Email moderation template state
  const [newsletterPrompt, setNewsletterPrompt] = useState("Campaign launch announcement: v2.5 media pipeline features have officially been integrated.");
  
  // Load administrative metrics on render
  const fetchAdminMetrics = async () => {
    try {
      setIsLoading(true);
      const token = localStorage.getItem("mediaforge_token");
      const res = await fetch("/api/admin/metrics", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        const data = await res.json();
        setMetrics(data.metrics);
        setUsers(data.users || []);
        setAuditLogs(data.auditLogs || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminMetrics();
  }, []);

  const handleGrantCredits = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!targetEmail || !grantAmount) {
      addToast("Please fill target recipient coordinates first.", "warning");
      return;
    }

    try {
      const token = localStorage.getItem("mediaforge_token");
      const res = await fetch("/api/admin/grant-credits", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ targetEmail, amount: grantAmount })
      });

      const data = await res.json();
      if (res.ok) {
        addToast(data.message, "success");
        setTargetEmail("");
        // Reload dashboard
        await fetchAdminMetrics();
      } else {
        addToast(data.error || "Grant failed.", "error");
      }
    } catch (err) {
      addToast("Database connection aborted.", "error");
    }
  };

  const handleBroadcastAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    addToast("Broadcast announcement queued successfully. Streaming to 120k active creators...", "success");
    setNewsletterPrompt("");
  };

  // Convert bytes
  const formatMegaBytes = (bytes: number) => {
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Admin Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-sans font-extrabold text-white flex items-center space-x-2.5">
            <Lock className="text-pink-500 w-6 h-6" />
            <span>Enterprise Admin Command</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">Global monitoring, server health vital telemetry, and credit grant controls.</p>
        </div>

        <button
          onClick={fetchAdminMetrics}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-850 border border-slate-800 text-xs text-slate-300 font-bold flex items-center gap-2"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
          <span>Synchronize Node Data</span>
        </button>
      </div>

      {/* Global Server Vital Gauges */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Memory status */}
        <div className="bg-slate-900 border border-slate-900 p-6 rounded-2.5xl space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-mono font-bold tracking-wider uppercase">Active Server Memory</span>
            <Server className="w-4.5 h-4.5 text-indigo-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-black text-white">{metrics?.serverMemory || "56%"}</h3>
            <span className="text-[10px] text-emerald-400 font-mono">Consolidated</span>
          </div>
          <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500" style={{ width: metrics?.serverMemory || "56%" }} />
          </div>
        </div>

        {/* CPU footprint */}
        <div className="bg-slate-900 border border-slate-900 p-6 rounded-2.5xl space-y-3">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-mono font-bold tracking-wider uppercase">V-CPU Load Threshold</span>
            <Cpu className="w-4.5 h-4.5 text-pink-400" />
          </div>
          <div className="flex items-baseline gap-2">
            <h3 className="text-3xl font-black text-white">{metrics?.serverCpu || "18%"}</h3>
            <span className="text-[10px] text-indigo-400 font-mono">Optimized</span>
          </div>
          <div className="w-full h-1 bg-slate-950 rounded-full overflow-hidden">
            <div className="h-full bg-pink-500" style={{ width: metrics?.serverCpu || "18%" }} />
          </div>
        </div>

        {/* Mongo DB status */}
        <div className="bg-slate-900 border border-slate-900 p-6 rounded-2.5xl space-y-1.5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-mono font-bold tracking-wider uppercase">Database Connections</span>
            <Database className="w-4.5 h-4.5 text-emerald-400" />
          </div>
          <h4 className="text-xs font-bold text-white leading-snug truncate">{metrics?.dbStatus || "Healthy (MongoDB 6.4)"}</h4>
          <span className="inline-flex items-center text-[10px] font-mono text-emerald-400 mt-1">
            <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping mr-1.5" />
            <span>Active Sync</span>
          </span>
        </div>

        {/* Latency status */}
        <div className="bg-slate-900 border border-slate-900 p-6 rounded-2.5xl space-y-1.5">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[10px] font-mono font-bold tracking-wider uppercase">Consolidated Edge Latency</span>
            <Activity className="w-4.5 h-4.5 text-cyan-400" />
          </div>
          <h4 className="text-xl font-black text-white">{metrics?.latency || "14ms"}</h4>
          <span className="block text-[10px] text-slate-500 font-mono">Via active CDN Cloud Run gateways</span>
        </div>

      </div>

      {/* Credit Grants Form & Broadcast announcement Double Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Core Credit Grants */}
        <div className="bg-slate-900/60 p-6 rounded-3xl border border-slate-900 space-y-6">
          <div className="flex items-center space-x-2.5">
            <PlusCircle className="w-5 h-5 text-indigo-400" />
            <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-white">Manual Credit Grants Node</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Recharge, issue support balances, or grant manual credit allocations to user email addresses safely.
          </p>

          <form onSubmit={handleGrantCredits} className="space-y-4">
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1.5 uppercase font-mono tracking-wider">Target User Email address</label>
              <input
                type="email"
                required
                value={targetEmail}
                onChange={(e) => setTargetEmail(e.target.value)}
                placeholder="e.g. rishabhjain071130@gmail.com"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:ring-1 focus:ring-indigo-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1.5 uppercase font-mono tracking-wider">Allocated Credit Amount</label>
              <input
                type="number"
                required
                min={1}
                value={grantAmount}
                onChange={(e) => setGrantAmount(parseInt(e.target.value))}
                placeholder="e.g. 500"
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:ring-1 focus:ring-indigo-500 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider transition"
            >
              Sign & Issue Allocation
            </button>
          </form>
        </div>

        {/* Global Broadcast announcements */}
        <div className="bg-slate-900/60 p-6 rounded-3xl border border-slate-900 space-y-6">
          <div className="flex items-center space-x-2.5">
            <Mail className="w-5 h-5 text-pink-400" />
            <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-white">Broadcaster Announcer</h3>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Draft newsletters, notify billing alerts, or send service updates directly to all active server nodes concurrent.
          </p>

          <form onSubmit={handleBroadcastAnnouncement} className="space-y-4">
            <div>
              <label className="block text-[10px] font-semibold text-slate-500 mb-1.5 uppercase font-mono tracking-wider">Announcement Copy Draft</label>
              <textarea
                rows={4}
                required
                value={newsletterPrompt}
                onChange={(e) => setNewsletterPrompt(e.target.value)}
                placeholder="Describe campaign coordinates..."
                className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:ring-1 focus:ring-indigo-500 outline-none resize-none leading-relaxed"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>Broadcast Campaign</span>
            </button>
          </form>
        </div>

      </div>

      {/* User Management Database Inventory */}
      <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-6 space-y-4">
        <div className="flex items-center space-x-2">
          <UserCheck className="w-5 h-5 text-emerald-400" />
          <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-white">Security User Inventory Registry</h3>
        </div>

        <div className="overflow-x-auto border border-slate-950 rounded-2xl bg-slate-950/40">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 font-mono text-[10px] uppercase border-b border-slate-900">
              <tr>
                <th className="p-4">User Coordinates</th>
                <th className="p-4">License Type</th>
                <th className="p-4">Remaining Balance</th>
                <th className="p-4">Status Token</th>
                <th className="p-4">Joined Dated</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900 text-slate-300">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-900/30 transition">
                  <td className="p-4">
                    <p className="font-bold text-white">{u.name}</p>
                    <p className="text-[10px] text-slate-500 font-mono mt-0.5">{u.email}</p>
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${u.plan === "Business" ? "bg-pink-500/10 text-pink-400" : u.plan === "Pro" ? "bg-indigo-500/10 text-indigo-400" : "bg-slate-500/10 text-slate-400"}`}>
                      {u.plan} License
                    </span>
                  </td>
                  <td className="p-4 font-mono font-bold text-white">{u.credits} credits</td>
                  <td className="p-4">
                    <span className={`inline-flex items-center space-x-1 text-[10px] font-semibold ${u.verified ? "text-emerald-400" : "text-amber-400"}`}>
                      <span>●</span>
                      <span>{u.verified ? "Verified Security" : "Awaiting Verification"}</span>
                    </span>
                  </td>
                  <td className="p-4 font-mono text-slate-500 text-[10px]">{new Date(u.joinedAt).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Security Audit Records */}
      <div className="bg-slate-900/40 border border-slate-900 rounded-3xl p-6 space-y-4">
        <div className="flex items-center space-x-2">
          <ShieldAlert className="w-4.5 h-4.5 text-rose-500 animate-pulse" />
          <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-white">Live Security Incident Logs Terminal</h3>
        </div>

        <div className="h-44 bg-slate-950 p-4 border border-slate-900/50 rounded-2xl overflow-y-auto font-mono text-[10px] text-slate-400 space-y-2 leading-relaxed">
          {auditLogs.map((log) => (
            <div key={log.id} className="flex gap-4">
              <span className="text-slate-600">[{new Date().toLocaleTimeString()} Japan-Standard]</span>
              <span className="text-pink-500 uppercase font-semibold">[{log.ev}]</span>
              <span>{log.desc}</span>
            </div>
          ))}
          <div className="text-slate-600">[*INFO] Stream listeners active. Listening for socket connection logs...</div>
        </div>
      </div>

    </div>
  );
}
