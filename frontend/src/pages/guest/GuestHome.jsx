import { useEffect, useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import {
  MapPin,
  KeyRound,
  CreditCard,
  CheckCircle2,
  ShieldCheck,
  Zap,
} from "lucide-react";
import toast from "react-hot-toast";
import Hero from "../../components/guest_ui/guest_dashboard/Hero";
import Steps from "../../components/guest_ui/guest_dashboard/Steps";
import Categories from "../../components/guest_ui/guest_dashboard/Categories";
import Trust from "../../components/guest_ui/guest_dashboard/Trust";
import OwnerIncomeSection from "../../components/guest_ui/guest_dashboard/OwnerIncomeSection";
import CTA from "../../components/guest_ui/guest_dashboard/CTA";
import AuthController from "../../components/auth/AuthController";
import useAuth from "../../hooks/authHook";
import homeRedirect from "../../hooks/homeRedirect";

const GuestHome = () => {
  homeRedirect();
  const location = useLocation();
  const navigate = useNavigate();

  const [homeMode, setHomeMode] = useState(() => {
    return localStorage.getItem("rentora_home_mode") || "owner";
  });
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");

  // Synchronize home mode with hero tab switches
  useEffect(() => {
    const handleModeChange = (e) => {
      if (e.detail?.mode && (e.detail.mode === "owner" || e.detail.mode === "renter")) {
        setHomeMode(e.detail.mode);
      }
    };

    window.addEventListener("rentora:mode-change", handleModeChange);
    return () => {
      window.removeEventListener("rentora:mode-change", handleModeChange);
    };
  }, []);

  useEffect(() => {
    if (location.hash === "#how-it-works") {
      setTimeout(() => {
        const el = document.getElementById("how-it-works");
        el?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location]);

  return (
    <>
      <main className="bg-app min-h-screen relative">
        {/* Step 1: Hero */}
        <div id="tour-hero" className="transition-all duration-700">
          <Hero activeTab={homeMode} onTabChange={(m) => setHomeMode(m)} />
        </div>

        {/* How it works: Steps */}
        <div id="tour-how-it-works" className="transition-all duration-700">
          <Steps />
        </div>

        {/* ========================================================= */}
        {/* INTERACTIVE SPOTLIGHT: AUTONOMOUS VOICE AI & CORE TRUST   */}
        {/* ========================================================= */}
        <div id="tour-spotlight" className="transition-all duration-700">
          <section className="max-w-[1400px] mx-auto px-6 my-12 space-y-8">
          
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-text-primary tracking-tight leading-tight">
              Discover Gear Nearby. <br />
              <span className="bg-gradient-to-r from-primary via-amber-400 to-emerald-400 bg-clip-text text-transparent">
                Protected by 100% Escrow Safety.
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-text-secondary leading-relaxed max-w-xl mx-auto">
              Search verified equipment near your neighborhood, verify handovers in person with a 15-second rotating PIN, and settle deposits cleanly via Razorpay.
            </p>
          </div>

          {/* 3 Interactive Showcase Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: Hyper-Local Geo & Elasticsearch Discovery */}
            <div className="relative rounded-3xl bg-surface/90 border border-primary/35 p-6 sm:p-7 shadow-xl flex flex-col justify-between h-full overflow-hidden group hover:border-primary/60 transition-all space-y-5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-12 w-12 rounded-2xl bg-primary/15 border border-primary/25 text-primary flex items-center justify-center shadow-sm">
                    <MapPin size={24} />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-primary/20 text-primary px-2.5 py-1 rounded-full border border-primary/30">
                    Geo Discovery
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-text-primary">
                    Find Equipment Near You
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    Powered by Elasticsearch fuzzy search and MongoDB 2dsphere spatial queries across 5–100 km radius filters.
                  </p>
                </div>

                <div className="p-3.5 rounded-2xl bg-app border border-divider space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-text-muted">
                    <span>Search Engine:</span>
                    <span className="text-primary font-bold">5–100 km Radius</span>
                  </div>
                  <div className="text-xs text-text-primary font-medium bg-surface/80 p-2.5 rounded-xl border border-divider/60">
                    Sony A7 IV • 2.4 km away • Indiranagar
                  </div>
                </div>
              </div>

              {/* Aligned Status Footer */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-primary/10 border border-primary/25 text-[11px] font-semibold text-primary">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-primary" />
                  <span>Elasticsearch + MongoDB Geo</span>
                </span>
                <span className="text-[10px] uppercase font-bold text-text-muted bg-app px-2 py-0.5 rounded">Live</span>
              </div>
            </div>

            {/* Card 2: 15-Second Dynamic Rotating Handover PIN */}
            <div className="relative rounded-3xl bg-surface/90 border border-purple-500/35 p-6 sm:p-7 shadow-xl flex flex-col justify-between h-full overflow-hidden group hover:border-purple-500/60 transition-all space-y-5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-12 w-12 rounded-2xl bg-purple-500/15 border border-purple-500/25 text-purple-400 flex items-center justify-center shadow-sm">
                    <KeyRound size={24} />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-purple-500/20 text-purple-300 px-2.5 py-1 rounded-full border border-purple-500/30">
                    Zero-Fraud Handover
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-text-primary">
                    15s Dynamic Rotating PIN
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    Prevents screenshot theft and false non-delivery claims. TOTP code auto-rotates every 15 seconds.
                  </p>
                </div>

                {/* Interactive PIN Simulation Box */}
                <div className="p-3.5 rounded-2xl bg-app border border-divider space-y-2.5">
                  <div className="flex items-center justify-between text-[11px] text-text-muted">
                    <span>Renter Live Delivery PIN:</span>
                    <span className="text-emerald-400 font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span>15s Dynamic</span>
                    </span>
                  </div>
                  <div className="flex justify-center gap-2 pt-1">
                    {["4", "8", "2", "9", "1", "7"].map((digit, i) => (
                      <span
                        key={i}
                        className="w-8 h-10 rounded-xl bg-surface border border-purple-500/40 text-text-primary font-mono font-black text-base flex items-center justify-center shadow-sm"
                      >
                        {digit}
                      </span>
                    ))}
                  </div>
                  <p className="text-[10px] text-text-muted text-center pt-0.5">
                    Owner enters renter's live 15s PIN before gear is released.
                  </p>
                </div>
              </div>

              {/* Aligned Status Footer */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/25 text-[11px] font-semibold text-purple-300">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-purple-400" />
                  <span>Dynamic Rotating TOTP Engine</span>
                </span>
                <span className="text-[10px] uppercase font-bold text-text-muted bg-app px-2 py-0.5 rounded">Active</span>
              </div>
            </div>

            {/* Card 3: Razorpay Escrow Protection */}
            <div className="relative rounded-3xl bg-surface/90 border border-emerald-500/35 p-6 sm:p-7 shadow-xl flex flex-col justify-between h-full overflow-hidden group hover:border-emerald-500/60 transition-all space-y-5">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="h-12 w-12 rounded-2xl bg-emerald-500/15 border border-emerald-500/25 text-emerald-400 flex items-center justify-center shadow-sm">
                    <CreditCard size={24} />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 px-2.5 py-1 rounded-full border border-emerald-500/30">
                    Razorpay Escrow Vault
                  </span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-lg font-bold text-text-primary">
                    100% Escrow Protection
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed">
                    Rent & refundable security deposits remain locked until inspection. Zero direct cash risk.
                  </p>
                </div>

                {/* Escrow Steps Timeline */}
                <div className="p-3.5 rounded-2xl bg-app border border-divider space-y-2 text-xs">
                  <div className="flex items-center justify-between text-text-secondary">
                    <span>1. Renter Pays:</span>
                    <span className="font-bold text-text-primary">Locked in Escrow</span>
                  </div>
                  <div className="flex items-center justify-between text-text-secondary">
                    <span>2. PIN Verified:</span>
                    <span className="font-bold text-emerald-400">Owner Receives Rent</span>
                  </div>
                  <div className="flex items-center justify-between text-text-secondary">
                    <span>3. Gear Returned:</span>
                    <span className="font-bold text-blue-400">Deposit Refunded</span>
                  </div>
                </div>
              </div>

              {/* Aligned Status Footer */}
              <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-semibold text-emerald-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>Automated Escrow Smart Contracts</span>
                </span>
                <span className="text-[10px] uppercase font-bold text-text-muted bg-app px-2 py-0.5 rounded">Secured</span>
              </div>
            </div>

          </div>
        </section>
        </div>

        {/* Subtle Gradient Divider */}
        <div
          className="h-px w-full max-w-[1400px] mx-auto opacity-[0.15]"
          style={{ background: "linear-gradient(90deg, transparent, rgba(232,115,74,0.4), transparent)" }}
        />

        {/* Step 3 (Renter): Categories & Gear - Shown only in Renter mode as requested */}
        {homeMode === "renter" && (
          <div id="tour-categories" className="transition-all duration-700">
            <Categories />
          </div>
        )}

        {/* Step 3 (Owner): Income Calculator & Monetization - Shown only in Owner mode as requested */}
        {homeMode === "owner" && (
          <div id="tour-owner-income" className="transition-all duration-700">
            <OwnerIncomeSection />
          </div>
        )}

        {/* Step Platform Protection: Trust & Security */}
        <div id="tour-trust" className="transition-all duration-700">
          <Trust />
        </div>

        {/* Step 4: CTA & Final Onboarding */}
        <div id="tour-cta" className="transition-all duration-700">
          <CTA homeMode={homeMode} />
        </div>
      </main>

      <AuthController
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        defaultMode={authMode}
        initialRole={homeMode}
      />
    </>
  );
};

export default GuestHome;
