import React from "react";
import { AppProvider, useApp } from "./context/AppContext";
import LandingPage from "./components/LandingPage";
import MainDashboard from "./components/MainDashboard";
import ToolGrid from "./components/ToolGrid";
import ToolWorkspace from "./components/ToolWorkspace";
import FileExplorer from "./components/FileExplorer";
import AdminPanel from "./components/AdminPanel";
import SaasPricingBilling from "./components/SaaSPricingBilling";
import SaaSAccountSettings from "./components/SaaSAccountSettings";
import AuthManager from "./components/AuthManager";

import {
  Sparkles,
  LayoutDashboard,
  FolderOpen,
  Sliders,
  Shield,
  CreditCard,
  Settings,
  LogOut,
  Moon,
  Sun,
  Layers,
  Cpu,
  User as UserIcon,
  X,
  Bell,
  Menu
} from "lucide-react";

// Nested router that sits inside the AppProvider context
function AppRouter() {
  const {
    activeTab,
    setActiveTab,
    user,
    logout,
    toasts,
    removeToast,
    theme,
    setTheme,
    selectedToolId,
    setSelectedToolId
  } = useApp();

  const [mobileSidebarOpen, setMobileSidebarOpen] = React.useState(false);

  // Layout selection
  if (activeTab === "landing") {
    return <LandingPage />;
  }

  if (!user && activeTab === "auth") {
    return (
      <div className={`min-h-screen transition-colors duration-300 ${theme === "dark" ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"}`}>
        {/* Simple header */}
        <div className="max-w-7xl mx-auto px-4 h-18 flex items-center justify-between border-b border-slate-900/40">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab("landing")}>
            <Sparkles className="w-5 h-5 text-indigo-400" />
            <span className="font-sans font-extrabold text-white text-lg">MediaForge<span className="text-indigo-400">.AI</span></span>
          </div>
          <button
            onClick={() => setActiveTab("landing")}
            className="text-xs font-bold text-slate-400 hover:text-white transition uppercase font-mono tracking-wider"
          >
            ← Back to Home
          </button>
        </div>
        <AuthManager />
      </div>
    );
  }

  // Fallback if not logged in but on dashboard tabs
  const activeUser = user || {
    id: "user-1",
    name: "Rishabh Jain",
    email: "rishabhjain071130@gmail.com",
    plan: "Pro",
    credits: 840,
    role: "admin"
  };

  const navItems = [
    { id: "dashboard", label: "Dashboard Console", icon: LayoutDashboard },
    { id: "workspace", label: "Developer Toolkit", icon: Sliders },
    { id: "files", label: "Encrypted Vault", icon: FolderOpen },
    { id: "billing", label: "Pricing & Billing", icon: CreditCard },
    { id: "settings", label: "Account Options", icon: Settings },
  ];

  // Force Admin Panel visibility
  if (activeUser.role === "admin") {
    const exists = navItems.find(n => n.id === "admin");
    if (!exists) {
      navItems.push({ id: "admin", label: "Admin Panel", icon: Shield });
    }
  }

  return (
    <div className={`min-h-screen font-sans flex transition-colors duration-300 ${theme === "dark" ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-900"}`}>
      
      {/* Sidebar Navigation - Desktop */}
      <aside className={`hidden md:flex flex-col justify-between w-64 shrink-0 border-r transition-colors duration-300 ${theme === "dark" ? "bg-slate-950 border-slate-800" : "bg-white border-slate-200"}`}>
        <div>
          {/* Logo Element */}
          <div className="h-18 px-6 border-b flex items-center justify-between border-slate-800/80" onClick={() => setActiveTab("landing")}>
            <div className="flex items-center space-x-3 cursor-pointer">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center font-bold italic text-white font-sans text-base">M</div>
              <span className="font-sans font-extrabold text-sm tracking-tight text-white">MediaForge<span className="text-indigo-400"> AI</span></span>
            </div>
            <span className="text-[9px] font-mono font-bold bg-slate-900 text-slate-400 rounded px-1.5 py-0.5 border border-slate-800 animate-pulse">Pro</span>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id || (item.id === "workspace" && activeTab === "workspace");
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    if (item.id !== "workspace") {
                      setSelectedToolId(null);
                    }
                  }}
                  className={`w-full px-4 py-3 rounded-xl text-xs font-bold font-sans flex items-center space-x-3.5 transition border ${isActive ? "bg-indigo-600/10 text-indigo-450 border-indigo-500/20 shadow-md" : "text-slate-400 hover:text-white hover:bg-slate-900/40 border-transparent"}`}
                  id={`sidebar-tab-${item.id}`}
                >
                  <Icon className="w-4.5 h-4.5 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-slate-800/80 space-y-4">
          <div className="bg-gradient-to-br from-indigo-900/40 to-slate-950 p-4 rounded-2xl border border-indigo-500/30">
            <p className="text-xs font-semibold text-indigo-300 mb-1">Pro Plan Active</p>
            <p className="text-[10px] text-slate-400 mb-3 leading-normal">Upgrade for unlimited AI background removal and high-speed nodes.</p>
            <button
              onClick={() => setActiveTab("billing")}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              Manage Subscription
            </button>
          </div>

          <div className="bg-slate-900/60 p-3.5 rounded-xl border border-slate-800/60 flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center font-bold text-white text-xs shrink-0 select-none uppercase">
              {activeUser.name[0]}
            </div>
            <div className="min-w-0">
              <h5 className="text-[11px] font-bold text-white truncate">{activeUser.name}</h5>
              <span className="text-[9px] text-slate-500 font-mono tracking-wider block leading-none mt-1 uppercase">{activeUser.plan} Plan</span>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full px-4 py-3 bg-slate-900/40 hover:bg-rose-500/10 hover:text-rose-500 rounded-xl text-xs font-bold text-slate-400 flex items-center space-x-3.5 transition"
            id="sidebar-logout-btn"
          >
            <LogOut className="w-4.5 h-4.5 shrink-0" />
            <span>Sign Out Session</span>
          </button>
        </div>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-y-auto">
        
        {/* Header toolbar */}
        <header className={`h-18 px-4 sm:px-8 shrink-0 border-b flex items-center justify-between transition-colors duration-300 relative z-30 ${theme === "dark" ? "bg-slate-900/50 backdrop-blur-md border-slate-800" : "bg-white/80 backdrop-blur-md border-slate-200"}`}>
          
          {/* Breadcrumb info */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="p-2 bg-slate-900 rounded-xl text-slate-400 hover:text-white transition md:hidden"
            >
              <Menu className="w-5 h-5" />
            </button>
            
            <div className="hidden sm:block">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest leading-none block">System console workspace</span>
              <h4 className="text-sm font-sans font-black text-white mt-1 capitalize">{activeTab} Manager</h4>
            </div>
          </div>

          {/* Controls area */}
          <div className="flex items-center space-x-4">
            
            {/* Theme Toggle */}
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={`p-2.5 hover:scale-105 rounded-xl border text-slate-450 transition ${theme === "dark" ? "bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-850 hover:text-white" : "bg-slate-100 border-slate-200 hover:bg-slate-200"}`}
              title="Toggle theme mode"
            >
              {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            {/* Credit counter indicator */}
            <div className={`px-4 py-2 border rounded-xl flex items-center space-x-2 shrink-0 ${theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-slate-100 border-slate-200"}`}>
              <Cpu className="w-4 h-4 text-indigo-400" />
              <span className="text-[11px] font-bold font-mono text-slate-400">
                <span className={`${theme === "dark" ? "text-white" : "text-slate-900"} font-black`}>{activeUser.credits}</span> Credits
              </span>
            </div>

            {/* Notification alert bubble */}
            <button className={`p-2.5 rounded-xl border text-slate-400 transition relative ${theme === "dark" ? "bg-slate-900 border-slate-800" : "bg-slate-100 border-slate-200"}`}>
              <Bell className="w-4 h-4" />
              <span className="w-1.5 h-1.5 bg-pink-500 rounded-full absolute top-2 right-2 animate-pulse" />
            </button>

            {/* Back Home shortcut */}
            <button
              onClick={() => setActiveTab("landing")}
              className={`px-4 py-2 text-slate-300 hover:text-white font-bold text-xs uppercase tracking-wider rounded-xl transition ${theme === "dark" ? "bg-slate-900 hover:bg-slate-850 hover:text-white" : "bg-slate-200 hover:bg-slate-300 text-slate-700 hover:text-slate-900"}`}
            >
              Exit Console
            </button>

          </div>
        </header>

        {/* Inner Content Slot wrapper */}
        <main className="flex-1 p-4 sm:p-8 max-w-7xl w-full mx-auto pb-16">
          {activeTab === "dashboard" && <MainDashboard />}
          {activeTab === "workspace" && (selectedToolId ? <ToolWorkspace /> : <ToolGrid />)}
          {activeTab === "files" && <FileExplorer />}
          {activeTab === "billing" && <SaasPricingBilling />}
          {activeTab === "settings" && <SaaSAccountSettings />}
          {activeTab === "admin" && <AdminPanel />}
        </main>

      </div>

      {/* Floating Dynamic Toasts Popup alerts portal */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full pointer-events-none">
        {toasts.map((t) => (
          <div
            key={t.id}
            onClick={() => removeToast(t.id)}
            className="p-4 bg-slate-900/95 border border-slate-850 text-white rounded-2xl shadow-2xl pointer-events-auto cursor-pointer animate-slide-up flex items-start space-x-3"
          >
            <div className="w-2 h-2 rounded-full mt-1.5 shrink-0 bg-indigo-500" />
            <div>
              <p className="text-xs font-bold leading-relaxed">{t.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile Drawer Navigation overlay */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 md:hidden flex justify-start">
          <div className="bg-slate-900 w-64 p-6 space-y-6 flex flex-col justify-between h-full relative border-r border-slate-800">
            <button
              onClick={() => setMobileSidebarOpen(false)}
              className="absolute right-4 top-4 p-2 bg-slate-950 rounded-lg text-slate-400"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-6 pt-4">
              <div className="flex items-center space-x-3">
                <Sparkles className="w-5 h-5 text-indigo-400" />
                <span className="font-sans font-extrabold text-white text-base">MediaForge</span>
              </div>

              <div className="space-y-1">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setMobileSidebarOpen(false);
                        if (item.id !== "workspace") {
                          setSelectedToolId(null);
                        }
                      }}
                      className={`w-full px-4 py-3 rounded-xl text-xs font-bold flex items-center space-x-3.5 transition ${activeTab === item.id ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"}`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => { setMobileSidebarOpen(false); logout(); }}
              className="w-full py-3.5 bg-slate-950 text-rose-500 font-bold text-xs uppercase rounded-xl"
            >
              Sign Out Session
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

// Global wrap in context provider
export default function App() {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  );
}
