import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import { Check, CreditCard, Sparkles, X, ShieldCheck, Ticket } from "lucide-react";

export default function SaasPricingBilling() {
  const { user, updateProfile, addToast } = useApp();
  const [selectedPlanToBuy, setSelectedPlanToBuy] = useState<string | null>(null);
  const [paymentGateway, setPaymentGateway] = useState<"stripe" | "razorpay">("stripe");
  
  // Checkout flow states
  const [checkoutStep, setCheckoutStep] = useState<"portal" | "processing" | "success">("portal");
  const [cardNumber, setCardNumber] = useState("4242 •••• •••• 4242");
  const [cardName, setCardName] = useState("Rishabh Jain");

  const plans = [
    {
      name: "Free Soloist",
      price: 0,
      credits: "100 credits/mo",
      storage: "1 GB",
      details: "Basic access.",
      traits: ["Format converters", "AI description trial", "Shared node latency"]
    },
    {
      name: "Pro Creator",
      price: 19,
      credits: "1,200 credits/mo",
      storage: "10 GB",
      details: "Power-ups for solo creators.",
      traits: ["High-bitrate trimmer", "Real-Time OCR & Alt Caption", "Priority acceleration thread", "Dedicated customer success"]
    },
    {
      name: "Business Foundry",
      price: 49,
      credits: "5,000 credits/mo",
      storage: "100 GB",
      details: "Robust batch APIs for startups.",
      traits: ["Automatic file directory integrations", "Concurrencies optimization", "Elevated API secrets bounds", "Manual credit allocation grants"]
    }
  ];

  const handleTriggerCheckout = (planName: string) => {
    if (planName === user?.plan) {
      addToast(`You are already subscribed to the ${planName} plan.`, "info");
      return;
    }
    setSelectedPlanToBuy(planName);
    setCheckoutStep("portal");
  };

  const handleCompletePayment = () => {
    setCheckoutStep("processing");
    
    setTimeout(async () => {
      // API call to save plan
      const savePlanName = selectedPlanToBuy === "Pro Creator" ? "Pro" : "Business";
      const success = await updateProfile(user?.name || "Rishabh Jain", user?.email || "rishabhjain071130@gmail.com", savePlanName);
      
      if (success) {
        setCheckoutStep("success");
        addToast(`Successfully upgraded to ${selectedPlanToBuy}!`, "success");
      } else {
        setCheckoutStep("portal");
      }
    }, 2500);
  };

  return (
    <div className="space-y-8 animate-fade-in relative">
      
      {/* Intro Header */}
      <div>
        <h1 className="text-2xl font-sans font-extrabold text-white flex items-center space-x-2.5">
          <CreditCard className="text-indigo-400 w-6 h-6" />
          <span>Membership & Billing</span>
        </h1>
        <p className="text-xs text-slate-400 mt-1">Upgrade parameters, manage invoices, or hook premium gateways seamlessly.</p>
      </div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p) => {
          const isCurrent = (p.name === "Free Soloist" && user?.plan === "Free") ||
                            (p.name === "Pro Creator" && user?.plan === "Pro") ||
                            (p.name === "Business Foundry" && user?.plan === "Business");

          return (
            <div
              key={p.name}
              className={`p-6 rounded-3xl border flex flex-col justify-between transition-all duration-300 relative ${isCurrent ? "bg-indigo-600/5 border-indigo-500 shadow-xl shadow-indigo-600/5" : "bg-slate-900/65 border-slate-900 hover:border-slate-800"}`}
            >
              {isCurrent && (
                <span className="absolute -top-3 left-6 px-2.5 py-0.5 rounded-full bg-indigo-600 text-white font-mono text-[9px] font-bold uppercase tracking-wider">
                  Active Subscription
                </span>
              )}

              <div>
                <h3 className="text-sm font-bold text-slate-300">{p.name}</h3>
                <div className="flex items-baseline gap-1 my-4">
                  <span className="text-4xl font-black text-white">${p.price}</span>
                  <span className="text-[10px] text-slate-500">/mo</span>
                </div>
                <p className="text-slate-400 text-[11px] mb-5 leading-normal">{p.details}</p>

                <div className="py-3 border-y border-slate-950 mb-5 space-y-2 text-[11px] font-mono">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Credit Balance</span>
                    <span className="text-white font-bold">{p.credits}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Asset Storage</span>
                    <span className="text-indigo-400 font-bold">{p.storage} vault</span>
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs text-slate-400 mb-6">
                  {p.traits.map((trait, i) => (
                    <li key={i} className="flex items-start gap-2 text-[11px]">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{trait}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                disabled={isCurrent}
                onClick={() => handleTriggerCheckout(p.name)}
                className={`w-full py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider transition ${isCurrent ? "bg-slate-950 text-slate-500 cursor-not-allowed border border-slate-900" : "bg-indigo-600 hover:bg-indigo-500 text-white hover:shadow-lg"}`}
                id={`billing-plan-select-${p.name.replace(/\s+/g, "-")}`}
              >
                {isCurrent ? "Active Plan" : "Choose Subscriptions"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Invoice Records history segment */}
      <div className="bg-slate-900/40 rounded-3xl border border-slate-900 p-6 space-y-4">
        <h3 className="text-xs font-bold font-mono tracking-wider uppercase text-white">Payment Invoicing Audit Trail</h3>
        
        <div className="overflow-x-auto border border-slate-950 rounded-2xl bg-slate-950/40 text-xs">
          <table className="w-full text-left">
            <thead className="bg-slate-950 text-slate-500 font-mono text-[10px] uppercase border-b border-slate-900">
              <tr>
                <th className="p-4">Invoice ID</th>
                <th className="p-4">Billing Date</th>
                <th className="p-4">Paid Plan Level</th>
                <th className="p-4">Amount Charged</th>
                <th className="p-4">Payment Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-900 text-slate-300">
              <tr className="hover:bg-slate-900/10">
                <td className="p-4 font-mono font-bold text-white">INV-2026-610</td>
                <td className="p-4">June 10, 2026</td>
                <td className="p-4">Pro Creator Monthly</td>
                <td className="p-4 font-bold text-white">$19.00</td>
                <td className="p-4 text-slate-500">Stripe *4242</td>
              </tr>
              <tr className="hover:bg-slate-900/10">
                <td className="p-4 font-mono font-bold text-white">INV-2026-510</td>
                <td className="p-4">May 10, 2026</td>
                <td className="p-4">Pro Creator Monthly</td>
                <td className="p-4 font-bold text-white">$19.00</td>
                <td className="p-4 text-slate-500">Stripe *4242</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Payment Gateway Drawer Popup */}
      {selectedPlanToBuy && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-md w-full space-y-6 shadow-2xl relative animate-scale-up">
            
            <button
              onClick={() => setSelectedPlanToBuy(null)}
              className="p-2 hover:bg-slate-850 rounded-xl text-slate-400 absolute right-4 top-4 transition"
            >
              <X className="w-4 h-4" />
            </button>

            {checkoutStep === "portal" ? (
              <div className="space-y-5">
                <div className="text-center space-y-1">
                  <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-indigo-400">Checkout Drawer Hub</span>
                  <h3 className="text-base font-black text-white">Choose Dynamic Gateway</h3>
                  <p className="text-[11px] text-slate-400">Upgrading parameters to <span className="text-pink-400 font-bold">{selectedPlanToBuy}</span></p>
                </div>

                {/* Gateway Switch Selector */}
                <div className="grid grid-cols-2 gap-3 p-1 rounded-xl bg-slate-950 border border-slate-850">
                  <button
                    onClick={() => setPaymentGateway("stripe")}
                    className={`py-2 text-xs font-bold rounded-lg transition ${paymentGateway === "stripe" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"}`}
                  >
                    Stripe Server
                  </button>
                  <button
                    onClick={() => setPaymentGateway("razorpay")}
                    className={`py-2 text-xs font-bold rounded-lg transition ${paymentGateway === "razorpay" ? "bg-indigo-600 text-white" : "text-slate-400 hover:text-white"}`}
                  >
                    Razorpay Server
                  </button>
                </div>

                {/* Interactive form slots */}
                <div className="space-y-4">
                  {paymentGateway === "stripe" ? (
                    <div className="space-y-3">
                      <div>
                        <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wider font-mono">Debit/Credit Card Number</label>
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-850 text-xs text-white outline-none font-mono"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wider font-mono">Expiry MM/YY</label>
                          <input type="text" placeholder="12/28" className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-850 text-xs text-white outline-none font-mono text-center" />
                        </div>
                        <div>
                          <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wider font-mono font-semibold">CVC CVV</label>
                          <input type="password" placeholder="•••" className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-850 text-xs text-white outline-none font-mono text-center" />
                        </div>
                      </div>
                    </div>
                  ) : (
                    // Razorpay UPI Scanner Simulator
                    <div className="space-y-4 bg-slate-950 p-4 border border-slate-850 rounded-2xl text-center">
                      <div className="w-24 h-24 bg-white p-1 rounded-lg mx-auto flex items-center justify-center">
                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=120&data=upi://pay?pa=razorpay@ybl" className="w-full h-full object-contain" alt="Razorpay scan" />
                      </div>
                      <div className="space-y-1">
                        <span className="text-[10px] text-slate-400 block font-mono">Scan Dynamic UPI QR code</span>
                        <span className="text-[9px] text-slate-500 uppercase block font-mono">Secure Node: Razorpay-Prod-04</span>
                      </div>
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-[9px] text-slate-500 font-bold uppercase tracking-wider font-mono">Cardholder / Payer Name</label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-850 text-xs text-white outline-none"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCompletePayment}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-bold text-xs uppercase tracking-wider transition"
                >
                  Pay Securely via {paymentGateway === "stripe" ? "Stripe" : "Razorpay"}
                </button>
              </div>
            ) : checkoutStep === "processing" ? (
              <div className="py-12 text-center space-y-4 font-mono">
                <div className="w-10 h-10 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto" />
                <div className="space-y-1">
                  <p className="text-xs text-white uppercase font-bold tracking-widest leading-snug">Executing payment handshake...</p>
                  <p className="text-[10px] text-slate-500">Contacting bank servers via secure SSL keys.</p>
                </div>
              </div>
            ) : (
              // Success checkout screen
              <div className="py-6 text-center space-y-6">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/20">
                  <ShieldCheck className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-black text-white">Upgrade Accomplished!</h3>
                  <p className="text-xs text-slate-400">Your profile data and credit limits have been successfully synchronized across server blocks.</p>
                </div>
                <button
                  onClick={() => setSelectedPlanToBuy(null)}
                  className="w-full py-3 bg-slate-800 hover:bg-slate-750 text-slate-200 font-bold text-xs uppercase rounded-xl transition"
                >
                  Dismiss Receipt
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
