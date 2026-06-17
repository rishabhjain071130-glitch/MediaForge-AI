import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Sparkles, Mail, Lock, User as UserIcon, Send, ShieldCheck, CheckCircle } from "lucide-react";

export default function AuthManager() {
  const { login, signup, verifyOtp, otpRequired, otpEmail, isLoading, addToast } = useApp();
  
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [pins, setPins] = useState(["", "", "", "", "", ""]);
  
  // Storage for verification OTP that was sent from server to help developer test easily
  const [bypasserOtp, setBypasserOtp] = useState("");

  const handleTextChange = (key: string, val: string) => {
    setFormData({ ...formData, [key]: val });
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      addToast("Please fill in email and password.", "error");
      return;
    }
    await login(formData.email, formData.password);
  };

  const handleSignupSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) {
      addToast("Please fill in all inputs.", "error");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      addToast("Passwords do not match.", "error");
      return;
    }

    const generatedOtp = await signup(formData.name, formData.email, formData.password);
    if (generatedOtp) {
      setBypasserOtp(generatedOtp); // Save so user can see it in-frame and click to auto-fill
    }
  };

  const handlePinChange = (index: number, val: string) => {
    if (val.length > 1) return; // Allow single digit
    const nextPins = [...pins];
    nextPins[index] = val;
    setPins(nextPins);

    // Auto focus next input
    if (val && index < 5) {
      const nextInput = document.getElementById(`pin-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleOtpVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    const joined = pins.join("");
    if (joined.length < 6) {
      addToast("Please fill the complete 6-digit PIN.", "warning");
      return;
    }
    await verifyOtp(joined);
  };

  const autofillSimulatedOtp = () => {
    const code = bypasserOtp || "123456";
    const segment = code.split("");
    setPins(segment);
    addToast("PIN code pre-filled successfully! Clicking verification...", "success");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      
      <div className="max-w-md w-full bg-slate-900 border border-slate-900 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        
        {/* Background glowing rings */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-[60px]" />
        
        {/* Step 1: OTP Needed */}
        {otpRequired ? (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 bg-pink-500/10 text-pink-400 rounded-2.5xl flex items-center justify-center mx-auto mb-4 border border-pink-500/20">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="text-xl font-sans font-extrabold text-white">Two-Factor Authentication</h2>
              <p className="text-xs text-slate-400">
                Enter the 6-digit secure verification OTP code sent to <span className="text-indigo-400 font-semibold">{otpEmail}</span>.
              </p>
            </div>

            <form onSubmit={handleOtpVerify} className="space-y-6">
              
              {/* PIN row */}
              <div className="flex justify-between gap-2.5">
                {pins.map((pin, i) => (
                  <input
                    key={i}
                    id={`pin-${i}`}
                    type="text"
                    pattern="[0-9]*"
                    maxLength={1}
                    value={pin}
                    onChange={(e) => handlePinChange(i, e.target.value)}
                    className="w-12 h-12 bg-slate-950 border border-slate-800 focus:border-indigo-500 text-center text-lg font-bold text-white rounded-xl focus:ring-1 focus:ring-indigo-500 outline-none"
                  />
                ))}
              </div>

              {/* Bypasser developer utility badge */}
              <div className="bg-slate-950 border border-slate-900/60 p-4 rounded-2xl space-y-2 text-center text-xs">
                <span className="text-[10px] text-indigo-400 uppercase font-mono tracking-wider font-semibold block">Dev Sandbox Helper</span>
                <p className="text-slate-500 leading-normal text-[11px]">In production, code lands in your inbox. In our safe sandbox, autofill immediately:</p>
                <button
                  type="button"
                  onClick={autofillSimulatedOtp}
                  className="px-4 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-[11px] transition inline-flex items-center space-x-1.5"
                >
                  <CheckCircle className="w-3.5 h-3.5" />
                  <span>Autofill PIN Code ({bypasserOtp || "123456"})</span>
                </button>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold text-xs uppercase tracking-wider transition"
                id="otp-verify-submit"
              >
                {isLoading ? "Authenticating..." : "Verify Identity"}
              </button>

            </form>
          </div>
        ) : (
          
          // Regular LogIn / SignUp Choice
          <div className="space-y-6">
            <div className="text-center space-y-1">
              <div className="inline-flex p-1 bg-slate-950 border border-slate-850 rounded-xl mb-4 text-[11px] font-bold">
                <button
                  onClick={() => setIsSignUp(false)}
                  className={`px-4 py-1.5 rounded-lg transition ${!isSignUp ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"}`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setIsSignUp(true)}
                  className={`px-4 py-1.5 rounded-lg transition ${isSignUp ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"}`}
                >
                  Create SaaS Account
                </button>
              </div>

              <h2 className="text-xl font-sans font-extrabold text-white">
                {isSignUp ? "Join MediaForge AI" : "Welcome Back"}
              </h2>
              <p className="text-xs text-slate-400">
                {isSignUp ? "Setup your high-speed cloud media pipelines today." : "Log in to access your saved files and credits."}
              </p>
            </div>

            <form onSubmit={isSignUp ? handleSignupSubmit : handleLoginSubmit} className="space-y-4">
              
              {isSignUp && (
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Full Name</label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => handleTextChange("name", e.target.value)}
                      placeholder="e.g. Rishabh Jain"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Email Address</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => handleTextChange("email", e.target.value)}
                    placeholder="e.g. rishabhjain071130@gmail.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    value={formData.password}
                    onChange={(e) => handleTextChange("password", e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                  />
                </div>
              </div>

              {isSignUp && (
                <div className="space-y-1">
                  <label className="text-[10px] text-slate-500 font-bold uppercase tracking-wider font-mono">Confirm Password</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={formData.confirmPassword}
                      onChange={(e) => handleTextChange("confirmPassword", e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                    />
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 mt-2 rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold text-xs uppercase tracking-wider hover:opacity-95 transition"
                id="auth-submit-btn"
              >
                {isLoading ? "Authenticating Grid..." : isSignUp ? "Create Workspace Key" : "Access Personal Desk"}
              </button>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
