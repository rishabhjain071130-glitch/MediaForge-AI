import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Shield, Sparkles, UserCheck, Eye, EyeOff, Save, Trash2 } from "lucide-react";

export default function SaaSAccountSettings() {
  const { user, updateProfile, addToast, logout } = useApp();
  
  const [profileName, setProfileName] = useState(user?.name || "Rishabh Jain");
  const [profileEmail, setProfileEmail] = useState(user?.email || "rishabhjain071130@gmail.com");
  
  // Custom API key states
  const [apiKeyVal, setApiKeyVal] = useState(localStorage.getItem("dev_gemini_api_key") || "••••••••••••••••••••••••••••");
  const [showApiKey, setShowApiKey] = useState(false);

  // Security 2FA toggles
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);
  const [billingNotifications, setBillingNotifications] = useState(true);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profileName || !profileEmail) {
      addToast("Profile coordinates cannot be empty.", "warning");
      return;
    }
    const success = await updateProfile(profileName, profileEmail);
    if (success) {
      addToast("Profile metrics saved successfully.", "success");
    }
  };

  const handleSaveApiSecrets = (e: React.FormEvent) => {
    e.preventDefault();
    if (!apiKeyVal || apiKeyVal.includes("•••")) {
      addToast("Please input a valid key sequence.", "warning");
      return;
    }
    localStorage.setItem("dev_gemini_api_key", apiKeyVal);
    addToast("Custom Google Gemini coordinates registered.", "success");
  };

  const handleDeleteSaaSAccount = () => {
    const confirm = window.confirm("Are you absolutely sure you want to delete your MediaForge AI account? This action is irreversible.");
    if (confirm) {
      addToast("Simulating secure profile disposal...", "info");
      setTimeout(() => {
        logout();
      }, 1500);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Settings Title */}
      <div>
        <h1 className="text-2xl font-sans font-extrabold text-white flex items-center space-x-2.5">
          <Shield className="text-indigo-400 w-6 h-6" />
          <span>Account Settings & Security</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">Configure profile details, manage security protocols, or save API secrets.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Double column */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Profile parameters */}
          <form onSubmit={handleSaveProfile} className="bg-slate-900/60 border border-slate-900 rounded-3xl p-6 space-y-5">
            <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-slate-400 flex items-center space-x-1.5">
              <UserCheck className="w-4 h-4 text-indigo-400" />
              <span>Personal Coordinates</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Display Username</label>
                <input
                  type="text"
                  required
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Profile Email Address</label>
                <input
                  type="email"
                  required
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:ring-1 focus:ring-indigo-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider transition flex items-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Save Workspace Profiler</span>
            </button>
          </form>

          {/* API Secrets Key setup */}
          <form onSubmit={handleSaveApiSecrets} className="bg-slate-900/60 border border-slate-900 rounded-3xl p-6 space-y-5">
            <div className="flex justify-between items-center">
              <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-slate-400 flex items-center space-x-1.5">
                <Sparkles className="w-4 h-4 text-pink-500" />
                <span>Google Gemini API Secrets Manager</span>
              </h3>
              <span className="text-[9px] uppercase font-mono tracking-widest text-emerald-400 font-bold bg-emerald-500/10 px-2 rounded">Optional</span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed">
              If left unconfigured, our server uses a secondary simulation layer to mock text structures. Enter your own API key to trigger active Gemini-3.5 cognitive pipelines.
            </p>

            <div className="space-y-1 relative">
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Personal GEMINI_API_KEY</label>
              <div className="relative">
                <input
                  type={showApiKey ? "text" : "password"}
                  value={apiKeyVal}
                  onChange={(e) => setApiKeyVal(e.target.value)}
                  placeholder="AIzaSy..."
                  className="w-full pl-3 pr-10 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none font-mono focus:ring-1 focus:ring-indigo-500"
                />
                <button
                  type="button"
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md text-slate-500 hover:text-white transition"
                >
                  {showApiKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-pink-600 hover:bg-pink-500 text-white font-bold text-xs uppercase tracking-wider transition flex items-center space-x-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Register Secrets Token</span>
            </button>
          </form>

        </div>

        {/* Right Sidebar Security panel */}
        <div className="space-y-6">
          
          <div className="bg-slate-900/60 border border-slate-900 rounded-3xl p-6 space-y-5">
            <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-white">System Security Locks</h3>
            
            <div className="space-y-4">
              
              {/* 2FA Toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-200 leading-normal">Require security 2FA</h4>
                  <p className="text-[10px] text-slate-500 leading-snug">Prompts OTP token PIN upon registrations.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={twoFactorAuth}
                    onChange={(e) => setTwoFactorAuth(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-950 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white" />
                </label>
              </div>

              {/* Invoice Alert Toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-slate-200 leading-normal">Email Subscription Invoices</h4>
                  <p className="text-[10px] text-slate-500 leading-snug">Auto-forward receipts to registration folders.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={billingNotifications}
                    onChange={(e) => setBillingNotifications(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-950 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600 peer-checked:after:bg-white" />
                </label>
              </div>

            </div>
          </div>

          {/* Account Disposal */}
          <div className="bg-slate-900 border border-rose-500/10 rounded-3xl p-6 space-y-4">
            <h4 className="text-xs font-bold text-white flex items-center space-x-1.5 uppercase font-mono tracking-wider">
              <Trash2 className="w-4 h-4 text-rose-500" />
              <span>Asset Disposal Node</span>
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Permanently delete all registered items, cloud folders, billing history, and session metrics from server databases.
            </p>
            <button
              onClick={handleDeleteSaaSAccount}
              className="w-full py-3 rounded-xl bg-rose-500/10 hover:bg-rose-500 hover:text-white transition text-rose-500 font-bold text-xs uppercase tracking-wider"
              id="destroy-account-btn"
            >
              Destroy Profile Workspace
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
