import React from "react";
import { useApp } from "../context/AppContext";
import { motion } from "motion/react";
import {
  FolderCode,
  HardDrive,
  Cpu,
  Bookmark,
  TrendingUp,
  Clock,
  Sparkles,
  ArrowRight,
  Shield,
  Smartphone,
  CheckCircle,
  Video,
  Music,
  Image as ImageIcon,
  FileText
} from "lucide-react";

export default function MainDashboard() {
  const { user, activities, setSelectedToolId, setActiveTab, files } = useApp();

  // Calculate storage percentage
  const storageLimit = user?.storageLimit || 10 * 1024 * 1024 * 1024; // Default 10GB
  const storageUsed = user?.storageUsed || 0;
  const storagePercent = Math.min(100, Math.max(0.5, (storageUsed / storageLimit) * 100));

  // Human readable sizes
  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  const getRecentActivities = () => {
    return activities.slice(0, 5);
  };

  const toolCategories = [
    { name: "Video Tools", count: 18, icon: Video, color: "text-blue-400 bg-blue-500/10", id: "videoCompressor" },
    { name: "Audio Tools", count: 14, icon: Music, color: "text-violet-400 bg-violet-500/10", id: "audioCompressor" },
    { name: "Image Tools", count: 12, icon: ImageIcon, color: "text-pink-400 bg-pink-500/10", id: "bgRemover" },
    { name: "Document Tools", count: 10, icon: FileText, color: "text-cyan-400 bg-cyan-500/10", id: "pdfMerge" }
  ];

  return (
    <div className="space-y-6 animate-fade-in text-slate-100 font-sans">
      
      {/* Top Banner Greeting */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-lg">
        <div className="absolute inset-y-0 right-0 w-80 bg-gradient-to-l from-indigo-500/10 via-rose-500/5 to-transparent pointer-events-none" />
        <div className="absolute top-0 right-0 p-4">
          <span className="px-3 py-1 bg-indigo-500/20 text-indigo-400 text-[10px] font-bold uppercase tracking-wider rounded-full border border-indigo-500/30">New Engine v2.5</span>
        </div>
        
        <div className="space-y-2 relative z-10">
          <div className="flex items-center space-x-2 text-indigo-400 font-mono text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4" />
            <span>Active Server Node Tokyo-1</span>
          </div>
          <h1 className="text-3xl font-sans font-extrabold tracking-tight text-white">
            Welcome Back, {user?.name || "Rishabh Jain"}!
          </h1>
          <p className="text-slate-400 text-xs">
            Plan Level: <span className="text-pink-400 font-bold">{user?.plan || "Pro"} Creator</span>. Manage your video, audio, and documents through real-time local algorithms.
          </p>
        </div>

        <button
          onClick={() => setActiveTab("billing")}
          className="px-5 py-3 rounded-xl bg-slate-950 hover:bg-slate-850 border border-slate-800 hover:border-indigo-500 transition text-slate-100 font-bold text-xs uppercase tracking-wider flex items-center space-x-2 group shrink-0 relative z-10"
        >
          <span>Upgrade Storage Limit</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Overview Bento Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Storage card */}
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 flex flex-col justify-between h-44 hover:scale-[1.02] hover:border-slate-700 transition-all duration-300 relative group overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <HardDrive className="w-16 h-16 text-indigo-400" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold tracking-wider uppercase text-slate-400">Cloud Storage</span>
            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/15">
              <HardDrive className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-0.5">{formatBytes(storageUsed).split(" ")[0]} <span className="text-base font-normal text-slate-500">{formatBytes(storageUsed).split(" ")[1]}</span></div>
            <p className="text-[10px] text-slate-500 mb-3">of {formatBytes(storageLimit)} limit consumed ({Math.round(storagePercent)}%)</p>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 transition-all duration-500"
                style={{ width: `${storagePercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Credits usage */}
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 flex flex-col justify-between h-44 hover:scale-[1.02] hover:border-slate-700 transition-all duration-300 relative group overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <Cpu className="w-16 h-16 text-pink-400" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold tracking-wider uppercase text-slate-400">Remaining Credits</span>
            <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/15">
              <Cpu className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-white mb-1">{user?.credits ?? 840}</div>
            <p className="text-[10px] text-slate-500 mb-3">Deducts based on algorithm complexity</p>
            <span className="inline-block text-[9px] font-bold text-emerald-450 uppercase tracking-widest font-mono">Status: High Balance</span>
          </div>
        </div>

        {/* Files tracked */}
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 flex flex-col justify-between h-44 hover:scale-[1.02] hover:border-slate-700 transition-all duration-300 relative group overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <FolderCode className="w-16 h-16 text-cyan-400" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold tracking-wider uppercase text-slate-400">Library Assets</span>
            <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/15">
              <FolderCode className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white mb-1">{files.filter(f => !f.isDeleted).length} <span className="text-base font-normal text-slate-500">files</span></div>
            <p className="text-[10px] text-slate-500 mb-2">Stored across encrypted vault nodes</p>
            <button
              onClick={() => setActiveTab("files")}
              className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300 hover:underline transition flex items-center space-x-1 uppercase"
            >
              <span>Launch Explorer</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Task Efficiency */}
        <div className="bg-slate-900 rounded-3xl border border-slate-800 p-6 flex flex-col justify-between h-44 hover:scale-[1.02] hover:border-slate-700 transition-all duration-300 relative group overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
            <TrendingUp className="w-16 h-16 text-emerald-400" />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold tracking-wider uppercase text-slate-400">Node Status</span>
            <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/15">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white mb-1">99.8% Efficient</div>
            <p className="text-[10px] text-slate-500 mb-2.5">Zero processing queue congestion</p>
            <span className="inline-flex items-center space-x-1 text-[9px] text-slate-400 font-mono">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-ping mr-1" />
              <span>Edge Tokyo Node Verified</span>
            </span>
          </div>
        </div>

      </div>

      {/* Quick Launch Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
        <h3 className="text-xs font-bold text-slate-450 uppercase tracking-widest mb-6">Quick Actions Launch Center</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {toolCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                onClick={() => setSelectedToolId(cat.id)}
                className="p-5 bg-slate-950 hover:bg-slate-850/60 border border-slate-850 hover:border-slate-700 rounded-2xl transition duration-300 group cursor-pointer flex items-center space-x-4 h-20"
              >
                <div className={`p-3 rounded-2xl ${cat.color} group-hover:scale-105 transition-transform`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white group-hover:text-indigo-400 transition">{cat.name}</h4>
                  <p className="text-[10px] text-slate-500 font-medium mt-0.5">{cat.count} Utilities</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Double Column layout: Recent Projects List & Guide Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Operations (Table Bento) */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col space-y-4">
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <h3 className="font-bold text-base flex items-center gap-2 text-white">
              <Clock className="w-4.5 h-4.5 text-pink-400" />
              <span>Recent Activity Projects</span>
            </h3>
            <button
              onClick={() => setActiveTab("files")}
              className="text-indigo-450 hover:text-indigo-350 text-xs font-bold hover:underline transition uppercase font-mono tracking-wider"
            >
              See All Records
            </button>
          </div>

          <div className="flex-1 overflow-x-auto">
            {getRecentActivities().length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-xs mt-2">
                🚀 No operations completed. Select a tool above to run!
              </div>
            ) : (
              <table className="w-full text-left border-collapse min-w-[500px]">
                <thead>
                  <tr className="text-slate-500 text-xs border-b border-slate-800 font-mono">
                    <th className="pb-3 pt-1 font-semibold uppercase tracking-wider">File Name</th>
                    <th className="pb-3 pt-1 font-semibold uppercase tracking-wider text-center">Type</th>
                    <th className="pb-3 pt-1 font-semibold uppercase tracking-wider">Operation Run</th>
                    <th className="pb-3 pt-1 font-semibold uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="text-xs divide-y divide-slate-800/40">
                  {getRecentActivities().map((act) => {
                    // Determine category icon and details
                    const isAi = act.title.toLowerCase().includes("ai") || act.title.toLowerCase().includes("gemini") || act.description.toLowerCase().includes("ai") || act.description.toLowerCase().includes("ocr");
                    const typeLabel = act.title.toLowerCase().endsWith(".mp4") || act.title.toLowerCase().endsWith(".mov") ? "Video" : 
                                      act.title.toLowerCase().endsWith(".wav") || act.title.toLowerCase().endsWith(".mp3") ? "Audio" :
                                      act.title.toLowerCase().endsWith(".jpg") || act.title.toLowerCase().endsWith(".png") ? "Image" : "Document";

                    return (
                      <tr key={act.id} className="hover:bg-slate-950/20 transition-colors">
                        <td className="py-4 font-bold text-white max-w-[220px] truncate pr-2">{act.title}</td>
                        <td className="py-4 text-center">
                          <span className="text-slate-400 bg-slate-950 px-2.5 py-1 rounded-md border border-slate-850">
                            {typeLabel}
                          </span>
                        </td>
                        <td className="py-4">
                          <span className={`px-2 py-1 rounded font-semibold ${isAi ? "bg-purple-500/10 text-purple-400" : "bg-blue-500/10 text-blue-400"}`}>
                            {act.description.split(" - ")[0]}
                          </span>
                        </td>
                        <td className="py-4">
                          <span className="flex items-center gap-1.5 text-slate-350">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                            Completed
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
        </div>

        {/* Quick Help Guide */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-indigo-400 font-mono text-[10px] font-bold tracking-wider uppercase">
              <Shield className="w-4 h-4" />
              <span>Saas Compliance Guide</span>
            </div>
            <h3 className="text-base font-bold text-white">How to Integrate Gemini AI Key</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Unlock maximum capability! This template proxies active inquiries to Gemini-3.5-flash server-side when your environment secret contains a valid key.
            </p>
            <ol className="text-[11px] text-slate-500 space-y-2 list-decimal list-inside leading-relaxed font-sans">
              <li>Open your workspace **Settings** tab.</li>
              <li>Provide your private **GEMINI_API_KEY**.</li>
              <li>Launch any AI Summary or Image description tool immediately.</li>
            </ol>
          </div>

          <div className="bg-slate-950 border border-slate-850 p-4 rounded-2xl mt-6 flex items-center space-x-3">
            <Smartphone className="w-5 h-5 text-indigo-400 shrink-0" />
            <div>
              <h4 className="text-[11px] font-bold text-white leading-tight">Mobile Responsive Design</h4>
              <p className="text-[10px] text-slate-500 leading-normal mt-0.5">Optimized for handheld viewports, tablets and desktops.</p>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
