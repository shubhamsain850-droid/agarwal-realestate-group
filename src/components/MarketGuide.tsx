import React from 'react';
import { TrendingUp, Building2, Route, ShieldCheck } from 'lucide-react';

export const MarketGuide: React.FC = () => {
  return (
    <section className="bg-slate-950 py-16 border-t border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Infrastructure & Location Intelligence</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
            Jaipur’s High-Growth Real Estate Corridors
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Strategic residential & weekend investment opportunities across Mahindra SEZ – Hirapura and Diggi Road – Balawala (Ring Road, Sanganer) with hospitals, universities, and hospitality hubs nearby.
          </p>
        </div>

        {/* 4 Pillar Growth Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-black text-lg mb-4">
              01
            </div>
            <h3 className="font-bold text-white text-base mb-2 flex items-center gap-2">
              <Building2 className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Mahindra SEZ & Sitapura</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Anchored by Infosys, JCB, Deutsche Bank, Wipro & Nagarro in Mahindra World City, plus Sitapura Industrial & Flipkart/Amazon warehousing corridors.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-black text-lg mb-4">
              02
            </div>
            <h3 className="font-bold text-white text-base mb-2 flex items-center gap-2">
              <Route className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Ring Road & Diggi Road</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Balawala & Hirapura corridors link Jaipur Ring Road, Ajmer Road, Tonk Road, Airport (15–27 km), and Muhana Mandi for high capital appreciation.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-black text-lg mb-4">
              03
            </div>
            <h3 className="font-bold text-white text-base mb-2 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Hospitals, Schools & Resorts</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Close to Manipal & Poornima Universities, Mahatma Gandhi, Narayana & Jaipur Medical Hospitals, Chokhi Dhani, Swapanlok & Park Jewels Resorts.
            </p>
          </div>

          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 hover:border-amber-500/40 transition">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-black text-lg mb-4">
              04
            </div>
            <h3 className="font-bold text-white text-base mb-2 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Verified Titles & Bank Loans</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Choose JDA & RERA approved residential plots in DS Enclave (up to 50% loan) or registry-ready Weekend Farms in Hirapura (up to 70% loan) with full transparency.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
